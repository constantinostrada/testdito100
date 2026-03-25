/**
 * Counter Module
 * Handles increment and decrement by ten
 */

export class Counter {
  /**
   * @param {number} [initialValue=0] - Starting value of the counter
   * @param {number} [step=10]        - Amount to increment/decrement by
   */
  constructor(initialValue = 0, step = 10) {
    this.value = initialValue;
    this.step = step;

    this.counterDisplay = document.getElementById('counter-value');
    this.incrementBtn = document.getElementById('counter-increment');
    this.decrementBtn = document.getElementById('counter-decrement');
    this.resetBtn = document.getElementById('counter-reset');

    this.init();
  }

  /**
   * Initialize the counter
   */
  init() {
    if (!this.counterDisplay) return;

    this.render();
    this.setupEventListeners();
  }

  /**
   * Set up button event listeners
   */
  setupEventListeners() {
    if (this.incrementBtn) {
      this.incrementBtn.addEventListener('click', () => this.increment());
    }

    if (this.decrementBtn) {
      this.decrementBtn.addEventListener('click', () => this.decrement());
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => this.reset());
    }
  }

  /**
   * Increment the counter by the configured step
   */
  increment() {
    this.value += this.step;
    this.render();
  }

  /**
   * Decrement the counter by the configured step
   */
  decrement() {
    this.value -= this.step;
    this.render();
  }

  /**
   * Reset the counter to zero
   */
  reset() {
    this.value = 0;
    this.render();
  }

  /**
   * Get the current counter value
   */
  getValue() {
    return this.value;
  }

  /**
   * Update the DOM to reflect the current value
   */
  render() {
    if (!this.counterDisplay) return;

    this.counterDisplay.textContent = this.value;

    // Reflect positive / negative / zero visually via modifier classes
    this.counterDisplay.classList.remove(
      'counter__value--positive',
      'counter__value--negative'
    );

    if (this.value > 0) {
      this.counterDisplay.classList.add('counter__value--positive');
    } else if (this.value < 0) {
      this.counterDisplay.classList.add('counter__value--negative');
    }
  }
}
