
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './config/database/database.module';
import { TarefasModule } from './modules/tarefa/tarefa.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjetosModule } from './modules/projeto/projeto.module';
import { CategoriasModule } from './modules/categoria/categoria.module';
import { ComentariosModule } from './modules/comentario/comentario.module';
import { ParticipacoesModule } from './modules/participacao-projeto/participacao-projeto.module';
import { UsuariosModule } from './modules/usuario/usuario.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    TarefasModule,
    ProjetosModule,
    CategoriasModule,
    ComentariosModule,
    ParticipacoesModule,
    UsuariosModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
