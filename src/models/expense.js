class Expense {

    constructor() {

        // Array que armazena as despesas
        this.expenses = [];

        // Contador automático de IDs
        this.idCounter = 1;
    }

    // Retorna todas as despesas
    getAll() {
        return this.expenses;
    }

    // Busca despesa pelo ID
    getById(id) {
        return this.expenses.find(e => e.id === id);
    }

    // Cria uma nova despesa
    create(title, amount, category, date, description) {

        const newExpense = {

            // Gera ID automático
            id: this.idCounter++,

            title,
            amount,
            category,
            date,
            description,

            // Data automática de criação
            createdAt: new Date().toISOString()
        };

        // Adiciona no array
        this.expenses.push(newExpense);

        return newExpense;
    }

    // Atualiza uma despesa
    update(id, title, amount, category, date, description) {

        // Procura o índice da despesa
        const index = this.expenses.findIndex(e => e.id === id);

        if (index === -1) {
            return null;
        };

        this.expenses[index] = {
            ...this.expenses[index],
            title,
            amount,
            category,
            date,
            description
        };

        return this.expenses[index];
    }

    // Remove uma despesa
    delete(id) {

        const index = this.expenses.findIndex(e => e.id === id);

        if (index === -1) {
            return null;
        };

        // Remove item do array
        this.expenses.splice(index, 1);

        return null;
    }

    // Verifica se a despesa existe
    existsExpense(id) {

        const index = this.expenses.findIndex(e => e.id === id);

        if (index === -1) {
            return false;
        };

        return true;
    }
}

module.exports = new Expense();

