import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Categoria } from './categoria.entity';

@Injectable()
export class CategoriasService {
  private categoriaRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.categoriaRepository = this.dataSource.getRepository(Categoria);
  }

  async listar() {
    return this.categoriaRepository.find({
      order: {
        id: 'DESC',
      },
    });
  }

  async buscarPorId(id: number) {
    const categoria = await this.categoriaRepository.findOneBy({ id });

    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada');
    }

    return categoria;
  }

  async criar(dados: any) {
    const categoria = this.categoriaRepository.create({
      nome: dados.nome,
      descricao: dados.descricao || null,
    });

    return this.categoriaRepository.save(categoria);
  }

  async atualizar(id: number, dados: any) {
    const categoria = await this.buscarPorId(id);

    categoria.nome = dados.nome;
    categoria.descricao = dados.descricao || null;

    return this.categoriaRepository.save(categoria);
  }

  async excluir(id: number) {
    const categoria = await this.buscarPorId(id);

    return this.categoriaRepository.remove(categoria);
  }
}