/**
 * Tests for MultiplyCounter module
 */

import { MultiplyCounter } from '../src/js/modules/multiplyCounter.js';

describe('MultiplyCounter', () => {
  describe('constructor', () => {
    test('should start at 1 by default', () => {
      const counter = new MultiplyCounter();
      expect(counter.value).toBe(1);
    });

    test('should accept a custom initial value', () => {
      const counter = new MultiplyCounter(5);
      expect(counter.value).toBe(5);
    });

    test('should accept a custom factor', () => {
      const counter = new MultiplyCounter(1, 2);
      expect(counter.value).toBe(1);
      counter.increment();
      expect(counter.value).toBe(2);
    });

    test('should throw when initialValue is not a positive number', () => {
      expect(() => new MultiplyCounter(0)).toThrow();
      expect(() => new MultiplyCounter(-1)).toThrow();
      expect(() => new MultiplyCounter('1')).toThrow();
    });

    test('should throw when factor is not greater than 1', () => {
      expect(() => new MultiplyCounter(1, 1)).toThrow();
      expect(() => new MultiplyCounter(1, 0)).toThrow();
      expect(() => new MultiplyCounter(1, -10)).toThrow();
    });
  });

  describe('increment', () => {
    test('should multiply value by 10 on each call', () => {
      const counter = new MultiplyCounter();
      expect(counter.increment()).toBe(10);
      expect(counter.increment()).toBe(100);
      expect(counter.increment()).toBe(1000);
    });

    test('should return the new value', () => {
      const counter = new MultiplyCounter();
      const result = counter.increment();
      expect(result).toBe(counter.value);
    });

    test('should update the stored value', () => {
      const counter = new MultiplyCounter();
      counter.increment();
      expect(counter.value).toBe(10);
    });
  });

  describe('decrement', () => {
    test('should divide value by 10 on each call', () => {
      const counter = new MultiplyCounter();
      counter.increment(); // 10
      counter.increment(); // 100
      counter.increment(); // 1000

      expect(counter.decrement()).toBe(100);
      expect(counter.decrement()).toBe(10);
      expect(counter.decrement()).toBe(1);
    });

    test('should not go below the initial value', () => {
      const counter = new MultiplyCounter();
      // Already at initial value (1)
      expect(counter.decrement()).toBe(1);
      expect(counter.value).toBe(1);
    });

    test('should return the current value unchanged when already at minimum', () => {
      const counter = new MultiplyCounter();
      counter.decrement();
      counter.decrement();
      expect(counter.value).toBe(1);
    });

    test('should return the new value', () => {
      const counter = new MultiplyCounter();
      counter.increment(); // 10
      const result = counter.decrement();
      expect(result).toBe(counter.value);
    });
  });

  describe('reset', () => {
    test('should reset value to 1 (default initial value)', () => {
      const counter = new MultiplyCounter();
      counter.increment();
      counter.increment();
      expect(counter.reset()).toBe(1);
      expect(counter.value).toBe(1);
    });

    test('should reset to custom initial value', () => {
      const counter = new MultiplyCounter(5);
      counter.increment(); // 50
      expect(counter.reset()).toBe(5);
      expect(counter.value).toBe(5);
    });

    test('should allow incrementing again after reset', () => {
      const counter = new MultiplyCounter();
      counter.increment(); // 10
      counter.reset();     // 1
      expect(counter.increment()).toBe(10);
    });
  });

  describe('sequence: 1 → 10 → 100 → 1000 → 100 → 10 → 1', () => {
    test('should follow the full increment/decrement cycle', () => {
      const counter = new MultiplyCounter();

      expect(counter.value).toBe(1);
      expect(counter.increment()).toBe(10);
      expect(counter.increment()).toBe(100);
      expect(counter.increment()).toBe(1000);
      expect(counter.decrement()).toBe(100);
      expect(counter.decrement()).toBe(10);
      expect(counter.decrement()).toBe(1);
    });
  });

  describe('bindDOM', () => {
    let displayEl;
    let incrementEl;
    let decrementEl;
    let resetEl;

    beforeEach(() => {
      displayEl = document.createElement('div');
      incrementEl = document.createElement('button');
      decrementEl = document.createElement('button');
      resetEl = document.createElement('button');
    });

    test('should render initial value into the display element', () => {
      const counter = new MultiplyCounter();
      counter.bindDOM({ displayEl, incrementEl, decrementEl });
      expect(displayEl.textContent).toBe('1');
    });

    test('should update display on increment button click', () => {
      const counter = new MultiplyCounter();
      counter.bindDOM({ displayEl, incrementEl, decrementEl });

      incrementEl.click();
      expect(displayEl.textContent).toBe('10');

      incrementEl.click();
      expect(displayEl.textContent).toBe('100');
    });

    test('should update display on decrement button click', () => {
      const counter = new MultiplyCounter();
      counter.bindDOM({ displayEl, incrementEl, decrementEl });

      incrementEl.click(); // 10
      incrementEl.click(); // 100
      decrementEl.click(); // 10
      expect(displayEl.textContent).toBe('10');
    });

    test('should not go below 1 via decrement button', () => {
      const counter = new MultiplyCounter();
      counter.bindDOM({ displayEl, incrementEl, decrementEl });

      decrementEl.click();
      expect(displayEl.textContent).toBe('1');
    });

    test('should update display on reset button click', () => {
      const counter = new MultiplyCounter();
      counter.bindDOM({ displayEl, incrementEl, decrementEl, resetEl });

      incrementEl.click(); // 10
      incrementEl.click(); // 100
      resetEl.click();     // 1
      expect(displayEl.textContent).toBe('1');
    });

    test('should throw when required elements are missing', () => {
      const counter = new MultiplyCounter();
      expect(() => counter.bindDOM({})).toThrow();
      expect(() => counter.bindDOM({ displayEl, incrementEl })).toThrow();
    });

    test('should work without an optional reset element', () => {
      const counter = new MultiplyCounter();
      expect(() =>
        counter.bindDOM({ displayEl, incrementEl, decrementEl })
      ).not.toThrow();
    });
  });
});
