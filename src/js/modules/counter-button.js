import { Counter } from './counter.js';

export class CounterButton {
  constructor() {
    this.counter = new Counter();
    this.counterValueElement = document.getElementById('counter-value');
    this.multiplyButton = document.getElementById('multiply-button');
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.multiplyButton.addEventListener('click', () => this.multiplyCounter());
  }

  multiplyCounter() {
    this.counter.multiplyBy10();
    this.updateCounterDisplay();
  }

  updateCounterDisplay() {
    if (this.counterValueElement) {
      this.counterValueElement.textContent = this.counter.getValue();
    }
  }
}