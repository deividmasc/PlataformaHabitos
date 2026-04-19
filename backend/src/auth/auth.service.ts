import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // Injetando nossas ferramentas aqui dentro
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  // --- FUNÇÃO DE CADASTRO ---
  async register(data: any) {
    // 1. Verifica se o e-mail já existe no banco
    const userExists = await this.prisma.user.findUnique({
      where: { email: data.email }
    });

    if (userExists) {
      throw new BadRequestException('Este e-mail já está em uso.');
    }

    // 2. Embaralha a senha (o número 10 é o nível de complexidade do embaralhamento)
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 3. Salva o usuário no banco de dados com a senha protegida
    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      }
    });

    return { message: 'Usuário criado com sucesso!' };
  }

  // --- FUNÇÃO DE LOGIN ---
  async login(data: any) {
    // 1. Procura o usuário pelo e-mail
    const user = await this.prisma.user.findUnique({
      where: { email: data.email }
    });

    if (!user) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    // 2. Compara a senha digitada com a senha embaralhada do banco
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    // 3. Cria o crachá (Token JWT) guardando o ID e o E-mail dentro dele
    const payload = { userId: user.id, email: user.email };
    const token = this.jwtService.sign(payload);

    return { access_token: token }; // Devolve o crachá para o usuário
  }
}