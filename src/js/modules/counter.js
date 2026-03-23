/**
 * Counter Module
 * Handles counter functionality
 */

export class Counter {
  constructor() {
    // Counter DOM elements
    this.counterDisplay = document.querySelector('.counter__display');
    this.decrementBtn = document.getElementById('decrement');
    this.incrementBtn = document.getElementById('increment');
    this.increment100Btn = document.getElementById('increment-100');
    this.resetBtn = document.getElementById('reset');
    
    // Initial counter value
    this.count = 0;
    
    // Initialize the counter functionality
    this.init();
  }
  
  /**
   * Initialize counter
   */
  init() {
    // Check if counter elements exist on the page
    if (!this.counterDisplay) return;
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Update display with initial value
    this.updateDisplay();
    
    console.log('Counter initialized');
  }
  
  /**
   * Set up event listeners for counter buttons
   */
  setupEventListeners() {
    // Decrement button click handler
    this.decrementBtn?.addEventListener('click', () => {
      this.decrement();
    });
    
    // Increment button click handler
    this.incrementBtn?.addEventListener('click', () => {
      this.increment();
    });
    
    // Increment by 100 button click handler
    this.increment100Btn?.addEventListener('click', () => {
      this.incrementBy(100);
    });
    
    // Reset button click handler
    this.resetBtn?.addEventListener('click', () => {
      this.reset();
    });
  }
  
  /**
   * Update the counter display
   */
  updateDisplay() {
    if (this.counterDisplay) {
      this.counterDisplay.textContent = this.count;
    }
  }
  
  /**
   * Increment counter by 1
   */
  increment() {
    this.count += 1;
    this.updateDisplay();
  }
  
  /**
   * Decrement counter by 1
   */
  decrement() {
    this.count -= 1;
    this.updateDisplay();
  }
  
  /**
   * Increment counter by a specified amount
   * @param {number} amount - Amount to increment by
   */
  incrementBy(amount) {
    this.count += amount;
    this.updateDisplay();
  }
  
  /**
   * Reset counter to 0
   */
  reset() {
    this.count = 0;
    this.updateDisplay();
  }
  
  /**
   * Get current counter value
   * @returns {number} Current count
   */
  getCurrentValue() {
    return this.count;
  }
}