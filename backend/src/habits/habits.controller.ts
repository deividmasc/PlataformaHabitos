import { Controller, Get, Post, Body, Param, Delete, Request, UseGuards } from '@nestjs/common';
import { HabitsService } from './habits.service';

// Este @UseGuards significa que NINGUÉM acessa essas rotas sem o Token de Login!
// Como nós ainda não configuramos a segurança avançada no backend, 
// vamos fingir temporariamente que o ID do usuário vem no corpo da requisição.
// ATENÇÃO: Em um sistema de produção, o ID vem do Token JWT com segurança.

@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  // ROTA: POST http://localhost:3000/habits
  @Post()
  create(@Body() body: { userId: string, name: string, description: string }) {
    return this.habitsService.create(body.userId, body.name, body.description);
  }

  // ROTA: GET http://localhost:3000/habits/user/:userId
  @Get('user/:userId')
  findAllByUser(@Param('userId') userId: string) {
    return this.habitsService.findAllByUser(userId);
  }

  // ROTA: POST http://localhost:3000/habits/:id/check
  @Post(':id/check')
  checkIn(@Param('id') habitId: string, @Body() body: { userId: string }) {
    return this.habitsService.checkIn(habitId, body.userId);
  }

  // ROTA: DELETE http://localhost:3000/habits/:id
  @Delete(':id')
  remove(@Param('id') habitId: string, @Body() body: { userId: string }) {
    return this.habitsService.remove(habitId, body.userId);
  }
}