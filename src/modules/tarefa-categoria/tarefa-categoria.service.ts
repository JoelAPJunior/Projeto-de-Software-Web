import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../../config/constants/database-source';

@Injectable()
export class TarefaCategoriaService {
  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {}

  async listarNomesDaTarefa(tarefaId: number) {
    return this.dataSource.query(
      `SELECT categorias.nome
       FROM categorias
       INNER JOIN tarefas_categorias
         ON categorias.id = tarefas_categorias.categoria_id
       WHERE tarefas_categorias.tarefa_id = ?`,
      [tarefaId],
    );
  }

  async listarIdsDaTarefa(tarefaId: number) {
    return this.dataSource.query(
      'SELECT categoria_id FROM tarefas_categorias WHERE tarefa_id = ?',
      [tarefaId],
    );
  }

  async substituir(tarefaId: number, categorias: number[] = []) {
    await this.dataSource.query(
      'DELETE FROM tarefas_categorias WHERE tarefa_id = ?',
      [tarefaId],
    );

    for (const categoriaId of categorias) {
      await this.dataSource.query(
        'INSERT INTO tarefas_categorias (tarefa_id, categoria_id) VALUES (?, ?)',
        [tarefaId, categoriaId],
      );
    }
  }
}
