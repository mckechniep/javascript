// Logical Assignment Operators
// Provide a shorthand way to update variables based on conditions

// Or assignment operator
// ||= assigns the right side value only if the left is a falsy value   (falsy value) -> (assign value)

// long version, 
let a = false;
if (!a) { // !false -> true
    a = 10; // code runs
}
console.log(a); // 10

// returns the first truthy value from left to right (or last value)
a = a || 10; // || checks value on the left (a), it's falsy, so returns value on the right (10), a = 10
console.log(a); // 10

// short version using logical assignment operator:
a ||= 10;
console.log(a); // 10

// And Assign Operator
// &&= assigns the right side value only if the left if a truthy value
// long version
let b = 10;

if (b) { // b = 10, truthy
    b = 20; // code runs
}
console.log(b); // 20

b = b && 20; // b = 10, truthy, so right side value assigned, so b = 20

// short version
b &&= 20;

// Nullish Coalescing Operator
// ??= assigns the right side value only if the left is null or undefined
// long version
let c = null
if (c === null || c === undefined) { // c is null or undefined
    c = 30; // code runs
}
console.log(c); // 30

c = c ?? 30;
console.log(c); // 30

c ??= 30;
console.log(c); // 30