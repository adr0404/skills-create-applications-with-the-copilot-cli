const { add, subtract, multiply, divide } = require('../calculator');

describe('calculator operations', () => {
  test('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtracts numbers', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('multiplies numbers', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('divides numbers', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('throws when dividing by zero', () => {
    expect(() => divide(1, 0)).toThrow(RangeError);
  });
});
