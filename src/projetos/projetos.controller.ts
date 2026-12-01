import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Render,
  Redirect,
} from '@nestjs/common';

import { ProjetosService } from './projetos.service';

@Controller('projetos')
export class ProjetosController {
  constructor(private projetosService: ProjetosService) {}

  @Get()
  @Render('projetos/listar')
  async listar() {
    const projetos = await this.projetosService.listar();

    return {
      titulo: 'Gerenciar Projetos',
      projetos,
    };
  }

  @Get('novo')
  @Render('projetos/novo')
  async novo() {
    const usuarios = await this.projetosService.listarUsuarios();

    return {
      titulo: 'Novo Projeto',
      usuarios,
    };
  }

  @Post('criar')
  @Redirect('/projetos')
  async criar(@Body() dados: any) {
    await this.projetosService.criar(dados);
  }

  @Get(':id/editar')
  @Render('projetos/editar')
  async editar(@Param('id') id: string) {
    const projeto = await this.projetosService.buscarPorId(Number(id));
    const usuarios = await this.projetosService.listarUsuarios();

    return {
      titulo: 'Editar Projeto',
      projeto,
      usuarios,
    };
  }

  @Post(':id/editar')
  @Redirect('/projetos')
  async atualizar(
    @Param('id') id: string,
    @Body() dados: any,
  ) {
    await this.projetosService.atualizar(Number(id), dados);
  }

  @Post(':id/excluir')
  @Redirect('/projetos')
  async excluir(@Param('id') id: string) {
    await this.projetosService.excluir(Number(id));
  }
}