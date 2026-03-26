class LocalStorageManager {
  static saveExpenses(expenses) {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }

  static loadExpenses() {
    const expenses = localStorage.getItem('expenses');
    return expenses ? JSON.parse(expenses) : [];
  }
}

export default LocalStorageManager;