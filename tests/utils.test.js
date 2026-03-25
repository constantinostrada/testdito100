/**
 * Tests for Utils module
 */

import { Utils } from '../src/js/modules/utils.js';

describe('Utils', () => {
  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('should debounce function calls', () => {
      const mockFn = jest.fn();
      const debouncedFn = Utils.debounce(mockFn, 100);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      expect(mockFn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);

      expect(mockFn).toHaveBeenCalledTimes(1);
    });
  });

  describe('throttle', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('should throttle function calls', () => {
      const mockFn = jest.fn();
      const throttledFn = Utils.throttle(mockFn, 100);

      throttledFn();
      throttledFn();
      throttledFn();

      expect(mockFn).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(100);

      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(2);
    });
  });

  describe('delay', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('should create a delay', async () => {
      const delayPromise = Utils.delay(1000);

      jest.advanceTimersByTime(1000);

      await expect(delayPromise).resolves.toBeUndefined();
    });
  });

  describe('capitalize', () => {
    test('should capitalize first letter', () => {
      expect(Utils.capitalize('hello')).toBe('Hello');
      expect(Utils.capitalize('HELLO')).toBe('Hello');
      expect(Utils.capitalize('hELLO')).toBe('Hello');
    });

    test('should handle edge cases', () => {
      expect(Utils.capitalize('')).toBe('');
      expect(Utils.capitalize('a')).toBe('A');
    });
  });

  describe('kebabCase', () => {
    test('should convert to kebab-case', () => {
      expect(Utils.kebabCase('helloWorld')).toBe('hello-world');
      expect(Utils.kebabCase('hello world')).toBe('hello-world');
      expect(Utils.kebabCase('hello_world')).toBe('hello-world');
      expect(Utils.kebabCase('HelloWorld')).toBe('hello-world');
    });
  });

  describe('camelCase', () => {
    test('should convert to camelCase', () => {
      expect(Utils.camelCase('hello-world')).toBe('helloWorld');
      expect(Utils.camelCase('hello world')).toBe('helloWorld');
      expect(Utils.camelCase('hello_world')).toBe('helloWorld');
    });
  });

  describe('truncate', () => {
    test('should truncate string', () => {
      const longString =
        'This is a very long string that needs to be truncated';
      expect(Utils.truncate(longString, 20)).toBe('This is a very lo...');
    });

    test('should not truncate short strings', () => {
      const shortString = 'Short';
      expect(Utils.truncate(shortString, 20)).toBe('Short');
    });
  });

  describe('isEmpty', () => {
    test('should check if values are empty', () => {
      expect(Utils.isEmpty(null)).toBe(true);
      expect(Utils.isEmpty(undefined)).toBe(true);
      expect(Utils.isEmpty('')).toBe(true);
      expect(Utils.isEmpty([])).toBe(true);
      expect(Utils.isEmpty({})).toBe(true);

      expect(Utils.isEmpty('hello')).toBe(false);
      expect(Utils.isEmpty([1, 2, 3])).toBe(false);
      expect(Utils.isEmpty({ a: 1 })).toBe(false);
    });
  });

  describe('deepClone', () => {
    test('should deep clone objects', () => {
      const original = {
        a: 1,
        b: {
          c: 2,
          d: [3, 4, 5]
        }
      };

      const cloned = Utils.deepClone(original);

      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
      expect(cloned.b).not.toBe(original.b);
      expect(cloned.b.d).not.toBe(original.b.d);
    });
  });

  describe('storage', () => {
    beforeEach(() => {
      localStorage.clear();
      localStorage.getItem.mockClear();
      localStorage.setItem.mockClear();
      localStorage.removeItem.mockClear();
    });

    test('should set and get from localStorage', () => {
      const testData = { test: 'data' };

      localStorage.setItem.mockReturnValue(undefined);
      localStorage.getItem.mockReturnValue(JSON.stringify(testData));

      Utils.storage.set('testKey', testData);
      const result = Utils.storage.get('testKey');

      expect(localStorage.setItem).toHaveBeenCalledWith(
        'testKey',
        JSON.stringify(testData)
      );
      expect(localStorage.getItem).toHaveBeenCalledWith('testKey');
      expect(result).toEqual(testData);
    });

    test('should return default value when key does not exist', () => {
      localStorage.getItem.mockReturnValue(null);

      const result = Utils.storage.get('nonexistentKey', 'default');

      expect(result).toBe('default');
    });
  });
});
