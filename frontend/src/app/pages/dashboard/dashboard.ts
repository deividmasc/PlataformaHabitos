import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Habits } from '../../services/habits';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {
  userId: string = '';
  habitsList: any[] = [];

  newHabitName = '';
  newHabitDesc = '';

  totalHabitos = 0;
  habitosFeitosNaData = 0;
  progressoPercentual = 0;

  mensagemIA: string = 'Analisando seus padrões de hábitos...';

  // ===== A MÁQUINA DO TEMPO =====
  // 'hoje' é fixo (para sabermos se estamos no passado)
  hoje: string = new Date().toISOString().split('T')[0];
  // 'dataSelecionada' é o que o usuário escolheu no calendário (começa no dia de hoje)
  dataSelecionada: string = this.hoje;

  constructor(
    private router: Router,
    private habitsService: Habits,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.extrairUsuarioDoToken();
    this.carregarHabitos();
  }

  extrairUsuarioDoToken() {
    const token = localStorage.getItem('token');
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.userId = payload.sub || payload.id || payload._id || payload.userId;
    }
  }

  carregarHabitos() {
    this.habitsService.getHabits(this.userId).subscribe({
      next: (dados: any) => {
        this.habitsList = dados;
        this.atualizarMetricas();
        this.gerarInsightIA();
        this.cdr.detectChanges();
      },
      error: (erro) => console.error('Erro ao buscar hábitos', erro)
    });
  }

  // Agora esta função recalcula TUDO baseada na data do calendário!
  atualizarMetricas() {
    this.totalHabitos = this.habitsList.length;
    this.habitosFeitosNaData = 0;

    this.habitsList.forEach(habit => {
      // Procura nos logs se existe algum check-in na DATA SELECIONADA
      const feitoNesseDia = habit.logs && habit.logs.some((log: any) => log.date.startsWith(this.dataSelecionada));

      habit.concluidoNaData = feitoNesseDia; // Marca a etiqueta invisível

      if (feitoNesseDia) {
        this.habitosFeitosNaData++;
      }
    });

    if (this.totalHabitos > 0) {
      this.progressoPercentual = Math.round((this.habitosFeitosNaData / this.totalHabitos) * 100);
    } else {
      this.progressoPercentual = 0;
    }

    // Toca o apito caso a gente tenha apenas mudado o calendário
    this.cdr.detectChanges();
  }

  adicionarHabito() {
    if (!this.newHabitName) return;

    const name = this.newHabitName;
    const desc = this.newHabitDesc;

    this.newHabitName = '';
    this.newHabitDesc = '';

    this.habitsService.createHabit(this.userId, name, desc).subscribe({
      next: (novoHabito: any) => {
        novoHabito.logs = [];
        this.habitsList = [...this.habitsList, novoHabito];

        this.atualizarMetricas();
        this.gerarInsightIA();
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao adicionar', erro);
        alert('Falha ao adicionar. Tente novamente.');
      }
    });
  }

  fazerCheckin(habitId: string) {
    // Bloqueia tentativas de hackear o check-in no passado
    if (this.dataSelecionada !== this.hoje) {
      alert("Você não pode fazer check-in no passado!");
      return;
    }

    this.habitsService.checkIn(habitId, this.userId).subscribe({
      next: () => {
        this.carregarHabitos();
      }
    });
  }

  excluir(habitId: string) {
    if(confirm('Tem certeza que deseja excluir este hábito?')) {
      this.habitsList = this.habitsList.filter(habit => habit.id !== habitId);
      this.atualizarMetricas();
      this.gerarInsightIA();
      this.cdr.detectChanges();

      this.habitsService.deleteHabit(habitId, this.userId).subscribe({
        error: (erro) => {
          console.error('Erro ao excluir no banco', erro);
          this.carregarHabitos();
        }
      });
    }
  }

  sair() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  gerarInsightIA() {
    if (this.habitsList.length === 0) {
      this.mensagemIA = "🤖 Crie alguns hábitos para eu poder analisar seu padrão de comportamento!";
      return;
    }

    let totalCheckins = 0;
    const contagemDias = [0, 0, 0, 0, 0, 0, 0];

    this.habitsList.forEach(habit => {
      if (habit.logs && habit.logs.length > 0) {
        totalCheckins += habit.logs.length;

        habit.logs.forEach((log: any) => {
          const dataLog = new Date(log.date);
          const diaDaSemana = dataLog.getDay();
          contagemDias[diaDaSemana]++;
        });
      }
    });

    if (totalCheckins === 0) {
      this.mensagemIA = "🤖 Faça seu primeiro check-in para eu começar a aprender sobre o seu ritmo!";
      return;
    }

    let maiorNumero = -1;
    let melhorDiaIndex = 0;

    contagemDias.forEach((quantidade, index) => {
      if (quantidade > maiorNumero) {
        maiorNumero = quantidade;
        melhorDiaIndex = index;
      }
    });

    const nomesDosDias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const melhorDiaNome = nomesDosDias[melhorDiaIndex];

    this.mensagemIA = `🧠 Insight da IA: Analisei seus dados e notei que você é incrivelmente produtivo(a) de ${melhorDiaNome}! Você tem a maior taxa de sucesso nesse dia. Mantenha o ritmo!`;
  }
}
