import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Projeto } from './projeto.entity';

@Injectable()
export class ProjetosService {
  private projetoRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.projetoRepository = this.dataSource.getRepository(Projeto);
  }

  async listar() {
    return this.projetoRepository.find({
      order: {
        id: 'DESC',
      },
    });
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

  async criar(dados: any) {
    const projeto = this.projetoRepository.create({
      nome: dados.nome,
      descricao: dados.descricao || null,
      data_inicio: dados.data_inicio || null,
      data_fim: dados.data_fim || null,
      status: dados.status,
      usuario_id: Number(dados.usuario_id),
    });

    return this.projetoRepository.save(projeto);
  }

  async atualizar(id: number, dados: any) {
    const projeto = await this.buscarPorId(id);

    projeto.nome = dados.nome;
    projeto.descricao = dados.descricao || null;
    projeto.data_inicio = dados.data_inicio || null;
    projeto.data_fim = dados.data_fim || null;
    projeto.status = dados.status;
    projeto.usuario_id = Number(dados.usuario_id);

    return this.projetoRepository.save(projeto);
  }

  async excluir(id: number) {
    const projeto = await this.buscarPorId(id);

    return this.projetoRepository.remove(projeto);
  }
}