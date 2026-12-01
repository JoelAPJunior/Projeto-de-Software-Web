import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module';
import { CategoriasController } from '../../categorias/categorias.controller';
import { CategoriasService } from '../../categorias/categorias.service';

@Module({
  imports: [DatabaseModule],
  controllers: [CategoriasController],
  providers: [CategoriasService],
})
export class CategoriasModule {}
