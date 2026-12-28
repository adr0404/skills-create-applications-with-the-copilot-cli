const { modulo, power, squareRoot } = require('./calculator');

const operations = { modulo, power, squareRoot };
const [operation, ...rawArguments] = process.argv.slice(2);
const expectedArgumentCounts = { modulo: 2, power: 2, squareRoot: 1 };

function printUsage() {
  console.error('Usage: calculator <modulo|power|squareRoot> <number> [number]');
}

if (!Object.prototype.hasOwnProperty.call(operations, operation)) {
  printUsage();
  process.exitCode = 1;
} else if (rawArguments.length !== expectedArgumentCounts[operation]) {
  printUsage();
  process.exitCode = 1;
} else {
  const args = rawArguments.map(Number);

  if (args.some(Number.isNaN)) {
    console.error('Arguments must be numbers');
    process.exitCode = 1;
  } else {
    try {
      console.log(operations[operation](...args));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
