import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router'; // RouterLink ajuda no botão de "Voltar"

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink], // Avisando que vamos usar Formulários e Links
  templateUrl: './register.html'
})
export class Register {
  // O cadastro precisa de 3 dados:
  name = '';
  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  fazerCadastro() {
    // Monta o pacote de dados
    const dados = { name: this.name, email: this.email, password: this.password };

    // Envia pro backend
    this.auth.register(dados).subscribe({
      next: () => {
        alert('Conta criada com sucesso! Faça login para entrar.');
        this.router.navigate(['/login']); // Manda o usuário de volta pra tela de login
      },
      error: (erro) => {
        console.error(erro);
        alert('Erro ao criar conta. Verifique se o e-mail já existe.');
      }
    });
  }
}
