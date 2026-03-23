/**
 * Counter Component
 * A simple counter that allows incrementing and decrementing a value
 */

export class Counter {
  /**
   * Initialize a new counter
   * @param {HTMLElement} element - The container element for the counter
   * @param {Object} options - Configuration options
   */
  constructor(element, options = {}) {
    // Store the container element
    this.element = element;
    
    // Default options
    const defaultOptions = {
      initialValue: 0,
      min: null,
      max: null,
      step: 1,
      onChange: null
    };
    
    // Merge default options with provided options
    this.options = { ...defaultOptions, ...options };
    
    // Set initial value
    this.value = this.options.initialValue;
    
    // Initialize the counter UI
    this.render();
    
    // Set up event listeners
    this.setupEventListeners();
  }
  
  /**
   * Create and render the counter UI
   */
  render() {
    // Create the counter HTML structure
    this.element.classList.add('counter');
    
    // Create the counter wrapper
    const counterWrapper = document.createElement('div');
    counterWrapper.classList.add('counter__wrapper');
    
    // Create decrement button
    this.decrementBtn = document.createElement('button');
    this.decrementBtn.classList.add('counter__btn', 'counter__btn--decrement');
    this.decrementBtn.innerHTML = '−';
    this.decrementBtn.setAttribute('aria-label', 'Decrease value');
    
    // Create value display
    this.valueDisplay = document.createElement('span');
    this.valueDisplay.classList.add('counter__value');
    this.valueDisplay.setAttribute('aria-live', 'polite');
    this.valueDisplay.textContent = this.value;
    
    // Create increment button
    this.incrementBtn = document.createElement('button');
    this.incrementBtn.classList.add('counter__btn', 'counter__btn--increment');
    this.incrementBtn.innerHTML = '+';
    this.incrementBtn.setAttribute('aria-label', 'Increase value');
    
    // Append elements to wrapper
    counterWrapper.appendChild(this.decrementBtn);
    counterWrapper.appendChild(this.valueDisplay);
    counterWrapper.appendChild(this.incrementBtn);
    
    // Clear existing content and append the counter wrapper
    this.element.innerHTML = '';
    this.element.appendChild(counterWrapper);
    
    // Update button states based on initial value
    this.updateButtonStates();
  }
  
  /**
   * Set up event listeners for the counter buttons
   */
  setupEventListeners() {
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.incrementBtn.addEventListener('click', () => this.increment());
    
    // Add keyboard support for accessibility
    this.element.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        this.increment();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        this.decrement();
      }
    });
  }
  
  /**
   * Increment the counter value
   */
  increment() {
    // Check if we're at the maximum value
    if (this.options.max !== null && this.value >= this.options.max) {
      return;
    }
    
    // Increment the value by the step amount
    this.value += this.options.step;
    
    // If a maximum is set, ensure we don't exceed it
    if (this.options.max !== null && this.value > this.options.max) {
      this.value = this.options.max;
    }
    
    // Update the display and button states
    this.updateValue();
  }
  
  /**
   * Decrement the counter value
   */
  decrement() {
    // Check if we're at the minimum value
    if (this.options.min !== null && this.value <= this.options.min) {
      return;
    }
    
    // Decrement the value by the step amount
    this.value -= this.options.step;
    
    // If a minimum is set, ensure we don't go below it
    if (this.options.min !== null && this.value < this.options.min) {
      this.value = this.options.min;
    }
    
    // Update the display and button states
    this.updateValue();
  }
  
  /**
   * Update the displayed value and button states
   */
  updateValue() {
    // Update the value display
    this.valueDisplay.textContent = this.value;
    
    // Update button states
    this.updateButtonStates();
    
    // Call the onChange callback if provided
    if (typeof this.options.onChange === 'function') {
      this.options.onChange(this.value);
    }
  }
  
  /**
   * Update the enabled/disabled state of buttons based on min/max constraints
   */
  updateButtonStates() {
    // Disable decrement button if we're at the minimum
    if (this.options.min !== null && this.value <= this.options.min) {
      this.decrementBtn.disabled = true;
      this.decrementBtn.setAttribute('aria-disabled', 'true');
    } else {
      this.decrementBtn.disabled = false;
      this.decrementBtn.removeAttribute('aria-disabled');
    }
    
    // Disable increment button if we're at the maximum
    if (this.options.max !== null && this.value >= this.options.max) {
      this.incrementBtn.disabled = true;
      this.incrementBtn.setAttribute('aria-disabled', 'true');
    } else {
      this.incrementBtn.disabled = false;
      this.incrementBtn.removeAttribute('aria-disabled');
    }
  }
  
  /**
   * Set the counter to a specific value
   * @param {number} newValue - The new value for the counter
   */
  setValue(newValue) {
    // Validate against min/max if set
    if (this.options.min !== null && newValue < this.options.min) {
      newValue = this.options.min;
    }
    
    if (this.options.max !== null && newValue > this.options.max) {
      newValue = this.options.max;
    }
    
    // Set the new value
    this.value = newValue;
    
    // Update the display and button states
    this.updateValue();
  }
  
  /**
   * Reset the counter to its initial value
   */
  reset() {
    this.setValue(this.options.initialValue);
  }
  
  /**
   * Get the current counter value
   * @returns {number} The current counter value
   */
  getValue() {
    return this.value;
  }
  
  /**
   * Update counter options
   * @param {Object} newOptions - New options to apply
   */
  updateOptions(newOptions) {
    this.options = { ...this.options, ...newOptions };
    this.updateButtonStates();
  }
}