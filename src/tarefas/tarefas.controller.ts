
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Render,
  Redirect,
} from '@nestjs/common';
import { ComentariosService } from '../comentarios/comentarios.service';
import { TarefasService } from './tarefas.service';

@Controller('tarefas')
export class TarefasController {
  constructor(
  private tarefasService: TarefasService,
  private comentariosService: ComentariosService,
) {}

@Get()
@Render('tarefas/listar')
async listar() {
  const tarefas = await this.tarefasService.listar();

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
  async criar(@Body() dados: any) {
    await this.tarefasService.criar(dados);
  }

@Get(':id/editar')
@Render('tarefas/editar')
async editar(@Param('id') id: string) {
  const tarefa = await this.tarefasService.buscarPorId(Number(id));

  const projetos = await this.tarefasService.listarProjetos();
  const usuarios = await this.tarefasService.listarUsuarios();
  const categorias = await this.tarefasService.listarCategorias();

  const categoriasSelecionadas =
    await this.tarefasService.buscarCategoriasDaTarefa(Number(id));

  const comentarios =
    await this.comentariosService.listarPorTarefa(Number(id));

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
    @Param('id') id: string,
    @Body() dados: any,
  ) {
    await this.tarefasService.atualizar(Number(id), dados);
  }

  @Post(':id/excluir')
  @Redirect('/tarefas')
  async excluir(@Param('id') id: string) {
    await this.tarefasService.excluir(Number(id));
  }
}
