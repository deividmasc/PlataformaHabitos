import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../prisma/prisma.module'; // Importando a sala do banco

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: 'minha_chave_super_secreta_123', // A senha que assina o crachá
      signOptions: { expiresIn: '1d' }, // O crachá vale por 1 dia
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}