// Creating a String using string literal
const strLit = 'whaddup nigga?';

// Creating a String using a constructor
const strObj = new String('wassup honkey?');

console.log(strLit, ':', typeof strLit); // whaddup nigga? : string
console.log(strObj, ':', typeof strObj); // [String: 'wassup honkey?'] : object

// Boxing
// When a primitive data type is briefly turned into an object
// When using a method on a primitive datatype -> JavaScript applies a wrapper -> making it an object under the hood, to complete the method
console.log(strLit.toUpperCase()); // WHADDUP NIGGA?
console.log(strLit[0]); // w

// Unboxing
// When an object is turned back into a literal
// Using the .valueOf() shows us strObj is considered a primitive
console.log(strObj.valueOf(), typeof strObj.valueOf(), '|', typeof strObj); // wassup honkey? string | object

// We can use .valueOf on StrObj because:
// When you use a property or a method on an object, it first looks at the Object properties, than it looks in its prototype, and it'll keep looking in the inherited prototypes

// Prototype
// an extra space that can hold other properties, methods and can be inherited
// <<< BUILD OUT THIS DEFINITION / EXPLANATION OF WHAT A PROTOTYPE IS >>>


// .constructor Property

// Here we see boxing again, as we have a primitive data type, strLit
// When we access .constructor, JavaScript temporarily “boxes” it into a String object
// The String object's prototype is String.prototype 
// and on this prototype, the constructor property points back to the String function
console.log(strLit.constructor); // [Function: String]

// Using .constructor with a String object
// String object has the same prototype String.prototype
// So .constructor property is also the String function
console.log(strObj.constructor); // [Function: String]


// instanceof Operator
// checks if an object is an instance of a constructor function
console.log(strLit instanceof String); // false
console.log(strObj instanceof String); // true


// Constructor Functions

// Built-in constructor functions exist for other types, like number, boolean, array, function, object, map, set, date, and RegExp

// Number()
const numLit = 20;
const numObj = new Number(20);

console.log(numLit, typeof numLit); // 20 number
console.log(numObj, typeof numObj); // [Number: 20] object

// Boolean()
const boolLit = true;
const boolObj = new Boolean(true);

console.log(boolLit, typeof boolLit); // true boolean
console.log(boolObj, typeof boolObj); // [Boolean: true] object

// Array()
const arrLit = [1, 2, 3, 4, 5];
const arrObj = new Array(1, 2, 3, 4, 5, 6, 7)

console.log(arrLit, typeof arrLit); // [ 1, 2, 3, 4, 5] object
console.log(arrObj, typeof arrObj); // [ 1, 2, 3, 4, 5, 6, 7] object

// Function & Object Constructors
// Function Expression
// - Creating a function object called funcLit, because a function is technically an object
const funcLit = function (x) {
    return x * x;
}

console.log(funcLit, typeof funcLit); // [Function: funcLit] function

// Function Constructor
// - We can also create a function using function constructor (looks weird though, but still works)
// - All arguments expect the last one are treated as parameter names (aka Strings)
// - Returns a new Function object

// Syntax
// new Function([arg1[, arg2[, ...argN]]], functionBody)

// Example:
const funcObj = new Function('x', 'return x * x');
console.log(funcObj(3)); // 9


// Object Constructor
// - The Objecct construcotr in Javascript is another built-in constructor
// Literal syntax like so:
const obj1 = {};
// works the same way under the hood as:
const obj2 = new Object();

console.log(obj1, typeof obj1); // {} object
console.log(obj2, typeof obj2); // {} object

// Object() can also be called without new:
const obj3 = Object();
console.log(obj3); // {}

// Note: Most developers consider it best practice to use object literals `{}` instead of `new Object()`
// because it’s cleaner and less confusing.