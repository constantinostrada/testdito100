/**
 * MultiplyCounter Module
 * A counter that multiplies by 10 on increment and divides by 10 on decrement.
 * Starts at 1 (1 → 10 → 100 → 1000...).
 */

export class MultiplyCounter {
  /**
   * @param {number} initialValue - Starting value (default: 1)
   * @param {number} factor - Multiplication factor (default: 10)
   */
  constructor(initialValue = 1, factor = 10) {
    if (typeof initialValue !== 'number' || initialValue <= 0) {
      throw new Error('initialValue must be a positive number');
    }
    if (typeof factor !== 'number' || factor <= 1) {
      throw new Error('factor must be a number greater than 1');
    }

    this._initialValue = initialValue;
    this._factor = factor;
    this._value = initialValue;
  }

  /**
   * Current counter value
   */
  get value() {
    return this._value;
  }

  /**
   * Multiply the current value by the factor
   * @returns {number} The new value
   */
  increment() {
    this._value *= this._factor;
    return this._value;
  }

  /**
   * Divide the current value by the factor.
   * Will not go below the initial value.
   * @returns {number} The new value
   */
  decrement() {
    const next = this._value / this._factor;
    if (next < this._initialValue) {
      return this._value;
    }
    this._value = next;
    return this._value;
  }

  /**
   * Reset the counter back to its initial value
   * @returns {number} The reset value
   */
  reset() {
    this._value = this._initialValue;
    return this._value;
  }

  /**
   * Bind the counter to DOM elements and wire up button events.
   * @param {Object} options
   * @param {HTMLElement} options.displayEl   - Element to show the current value
   * @param {HTMLElement} options.incrementEl - Increment button element
   * @param {HTMLElement} options.decrementEl - Decrement button element
   * @param {HTMLElement} [options.resetEl]   - Optional reset button element
   */
  bindDOM({ displayEl, incrementEl, decrementEl, resetEl } = {}) {
    if (!displayEl || !incrementEl || !decrementEl) {
      throw new Error('displayEl, incrementEl, and decrementEl are required');
    }

    this._displayEl = displayEl;
    this._render();

    incrementEl.addEventListener('click', () => {
      this.increment();
      this._render();
    });

    decrementEl.addEventListener('click', () => {
      this.decrement();
      this._render();
    });

    if (resetEl) {
      resetEl.addEventListener('click', () => {
        this.reset();
        this._render();
      });
    }
  }

  /**
   * Update the display element with the current value
   * @private
   */
  _render() {
    if (this._displayEl) {
      this._displayEl.textContent = this._value.toLocaleString();
    }
  }
}
