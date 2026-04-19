import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Habits {
  private apiUrl = 'http://localhost:3000/habits';

  constructor(private http: HttpClient) { }

  // 1. Busca todos os hábitos do usuário
  getHabits(userId: string) {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }

  // 2. Cria um hábito novo
  createHabit(userId: string, name: string, description: string) {
    return this.http.post(this.apiUrl, { userId, name, description });
  }

  // 3. Marca o hábito como feito (Check-in)
  checkIn(habitId: string, userId: string) {
    return this.http.post(`${this.apiUrl}/${habitId}/check`, { userId });
  }

  // 4. Exclui um hábito
  deleteHabit(habitId: string, userId: string) {
    // Para enviar dados no "body" de um DELETE, o Angular pede esse formato específico:
    return this.http.delete(`${this.apiUrl}/${habitId}`, { body: { userId } });
  }
}
