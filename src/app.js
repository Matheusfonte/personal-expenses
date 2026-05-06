const express = require('express');
const ExpenseView = require('./views/expense.js');

const app = express();
const expense = new ExpenseView();

app.use(express.json());

app.get('/api/expenses', expense.getAll);
app.get('/api/expenses/:id', expense.getById);
app.post('/api/expenses', expense.create);
app.put('/api/expenses/:id', expense.update);
app.delete('/api/expenses/:id', expense.delete);

app.listen(3000, () => {
    console.log(`Servidor rodando na porta:  http://localhost:${3000}`);
});