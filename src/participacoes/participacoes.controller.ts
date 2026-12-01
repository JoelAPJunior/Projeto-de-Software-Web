import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Render,
  Redirect,
} from '@nestjs/common';
import { ParticipacoesService } from './participacoes.service';

@Controller('projetos/:projetoId/participantes')
export class ParticipacoesController {
  constructor(private participacoesService: ParticipacoesService) {}

  @Get()
  @Render('projetos/participantes')
  async listar(@Param('projetoId') projetoId: string) {
    const dados = await this.participacoesService.listarPorProjeto(Number(projetoId));

    return {
      titulo: 'Participantes do Projeto',
      ...dados,
    };
  }

  @Post('adicionar')
  @Redirect()
  async adicionar(
    @Param('projetoId') projetoId: string,
    @Body() dados: any,
  ) {
    await this.participacoesService.adicionar(Number(projetoId), dados);
    return { url: `/projetos/${projetoId}/participantes` };
  }

  @Post(':usuarioId/papel')
  @Redirect()
  async alterarPapel(
    @Param('projetoId') projetoId: string,
    @Param('usuarioId') usuarioId: string,
    @Body('papel') papel: string,
  ) {
    await this.participacoesService.alterarPapel(
      Number(projetoId), Number(usuarioId), papel,
    );
    return { url: `/projetos/${projetoId}/participantes` };
  }

  @Post(':usuarioId/remover')
  @Redirect()
  async remover(
    @Param('projetoId') projetoId: string,
    @Param('usuarioId') usuarioId: string,
  ) {
    await this.participacoesService.remover(Number(projetoId), Number(usuarioId));
    return { url: `/projetos/${projetoId}/participantes` };
  }
}
