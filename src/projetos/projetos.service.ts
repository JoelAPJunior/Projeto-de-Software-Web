import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Projeto } from './projeto.entity';
import { ProjetoDto } from './dto/projeto.dto';

@Injectable()
export class ProjetosService {
  private projetoRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.projetoRepository = this.dataSource.getRepository(Projeto);
  }

  async listar(usuarioId: number) {
    return this.projetoRepository
      .createQueryBuilder('projeto')
      .where('projeto.usuario_id = :usuarioId', { usuarioId })
      .orWhere(
        `EXISTS (
          SELECT 1 FROM participacoes_projeto
          WHERE participacoes_projeto.projeto_id = projeto.id
            AND participacoes_projeto.usuario_id = :usuarioId
        )`,
        { usuarioId },
      )
      .orderBy('projeto.id', 'DESC')
      .getMany();
  }

  async buscarPorId(id: number) {
    const projeto = await this.projetoRepository.findOneBy({ id });

    if (!projeto) {
      throw new NotFoundException('Projeto não encontrado');
    }

    return projeto;
  }

  async listarUsuarios() {
    return this.dataSource.query(
      'SELECT id, nome FROM usuarios ORDER BY nome'
    );
  }

  async criar(dados: ProjetoDto) {
    const projeto = this.projetoRepository.create({
      nome: dados.nome,
      descricao: dados.descricao || null,
      data_inicio: dados.data_inicio || null,
      data_fim: dados.data_fim || null,
      status: dados.status,
      usuario_id: dados.usuario_id,
    });

    return this.projetoRepository.save(projeto);
  }

  async atualizar(id: number, dados: ProjetoDto) {
    const projeto = await this.buscarPorId(id);

    projeto.nome = dados.nome;
    projeto.descricao = dados.descricao || null;
    projeto.data_inicio = dados.data_inicio || null;
    projeto.data_fim = dados.data_fim || null;
    projeto.status = dados.status;
    projeto.usuario_id = dados.usuario_id;

    return this.projetoRepository.save(projeto);
  }

  async excluir(id: number) {
    const projeto = await this.buscarPorId(id);

    return this.projetoRepository.remove(projeto);
  }
}
