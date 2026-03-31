export class Counter {
  constructor() {
    this.value = 0;
    this.max = 100;
    this.min = -100;

    this.counterValueElement = document.getElementById('counterValue');
    this.incrementButton = document.getElementById('increment');
    this.decrementButton = document.getElementById('decrement');

    this.updateDisplay();
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.incrementButton.addEventListener('click', () => this.increment());
    this.decrementButton.addEventListener('click', () => this.decrement());
  }

  increment() {
    if (this.value < this.max) {
      this.value++;
      this.updateDisplay();
    }
  }

  decrement() {
    if (this.value > this.min) {
      this.value--;
      this.updateDisplay();
    }
  }

  updateDisplay() {
    this.counterValueElement.textContent = this.value;
    this.incrementButton.disabled = this.value >= this.max;
    this.decrementButton.disabled = this.value <= this.min;

    // Add visual feedback
    this.incrementButton.classList.toggle('disabled', this.value >= this.max);
    this.decrementButton.classList.toggle('disabled', this.value <= this.min);
  }
}
