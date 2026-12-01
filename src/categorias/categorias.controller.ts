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

import { CategoriasService } from './categorias.service';
import { CriarCategoriaDto } from './dto/criar-categoria.dto';

interface RequestComUsuario extends Request {
  usuarioLogado: UsuarioLogado;
}

@Controller('categorias')
export class CategoriasController {
  constructor(private categoriasService: CategoriasService) {}

  @Get()
  @Render('categorias/listar')
  async listar(@Req() requisicao: RequestComUsuario) {
    const categorias = await this.categoriasService.listar(
      requisicao.usuarioLogado.id,
    );

    return {
      titulo: 'Gerenciar Categorias',
      categorias,
    };
  }

  @Get('nova')
  @Render('categorias/nova')
  nova() {
    return {
      titulo: 'Nova Categoria',
    };
  }

  @Post('criar')
  @Redirect('/categorias')
  async criar(@Body() dados: CriarCategoriaDto) {
    await this.categoriasService.criar(dados);
  }

  @Get(':id/editar')
  @Render('categorias/editar')
  async editar(@Param('id', ParseIntPipe) id: number) {
    const categoria = await this.categoriasService.buscarPorId(id);

    return {
      titulo: 'Editar Categoria',
      categoria,
    };
  }

  @Post(':id/editar')
  @Redirect('/categorias')
  async atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: CriarCategoriaDto,
  ) {
    await this.categoriasService.atualizar(id, dados);
  }

  @Post(':id/excluir')
  @Redirect('/categorias')
  async excluir(@Param('id', ParseIntPipe) id: number) {
    await this.categoriasService.excluir(id);
  }
}
