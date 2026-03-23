/**
 * Counter Module
 * Handles counter functionality with various increment/decrement operations
 */

export class Counter {
  constructor(initialValue = 0) {
    this.value = initialValue;
    this.counterValueElement = document.getElementById('counter-value');
    this.decrementBtn = document.getElementById('decrement-btn');
    this.incrementBtn = document.getElementById('increment-btn');
    this.increment30Btn = document.getElementById('increment-30-btn');
    
    this.init();
  }

  /**
   * Initialize counter
   */
  init() {
    // Set initial value
    this.updateDisplay();
    
    // Set up event listeners
    this.setupEventListeners();
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    if (this.decrementBtn) {
      this.decrementBtn.addEventListener('click', () => {
        this.changeValue(-1);
      });
    }

    if (this.incrementBtn) {
      this.incrementBtn.addEventListener('click', () => {
        this.changeValue(1);
      });
    }

    if (this.increment30Btn) {
      this.increment30Btn.addEventListener('click', () => {
        this.changeValue(30);
      });
    }
  }

  /**
   * Change counter value by a specific amount
   */
  changeValue(amount) {
    this.value += amount;
    this.updateDisplay();
    
    // Add animation effect
    this.animateValueChange(amount);
    
    return this.value;
  }

  /**
   * Update counter display
   */
  updateDisplay() {
    if (this.counterValueElement) {
      this.counterValueElement.textContent = this.value;
    }
  }

  /**
   * Add animation effect when value changes
   */
  animateValueChange(amount) {
    if (!this.counterValueElement) return;

    // Remove existing animation classes
    this.counterValueElement.classList.remove('fade-in');
    
    // Force reflow to restart animation
    void this.counterValueElement.offsetWidth;
    
    // Add animation class
    this.counterValueElement.classList.add('fade-in');
    
    // Add color flash based on increment/decrement
    if (amount > 0) {
      this.counterValueElement.style.color = 'var(--success-color)';
    } else if (amount < 0) {
      this.counterValueElement.style.color = 'var(--danger-color)';
    }
    
    // Reset color after animation
    setTimeout(() => {
      this.counterValueElement.style.color = '';
    }, 300);
  }

  /**
   * Reset counter to a specific value
   */
  resetValue(value = 0) {
    this.value = value;
    this.updateDisplay();
    return this.value;
  }

  /**
   * Get current counter value
   */
  getValue() {
    return this.value;
  }
}