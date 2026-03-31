/**
 * Counter Module
 * Handles increment and decrement counter functionality
 */

export class Counter {
  constructor(containerId = 'counter') {
    this.container = document.getElementById(containerId);
    this.count = 0;
    this.decrementBtn = null;
    this.incrementBtn = null;
    this.display = null;

    if (this.container) {
      this.init();
    }
  }

  /**
   * Initialize the counter
   */
  init() {
    this.display = this.container.querySelector('.counter__value');
    this.decrementBtn = this.container.querySelector('.counter__btn--decrement');
    this.incrementBtn = this.container.querySelector('.counter__btn--increment');

    this.setupEventListeners();
    this.render();
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    if (this.decrementBtn) {
      this.decrementBtn.addEventListener('click', () => this.decrement());
    }

    if (this.incrementBtn) {
      this.incrementBtn.addEventListener('click', () => this.increment());
    }
  }

  /**
   * Increment the counter by 1
   */
  increment() {
    this.count += 1;
    this.render();
  }

  /**
   * Decrement the counter by 1
   */
  decrement() {
    this.count -= 1;
    this.render();
  }

  /**
   * Reset the counter to 0
   */
  reset() {
    this.count = 0;
    this.render();
  }

  /**
   * Get the current count value
   */
  getCount() {
    return this.count;
  }

  /**
   * Update the DOM to reflect the current count
   */
  render() {
    if (!this.display) return;

    this.display.textContent = this.count;

    // Update color state based on value
    this.display.classList.remove(
      'counter__value--positive',
      'counter__value--negative',
      'counter__value--zero'
    );

    if (this.count > 0) {
      this.display.classList.add('counter__value--positive');
    } else if (this.count < 0) {
      this.display.classList.add('counter__value--negative');
    } else {
      this.display.classList.add('counter__value--zero');
    }

    // Update aria-label for accessibility
    this.display.setAttribute('aria-label', `Counter value: ${this.count}`);
  }
}
