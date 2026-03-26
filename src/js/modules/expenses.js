// Expense Module

export class Expenses {
  constructor() {
    this.expenses = [
      { title: 'Coffee', amount: 3.5, date: '2022-10-10' },
      { title: 'Lunch', amount: 12.0, date: '2022-10-11' },
      { title: 'Books', amount: 45.99, date: '2022-10-12' },
      { title: 'Utilities', amount: 120.50, date: '2022-10-13' }
    ];
  }

  renderExpenses() {
    const expenseListContainer = document.getElementById('expense-list');
    if (!expenseListContainer) return;

    this.expenses.forEach(expense => {
      const expenseItem = document.createElement('div');
      expenseItem.classList.add('expense-item');
      expenseItem.innerHTML = `<strong>${expense.title}</strong> - $${expense.amount} on ${new Date(expense.date).toLocaleDateString()}`;
      expenseListContainer.appendChild(expenseItem);
    });
  }
}