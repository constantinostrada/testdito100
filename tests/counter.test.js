/**
 * Tests for Counter module
 */

import { Counter } from '../src/js/modules/counter.js';

describe('Counter', () => {
  let container;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="counter">
        <div class="counter__controls">
          <button class="btn counter__btn counter__btn--decrement">-</button>
          <span
            class="counter__value counter__value--zero"
            role="status"
            aria-live="polite"
            aria-label="Counter value: 0"
          >0</span>
          <button class="btn counter__btn counter__btn--increment">+</button>
        </div>
        <button class="btn btn--secondary counter__btn--reset">Reset</button>
      </div>
    `;
    container = document.getElementById('counter');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('initialization', () => {
    test('should initialize with count of 0', () => {
      const counter = new Counter('counter');
      expect(counter.getCount()).toBe(0);
    });

    test('should render 0 in the display on init', () => {
      new Counter('counter');
      const display = container.querySelector('.counter__value');
      expect(display.textContent).toBe('0');
    });

    test('should apply zero class on init', () => {
      new Counter('counter');
      const display = container.querySelector('.counter__value');
      expect(display.classList.contains('counter__value--zero')).toBe(true);
    });

    test('should not throw when container does not exist', () => {
      expect(() => new Counter('nonexistent')).not.toThrow();
    });
  });

  describe('increment', () => {
    test('should increment count by 1', () => {
      const counter = new Counter('counter');
      counter.increment();
      expect(counter.getCount()).toBe(1);
    });

    test('should update display after increment', () => {
      const counter = new Counter('counter');
      counter.increment();
      const display = container.querySelector('.counter__value');
      expect(display.textContent).toBe('1');
    });

    test('should apply positive class when count > 0', () => {
      const counter = new Counter('counter');
      counter.increment();
      const display = container.querySelector('.counter__value');
      expect(display.classList.contains('counter__value--positive')).toBe(true);
      expect(display.classList.contains('counter__value--zero')).toBe(false);
      expect(display.classList.contains('counter__value--negative')).toBe(false);
    });

    test('should increment multiple times', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.increment();
      counter.increment();
      expect(counter.getCount()).toBe(3);
    });

    test('should trigger increment on button click', () => {
      const counter = new Counter('counter');
      const btn = container.querySelector('.counter__btn--increment');
      btn.click();
      expect(counter.getCount()).toBe(1);
    });
  });

  describe('decrement', () => {
    test('should decrement count by 1', () => {
      const counter = new Counter('counter');
      counter.decrement();
      expect(counter.getCount()).toBe(-1);
    });

    test('should update display after decrement', () => {
      const counter = new Counter('counter');
      counter.decrement();
      const display = container.querySelector('.counter__value');
      expect(display.textContent).toBe('-1');
    });

    test('should apply negative class when count < 0', () => {
      const counter = new Counter('counter');
      counter.decrement();
      const display = container.querySelector('.counter__value');
      expect(display.classList.contains('counter__value--negative')).toBe(true);
      expect(display.classList.contains('counter__value--zero')).toBe(false);
      expect(display.classList.contains('counter__value--positive')).toBe(false);
    });

    test('should decrement multiple times', () => {
      const counter = new Counter('counter');
      counter.decrement();
      counter.decrement();
      counter.decrement();
      expect(counter.getCount()).toBe(-3);
    });

    test('should trigger decrement on button click', () => {
      const counter = new Counter('counter');
      const btn = container.querySelector('.counter__btn--decrement');
      btn.click();
      expect(counter.getCount()).toBe(-1);
    });
  });

  describe('reset', () => {
    test('should reset count to 0 from positive', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.increment();
      counter.reset();
      expect(counter.getCount()).toBe(0);
    });

    test('should reset count to 0 from negative', () => {
      const counter = new Counter('counter');
      counter.decrement();
      counter.decrement();
      counter.reset();
      expect(counter.getCount()).toBe(0);
    });

    test('should restore zero class after reset', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.reset();
      const display = container.querySelector('.counter__value');
      expect(display.classList.contains('counter__value--zero')).toBe(true);
      expect(display.classList.contains('counter__value--positive')).toBe(false);
    });

    test('should update display to 0 after reset', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.reset();
      const display = container.querySelector('.counter__value');
      expect(display.textContent).toBe('0');
    });
  });

  describe('accessibility', () => {
    test('should update aria-label on the display when value changes', () => {
      const counter = new Counter('counter');
      counter.increment();
      const display = container.querySelector('.counter__value');
      expect(display.getAttribute('aria-label')).toBe('Counter value: 1');
    });

    test('should set aria-label to negative value', () => {
      const counter = new Counter('counter');
      counter.decrement();
      const display = container.querySelector('.counter__value');
      expect(display.getAttribute('aria-label')).toBe('Counter value: -1');
    });

    test('should set aria-label back to 0 after reset', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.reset();
      const display = container.querySelector('.counter__value');
      expect(display.getAttribute('aria-label')).toBe('Counter value: 0');
    });
  });

  describe('combined operations', () => {
    test('should handle increment then decrement back to 0', () => {
      const counter = new Counter('counter');
      counter.increment();
      counter.decrement();
      expect(counter.getCount()).toBe(0);
      const display = container.querySelector('.counter__value');
      expect(display.classList.contains('counter__value--zero')).toBe(true);
    });

    test('should reflect correct state across mixed operations', () => {
      const counter = new Counter('counter');
      counter.increment(); // 1
      counter.increment(); // 2
      counter.decrement(); // 1
      counter.decrement(); // 0
      counter.decrement(); // -1
      expect(counter.getCount()).toBe(-1);
      const display = container.querySelector('.counter__value');
      expect(display.textContent).toBe('-1');
      expect(display.classList.contains('counter__value--negative')).toBe(true);
    });
  });
});
