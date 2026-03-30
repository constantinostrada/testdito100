class App {
  // ...

  initializeMultiplyButton() {
    const multiplyButton = document.getElementById('multiply-button');
    const numberInput = document.getElementById('number');
    const resultDisplay = document.getElementById('result');

    if (multiplyButton) {
      multiplyButton.addEventListener('click', () => {
        const value = parseFloat(numberInput.value);
        if (!isNaN(value)) {
          const result = value * 100;
          resultDisplay.textContent = `Result: ${result}`;
        } else {
          resultDisplay.textContent = 'Please enter a valid number.';
        }
      });
    }
  }

  // ...
}