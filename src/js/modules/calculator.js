/**
 * Calculator Module
 * Handles calculator functionality
 */

export class Calculator {
  constructor() {
    this.input = null;
    this.button = null;
    this.result = null;
    this.init();
  }

  /**
   * Initialize calculator
   */
  init() {
    this.input = document.getElementById('calculator-input');
    this.button = document.getElementById('multiply-btn');
    this.result = document.getElementById('calculator-result');

    if (this.input && this.button && this.result) {
      this.setupEventListeners();
    }
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Button click event
    this.button.addEventListener('click', () => {
      this.multiplyBy1000();
    });

    // Enter key on input
    this.input.addEventListener('keypress', e => {
      if (e.key === 'Enter') {
        this.multiplyBy1000();
      }
    });

    // Clear result when input changes
    this.input.addEventListener('input', () => {
      this.clearResult();
    });
  }

  /**
   * Multiply input value by 1000
   */
  multiplyBy1000() {
    const value = parseFloat(this.input.value);

    if (isNaN(value)) {
      this.showResult('Please enter a valid number', 'error');
      return;
    }

    const result = value * 1000;
    this.showResult(`${value} × 1000 = ${result.toLocaleString()}`, 'success');
  }

  /**
   * Show result message
   * @param {string} message - Message to display
   * @param {string} type - Type of message ('success' or 'error')
   */
  showResult(message, type = 'success') {
    this.result.textContent = message;
    this.result.classList.remove(
      'calculator__result--error',
      'calculator__result--success'
    );
    this.result.classList.add(`calculator__result--${type}`);

    // Add animation
    this.result.style.opacity = '0';
    this.result.style.transform = 'translateY(-10px)';

    requestAnimationFrame(() => {
      this.result.style.transition =
        'opacity 0.3s ease-out, transform 0.3s ease-out';
      this.result.style.opacity = '1';
      this.result.style.transform = 'translateY(0)';
    });
  }

  /**
   * Clear result display
   */
  clearResult() {
    this.result.textContent = '';
    this.result.classList.remove(
      'calculator__result--error',
      'calculator__result--success'
    );
  }

  /**
   * Get current input value
   * @returns {number}
   */
  getValue() {
    return parseFloat(this.input.value) || 0;
  }

  /**
   * Set input value
   * @param {number} value
   */
  setValue(value) {
    this.input.value = value;
    this.clearResult();
  }

  /**
   * Reset calculator
   */
  reset() {
    this.setValue(1);
    this.clearResult();
  }
}

export default Calculator;
