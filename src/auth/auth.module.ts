import { Module } from '@nestjs/common';
import { UsuariosModule } from '../modules/usuario/usuario.module';
import { AuthController } from './auth.controller';
import { AuthSessionStore } from './auth-session.store';

@Module({
  imports: [UsuariosModule],
  controllers: [AuthController],
  providers: [AuthSessionStore],
  exports: [AuthSessionStore],
})
export class AuthModule {}
