# 🚀 Plataforma Hábitos IA

Uma plataforma Full Stack desenvolvida para gestão inteligente de hábitos diários, com direito a check-ins no calendário, painel de progresso visual e insights gerados por um algoritmo de comportamento (IA Simples).

## 💻 Tecnologias Utilizadas

Este projeto foi construído do zero utilizando as tecnologias mais modernas do mercado:

**Frontend:**
* Angular (com Standalone Components)
* TailwindCSS (Estilização responsiva e moderna)
* TypeScript

**Backend:**
* NestJS (Arquitetura modular e injeção de dependências)
* Prisma ORM (Comunicação com o banco de dados)
* MongoDB Atlas (Banco de dados NoSQL na nuvem)
* JWT (Autenticação e segurança)

## ✨ Funcionalidades

* **Autenticação Segura:** Criação de conta e Login utilizando Tokens JWT.
* **Segurança de Rotas:** Guards no Angular para impedir o acesso de usuários não logados.
* **CRUD Completo:** Criação, listagem e exclusão de hábitos.
* **Check-in de Hábitos:** Registro diário de execução dos hábitos.
* **Máquina do Tempo (Filtro por Data):** Possibilidade de navegar no calendário para ver o desempenho em dias passados.
* **Barra de Progresso Dinâmica:** Cálculo em tempo real da porcentagem de conclusão diária.
* **Insights (IA):** Algoritmo que varre o histórico do usuário no banco de dados para determinar o melhor dia de produtividade e emitir mensagens de incentivo personalizadas.

## 🛠️ Como rodar o projeto localmente

### 1. Clone o repositório
\`\`\`bash
git clone https://github.com/SEU-USUARIO/plataforma-habitos.git
\`\`\`

### 2. Configure o Backend
Entre na pasta do backend, instale as dependências e configure o banco de dados:
\`\`\`bash
cd backend
npm install
\`\`\`
*Crie um arquivo `.env` na pasta do backend e adicione a URL do seu MongoDB:*
\`\`\`env
DATABASE_URL="sua_string_de_conexao_do_mongodb_aqui"
\`\`\`
*Envie as tabelas para o banco e rode o servidor:*
\`\`\`bash
npx prisma db push
npm run start:dev
\`\`\`

### 3. Configure o Frontend
Em outro terminal, entre na pasta do frontend, instale as dependências e rode a aplicação:
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`
Acesse no seu navegador: `http://localhost:4200`

---
Desenvolvido com dedicação por Deivid M. ☕