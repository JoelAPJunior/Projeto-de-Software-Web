
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './config/database/database.module';
import { TarefasModule } from './tarefas/tarefas.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjetosModule } from './projetos/projetos.module';
import { CategoriasModule } from './categorias/categorias.module';
import { ComentariosModule } from './comentarios/comentarios.module';
import { ParticipacoesModule } from './participacoes/participacoes.module';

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
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
