
import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { Tarefa } from './tarefa.entity';
import { TarefaCategoriaService } from '../modules/tarefa-categoria/tarefa-categoria.service';
import { TarefaDto } from './dto/tarefa.dto';

@Injectable()
export class TarefasService {
  private tarefaRepository;

  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
    private tarefaCategoriaService: TarefaCategoriaService,
  ) {
    this.tarefaRepository = this.dataSource.getRepository(Tarefa);
  }

  async listar(usuarioId: number) {
  const tarefas = await this.tarefaRepository
    .createQueryBuilder('tarefa')
    .where('tarefa.usuario_id = :usuarioId', { usuarioId })
    .orWhere(
      `EXISTS (
        SELECT 1 FROM participacoes_projeto
        WHERE participacoes_projeto.projeto_id = tarefa.projeto_id
          AND participacoes_projeto.usuario_id = :usuarioId
      )`,
      { usuarioId },
    )
    .orderBy('tarefa.id', 'DESC')
    .getMany();

  for (const tarefa of tarefas) {
    tarefa['categorias'] = await this.tarefaCategoriaService.listarNomesDaTarefa(
      tarefa.id,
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
  return this.tarefaCategoriaService.listarIdsDaTarefa(id);
}

async criar(dados: TarefaDto) {
  const tarefa = this.tarefaRepository.create({
    titulo: dados.titulo,
    descricao: dados.descricao || null,
    prioridade: dados.prioridade,
    status: dados.status,
    data_inicio: dados.data_inicio || null,
    data_entrega: dados.data_entrega || null,
    projeto_id: dados.projeto_id,
    usuario_id: dados.usuario_id,
  });

  const tarefaSalva = await this.tarefaRepository.save(tarefa);

  await this.tarefaCategoriaService.substituir(
    tarefaSalva.id,
    dados.categorias,
  );

  return tarefaSalva;
}

  async atualizar(id: number, dados: TarefaDto) {
  const tarefa = await this.buscarPorId(id);

  tarefa.titulo = dados.titulo;
  tarefa.descricao = dados.descricao || null;
  tarefa.prioridade = dados.prioridade;
  tarefa.status = dados.status;
  tarefa.data_inicio = dados.data_inicio || null;
  tarefa.data_entrega = dados.data_entrega || null;
  tarefa.projeto_id = dados.projeto_id;
  tarefa.usuario_id = dados.usuario_id;

  await this.tarefaRepository.save(tarefa);

  await this.tarefaCategoriaService.substituir(id, dados.categorias);

  return tarefa;
}
  async excluir(id: number) {
    const tarefa = await this.buscarPorId(id);

    return this.tarefaRepository.remove(tarefa);
  }
}
