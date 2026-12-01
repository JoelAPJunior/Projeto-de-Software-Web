import { Injectable } from '@nestjs/common';
import { randomBytes } from 'node:crypto';

export interface UsuarioLogado {
  id: number;
  nome: string;
  email: string;
  eh_admin: boolean;
}

interface Sessao {
  usuario: UsuarioLogado;
  expiraEm: number;
}

@Injectable()
export class AuthSessionStore {
  static readonly COOKIE_NAME = 'easy_tasks_session';
  static readonly DURACAO_MS = 8 * 60 * 60 * 1000;

  private sessoes = new Map<string, Sessao>();

  criar(usuario: UsuarioLogado) {
    const agora = Date.now();

    for (const [token, sessao] of this.sessoes.entries()) {
      if (sessao.expiraEm <= agora) {
        this.sessoes.delete(token);
      }
    }

    const token = randomBytes(32).toString('hex');
    this.sessoes.set(token, {
      usuario,
      expiraEm: agora + AuthSessionStore.DURACAO_MS,
    });

    return token;
  }

  buscar(token?: string) {
    if (!token) {
      return null;
    }

    const sessao = this.sessoes.get(token);

    if (!sessao || sessao.expiraEm <= Date.now()) {
      this.sessoes.delete(token);
      return null;
    }

    return sessao.usuario;
  }

  encerrar(token?: string) {
    if (token) {
      this.sessoes.delete(token);
    }
  }
}
