// Array Basics

// Array Literal
const numbers = [13, 14, 33, 22, 20];

// Arrays are mutable, meaning they can be changed
numbers[0] = 100;
console.log(numbers);

// Array constructor
const fruits = new Array('apple', 'grapes', 'oranges')

// Accessing elements by index
x = numbers[0];
console.log(x);

// Array elements can be accessed in expressions
x = numbers[0] + numbers[3]
console.log(x)

// Template literals
x = `My favorite fruits are ${fruits[1]} and ${fruits[2]}`;
console.log(x);

// Arrays can hold different datatypes such as numbers, strings, booleans, other arrays (arrays within arrays)
const diffTypes = ['wank', 1, x, 'did this shit work?'];
console.log(diffTypes);

// Property called length, returns how many items are in an array 
console.log(diffTypes.length);

// .length is not read-only, so we can use it to set the length of an array
diffTypes.length = 1;
console.log(diffTypes);



// Array Methods
const arr = [7, 88, 1989, 23, 13, 9, 69]

// View possible methods for an array
x = arr.__proto__;
console.log(x);

// View array prototype
x = Array.prototype;
console.log(x);



// Array methods push & pop
const arrayBasic = [7, 88, 1989, 23, 13, 9, 69]

// push() method, adds element to end of an array and returns length of new array
console.log(arrayBasic.push(911));

console.log(arrayBasic);

// pop() method, removes element from end of an array and returns removed element
console.log(arrayBasic.pop());

console.log(arrayBasic);

// unshift() method, adds element to beginning of an array and returns length of new array
console.log(arrayBasic.unshift(777));
console.log(arrayBasic);

// shift() method, removes element from beginning of an array and returns removed element
console.log(arrayBasic.shift(456));
console.log(arrayBasic);

// reverse() is used to reverse the order of elements in an array
console.log(arrayBasic.reverse());

let y;
// includes() checks whether array contains a certain element, returns a boolean
y = arr.includes(13);
console.log(y);

// indexOf() returns index of an element in an array, or -1 if the element isn't in an array
console.log(arr.indexOf(7));

// slice() returns a copy of a section of an array, doesn't actually change the array 
y = arr.slice(2, 6); // first parameter is start index, second parameter is stop index
console.log(y, arr);

// splice() is similar to slice, removes items and returns them, but it does change the original array
y = arr.splice(1, 3) // first paramer is start index, second parameter is how many elements you want to include
console.log(y, arr);

// using splice to remove a single element
const arraySpliced = [1, 2, 3, 4, 5];
arraySpliced.splice(2, 1); // will remove '3' only
console.log(arraySpliced);

// we can chain methods
let c;
arrayChain = [1, 2, 300, 400, 500, 6, 7];
c = arrayChain.splice(3, 2).toString().charAt(4); // toString allows us to use methods for strings
// .splice returns 400, 500 which is converted to a string '400,500' 
// and then we use charAt to get the fourth character, which is '5'
console.log(arrayChain); // Spliced array (without 400, 500)
console.log(c);