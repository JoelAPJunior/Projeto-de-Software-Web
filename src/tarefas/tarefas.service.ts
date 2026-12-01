
import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Tarefa } from './tarefa.entity';

@Injectable()
export class TarefasService {
  private tarefaRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {
    this.tarefaRepository = this.dataSource.getRepository(Tarefa);
  }

  async listar() {
  const tarefas = await this.tarefaRepository.find({
    order: {
      id: 'DESC',
    },
  });

  for (const tarefa of tarefas) {
    tarefa['categorias'] = await this.dataSource.query(
      `SELECT categorias.nome
       FROM categorias
       INNER JOIN tarefas_categorias
       ON categorias.id = tarefas_categorias.categoria_id
       WHERE tarefas_categorias.tarefa_id = ?`,
      [tarefa.id]
    );
  }

  return tarefas;
}

  async buscarPorId(id: number) {
    const tarefa = await this.tarefaRepository.findOneBy({ id });

    if (!tarefa) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    return tarefa;
  }

  async listarProjetos() {
  return this.dataSource.query(
    'SELECT id, nome FROM projetos ORDER BY nome'
  );
}

async listarUsuarios() {
  return this.dataSource.query(
    'SELECT id, nome FROM usuarios ORDER BY nome'
  );
}
async listarCategorias() {
  return this.dataSource.query(
    'SELECT id, nome FROM categorias ORDER BY nome'
  );
}
async buscarCategoriasDaTarefa(id: number) {
  return this.dataSource.query(
    'SELECT categoria_id FROM tarefas_categorias WHERE tarefa_id = ?',
    [id]
  );
}

async criar(dados: any) {
  const tarefa = this.tarefaRepository.create({
    titulo: dados.titulo,
    descricao: dados.descricao || null,
    prioridade: dados.prioridade,
    status: dados.status,
    data_inicio: dados.data_inicio || null,
    data_entrega: dados.data_entrega || null,
    projeto_id: Number(dados.projeto_id),
    usuario_id: Number(dados.usuario_id),
  });

  const tarefaSalva = await this.tarefaRepository.save(tarefa);

  const categorias = Array.isArray(dados.categorias)
    ? dados.categorias
    : dados.categorias
      ? [dados.categorias]
      : [];

  for (const categoriaId of categorias) {
    await this.dataSource.query(
      'INSERT INTO tarefas_categorias (tarefa_id, categoria_id) VALUES (?, ?)',
      [tarefaSalva.id, Number(categoriaId)]
    );
  }

  return tarefaSalva;
}

  async atualizar(id: number, dados: any) {
  const tarefa = await this.buscarPorId(id);

  tarefa.titulo = dados.titulo;
  tarefa.descricao = dados.descricao || null;
  tarefa.prioridade = dados.prioridade;
  tarefa.status = dados.status;
  tarefa.data_inicio = dados.data_inicio || null;
  tarefa.data_entrega = dados.data_entrega || null;
  tarefa.projeto_id = Number(dados.projeto_id);
  if (!dados.usuario_id || isNaN(Number(dados.usuario_id))) {
  throw new Error('Selecione um usuário válido.');
}
  tarefa.usuario_id = Number(dados.usuario_id);

  await this.tarefaRepository.save(tarefa);

  await this.dataSource.query(
    'DELETE FROM tarefas_categorias WHERE tarefa_id = ?',
    [id]
  );

  const categorias = Array.isArray(dados.categorias)
    ? dados.categorias
    : dados.categorias
      ? [dados.categorias]
      : [];

  for (const categoriaId of categorias) {
    await this.dataSource.query(
      'INSERT INTO tarefas_categorias (tarefa_id, categoria_id) VALUES (?, ?)',
      [id, Number(categoriaId)]
    );
  }

  return tarefa;
}
  async excluir(id: number) {
    const tarefa = await this.buscarPorId(id);

    return this.tarefaRepository.remove(tarefa);
  }
}
