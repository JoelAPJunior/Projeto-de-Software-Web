import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Categoria } from './categoria.entity';
import { CriarCategoriaDto } from './dto/criar-categoria.dto';

@Injectable()
export class CategoriasService {
  private categoriaRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.categoriaRepository = this.dataSource.getRepository(Categoria);
  }

  async listar(usuarioId: number) {
    return this.categoriaRepository
      .createQueryBuilder('categoria')
      .innerJoin(
        'tarefas_categorias',
        'tarefas_categorias',
        'tarefas_categorias.categoria_id = categoria.id',
      )
      .innerJoin(
        'tarefas',
        'tarefa',
        'tarefa.id = tarefas_categorias.tarefa_id',
      )
      .where('tarefa.usuario_id = :usuarioId', { usuarioId })
      .orWhere(
        `EXISTS (
          SELECT 1 FROM participacoes_projeto
          WHERE participacoes_projeto.projeto_id = tarefa.projeto_id
            AND participacoes_projeto.usuario_id = :usuarioId
        )`,
        { usuarioId },
      )
      .distinct(true)
      .orderBy('categoria.id', 'DESC')
      .getMany();
  }

  async buscarPorId(id: number) {
    const categoria = await this.categoriaRepository.findOneBy({ id });

    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada');
    }

    return categoria;
  }

  async criar(dados: CriarCategoriaDto) {
    const categoria = this.categoriaRepository.create({
      nome: dados.nome,
      descricao: dados.descricao || null,
    });

    return this.categoriaRepository.save(categoria);
  }

  async atualizar(id: number, dados: CriarCategoriaDto) {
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
