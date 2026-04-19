import { Module } from '@nestjs/common';
import { HabitsService } from './habits.service';
import { HabitsController } from './habits.controller';
import { PrismaService } from '../prisma/prisma.service'; // Importamos o Prisma aqui

@Module({
  controllers: [HabitsController],
  providers: [HabitsService, PrismaService], // Avisamos o NestJS para fornecer o Prisma
})
export class HabitsModule {}