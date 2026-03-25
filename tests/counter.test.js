/**
 * Tests for Counter module
 */

import { Counter } from '../src/js/modules/counter.js';

describe('Counter', () => {
  let counterDisplay;
  let incrementBtn;
  let decrementBtn;
  let resetBtn;

  beforeEach(() => {
    // Set up a minimal DOM for the counter
    document.body.innerHTML = `
      <span id="counter-value">0</span>
      <button id="counter-increment">+10</button>
      <button id="counter-decrement">-10</button>
      <button id="counter-reset">Reset</button>
    `;

    counterDisplay = document.getElementById('counter-value');
    incrementBtn = document.getElementById('counter-increment');
    decrementBtn = document.getElementById('counter-decrement');
    resetBtn = document.getElementById('counter-reset');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('initialization', () => {
    test('should start at 0 by default', () => {
      const counter = new Counter();
      expect(counter.getValue()).toBe(0);
      expect(counterDisplay.textContent).toBe('0');
    });

    test('should accept a custom initial value', () => {
      const counter = new Counter(50);
      expect(counter.getValue()).toBe(50);
      expect(counterDisplay.textContent).toBe('50');
    });

    test('should use a step of 10 by default', () => {
      const counter = new Counter();
      expect(counter.step).toBe(10);
    });

    test('should accept a custom step value', () => {
      const counter = new Counter(0, 5);
      expect(counter.step).toBe(5);
    });
  });

  describe('increment', () => {
    test('should increment the counter by 10', () => {
      const counter = new Counter();
      counter.increment();
      expect(counter.getValue()).toBe(10);
    });

    test('should increment the counter multiple times', () => {
      const counter = new Counter();
      counter.increment();
      counter.increment();
      counter.increment();
      expect(counter.getValue()).toBe(30);
    });

    test('should update the display after increment', () => {
      const counter = new Counter();
      counter.increment();
      expect(counterDisplay.textContent).toBe('10');
    });

    test('should add positive class when value is above zero', () => {
      const counter = new Counter();
      counter.increment();
      expect(counterDisplay.classList.contains('counter__value--positive')).toBe(true);
      expect(counterDisplay.classList.contains('counter__value--negative')).toBe(false);
    });

    test('should increment by 10 when increment button is clicked', () => {
      const counter = new Counter();
      incrementBtn.click();
      expect(counter.getValue()).toBe(10);
      expect(counterDisplay.textContent).toBe('10');
    });
  });

  describe('decrement', () => {
    test('should decrement the counter by 10', () => {
      const counter = new Counter();
      counter.decrement();
      expect(counter.getValue()).toBe(-10);
    });

    test('should decrement the counter multiple times', () => {
      const counter = new Counter();
      counter.decrement();
      counter.decrement();
      counter.decrement();
      expect(counter.getValue()).toBe(-30);
    });

    test('should update the display after decrement', () => {
      const counter = new Counter();
      counter.decrement();
      expect(counterDisplay.textContent).toBe('-10');
    });

    test('should add negative class when value is below zero', () => {
      const counter = new Counter();
      counter.decrement();
      expect(counterDisplay.classList.contains('counter__value--negative')).toBe(true);
      expect(counterDisplay.classList.contains('counter__value--positive')).toBe(false);
    });

    test('should decrement by 10 when decrement button is clicked', () => {
      const counter = new Counter();
      decrementBtn.click();
      expect(counter.getValue()).toBe(-10);
      expect(counterDisplay.textContent).toBe('-10');
    });
  });

  describe('reset', () => {
    test('should reset the counter to zero', () => {
      const counter = new Counter();
      counter.increment();
      counter.increment();
      counter.reset();
      expect(counter.getValue()).toBe(0);
    });

    test('should update the display after reset', () => {
      const counter = new Counter();
      counter.increment();
      counter.reset();
      expect(counterDisplay.textContent).toBe('0');
    });

    test('should remove positive/negative classes after reset', () => {
      const counter = new Counter();
      counter.increment();
      counter.reset();
      expect(counterDisplay.classList.contains('counter__value--positive')).toBe(false);
      expect(counterDisplay.classList.contains('counter__value--negative')).toBe(false);
    });

    test('should reset to zero when reset button is clicked', () => {
      const counter = new Counter();
      counter.increment();
      resetBtn.click();
      expect(counter.getValue()).toBe(0);
      expect(counterDisplay.textContent).toBe('0');
    });
  });

  describe('increment and decrement combined', () => {
    test('should correctly combine increments and decrements', () => {
      const counter = new Counter();
      counter.increment(); // 10
      counter.increment(); // 20
      counter.decrement(); // 10
      counter.increment(); // 20
      counter.decrement(); // 10
      counter.decrement(); // 0
      counter.decrement(); // -10
      expect(counter.getValue()).toBe(-10);
    });

    test('should have no modifier class when value returns to zero', () => {
      const counter = new Counter();
      counter.increment();
      counter.decrement();
      expect(counterDisplay.classList.contains('counter__value--positive')).toBe(false);
      expect(counterDisplay.classList.contains('counter__value--negative')).toBe(false);
    });
  });

  describe('missing DOM elements', () => {
    test('should not throw when DOM elements are absent', () => {
      document.body.innerHTML = '';
      expect(() => new Counter()).not.toThrow();
    });
  });
});
