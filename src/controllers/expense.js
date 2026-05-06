const expenseModel = require('../models/expense');

class ExpenseController {

    // Lista todas as despesas
    getAll() {
        return expenseModel.getAll();
    }

    // Busca despesa por ID
    getById(id) {
        return expenseModel.getById(id);
    }

    // Cria uma nova despesa
    create(title, amount, category, date, description) {
        return expenseModel.create(title, amount, category, date, description);
    }

    // Atualiza uma despesa existente
    update(id, title, amount, category, date, description) {
        return expenseModel.update(id, title, amount, category, date, description);
    }

    // Remove uma despesa
    delete(id) {
        return expenseModel.delete(id);
    }

    // Verifica se a despesa existe
    existsExpense(id) {
        return expenseModel.existsExpense(id);
    }

}

module.exports = new ExpenseController();

