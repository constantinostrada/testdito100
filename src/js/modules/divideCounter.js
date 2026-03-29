export class DivideCounter {
  constructor(counterElement) {
    this.counterElement = counterElement;
    this.value = 0; // Initial value
    this.updateDisplay(); // Update counter display

    // Bind the divide method to the button
    this.initializeButton();
  }

  initializeButton() {
    const divideButton = document.getElementById('divide-button');
    if (divideButton) {
      divideButton.addEventListener('click', () => this.divideByTen());
    }
  }

  divideByTen() {
    this.value = this.value / 10;
    this.updateDisplay();
  }

  updateDisplay() {
    this.counterElement.textContent = this.value;
  }

  setValue(value) {
    this.value = value;
    this.updateDisplay();
  }
}