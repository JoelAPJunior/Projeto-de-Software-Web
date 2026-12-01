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
import { UsuariosService } from './usuarios.service';
import { CriarUsuarioDto } from './dto/criar-usuario.dto';
import { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto';
import { UsuarioLogado } from '../auth/auth-session.store';

interface RequestComUsuario extends Request {
  usuarioLogado: UsuarioLogado;
}

@Controller('usuarios')
export class UsuariosController {
  constructor(private usuariosService: UsuariosService) {}

  @Get()
  @Render('usuarios/listar')
  async listar() {
    const usuarios = await this.usuariosService.listar();

    return {
      titulo: 'Gerenciar Usuários',
      usuarios,
    };
  }

  @Get('novo')
  @Render('usuarios/novo')
  novo() {
    return { titulo: 'Novo Usuário' };
  }

  @Post('criar')
  @Redirect('/usuarios')
  async criar(@Body() dados: CriarUsuarioDto) {
    await this.usuariosService.criar(dados);
  }

  @Get(':id/editar')
  @Render('usuarios/editar')
  async editar(@Param('id', ParseIntPipe) id: number) {
    const usuario = await this.usuariosService.buscarPorId(id);

    return {
      titulo: 'Editar Usuário',
      usuario,
    };
  }

  @Post(':id/editar')
  @Redirect()
  async atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: AtualizarUsuarioDto,
    @Req() requisicao: RequestComUsuario,
  ) {
    await this.usuariosService.atualizar(id, dados);
    return {
      url: requisicao.usuarioLogado.eh_admin ? '/usuarios' : '/',
    };
  }

  @Post(':id/excluir')
  @Redirect('/usuarios')
  async excluir(@Param('id', ParseIntPipe) id: number) {
    await this.usuariosService.excluir(id);
  }
}
