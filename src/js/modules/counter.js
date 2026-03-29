class Counter {
  constructor() {
    this.value = 0;
  }

  increment() {
    this.value += 1;
    return this.value;
  }

  decrement() {
    this.value -= 1;
    return this.value;
  }

  getValue() {
    return this.value;
  }
}

export default Counter;