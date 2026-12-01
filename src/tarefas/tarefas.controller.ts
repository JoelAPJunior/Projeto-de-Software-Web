
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Req,
  Render,
  Redirect,
} from '@nestjs/common';
import { ComentariosService } from '../comentarios/comentarios.service';
import { TarefasService } from './tarefas.service';
import { TarefaDto } from './dto/tarefa.dto';
import type { Request } from 'express';
import { UsuarioLogado } from '../auth/auth-session.store';

interface RequestComUsuario extends Request {
  usuarioLogado: UsuarioLogado;
}

@Controller('tarefas')
export class TarefasController {
  constructor(
  private tarefasService: TarefasService,
  private comentariosService: ComentariosService,
) {}

@Get()
@Render('tarefas/listar')
async listar(@Req() requisicao: RequestComUsuario) {
  const tarefas = await this.tarefasService.listar(
    requisicao.usuarioLogado.id,
  );

  return {
    titulo: 'Gerenciar Tarefas',
    tarefas,
  };
}
@Get('nova')
@Render('tarefas/nova')
async nova() {
  const projetos = await this.tarefasService.listarProjetos();
  const usuarios = await this.tarefasService.listarUsuarios();
  const categorias = await this.tarefasService.listarCategorias();

  return {
    titulo: 'Nova Tarefa',
    projetos,
    usuarios,
    categorias,

  };
}

  @Post('criar')
  @Redirect('/tarefas')
  async criar(@Body() dados: TarefaDto) {
    await this.tarefasService.criar(dados);
  }

@Get(':id/editar')
@Render('tarefas/editar')
async editar(@Param('id', ParseIntPipe) id: number) {
  const tarefa = await this.tarefasService.buscarPorId(id);

  const projetos = await this.tarefasService.listarProjetos();
  const usuarios = await this.tarefasService.listarUsuarios();
  const categorias = await this.tarefasService.listarCategorias();

  const categoriasSelecionadas =
    await this.tarefasService.buscarCategoriasDaTarefa(id);

  const comentarios =
    await this.comentariosService.listarPorTarefa(id);

  return {
    titulo: 'Editar Tarefa',
    tarefa,
    projetos,
    usuarios,
    categorias,
    categoriasSelecionadas,
    comentarios,
  };
}
  @Post(':id/editar')
  @Redirect('/tarefas')
  async atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: TarefaDto,
  ) {
    await this.tarefasService.atualizar(id, dados);
  }

  @Post(':id/excluir')
  @Redirect('/tarefas')
  async excluir(@Param('id', ParseIntPipe) id: number) {
    await this.tarefasService.excluir(id);
  }
}
