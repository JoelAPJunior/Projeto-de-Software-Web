
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import expressEjsLayouts from 'express-ejs-layouts';
import { AppModule } from './app.module';
import { AuthSessionStore } from './auth/auth-session.store';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const sessoes = app.get(AuthSessionStore);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use((requisicao, resposta, proximo) => {
    const caminhosPublicos = ['/auth/login', '/auth/registrar'];
    const assetPublico = requisicao.path.startsWith('/css/');

    if (caminhosPublicos.includes(requisicao.path) || assetPublico) {
      return proximo();
    }

    const prefixo = `${AuthSessionStore.COOKIE_NAME}=`;
    const cookie = requisicao.headers.cookie
      ?.split(';')
      .map((parte) => parte.trim())
      .find((parte) => parte.startsWith(prefixo));
    const token = cookie?.slice(prefixo.length);
    const usuario = sessoes.buscar(token);

    if (!usuario) {
      return resposta.redirect('/auth/login');
    }

    if (requisicao.path === '/usuarios' || requisicao.path.startsWith('/usuarios/')) {
      const edicaoDePerfil = requisicao.path.match(/^\/usuarios\/(\d+)\/editar$/);
      const podeEditarProprioPerfil =
        edicaoDePerfil &&
        Number(edicaoDePerfil[1]) === usuario.id &&
        ['GET', 'POST'].includes(requisicao.method);

      if (!usuario.eh_admin && !podeEditarProprioPerfil) {
        return resposta.status(403).send('Acesso permitido apenas ao administrador.');
      }
    }

    (requisicao as typeof requisicao & { usuarioLogado: typeof usuario }).usuarioLogado = usuario;
    resposta.locals.usuarioLogado = usuario;
    return proximo();
  });

  app.useStaticAssets(join(process.cwd(), 'public'));

  app.setBaseViewsDir(join(process.cwd(), 'views'));
  app.setViewEngine('ejs');

  app.use(expressEjsLayouts);
  app.set('layout', 'layouts/main');

  const port = process.env.PORT ?? 3000;

  await app.listen(port, () => {
    console.log(`EASY TASKS rodando em http://localhost:${port}`);
  });
}

bootstrap();
