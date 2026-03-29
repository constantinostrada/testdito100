export class Counter {
  constructor() {
    this.value = 0;
  }

  increment() {
    this.value++;
  }

  multiplyBy10() {
    this.value *= 10;
  }

  getValue() {
    return this.value;
  }
}