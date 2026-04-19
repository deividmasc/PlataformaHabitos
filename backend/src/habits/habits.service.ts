import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // Importando nosso Banco de Dados

@Injectable()
export class HabitsService {
  // Injetando o Prisma para podermos usá-lo nas funções
  constructor(private prisma: PrismaService) {}

  // 1. Criar um novo hábito
  async create(userId: string, name: string, description?: string) {
    return this.prisma.habit.create({
      data: {
        name: name,
        description: description,
        userId: userId, // Relaciona o hábito com quem criou
      },
    });
  }

  // 2. Listar todos os hábitos de UM usuário específico
  async findAllByUser(userId: string) {
    return this.prisma.habit.findMany({
      where: { userId: userId },
      include: { logs: true }, // Traz também o histórico de quando foi feito
    });
  }

  // 3. Marcar um hábito como feito no dia de hoje (Check-in)
  async checkIn(habitId: string, userId: string) {
    // Primeiro, verifica se o hábito existe e pertence a este usuário
    const habit = await this.prisma.habit.findFirst({
      where: { id: habitId, userId: userId }
    });

    if (!habit) {
      throw new NotFoundException('Hábito não encontrado ou não pertence a você.');
    }

    // Se existir, cria um "Log" registrando o momento exato
    return this.prisma.habitLog.create({
      data: {
        habitId: habitId,
      },
    });
  }

  // 4. Apagar um hábito
  async remove(habitId: string, userId: string) {
    // Primeiro deleta todos os históricos (logs) desse hábito para não dar erro
    await this.prisma.habitLog.deleteMany({
      where: { habitId: habitId }
    });

    // Depois deleta o hábito em si
    return this.prisma.habit.deleteMany({
      where: { id: habitId, userId: userId }
    });
  }
}