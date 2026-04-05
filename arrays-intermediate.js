// Arrays Intermediate (Nesting, Concat and Spread)

// Nesting Arrays
const fruits = ['apple', 'blueberries', 'strawberries'];
const veggies = ['onions', 'asparagus', 'squash', 'carrots'];

fruits.push(veggies);
console.log(fruits);

// Accessing nested arrays
let x;
x = fruits[3][1]; // get nested array at index 3, and get element at index 1 - asparagus
console.log(x);

// Array of arrays (two nested arrays)
const allFoods = [fruits, veggies];
console.log(allFoods);
console.log(allFoods[1][1]) // get element 'asparagus' using index

// Concatenate Arrays
const meats = ['chicken', 'fish', 'pork', 'lamb'];
const drinks = ['water', 'juice', 'soda', 'wine', 'beer'];

// .concat() - takes items from one array and adds them into another array, same level
let concat = meats.concat(drinks);
console.log(concat);

// Spread operator (...) - can also be used to concatenate arrays
let spread;
spread = [...meats, ...drinks];
console.log(spread);

// Flatten arrays
// .flat() can be used to flatten arrays
const arr = [1, 2, [3, 4], 5, [6, 7, 8]];
let flatten;
flatten = arr.flat();
console.log(flatten);

// Static Methods on Array Object
// .isArray() - can be used to check if a variable is an array
console.log(Array.isArray(fruits));

// .from() - creates array from an array-like value
console.log(Array.from('hello'));

// .of() - creates array from a set of values
const a = 1;
const b = 2;
const c = 3;
console.log(Array.of(a, b, c));

/* Static methods v.s. Instance methods
 Static methods: Called on the Array constructor - Array.methodName()
 Instance methods: Called on array instances - arrayInstance.methodName() */