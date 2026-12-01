import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Render,
  Redirect,
} from '@nestjs/common';

import { CategoriasService } from './categorias.service';

@Controller('categorias')
export class CategoriasController {
  constructor(private categoriasService: CategoriasService) {}

  @Get()
  @Render('categorias/listar')
  async listar() {
    const categorias = await this.categoriasService.listar();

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
  async criar(@Body() dados: any) {
    await this.categoriasService.criar(dados);
  }

  @Get(':id/editar')
  @Render('categorias/editar')
  async editar(@Param('id') id: string) {
    const categoria = await this.categoriasService.buscarPorId(Number(id));

    return {
      titulo: 'Editar Categoria',
      categoria,
    };
  }

  @Post(':id/editar')
  @Redirect('/categorias')
  async atualizar(
    @Param('id') id: string,
    @Body() dados: any,
  ) {
    await this.categoriasService.atualizar(Number(id), dados);
  }

  @Post(':id/excluir')
  @Redirect('/categorias')
  async excluir(@Param('id') id: string) {
    await this.categoriasService.excluir(Number(id));
  }
}