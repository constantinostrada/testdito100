/**
 * Tests for Calculator module
 */

import { Calculator } from '../src/js/modules/calculator.js';

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    // Set up DOM elements
    document.body.innerHTML = `
      <div>
        <input type="number" id="calculator-input" value="1">
        <button id="multiply-btn">Multiply by 1000</button>
        <div id="calculator-result"></div>
      </div>
    `;

    calculator = new Calculator();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('Initialization', () => {
    test('should initialize with correct elements', () => {
      expect(calculator.input).toBeTruthy();
      expect(calculator.button).toBeTruthy();
      expect(calculator.result).toBeTruthy();
    });

    test('should have default value of 1', () => {
      expect(calculator.input.value).toBe('1');
    });
  });

  describe('multiplyBy1000', () => {
    test('should multiply positive number by 1000', () => {
      calculator.input.value = '5';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toContain('5 × 1000 = 5,000');
      expect(
        calculator.result.classList.contains('calculator__result--success')
      ).toBe(true);
    });

    test('should multiply negative number by 1000', () => {
      calculator.input.value = '-3';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toContain('-3 × 1000 = -3,000');
    });

    test('should multiply decimal number by 1000', () => {
      calculator.input.value = '2.5';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toContain('2.5 × 1000 = 2,500');
    });

    test('should multiply zero by 1000', () => {
      calculator.input.value = '0';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toContain('0 × 1000 = 0');
    });

    test('should handle invalid input', () => {
      calculator.input.value = 'abc';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toBe('Please enter a valid number');
      expect(
        calculator.result.classList.contains('calculator__result--error')
      ).toBe(true);
    });

    test('should handle empty input', () => {
      calculator.input.value = '';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toBe('Please enter a valid number');
      expect(
        calculator.result.classList.contains('calculator__result--error')
      ).toBe(true);
    });

    test('should multiply large number by 1000', () => {
      calculator.input.value = '999999';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toContain('999999 × 1000');
      expect(calculator.result.textContent).toContain('999,999,000');
    });
  });

  describe('Button click', () => {
    test('should multiply when button is clicked', () => {
      calculator.input.value = '10';
      calculator.button.click();

      expect(calculator.result.textContent).toContain('10 × 1000 = 10,000');
    });
  });

  describe('Enter key', () => {
    test('should multiply when Enter is pressed', () => {
      calculator.input.value = '7';

      const event = new KeyboardEvent('keypress', { key: 'Enter' });
      calculator.input.dispatchEvent(event);

      expect(calculator.result.textContent).toContain('7 × 1000 = 7,000');
    });
  });

  describe('clearResult', () => {
    test('should clear result when input changes', () => {
      calculator.input.value = '5';
      calculator.multiplyBy1000();

      expect(calculator.result.textContent).toBeTruthy();

      calculator.clearResult();

      expect(calculator.result.textContent).toBe('');
    });
  });

  describe('getValue', () => {
    test('should return current input value', () => {
      calculator.input.value = '42';
      expect(calculator.getValue()).toBe(42);
    });

    test('should return 0 for invalid input', () => {
      calculator.input.value = 'invalid';
      expect(calculator.getValue()).toBe(0);
    });
  });

  describe('setValue', () => {
    test('should set input value', () => {
      calculator.setValue(100);
      expect(calculator.input.value).toBe('100');
    });

    test('should clear result when setting value', () => {
      calculator.input.value = '5';
      calculator.multiplyBy1000();

      calculator.setValue(10);

      expect(calculator.result.textContent).toBe('');
    });
  });

  describe('reset', () => {
    test('should reset calculator to default state', () => {
      calculator.input.value = '99';
      calculator.multiplyBy1000();

      calculator.reset();

      expect(calculator.input.value).toBe('1');
      expect(calculator.result.textContent).toBe('');
    });
  });

  describe('showResult', () => {
    test('should show success result', () => {
      calculator.showResult('Test message', 'success');

      expect(calculator.result.textContent).toBe('Test message');
      expect(
        calculator.result.classList.contains('calculator__result--success')
      ).toBe(true);
    });

    test('should show error result', () => {
      calculator.showResult('Error message', 'error');

      expect(calculator.result.textContent).toBe('Error message');
      expect(
        calculator.result.classList.contains('calculator__result--error')
      ).toBe(true);
    });
  });
});
