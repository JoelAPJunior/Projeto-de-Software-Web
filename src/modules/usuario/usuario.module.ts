import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../config/database/database.module';
import { UsuariosController } from '../../usuarios/usuarios.controller';
import { UsuariosService } from '../../usuarios/usuarios.service';

@Module({
  imports: [DatabaseModule],
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
