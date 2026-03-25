/**
 * Counter Module
 * Handles counter increment, decrement, and reset functionality
 */

export class Counter {
  constructor(counterId = 'counter') {
    this.counterElement = document.getElementById(counterId);
    this.displayElement = null;
    this.incrementButton = null;
    this.decrementButton = null;
    this.resetButton = null;
    this.count = 0;

    this.init();
  }

  /**
   * Initialize counter
   */
  init() {
    if (!this.counterElement) {
      console.warn('Counter element not found');
      return;
    }

    this.findElements();
    this.loadSavedCount();
    this.setupEventListeners();
    this.updateDisplay();
  }

  /**
   * Find counter elements
   */
  findElements() {
    this.displayElement =
      this.counterElement.querySelector('.counter__display');
    this.incrementButton = this.counterElement.querySelector(
      '.counter__btn--increment'
    );
    this.decrementButton = this.counterElement.querySelector(
      '.counter__btn--decrement'
    );
    this.resetButton = this.counterElement.querySelector(
      '.counter__btn--reset'
    );
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Increment button
    if (this.incrementButton) {
      this.incrementButton.addEventListener('click', () => {
        this.increment();
      });
    }

    // Decrement button
    if (this.decrementButton) {
      this.decrementButton.addEventListener('click', () => {
        this.decrement();
      });
    }

    // Reset button
    if (this.resetButton) {
      this.resetButton.addEventListener('click', () => {
        this.reset();
      });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      // Only trigger if counter section is in view or focused
      if (!this.isCounterVisible()) return;

      switch (e.key) {
        case 'ArrowUp':
        case '+':
          e.preventDefault();
          this.increment();
          break;
        case 'ArrowDown':
        case '-':
          e.preventDefault();
          this.decrement();
          break;
        case 'r':
        case 'R':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            this.reset();
          }
          break;
      }
    });
  }

  /**
   * Increment counter
   */
  increment() {
    this.count++;
    this.updateDisplay();
    this.saveCount();
    this.triggerAnimation('increment');
    console.log(`Counter incremented: ${this.count}`);
  }

  /**
   * Decrement counter
   */
  decrement() {
    this.count--;
    this.updateDisplay();
    this.saveCount();
    this.triggerAnimation('decrement');
    console.log(`Counter decremented: ${this.count}`);
  }

  /**
   * Reset counter to 0
   */
  reset() {
    this.count = 0;
    this.updateDisplay();
    this.saveCount();
    this.triggerAnimation('reset');
    console.log('Counter reset to 0');
  }

  /**
   * Update display with current count
   */
  updateDisplay() {
    if (!this.displayElement) return;

    this.displayElement.textContent = this.count;

    // Update aria-label for accessibility
    this.displayElement.setAttribute(
      'aria-label',
      `Current count: ${this.count}`
    );

    // Add color coding based on value
    this.displayElement.classList.remove(
      'counter__display--positive',
      'counter__display--negative',
      'counter__display--zero'
    );

    if (this.count > 0) {
      this.displayElement.classList.add('counter__display--positive');
    } else if (this.count < 0) {
      this.displayElement.classList.add('counter__display--negative');
    } else {
      this.displayElement.classList.add('counter__display--zero');
    }
  }

  /**
   * Trigger animation on counter change
   */
  triggerAnimation(type) {
    if (!this.displayElement) return;

    // Remove existing animation classes
    this.displayElement.classList.remove('counter__display--animate');

    // Force reflow to restart animation
    void this.displayElement.offsetWidth;

    // Add animation class
    this.displayElement.classList.add('counter__display--animate');

    // Remove animation class after it completes
    setTimeout(() => {
      this.displayElement.classList.remove('counter__display--animate');
    }, 300);
  }

  /**
   * Save count to localStorage
   */
  saveCount() {
    try {
      localStorage.setItem('counter-value', this.count.toString());
    } catch (error) {
      console.warn('Failed to save counter value:', error);
    }
  }

  /**
   * Load saved count from localStorage
   */
  loadSavedCount() {
    try {
      const savedCount = localStorage.getItem('counter-value');
      if (savedCount !== null) {
        this.count = parseInt(savedCount, 10) || 0;
      }
    } catch (error) {
      console.warn('Failed to load saved counter value:', error);
    }
  }

  /**
   * Check if counter is visible in viewport
   */
  isCounterVisible() {
    if (!this.counterElement) return false;

    const rect = this.counterElement.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <=
        (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  /**
   * Get current count value
   */
  getValue() {
    return this.count;
  }

  /**
   * Set count to a specific value
   */
  setValue(value) {
    if (typeof value !== 'number' || isNaN(value)) {
      console.warn('Invalid counter value:', value);
      return;
    }

    this.count = Math.floor(value);
    this.updateDisplay();
    this.saveCount();
  }
}
