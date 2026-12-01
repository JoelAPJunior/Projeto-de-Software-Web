import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Render,
  Redirect,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { UsuarioLogado } from '../auth/auth-session.store';

import { ProjetosService } from './projetos.service';
import { ProjetoDto } from './dto/projeto.dto';

interface RequestComUsuario extends Request {
  usuarioLogado: UsuarioLogado;
}

@Controller('projetos')
export class ProjetosController {
  constructor(private projetosService: ProjetosService) {}

  @Get()
  @Render('projetos/listar')
  async listar(@Req() requisicao: RequestComUsuario) {
    const projetos = await this.projetosService.listar(
      requisicao.usuarioLogado.id,
    );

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
  async criar(@Body() dados: ProjetoDto) {
    await this.projetosService.criar(dados);
  }

  @Get(':id/editar')
  @Render('projetos/editar')
  async editar(@Param('id', ParseIntPipe) id: number) {
    const projeto = await this.projetosService.buscarPorId(id);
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
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: ProjetoDto,
  ) {
    await this.projetosService.atualizar(id, dados);
  }

  @Post(':id/excluir')
  @Redirect('/projetos')
  async excluir(@Param('id', ParseIntPipe) id: number) {
    await this.projetosService.excluir(id);
  }
}
