import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth') // Isso significa que a URL base é /auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') // URL completa: /auth/register
  register(@Body() body: any) {
    // Pega o "corpo" (body) da requisição (nome, email, senha) e manda pro serviço
    return this.authService.register(body);
  }

  @Post('login') // URL completa: /auth/login
  login(@Body() body: any) {
    return this.authService.login(body);
  }
}