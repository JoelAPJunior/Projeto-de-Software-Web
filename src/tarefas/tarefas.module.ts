

import { Module } from '@nestjs/common';
import { ComentariosModule } from '../comentarios/comentarios.module';
import { DatabaseModule } from '../config/database/database.module';
import { TarefasController } from './tarefas.controller';
import { TarefasService } from './tarefas.service';

@Module({
  imports: [DatabaseModule, ComentariosModule],
  controllers: [TarefasController],
  providers: [TarefasService],
})
export class TarefasModule {}
