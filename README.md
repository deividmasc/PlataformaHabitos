# Plataforma Hábitos

Aplicação full stack para gestão de hábitos diários, com check-ins no calendário, painel de progresso e insights automáticos a partir do histórico do usuário.

## 💻 Tecnologias

**Frontend:** Angular (Standalone Components), Tailwind CSS e TypeScript

**Backend:** NestJS, Prisma ORM, MongoDB Atlas e autenticação JWT

## ✨ Funcionalidades

- **Autenticação:** criação de conta e login com tokens JWT
- **Rotas protegidas:** guards no Angular bloqueiam o acesso sem login
- **Hábitos:** criação, listagem e exclusão
- **Check-in diário:** registro da execução de cada hábito
- **Filtro por data:** consulta do desempenho em dias anteriores
- **Barra de progresso:** porcentagem de conclusão do dia em tempo real
- **Insights automáticos:** identificação do dia mais produtivo e mensagens personalizadas

## 🚀 Como rodar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/deividmasc/PlataformaHabitos.git
cd PlataformaHabitos
```

### 2. Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend`:

```env
DATABASE_URL="sua_string_de_conexao_do_mongodb"
```

Sincronize o banco e inicie o servidor:

```bash
npx prisma db push
npm run start:dev
```

### 3. Frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200`.

---

Desenvolvido por Deivid Mascarello.
