
import { Controller, Get, Render, Req } from '@nestjs/common';
import { Request } from 'express';
import { AppService } from './app.service';
import { UsuarioLogado } from './auth/auth-session.store';

interface RequestComUsuario extends Request {
  usuarioLogado: UsuarioLogado;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('inicial')
  async getInicial(@Req() requisicao: RequestComUsuario): Promise<object> {
    const { tarefas, resumo } = await this.appService.listarPainel(
      requisicao.usuarioLogado.id,
    );

    return {
      titulo: 'EASY TASKS',
      mensagem: this.appService.getMensagem(),
      usuarioLogado: requisicao.usuarioLogado,
      tarefas,
      resumo,
    };
  }
}
