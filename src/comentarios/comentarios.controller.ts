import {
  Controller,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Redirect,
} from '@nestjs/common';

import { ComentariosService } from './comentarios.service';
import { CriarComentarioDto } from './dto/criar-comentario.dto';

@Controller('comentarios')
export class ComentariosController {
  constructor(private comentariosService: ComentariosService) {}

  @Post('tarefas/:tarefaId/criar')
  @Redirect()
  async criar(
    @Param('tarefaId', ParseIntPipe) tarefaId: number,
    @Body() dados: CriarComentarioDto,
  ) {
    await this.comentariosService.criar(tarefaId, dados);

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
