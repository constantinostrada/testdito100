/**
 * Expense Handler Module
 * Handles expense form submission, validation, and expense list management
 */

import { Utils } from './utils.js';

export class ExpenseHandler {
  constructor() {
    this.expenseForm = document.getElementById('expense-form');
    this.expensesList = document.getElementById('expenses-list');
    this.expensesSummary = document.getElementById('expenses-summary');
    this.expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
    
    // Category display names
    this.categoryDisplayNames = {
      food: 'Food & Dining',
      transportation: 'Transportation',
      shopping: 'Shopping',
      entertainment: 'Entertainment',
      utilities: 'Utilities',
      housing: 'Housing',
      healthcare: 'Healthcare',
      other: 'Other'
    };
    
    // Initialize
    this.init();
  }

  /**
   * Initialize expense handler
   */
  init() {
    if (!this.expenseForm) {
      console.warn('Expense form not found');
      return;
    }
    
    this.setupEventListeners();
    this.renderExpenses();
    this.setDefaultDate();
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Form submission
    this.expenseForm.addEventListener('submit', (e) => {
      this.handleSubmit(e);
    });

    // Reset button
    const resetButton = document.getElementById('expense-reset');
    if (resetButton) {
      resetButton.addEventListener('click', () => {
        this.resetForm();
      });
    }

    // Real-time validation for amount field
    const amountInput = document.getElementById('expense-amount');
    if (amountInput) {
      amountInput.addEventListener('blur', () => {
        this.formatCurrencyInput(amountInput);
      });

      amountInput.addEventListener('input', () => {
        this.clearFieldError(amountInput);
      });
    }

    // Real-time validation for title field
    const titleInput = document.getElementById('expense-title');
    if (titleInput) {
      titleInput.addEventListener('blur', () => {
        this.validateField(titleInput);
      });

      titleInput.addEventListener('input', () => {
        this.clearFieldError(titleInput);
      });
    }

    // Real-time validation for date field
    const dateInput = document.getElementById('expense-date');
    if (dateInput) {
      dateInput.addEventListener('change', () => {
        this.validateField(dateInput);
      });

      dateInput.addEventListener('input', () => {
        this.clearFieldError(dateInput);
      });
    }

    // Real-time validation for category field
    const categorySelect = document.getElementById('expense-category');
    if (categorySelect) {
      categorySelect.addEventListener('change', () => {
        this.validateField(categorySelect);
      });
    }

    // Character counter for description
    const descriptionInput = document.getElementById('expense-description');
    if (descriptionInput) {
      descriptionInput.addEventListener('input', () => {
        this.updateCharacterCounter(descriptionInput);
      });
    }
  }

  /**
   * Set default date to today
   */
  setDefaultDate() {
    const dateInput = document.getElementById('expense-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.value = today;
      dateInput.setAttribute('max', today); // Don't allow future dates
    }
  }

  /**
   * Handle form submission
   */
  async handleSubmit(event) {
    event.preventDefault();

    console.log('Submitting expense form...');

    // Validate form
    if (!this.validateForm()) {
      this.showFormMessage('Please correct the errors below.', 'error');
      return;
    }

    // Get form data
    const expenseData = this.getFormData();
    
    // Show loading state
    this.setFormLoading(true);

    try {
      // Simulate API call delay
      await Utils.delay(800);
      
      // Add expense to list
      this.addExpense(expenseData);
      
      // Show success message
      this.showFormMessage('Expense added successfully!', 'success');
      
      // Reset form
      this.resetForm();
      
      // Render updated expense list
      this.renderExpenses();
      
    } catch (error) {
      console.error('Error submitting expense:', error);
      this.showFormMessage('Failed to add expense. Please try again.', 'error');
    } finally {
      this.setFormLoading(false);
    }
  }

  /**
   * Validate entire form
   */
  validateForm() {
    let isValid = true;
    
    // Validate title
    const titleInput = document.getElementById('expense-title');
    if (!this.validateField(titleInput)) {
      isValid = false;
    }
    
    // Validate amount
    const amountInput = document.getElementById('expense-amount');
    if (!this.validateField(amountInput)) {
      isValid = false;
    }
    
    // Validate date
    const dateInput = document.getElementById('expense-date');
    if (!this.validateField(dateInput)) {
      isValid = false;
    }
    
    // Validate category
    const categorySelect = document.getElementById('expense-category');
    if (!this.validateField(categorySelect)) {
      isValid = false;
    }
    
    return isValid;
  }

