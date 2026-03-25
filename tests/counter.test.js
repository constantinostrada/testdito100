/**
 * Counter Module Tests
 */

import { Counter } from '../src/js/modules/counter.js';

// Mock DOM elements
const setupDOM = () => {
  document.body.innerHTML = `
    <div id="counter" class="counter">
      <div class="counter__display" aria-live="polite" aria-label="Current count: 0">0</div>
      <div class="counter__controls">
        <button class="btn btn--counter counter__btn--decrement" aria-label="Decrement counter">
          <span aria-hidden="true">−</span>
        </button>
        <button class="btn btn--counter counter__btn--reset" aria-label="Reset counter to zero">
          Reset
        </button>
        <button class="btn btn--counter counter__btn--increment" aria-label="Increment counter">
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  `;
};

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: key => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: key => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('Counter Module', () => {
  let counter;

  beforeEach(() => {
    setupDOM();
    localStorage.clear();
    counter = new Counter('counter');
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('Initialization', () => {
    test('should initialize with count of 0', () => {
      expect(counter.getValue()).toBe(0);
    });

    test('should find all required elements', () => {
      expect(counter.displayElement).not.toBeNull();
      expect(counter.incrementButton).not.toBeNull();
      expect(counter.decrementButton).not.toBeNull();
      expect(counter.resetButton).not.toBeNull();
    });

    test('should display initial count', () => {
      expect(counter.displayElement.textContent).toBe('0');
    });
  });

  describe('Increment', () => {
    test('should increment count by 1', () => {
      counter.increment();
      expect(counter.getValue()).toBe(1);
    });

    test('should update display after increment', () => {
      counter.increment();
      expect(counter.displayElement.textContent).toBe('1');
    });

    test('should increment multiple times', () => {
      counter.increment();
      counter.increment();
      counter.increment();
      expect(counter.getValue()).toBe(3);
    });

    test('should trigger increment on button click', () => {
      counter.incrementButton.click();
      expect(counter.getValue()).toBe(1);
    });

    test('should save to localStorage after increment', () => {
      counter.increment();
      expect(localStorage.getItem('counter-value')).toBe('1');
    });

    test('should add positive class when count is positive', () => {
      counter.increment();
      expect(
        counter.displayElement.classList.contains('counter__display--positive')
      ).toBe(true);
    });
  });

  describe('Decrement', () => {
    test('should decrement count by 1', () => {
      counter.decrement();
      expect(counter.getValue()).toBe(-1);
    });

    test('should update display after decrement', () => {
      counter.decrement();
      expect(counter.displayElement.textContent).toBe('-1');
    });

    test('should decrement multiple times', () => {
      counter.decrement();
      counter.decrement();
      counter.decrement();
      expect(counter.getValue()).toBe(-3);
    });

    test('should trigger decrement on button click', () => {
      counter.decrementButton.click();
      expect(counter.getValue()).toBe(-1);
    });

    test('should save to localStorage after decrement', () => {
      counter.decrement();
      expect(localStorage.getItem('counter-value')).toBe('-1');
    });

    test('should add negative class when count is negative', () => {
      counter.decrement();
      expect(
        counter.displayElement.classList.contains('counter__display--negative')
      ).toBe(true);
    });
  });

  describe('Reset', () => {
    test('should reset count to 0', () => {
      counter.increment();
      counter.increment();
      counter.reset();
      expect(counter.getValue()).toBe(0);
    });

    test('should update display after reset', () => {
      counter.increment();
      counter.reset();
      expect(counter.displayElement.textContent).toBe('0');
    });

    test('should trigger reset on button click', () => {
      counter.increment();
      counter.resetButton.click();
      expect(counter.getValue()).toBe(0);
    });

    test('should save to localStorage after reset', () => {
      counter.increment();
      counter.reset();
      expect(localStorage.getItem('counter-value')).toBe('0');
    });

    test('should add zero class when count is zero', () => {
      counter.increment();
      counter.reset();
      expect(
        counter.displayElement.classList.contains('counter__display--zero')
      ).toBe(true);
    });
  });

  describe('LocalStorage', () => {
    test('should save count to localStorage', () => {
      counter.increment();
      expect(localStorage.getItem('counter-value')).toBe('1');
    });

    test('should load saved count from localStorage', () => {
      localStorage.setItem('counter-value', '5');
      const newCounter = new Counter('counter');
      expect(newCounter.getValue()).toBe(5);
    });

    test('should handle invalid localStorage value', () => {
      localStorage.setItem('counter-value', 'invalid');
      const newCounter = new Counter('counter');
      expect(newCounter.getValue()).toBe(0);
    });
  });

  describe('setValue', () => {
    test('should set count to specific value', () => {
      counter.setValue(10);
      expect(counter.getValue()).toBe(10);
    });

    test('should update display after setValue', () => {
      counter.setValue(42);
      expect(counter.displayElement.textContent).toBe('42');
    });

    test('should floor decimal values', () => {
      counter.setValue(3.7);
      expect(counter.getValue()).toBe(3);
    });

    test('should handle negative values', () => {
      counter.setValue(-5);
      expect(counter.getValue()).toBe(-5);
    });

    test('should reject non-numeric values', () => {
      counter.setValue('invalid');
      expect(counter.getValue()).toBe(0);
    });

    test('should save to localStorage after setValue', () => {
      counter.setValue(20);
      expect(localStorage.getItem('counter-value')).toBe('20');
    });
  });

  describe('Display Classes', () => {
    test('should apply zero class when count is 0', () => {
      expect(
        counter.displayElement.classList.contains('counter__display--zero')
      ).toBe(true);
    });

    test('should apply positive class when count is positive', () => {
      counter.setValue(5);
      expect(
        counter.displayElement.classList.contains('counter__display--positive')
      ).toBe(true);
      expect(
        counter.displayElement.classList.contains('counter__display--negative')
      ).toBe(false);
      expect(
        counter.displayElement.classList.contains('counter__display--zero')
      ).toBe(false);
    });

    test('should apply negative class when count is negative', () => {
      counter.setValue(-5);
      expect(
        counter.displayElement.classList.contains('counter__display--negative')
      ).toBe(true);
      expect(
        counter.displayElement.classList.contains('counter__display--positive')
      ).toBe(false);
      expect(
        counter.displayElement.classList.contains('counter__display--zero')
      ).toBe(false);
    });
  });

  describe('Accessibility', () => {
    test('should update aria-label on display change', () => {
      counter.increment();
      expect(counter.displayElement.getAttribute('aria-label')).toBe(
        'Current count: 1'
      );
    });

    test('should maintain aria-live attribute', () => {
      expect(counter.displayElement.getAttribute('aria-live')).toBe('polite');
    });
  });
});
