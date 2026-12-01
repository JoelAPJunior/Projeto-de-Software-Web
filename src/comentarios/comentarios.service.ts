import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';
import { CriarComentarioDto } from './dto/criar-comentario.dto';

@Injectable()
export class ComentariosService {
  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {}

  async listarPorTarefa(tarefaId: number) {
    return this.dataSource.query(
      `SELECT comentarios.*, usuarios.nome AS usuario_nome
       FROM comentarios
       INNER JOIN usuarios
       ON comentarios.usuario_id = usuarios.id
       WHERE comentarios.tarefa_id = ?
       ORDER BY comentarios.data_criacao DESC`,
      [tarefaId]
    );
  }

  async criar(tarefaId: number, dados: CriarComentarioDto) {
    const usuarioId = dados.usuario_id;

    const tarefas = await this.dataSource.query(
      'SELECT id FROM tarefas WHERE id = ?',
      [tarefaId]
    );

    if (tarefas.length === 0) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    const usuarios = await this.dataSource.query(
      'SELECT id FROM usuarios WHERE id = ?',
      [usuarioId]
    );

    if (usuarios.length === 0) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return this.dataSource.query(
      `INSERT INTO comentarios (texto, tarefa_id, usuario_id)
       VALUES (?, ?, ?)`,
      [dados.texto, tarefaId, usuarioId]
    );
  }

  async excluir(id: number) {
    const comentario = await this.dataSource.query(
      'SELECT id FROM comentarios WHERE id = ?',
      [id]
    );

    if (comentario.length === 0) {
      throw new NotFoundException('Comentário não encontrado');
    }

    return this.dataSource.query(
      'DELETE FROM comentarios WHERE id = ?',
      [id]
    );
  }
}
