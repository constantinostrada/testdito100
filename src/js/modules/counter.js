/**
 * Counter Component Module
 * A simple counter implementation allowing increment and decrement of a value
 */

export class Counter {
  /**
   * Create a new counter instance
   * @param {string} elementId - The ID of the counter container element
   * @param {Object} options - Configuration options
   * @param {number} options.initialValue - Starting value (default: 0)
   * @param {number} options.min - Minimum allowed value (default: null)
   * @param {number} options.max - Maximum allowed value (default: null)
   * @param {number} options.step - Increment/decrement step (default: 1)
   */
  constructor(elementId, options = {}) {
    // Store reference to the container element
    this.container = document.getElementById(elementId);
    
    if (!this.container) {
      console.error(`Counter: Element with ID "${elementId}" not found.`);
      return;
    }
    
    // Initialize settings with defaults
    this.settings = {
      initialValue: options.initialValue ?? 0,
      min: options.min ?? null,
      max: options.max ?? null,
      step: options.step ?? 1,
    };
    
    // Current counter value
    this.value = this.settings.initialValue;
    
    // Create counter UI elements
    this.buildUI();
    
    // Set up event handlers
    this.setupEventListeners();
    
    // Initialize counter display
    this.updateDisplay();
  }
  
  /**
   * Create and append counter UI elements
   */
  buildUI() {
    // Create counter container if it doesn't exist
    this.container.classList.add('counter');
    
    // Create counter UI elements
    this.container.innerHTML = `
      <button class="counter__btn counter__btn--decrement" aria-label="Decrement">−</button>
      <span class="counter__display" aria-live="polite">${this.value}</span>
      <button class="counter__btn counter__btn--increment" aria-label="Increment">+</button>
    `;
    
    // Store references to UI elements
    this.decrementBtn = this.container.querySelector('.counter__btn--decrement');
    this.incrementBtn = this.container.querySelector('.counter__btn--increment');
    this.displayEl = this.container.querySelector('.counter__display');
  }
  
  /**
   * Set up event listeners for counter buttons
   */
  setupEventListeners() {
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.incrementBtn.addEventListener('click', () => this.increment());
    
    // Add keyboard accessibility
    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.increment();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.decrement();
      }
    });
  }
  
  /**
   * Increment counter value by step amount
   */
  increment() {
    const newValue = this.value + this.settings.step;
    this.setValue(newValue);
  }
  
  /**
   * Decrement counter value by step amount
   */
  decrement() {
    const newValue = this.value - this.settings.step;
    this.setValue(newValue);
  }
  
  /**
   * Set counter to specific value
   * @param {number} newValue - New counter value
   */
  setValue(newValue) {
    // Apply min/max constraints if specified
    if (this.settings.max !== null && newValue > this.settings.max) {
      newValue = this.settings.max;
    }
    
    if (this.settings.min !== null && newValue < this.settings.min) {
      newValue = this.settings.min;
    }
    
    // Update value and UI
    this.value = newValue;
    this.updateDisplay();
    
    // Dispatch custom event
    this.dispatchChangeEvent();
  }
  
  /**
   * Update the counter display
   */
  updateDisplay() {
    this.displayEl.textContent = this.value;
    
    // Update button states based on min/max constraints
    if (this.settings.max !== null) {
      this.incrementBtn.disabled = this.value >= this.settings.max;
    } else {
      this.incrementBtn.disabled = false;
    }
    
    if (this.settings.min !== null) {
      this.decrementBtn.disabled = this.value <= this.settings.min;
    } else {
      this.decrementBtn.disabled = false;
    }
  }
  
  /**
   * Dispatch a custom counter change event
   */
  dispatchChangeEvent() {
    const event = new CustomEvent('counter:change', {
      bubbles: true,
      detail: {
        value: this.value,
        counter: this
      }
    });
    
    this.container.dispatchEvent(event);
  }
  
  /**
   * Get the current counter value
   * @return {number} Current counter value
   */
  getValue() {
    return this.value;
  }
  
  /**
   * Reset counter to initial value
   */
  reset() {
    this.setValue(this.settings.initialValue);
  }
}