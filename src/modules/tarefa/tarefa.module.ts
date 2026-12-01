import { Module } from '@nestjs/common';
import { ComentariosModule } from '../comentario/comentario.module';
import { TarefaCategoriasModule } from '../tarefa-categoria/tarefa-categoria.module';
import { DatabaseModule } from '../../config/database/database.module';
import { TarefasController } from '../../tarefas/tarefas.controller';
import { TarefasService } from '../../tarefas/tarefas.service';

@Module({
  imports: [DatabaseModule, ComentariosModule, TarefaCategoriasModule],
  controllers: [TarefasController],
  providers: [TarefasService],
})
export class TarefasModule {}
