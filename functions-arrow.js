// Arrow Functions

/* Take regular function:

function add(a, b) {
    return a + b;
}

1. Convert to function expression 
const add = function() {
    return a + b;
}

2. Delete 'function' keyword
const add = () {
    return a + b;
}

3. Add fat arrow after parentheses 
const add = () => {
    return a + b;
}

4. Pass in parameters
const add = (a, b) => {
    return a + b;
}
*/

// Regular Arrow Function Syntax
const add = (a, b) => {
    return a + b;
}

console.log(add(1,2));

// Implicit Return 
// Single expression arrow functions can be shortened, like so:
const subtract = (a, b) => a - b  // Return is implied, as I want to return everything to right of the arrow, no return needed and no {}

console.log(subtract(10, 5))

// Returning an Object,
// When you use curly braces {} directly after the arrow (=>), JavaScript assumes it's a function body, not an object literal
// To get around this, wrap the object in parentheses:
const createObject = () => ({
    name: 'Pete',
})

console.log(createObject);

// Arrow Function in a Callback (when you pass a function into another function)
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(n) {
    console.log(n);
});

// Can write as this arrow function:
numbers.forEach(n => console.log(n));