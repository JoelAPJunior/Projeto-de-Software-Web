import {
  Controller,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Redirect,
} from '@nestjs/common';

import { ComentariosService } from './comentarios.service';

@Controller('comentarios')
export class ComentariosController {
  constructor(private comentariosService: ComentariosService) {}

  @Post('tarefas/:tarefaId/criar')
  @Redirect()
  async criar(
    @Param('tarefaId', ParseIntPipe) tarefaId: number,
    @Body() dados: any,
  ) {
    await this.comentariosService.criar({
      texto: dados.texto,
      tarefa_id: tarefaId,
      usuario_id: dados.usuario_id,
    });

    return {
      url: `/tarefas/${tarefaId}/editar`,
    };
  }

  @Post(':id/excluir/:tarefaId')
  @Redirect()
  async excluir(
    @Param('id', ParseIntPipe) id: number,
    @Param('tarefaId', ParseIntPipe) tarefaId: number,
  ) {
    await this.comentariosService.excluir(id);

    return {
      url: `/tarefas/${tarefaId}/editar`,
    };
  }
}