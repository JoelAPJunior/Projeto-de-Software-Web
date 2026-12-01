import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../config/constants/database-source';

@Injectable()
export class ParticipacoesService {
  constructor(
    @Inject(DATABASE_SOURCE)
    private dataSource: DataSource,
  ) {}

  private validarPapel(papel: string) {
    if (!['Administrador', 'Colaborador'].includes(papel)) {
      throw new BadRequestException('Selecione um papel válido.');
    }
  }

  async listarPorProjeto(projetoId: number) {
    const projetos = await this.dataSource.query(
      'SELECT id, nome FROM projetos WHERE id = ?',
      [projetoId],
    );

    if (projetos.length === 0) {
      throw new NotFoundException('Projeto não encontrado');
    }

    const participantes = await this.dataSource.query(
      `SELECT participacoes_projeto.usuario_id,
              participacoes_projeto.projeto_id,
              participacoes_projeto.papel,
              participacoes_projeto.data_entrada,
              usuarios.nome AS usuario_nome
       FROM participacoes_projeto
       INNER JOIN usuarios
         ON participacoes_projeto.usuario_id = usuarios.id
       WHERE participacoes_projeto.projeto_id = ?
       ORDER BY usuarios.nome`,
      [projetoId],
    );

    const usuarios = await this.dataSource.query(
      `SELECT id, nome FROM usuarios
       WHERE id NOT IN (
         SELECT usuario_id FROM participacoes_projeto WHERE projeto_id = ?
       )
       ORDER BY nome`,
      [projetoId],
    );

    return { projeto: projetos[0], participantes, usuarios };
  }

  async adicionar(projetoId: number, dados: any) {
    const usuarioId = Number(dados.usuario_id);
    this.validarPapel(dados.papel);

    const usuarios = await this.dataSource.query(
      'SELECT id FROM usuarios WHERE id = ?',
      [usuarioId],
    );

    if (!Number.isInteger(usuarioId) || usuarios.length === 0) {
      throw new BadRequestException('Selecione um usuário válido.');
    }

    await this.dataSource.query(
      `INSERT INTO participacoes_projeto
         (usuario_id, projeto_id, papel, data_entrada)
       VALUES (?, ?, ?, CURRENT_DATE)`,
      [usuarioId, projetoId, dados.papel],
    );
  }

  async alterarPapel(projetoId: number, usuarioId: number, papel: string) {
    this.validarPapel(papel);
    const resultado = await this.dataSource.query(
      `UPDATE participacoes_projeto SET papel = ?
       WHERE projeto_id = ? AND usuario_id = ?`,
      [papel, projetoId, usuarioId],
    );

    if (resultado.affectedRows === 0) {
      throw new NotFoundException('Participante não encontrado');
    }
  }

  async remover(projetoId: number, usuarioId: number) {
    const resultado = await this.dataSource.query(
      `DELETE FROM participacoes_projeto
       WHERE projeto_id = ? AND usuario_id = ?`,
      [projetoId, usuarioId],
    );

    if (resultado.affectedRows === 0) {
      throw new NotFoundException('Participante não encontrado');
    }
  }
}
