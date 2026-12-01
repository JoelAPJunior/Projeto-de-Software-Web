
import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from './config/constants/database-source';

@Injectable()
export class AppService {
  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {}

  getMensagem(): string {
    return 'Organize seus projetos e tarefas em um só lugar.';
  }

  async listarPainel(usuarioId: number) {
    const tarefas = await this.dataSource.query(
      `SELECT tarefas.id,
              tarefas.titulo,
              tarefas.prioridade,
              tarefas.status,
              DATE_FORMAT(tarefas.data_entrega, '%Y-%m-%d') AS data_entrega,
              DATEDIFF(tarefas.data_entrega, CURDATE()) AS dias_restantes,
              projetos.nome AS projeto_nome,
              CASE
                WHEN tarefas.status = 'Concluida' THEN 'concluida'
                WHEN tarefas.data_entrega IS NULL THEN 'sem-prazo'
                WHEN DATEDIFF(tarefas.data_entrega, CURDATE()) < 0 THEN 'atrasada'
                WHEN DATEDIFF(tarefas.data_entrega, CURDATE()) <= 3 THEN 'proxima'
                ELSE 'normal'
              END AS situacao_prazo
       FROM tarefas
       LEFT JOIN projetos ON projetos.id = tarefas.projeto_id
       WHERE tarefas.usuario_id = ?
          OR EXISTS (
            SELECT 1 FROM participacoes_projeto
            WHERE participacoes_projeto.projeto_id = tarefas.projeto_id
              AND participacoes_projeto.usuario_id = ?
          )
       ORDER BY
         CASE
           WHEN tarefas.status = 'Concluida' THEN 3
           WHEN tarefas.data_entrega IS NULL THEN 2
           WHEN DATEDIFF(tarefas.data_entrega, CURDATE()) < 0 THEN 0
           WHEN DATEDIFF(tarefas.data_entrega, CURDATE()) <= 3 THEN 1
           ELSE 2
         END,
         tarefas.data_entrega ASC,
         tarefas.id DESC`,
      [usuarioId, usuarioId],
    );

    return {
      tarefas,
      resumo: {
        total: tarefas.length,
        concluidas: tarefas.filter((tarefa) => tarefa.status === 'Concluida').length,
        atrasadas: tarefas.filter((tarefa) => tarefa.situacao_prazo === 'atrasada').length,
      },
    };
  }
}
