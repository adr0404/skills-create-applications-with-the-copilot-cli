// Supported operations: addition, subtraction, multiplication, division, modulo, power, and square root.

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }

  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new RangeError('Cannot modulo by zero');
  }

  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new RangeError('Cannot take the square root of a negative number');
  }

  return Math.sqrt(n);
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
