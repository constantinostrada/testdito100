/**
 * Counter Tests
 */

import { Counter } from '../src/js/modules/counter';

// Mock DOM elements
document.body.innerHTML = `
  <div id="counter-value">0</div>
  <button id="decrement-btn">-1</button>
  <button id="increment-btn">+1</button>
  <button id="increment-30-btn">+30</button>
`;

describe('Counter', () => {
  let counter;

  beforeEach(() => {
    // Reset the DOM elements
    document.getElementById('counter-value').textContent = '0';
    // Create a new counter instance
    counter = new Counter(0);
  });

  test('should initialize with 0 as default value', () => {
    expect(counter.getValue()).toBe(0);
    expect(document.getElementById('counter-value').textContent).toBe('0');
  });

  test('should increment value by 1', () => {
    counter.changeValue(1);
    expect(counter.getValue()).toBe(1);
    expect(document.getElementById('counter-value').textContent).toBe('1');
  });

  test('should decrement value by 1', () => {
    counter.changeValue(-1);
    expect(counter.getValue()).toBe(-1);
    expect(document.getElementById('counter-value').textContent).toBe('-1');
  });

  test('should increment value by 30', () => {
    counter.changeValue(30);
    expect(counter.getValue()).toBe(30);
    expect(document.getElementById('counter-value').textContent).toBe('30');
  });

  test('should handle multiple increments and decrements', () => {
    counter.changeValue(1);
    counter.changeValue(30);
    counter.changeValue(-1);
    expect(counter.getValue()).toBe(30);
    expect(document.getElementById('counter-value').textContent).toBe('30');
  });

  test('should reset counter to specific value', () => {
    counter.changeValue(10);
    counter.resetValue(5);
    expect(counter.getValue()).toBe(5);
    expect(document.getElementById('counter-value').textContent).toBe('5');
  });
});