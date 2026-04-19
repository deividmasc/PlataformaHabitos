import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router'; // <-- 1. RouterLink adicionado aqui!

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink], // <-- 2. RouterLink ativado aqui!
  templateUrl: './login.html'
})
export class Login {
  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  fazerLogin() {
    const dados = { email: this.email, password: this.password };

    this.auth.login(dados).subscribe({
      next: (resposta: any) => {
        localStorage.setItem('token', resposta.access_token);
        this.router.navigate(['/dashboard']);
      },
      error: (erro) => {
        alert('Ops! E-mail ou senha incorretos.');
      }
    });
  }
}
