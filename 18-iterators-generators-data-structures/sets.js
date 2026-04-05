// Sets
// Built in data-structure, fairly new, ES 2015 <<<I THINK?>>>
// Allow us to store a collection of unique values
// Unordered, no duplicates
// Good when checking for membership

// Create with Set constructor
// Pass in an array of values
const set1 = new Set([1, 1, 1, 2, 2, 3, 4]);

console.log(set1); // Set(4) { 1, 2, 3, 4 }

// .add
// Adds a value to a set
set1.add(5);

console.log(set1); // Set(5) { 1, 2, 3, 4, 5 }

// .has
// Check membership / check if a value is in a set
console.log(set1.has(3)); // true
console.log(set1.has(7)); // false

// .delete
// Remove a value from a set
set1.delete(5);
console.log(set1); // Set(4) { 1, 2, 3, 4 }

// Converting a set into an array
// Array.from
const setArray = Array.from(set1);
console.log(setArray); // [ 1, 2, 3, 4 ]

// Iterate through a set
for (let item of set1) {
  console.log(item);
}
/*
1
2
3
4
*/

// Creating an iterator from a set
// We create an iterator from .values method that we use on the set
const iterator1 = set1.values();

console.log(iterator1.next()); // { value: 1, done: false }
console.log(iterator1.next()); // { value: 2, done: false }
console.log(iterator1.next()); // { value: 3, done: false }
console.log(iterator1.next()); // { value: 4, done: false }
console.log(iterator1.next()); // { value: undefined, done: true }

// Clearing a set completely
set1.clear();

console.log(set1); // Set(0) {}
