import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { randomBytes, scryptSync } from 'node:crypto';
import { timingSafeEqual } from 'node:crypto';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Usuario } from './usuario.entity';
import { CriarUsuarioDto } from './dto/criar-usuario.dto';
import { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto';

@Injectable()
export class UsuariosService {
  private usuarioRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.usuarioRepository = this.dataSource.getRepository(Usuario);
  }

  private criptografarSenha(senha: string) {
    const sal = randomBytes(16).toString('hex');
    const hash = scryptSync(senha, sal, 64).toString('hex');
    return `${sal}:${hash}`;
  }

  async autenticar(email: string, senha: string) {
    const usuario = await this.usuarioRepository
      .createQueryBuilder('usuario')
      .addSelect('usuario.senha')
      .where('LOWER(usuario.email) = :email', {
        email: email.trim().toLowerCase(),
      })
      .getOne();

    if (!usuario) {
      return null;
    }

    const separador = usuario.senha.indexOf(':');

    if (separador === -1) {
      if (usuario.senha !== senha) {
        return null;
      }

      usuario.senha = this.criptografarSenha(senha);
      await this.usuarioRepository.save(usuario);
    } else {
      const sal = usuario.senha.slice(0, separador);
      const hashHex = usuario.senha.slice(separador + 1);

      if (!sal || !/^[0-9a-f]{128}$/i.test(hashHex)) {
        return null;
      }

      const hashSalvo = Buffer.from(hashHex, 'hex');

      if (hashSalvo.length === 0) {
        return null;
      }

      const hashInformado = scryptSync(senha, sal, hashSalvo.length);

      if (!timingSafeEqual(hashInformado, hashSalvo)) {
        return null;
      }
    }

    return {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      eh_admin: Boolean(usuario.eh_admin),
    };
  }

  async listar() {
    return this.usuarioRepository.find({
      select: {
        id: true,
        nome: true,
        email: true,
        data_cadastro: true,
      },
      order: { id: 'DESC' },
    });
  }

  async buscarPorId(id: number) {
    const usuario = await this.usuarioRepository.findOneBy({ id });

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    return usuario;
  }

  async criar(dados: CriarUsuarioDto) {
    const email = dados.email.trim().toLowerCase();
    const existente = await this.usuarioRepository.findOneBy({ email });

    if (existente) {
      throw new BadRequestException('Este e-mail já está cadastrado.');
    }

    const usuario = this.usuarioRepository.create({
      nome: dados.nome.trim(),
      email,
      senha: this.criptografarSenha(dados.senha),
    });

    return this.usuarioRepository.save(usuario);
  }

  async atualizar(id: number, dados: AtualizarUsuarioDto) {
    const usuario = await this.buscarPorId(id);
    usuario.nome = dados.nome.trim();

    if (dados.senha) {
      usuario.senha = this.criptografarSenha(dados.senha);
    }

    return this.usuarioRepository.save(usuario);
  }

  async excluir(id: number) {
    const usuario = await this.buscarPorId(id);
    const referencias = await this.dataSource.query(
      `SELECT
         (SELECT COUNT(*) FROM projetos WHERE usuario_id = ?) +
         (SELECT COUNT(*) FROM participacoes_projeto WHERE usuario_id = ?) +
         (SELECT COUNT(*) FROM tarefas WHERE usuario_id = ?) +
         (SELECT COUNT(*) FROM comentarios WHERE usuario_id = ?) AS total`,
      [id, id, id, id],
    );

    if (Number(referencias[0].total) > 0) {
      throw new BadRequestException(
        'Não é possível excluir este usuário porque ele está vinculado a projetos, tarefas ou comentários.',
      );
    }

    return this.usuarioRepository.remove(usuario);
  }
}
