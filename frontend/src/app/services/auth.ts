import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = 'http://localhost:3000/auth';

  constructor(private http: HttpClient) { }

  // Função do Login
  login(dados: any) {
    return this.http.post(`${this.apiUrl}/login`, dados);
  }

  // NOVA: Função do Cadastro
  register(dados: any) {
    return this.http.post(`${this.apiUrl}/register`, dados);
  }
}
