/**
 * Form Handler Module
 * Handles form submissions and validation
 */

import { Utils } from './utils.js';

export class FormHandler {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  /**
   * Initialize form handler
   */
  init() {
    this.setupEventListeners();
  }

  /**
   * Set up event listeners for all forms
   */
  setupEventListeners() {
    this.forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        this.handleFormSubmit(e, form);
      });

      // Real-time validation
      const inputs = form.querySelectorAll('input, textarea, select');
      inputs.forEach(input => {
        input.addEventListener('blur', () => {
          this.validateField(input);
        });

        input.addEventListener('input', () => {
          this.clearFieldError(input);
        });
      });
    });
  }

  /**
   * Handle form submission
   */
  async handleFormSubmit(event, form) {
    event.preventDefault();

    const formId = form.getAttribute('id');
    console.log(`Submitting form: ${formId}`);

    // Validate form
    if (!this.validateForm(form)) {
      this.showFormMessage(form, 'Please correct the errors below.', 'error');
      return;
    }

    // Get form data
    const formData = this.getFormData(form);
    
    // Show loading state
    this.setFormLoading(form, true);

    try {
      // Handle different forms
      switch (formId) {
        case 'contact-form':
          await this.handleContactForm(formData, form);
          break;
        case 'expense-form':
          await this.handleExpenseForm(formData, form);
          break;
        default:
          await this.handleGenericForm(formData, form);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      this.showFormMessage(form, 'Something went wrong. Please try again.', 'error');
    } finally {
      this.setFormLoading(form, false);
    }
  }

  /**
   * Handle contact form submission
   */
  async handleContactForm(formData, form) {
    // Simulate API call
    await Utils.delay(1000);
    
    console.log('Contact form data:', formData);
    
    // In a real application, you would send this data to your server
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // });
    
    this.showFormMessage(form, 'Thank you for your message! We\'ll get back to you soon.', 'success');
    this.resetForm(form);
  }

  /**
   * Handle generic form submission
   */
  async handleGenericForm(formData, form) {
    // Simulate API call
    await Utils.delay(1000);
    
    console.log('Form data:', formData);
    
    this.showFormMessage(form, 'Form submitted successfully!', 'success');
    this.resetForm(form);
  }

  /**
   * Handle expense form submission
   */
  async handleExpenseForm(formData, form) {
    // Input validation
    const title = formData.title.trim();
    const amount = parseFloat(formData.amount);

    // Validate title
    if (title.length < 2 || title.length > 100) {
      this.showFormMessage(form, 'Expense title must be between 2 and 100 characters.', 'error');
      return;
    }

    // Validate amount
    if (isNaN(amount) || amount <= 0) {
      this.showFormMessage(form, 'Please enter a valid amount greater than zero.', 'error');
      return;
    }

    // Simulate API call
    await Utils.delay(1000);
    
    // In a real application, you would send this data to your server
    console.log('Expense data:', {
      title: title,
      amount: amount.toFixed(2)
    });
    
    this.showFormMessage(form, 'Expense added successfully!', 'success');
    this.resetForm(form);
  }

  /**
   * Validate entire form
   */
  validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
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
    // Email validation
    else if (type === 'email' && value && !this.isValidEmail(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address.';
    }
    // Minimum length validation
    else if (field.hasAttribute('minlength')) {
      const minLength = parseInt(field.getAttribute('minlength'));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Must be at least ${minLength} characters long.`;
      }
    }
    // Number validation
    else if (type === 'number' && value) {
      const numberValue = parseFloat(value);
      const min = field.getAttribute('min') ? parseFloat(field.getAttribute('min')) : null;
      const max = field.getAttribute('max') ? parseFloat(field.getAttribute('max')) : null;
      
      if (isNaN(numberValue)) {
        isValid = false;
        errorMessage = 'Please enter a valid number.';
      } else if (min !== null && numberValue < min) {
        isValid = false;
        errorMessage = `Minimum value is ${min}.`;
      } else if (max !== null && numberValue > max) {
        isValid = false;
        errorMessage = `Maximum value is ${max}.`;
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
    
    // Create or update error message
    let errorElement = field.parentNode.querySelector('.form__error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'form__error';
      errorElement.setAttribute('role', 'alert');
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
    
    const errorElement = field.parentNode.querySelector('.form__error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  /**
   * Show form message
   */
  showFormMessage(form, message, type = 'info') {
    // Remove existing message
    const existingMessage = form.querySelector('.form__message');
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form__message form__message--${type}`;
    messageElement.setAttribute('role', 'alert');
    messageElement.textContent = message;

    // Insert at the beginning of the form
    form.insertBefore(messageElement, form.firstChild);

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
  setFormLoading(form, loading) {
    const submitButton = form.querySelector('[type="submit"]');
    if (!submitButton) return;

    if (loading) {
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';
      form.classList.add('form--loading');
    } else {
      submitButton.disabled = false;
      submitButton.textContent = submitButton.getAttribute('data-original-text') || 'Submit';
      form.classList.remove('form--loading');
    }
  }

  /**
   * Reset form
   */
  resetForm(form) {
    form.reset();
    
    // Clear all errors
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      this.clearFieldError(input);
    });
  }

  /**
   * Get form data as object
   */
  getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    
    return data;
  }

  /**
   * Validate email format
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}