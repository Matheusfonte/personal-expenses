````md
# API de Despesas Pessoais

## Descrição do projeto

Este projeto é uma API REST desenvolvida em Node.js para gerenciamento de despesas pessoais.

A aplicação permite:

- cadastrar despesas
- listar despesas
- buscar despesas por ID
- atualizar despesas
- remover despesas

Os dados são armazenados em memória utilizando arrays, sem uso de banco de dados, conforme solicitado na atividade.

---

# Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript

---

# Estrutura do projeto

```bash
personal-expenses-api
│
├── src
│   ├── controller
│   │   └── expenseController.js
│   │
│   ├── model
│   │   └── expenseModel.js
│   │
│   ├── view
│   │   └── expenseView.js
│   │
│   └── app.js
│
├── package.json
└── README.md
````

---

# Como executar o projeto

## 1. Instalar as dependências

```bash
npm install
```

## 2. Executar o servidor

```bash
npm start
```

ou

```bash
npm run dev
```

---

# Servidor

O servidor será iniciado em:

```bash
http://localhost:3000
```

---

# Rotas da API

| Método | Rota       | Descrição               |
| ------ | ---------- | ----------------------- |
| GET    | /expenses  | Lista todas as despesas |
| GET    | /expenses/ | Busca despesa por ID    |
| POST   | /expenses  | Cria uma nova despesa   |
| PUT    | /expenses/ | Atualiza uma despesa    |
| DELETE | /expenses/ | Remove uma despesa      |

---

# Modelo de Dados

## Entidade Expense

| Campo       | Tipo   | Descrição            |
| ----------- | ------ | -------------------- |
| id          | string | Identificador único  |
| title       | string | Nome da despesa      |
| amount      | number | Valor da despesa     |
| category    | string | Categoria da despesa |
| date        | date   | Data da despesa      |
| description | string | Descrição da despesa |
| createdAt   | date   | Data de criação      |

---

# Modelo Entidade Relacionamento (MER)

```text
+------------------+
|     EXPENSE      |
+------------------+
| id (PK)          |
| title            |
| amount           |
| category         |
| date             |
| description      |
| createdAt        |
+------------------+
```

---

# Exemplo de objeto

```json
{
  "id": "exp_123",
  "title": "Supermercado",
  "amount": 150.50,
  "category": "Alimentação",
  "date": "2026-03-10",
  "description": "Compra semanal",
  "createdAt": "2026-03-11T12:00:00"
}
```

---

# Funcionalidades da API

## Criar despesa

Endpoint:

```http
POST /expenses
```

Exemplo de body:

```json
{
  "title": "Supermercado",
  "amount": 150.50,
  "category": "Alimentação",
  "date": "2026-03-10",
  "description": "Compra semanal"
}
```

---

## Listar despesas

Endpoint:

```http
GET /expenses
```

Exemplo:

```http
GET /expenses?category=Alimentação
```

---

## Buscar despesa por ID

Endpoint:

```http
GET /expenses/:id
```

---

## Atualizar despesa

Endpoint:

```http
PUT /expenses/:id
```

Exemplo:

```json
{
  "title": "Mercado",
  "amount": 200
}
```

---

## Remover despesa

Endpoint:

```http
DELETE /expenses/:id
```

---

# Regras de negócio

* O campo `title` é obrigatório
* O campo `amount` deve ser maior que zero
* O campo `date` não pode ser no futuro
* O ID é gerado automaticamente
* Caso a despesa não exista, a API retorna erro 404

---

# Exemplos de respostas da API

## Sucesso

```json
{
  "id": "exp_123",
  "title": "Supermercado",
  "amount": 150.50,
  "category": "Alimentação",
  "date": "2026-03-10",
  "description": "Compra semanal",
  "createdAt": "2026-03-11T12:00:00"
}
```

---

## Erro

```json
{
  "error": "Expense not found"
}
```

---

# Exemplo utilizando cURL

## Criar despesa

```bash
curl -X POST http://localhost:3000/expenses ^
-H "Content-Type: application/json" ^
-d "{\"title\":\"Mercado\",\"amount\":100,\"category\":\"Alimentação\",\"date\":\"2026-03-10\"}"
```

---

## Listar despesas

```bash
curl http://localhost:3000/expenses
```

---

## Buscar despesa por ID

```bash
curl http://localhost:3000/expenses/1
```

---

## Atualizar despesa

```bash
curl -X PUT http://localhost:3000/expenses/1 ^
-H "Content-Type: application/json" ^
-d "{\"title\":\"Mercado Atualizado\",\"amount\":200}"
```

---

## Remover despesa

```bash
curl -X DELETE http://localhost:3000/expenses/1
```

---

# Autor

Projeto desenvolvido por Matheus Fonte Gonçalves para a disciplina de Desenvolvimento Backend.

```
```
