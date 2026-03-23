import { Counter } from '../src/js/modules/counter';

// Mock DOM elements for counter
function setupCounterMocks() {
  // Create mock elements
  document.body.innerHTML = `
    <div class="counter">
      <div class="counter__display">0</div>
      <div class="counter__controls">
          <button id="decrement">-1</button>
          <button id="increment">+1</button>
          <button id="increment-100">+100</button>
      </div>
      <button id="reset">Reset</button>
    </div>
  `;
}

describe('Counter Module', () => {
  let counter;
  
  beforeEach(() => {
    setupCounterMocks();
    counter = new Counter();
  });
  
  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should initialize with count = 0', () => {
    expect(counter.count).toBe(0);
    expect(counter.counterDisplay.textContent).toBe('0');
  });

  test('should increment count by 1', () => {
    counter.increment();
    expect(counter.count).toBe(1);
    expect(counter.counterDisplay.textContent).toBe('1');
  });

  test('should decrement count by 1', () => {
    counter.count = 5; // Start at 5
    counter.updateDisplay();
    
    counter.decrement();
    expect(counter.count).toBe(4);
    expect(counter.counterDisplay.textContent).toBe('4');
  });

  test('should reset count to 0', () => {
    counter.count = 10; // Start at 10
    counter.updateDisplay();
    
    counter.reset();
    expect(counter.count).toBe(0);
    expect(counter.counterDisplay.textContent).toBe('0');
  });

  test('should increment by 100', () => {
    counter.count = 50; // Start at 50
    counter.updateDisplay();
    
    counter.incrementBy(100);
    expect(counter.count).toBe(150);
    expect(counter.counterDisplay.textContent).toBe('150');
  });

  test('should return current count value', () => {
    counter.count = 25; // Set count to 25
    expect(counter.getCurrentValue()).toBe(25);
  });
});