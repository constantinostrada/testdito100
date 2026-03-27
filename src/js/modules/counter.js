/**
 * Counter module
 * Provides a simple counter with increment and decrement functionality
 */
export class Counter {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.count = 0;
    this.render();
  }

  increment() {
    this.count += 1;
    this.updateDisplay();
  }

  decrement() {
    this.count -= 1;
    this.updateDisplay();
  }

  updateDisplay() {
    this.display.textContent = this.count;
  }

  render() {
    if (!this.container) {
      console.error('Counter container not found');
      return;
    }

    // Create elements
    this.counterElement = document.createElement('div');
    this.counterElement.className = 'counter';

    this.display = document.createElement('span');
    this.display.className = 'counter__display';
    this.display.textContent = this.count;

    this.incrementButton = document.createElement('button');
    this.incrementButton.className = 'btn btn--primary counter__button';
    this.incrementButton.textContent = '+';
    this.incrementButton.addEventListener('click', () => this.increment());

    this.decrementButton = document.createElement('button');
    this.decrementButton.className = 'btn btn--secondary counter__button';
    this.decrementButton.textContent = '-';
    this.decrementButton.addEventListener('click', () => this.decrement());

    // Append elements
    this.counterElement.appendChild(this.decrementButton);
    this.counterElement.appendChild(this.display);
    this.counterElement.appendChild(this.incrementButton);

    this.container.appendChild(this.counterElement);
  }
}
