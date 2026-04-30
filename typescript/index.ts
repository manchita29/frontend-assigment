type MathOperation = (a: number, b: number) => number;

// Example usage:
const add: MathOperation = (x, y) => x + y;
const multiply: MathOperation = (x, y) => x * y;
console.log(add(5, 3)); // Output: 8
console.log(multiply(4, 6)); // Output: 24