import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module';
import { ParticipacoesController } from '../../participacoes/participacoes.controller';
import { ParticipacoesService } from '../../participacoes/participacoes.service';

@Module({
  imports: [DatabaseModule],
  controllers: [ParticipacoesController],
  providers: [ParticipacoesService],
})
export class ParticipacoesModule {}
