const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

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

  test('calculates modulo', () => {
    expect(modulo(5, 2)).toBe(1);
    expect(modulo(5, 5)).toBe(0);
    expect(modulo(-5, 2)).toBe(-1);
  });

  test('throws when taking modulo by zero', () => {
    expect(() => modulo(1, 0)).toThrow(RangeError);
  });

  test('raises a number to a power', () => {
    expect(power(2, 3)).toBe(8);
    expect(power(2, 0)).toBe(1);
    expect(power(2, -2)).toBe(0.25);
    expect(power(-2, 3)).toBe(-8);
  });

  test('calculates square roots', () => {
    expect(squareRoot(16)).toBe(4);
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2)).toBe(Math.sqrt(2));
  });

  test('throws when taking the square root of a negative number', () => {
    expect(() => squareRoot(-1)).toThrow(RangeError);
  });
});
