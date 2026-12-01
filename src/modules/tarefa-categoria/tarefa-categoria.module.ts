import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module';
import { TarefaCategoriaService } from './tarefa-categoria.service';

@Module({
  imports: [DatabaseModule],
  providers: [TarefaCategoriaService],
  exports: [TarefaCategoriaService],
})
export class TarefaCategoriasModule {}
