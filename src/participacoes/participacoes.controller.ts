import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Render,
  Redirect,
} from '@nestjs/common';
import { ParticipacoesService } from './participacoes.service';
import { AdicionarParticipanteDto } from './dto/adicionar-participante.dto';
import { AlterarPapelDto } from './dto/alterar-papel.dto';

@Controller('projetos/:projetoId/participantes')
export class ParticipacoesController {
  constructor(private participacoesService: ParticipacoesService) {}

  @Get()
  @Render('projetos/participantes')
  async listar(@Param('projetoId', ParseIntPipe) projetoId: number) {
    const dados = await this.participacoesService.listarPorProjeto(projetoId);

    return {
      titulo: 'Participantes do Projeto',
      ...dados,
    };
  }

  @Post('adicionar')
  @Redirect()
  async adicionar(
    @Param('projetoId', ParseIntPipe) projetoId: number,
    @Body() dados: AdicionarParticipanteDto,
  ) {
    await this.participacoesService.adicionar(projetoId, dados);
    return { url: `/projetos/${projetoId}/participantes` };
  }

  @Post(':usuarioId/papel')
  @Redirect()
  async alterarPapel(
    @Param('projetoId', ParseIntPipe) projetoId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
    @Body() dados: AlterarPapelDto,
  ) {
    await this.participacoesService.alterarPapel(
      projetoId, usuarioId, dados.papel,
    );
    return { url: `/projetos/${projetoId}/participantes` };
  }

  @Post(':usuarioId/remover')
  @Redirect()
  async remover(
    @Param('projetoId', ParseIntPipe) projetoId: number,
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
  ) {
    await this.participacoesService.remover(projetoId, usuarioId);
    return { url: `/projetos/${projetoId}/participantes` };
  }
}
