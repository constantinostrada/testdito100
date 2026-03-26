/**
 * Expense Tracker
 * This module handles expense calculations.
 */

export class Expenses {
  constructor() {
    this.expenses = [];
  }

  /**
   * Add a new expense.
   * @param {number} amount - The amount of the expense.
   */
  addExpense(amount) {
    if (typeof amount === 'number' && amount > 0) {
      this.expenses.push(amount);
    } else {
      console.error('Invalid expense amount.');
    }
  }

  /**
   * Calculate total expenses.
   * @returns {number} - The total expense amount.
   */
  calculateTotal() {
    return this.expenses.reduce((total, expense) => total + expense, 0);
  }
}