import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module';
import { ComentariosController } from '../../comentarios/comentarios.controller';
import { ComentariosService } from '../../comentarios/comentarios.service';

@Module({
  imports: [DatabaseModule],
  controllers: [ComentariosController],
  providers: [ComentariosService],
  exports: [ComentariosService],
})
export class ComentariosModule {}