  /**
   * Validate individual field
   */
  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    let isValid = true;
    let errorMessage = '';

    // Clear previous errors
    this.clearFieldError(field);

    // Required field validation
    if (required && !value) {
      isValid = false;
      errorMessage = 'This field is required.';
    }
    // Title validation
    else if (field.id === 'expense-title' && value) {
      const minLength = parseInt(field.getAttribute('minlength')) || 3;
      const maxLength = parseInt(field.getAttribute('maxlength')) || 100;
      
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Title must be at least ${minLength} characters.`;
      } else if (value.length > maxLength) {
        isValid = false;
        errorMessage = `Title must not exceed ${maxLength} characters.`;
      }
    }
    // Amount validation
    else if (field.id === 'expense-amount' && value) {
      const amount = parseFloat(value);
      const min = parseFloat(field.getAttribute('min')) || 0.01;
      const max = parseFloat(field.getAttribute('max')) || 1000000;
      
      if (isNaN(amount)) {
        isValid = false;
        errorMessage = 'Please enter a valid amount.';
      } else if (amount < min) {
        isValid = false;
        errorMessage = `Amount must be at least $${min.toFixed(2)}.`;
      } else if (amount > max) {
        isValid = false;
        errorMessage = `Amount must not exceed $${max.toFixed(2)}.`;
      } else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        isValid = false;
        errorMessage = 'Amount must have up to 2 decimal places.';
      }
    }
    // Date validation
    else if (field.id === 'expense-date' && value) {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate > today) {
        isValid = false;
        errorMessage = 'Date cannot be in the future.';
      }
    }

    // Show error if validation failed
    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }

    return isValid;
  }

  /**
   * Show field error
   */
  showFieldError(field, message) {
    field.classList.add('form__input--error');
    field.setAttribute('aria-invalid', 'true');
    
    const errorId = `${field.id}-error`;
    let errorElement = document.getElementById(errorId);
    
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.id = errorId;
      errorElement.className = 'form__error';
      errorElement.setAttribute('aria-live', 'polite');
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  }

  /**
   * Clear field error
   */
  clearFieldError(field) {
    field.classList.remove('form__input--error');
    field.setAttribute('aria-invalid', 'false');
    
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
      errorElement.textContent = '';
    }
  }

  /**
   * Format currency input
   */
  formatCurrencyInput(input) {
    if (!input.value) return;
    
    const value = parseFloat(input.value);
    if (!isNaN(value)) {
      input.value = value.toFixed(2);
    }
  }

  /**
   * Update character counter for description
   */
  updateCharacterCounter(textarea) {
    const maxLength = textarea.getAttribute('maxlength') || 500;
    const currentLength = textarea.value.length;
    
    // Update hint text
    const hint = textarea.parentNode.querySelector('.form__hint');
    if (hint) {
      hint.textContent = `${currentLength}/${maxLength} characters`;
      
      // Add warning when approaching limit
      if (currentLength > maxLength * 0.9) {
        hint.style.color = 'var(--warning-color)';
      } else {
        hint.style.color = 'var(--secondary-color)';
      }
    }
  }

  /**
   * Get form data as object
   */
  getFormData() {
    const formData = new FormData(this.expenseForm);
    const data = {};
    
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    
    // Parse amount as number
    data.amount = parseFloat(data.amount);
    
    // Add unique ID and timestamp
    data.id = Date.now().toString(36) + Math.random().toString(36).substr(2);
    data.createdAt = new Date().toISOString();
    
    return data;
  }

  /**
   * Add expense to storage
   */
  addExpense(expenseData) {
    this.expenses.unshift(expenseData); // Add to beginning
    
    // Limit to 20 most recent expenses
    if (this.expenses.length > 20) {
      this.expenses = this.expenses.slice(0, 20);
    }
    
    // Save to localStorage
    localStorage.setItem('expenses', JSON.stringify(this.expenses));
    
    console.log('Expense added:', expenseData);
  }

  /**
   * Render expenses list
   */
  renderExpenses() {
    if (!this.expensesList) return;
    
    // Clear current list
    this.expensesList.innerHTML = '';
    
    if (this.expenses.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'expenses-list__empty';
      emptyMessage.textContent = 'No expenses added yet. Start by adding your first expense above.';
      this.expensesList.appendChild(emptyMessage);
      return;
    }
    
    // Render each expense
    this.expenses.forEach(expense => {
      const expenseItem = this.createExpenseItem(expense);
      this.expensesList.appendChild(expenseItem);
    });
    
    // Update summary title
    const summaryTitle = this.expensesSummary.querySelector('.expenses-summary__title');
    if (summaryTitle) {
      const totalAmount = this.expenses.reduce((sum, exp) => sum + exp.amount, 0);
      summaryTitle.textContent = `Recent Expenses (Total: $${totalAmount.toFixed(2)})`;
    }
  }

  /**
   * Create expense item element
   */
  createExpenseItem(expense) {
    const item = document.createElement('div');
    item.className = 'expense-item';
    item.dataset.expenseId = expense.id;
    
    // Format date
    const expenseDate = new Date(expense.date);
    const formattedDate = expenseDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    
    const categoryClass = `expense-category expense-category--${expense.category}`;
    const displayCategory = this.categoryDisplayNames[expense.category] || expense.category;
    
    item.innerHTML = `
      <div class="expense-item__content">
        <div class="expense-item__title">${this.escapeHtml(expense.title)}</div>
        <div class="expense-item__details">
          <span class="${categoryClass}">${displayCategory}</span>
          <span class="expense-item__date">${formattedDate}</span>
          ${expense.description ? `<span class="expense-item__description">${this.escapeHtml(expense.description)}</span>` : ''}
        </div>
      </div>
      <div class="expense-item__amount">$${expense.amount.toFixed(2)}</div>
    `;
    
    return item;
  }

  /**
   * Show form message
   */
  showFormMessage(message, type = 'info') {
    // Remove existing message
    const existingMessage = this.expenseForm.querySelector('.form__message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form__message form__message--${type}`;
    messageElement.setAttribute('role', 'alert');
    messageElement.textContent = message;

    // Insert at the beginning of the form
    this.expenseForm.insertBefore(messageElement, this.expenseForm.firstChild);

    // Auto-remove success messages after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        if (messageElement.parentNode) {
          messageElement.remove();
        }
      }, 5000);
    }
  }

  /**
   * Set form loading state
   */
  setFormLoading(loading) {
    const submitButton = document.getElementById('expense-submit');
    if (!submitButton) return;

    if (loading) {
      submitButton.disabled = true;
      submitButton.textContent = 'Adding...';
      this.expenseForm.classList.add('form--loading');
    } else {
      submitButton.disabled = false;
      submitButton.textContent = 'Add Expense';
      this.expenseForm.classList.remove('form--loading');
    }
  }

  /**
   * Reset form
   */
  resetForm() {
    this.expenseForm.reset();
    this.setDefaultDate();
    
    // Clear all errors
    const inputs = this.expenseForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      this.clearFieldError(input);
    });
    
    // Reset description character counter
    const descriptionInput = document.getElementById('expense-description');
    if (descriptionInput) {
      const hint = descriptionInput.parentNode.querySelector('.form__hint');
      if (hint) {
        hint.textContent = 'Maximum 500 characters';
        hint.style.color = 'var(--secondary-color)';
      }
    }
    
    // Remove any form messages
    const formMessage = this.expenseForm.querySelector('.form__message');
    if (formMessage && !formMessage.classList.contains('form__message--info')) {
      formMessage.remove();
    }
  }

  /**
   * Escape HTML to prevent XSS
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Get all expenses
   */
  getExpenses() {
    return [...this.expenses];
  }

  /**
   * Clear all expenses
   */
  clearExpenses() {
    this.expenses = [];
    localStorage.removeItem('expenses');
    this.renderExpenses();
  }
}