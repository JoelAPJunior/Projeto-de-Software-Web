import { Module } from '@nestjs/common';
import { DatabaseModule } from '../config/database/database.module';
import { ProjetosController } from './projetos.controller';
import { ProjetosService } from './projetos.service';

@Module({
  imports: [DatabaseModule],
  controllers: [ProjetosController],
  providers: [ProjetosService],
})
export class ProjetosModule {}