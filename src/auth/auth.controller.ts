import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Query,
  Redirect,
  Render,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { UsuariosService } from '../usuarios/usuarios.service';
import { CriarUsuarioDto } from '../usuarios/dto/criar-usuario.dto';
import { LoginDto } from './dto/login.dto';
import { AuthSessionStore } from './auth-session.store';

@Controller('auth')
export class AuthController {
  constructor(
    private usuariosService: UsuariosService,
    private sessoes: AuthSessionStore,
  ) {}

  @Get('login')
  @Render('auth/login')
  login(@Query('erro') erro?: string) {
    return {
      titulo: 'Entrar',
      erro: erro === '1',
    };
  }

  @Post('login')
  @Redirect()
  async entrar(
    @Body() dados: LoginDto,
    @Res({ passthrough: true }) resposta: Response,
  ) {
    const usuario = await this.usuariosService.autenticar(
      dados.email,
      dados.senha,
    );

    if (!usuario) {
      return { url: '/auth/login?erro=1' };
    }

    const token = this.sessoes.criar(usuario);
    resposta.cookie(AuthSessionStore.COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: AuthSessionStore.DURACAO_MS,
      path: '/',
    });

    return { url: '/' };
  }

  @Get('registrar')
  @Render('auth/registrar')
  registrar(@Query('erro') erro?: string) {
    return {
      titulo: 'Criar conta',
      erro: erro === '1',
    };
  }

  @Post('registrar')
  @Redirect()
  async criarConta(
    @Body() dados: CriarUsuarioDto,
    @Res({ passthrough: true }) resposta: Response,
  ) {
    try {
      await this.usuariosService.criar(dados);
    } catch (erro) {
      if (erro instanceof BadRequestException) {
        return { url: '/auth/registrar?erro=1' };
      }

      throw erro;
    }

    const usuario = await this.usuariosService.autenticar(
      dados.email,
      dados.senha,
    );

    if (!usuario) {
      return { url: '/auth/login?erro=1' };
    }

    const token = this.sessoes.criar(usuario);
    resposta.cookie(AuthSessionStore.COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: AuthSessionStore.DURACAO_MS,
      path: '/',
    });

    return { url: '/' };
  }

  @Post('sair')
  @Redirect('/auth/login')
  sair(@Res({ passthrough: true }) resposta: Response) {
    const token = this.lerCookie(resposta.req.headers.cookie);
    this.sessoes.encerrar(token);
    resposta.clearCookie(AuthSessionStore.COOKIE_NAME, { path: '/' });
  }

  private lerCookie(cabecalho?: string) {
    const prefixo = `${AuthSessionStore.COOKIE_NAME}=`;
    const cookie = cabecalho
      ?.split(';')
      .map((parte) => parte.trim())
      .find((parte) => parte.startsWith(prefixo));

    return cookie?.slice(prefixo.length);
  }
}
