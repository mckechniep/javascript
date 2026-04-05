let x;

const name = 'Pete';
const age = 35;

// String's can be concatenated with the + operator
x = 'Hello, my name is ' + name + ' and I am ' + age + ' years old ';

/* String is primitive, but if we use a method like toUpperCase, 
on a string, JavaScript puts a wrapper around it and makes it a string object */
// Autoboxing - JavaScript wrapper lets us use methods and properties on a primitive

// Template Literals
x = `Hello, my name is ${name} and I am ${age} years young`;


// String Properties and Methods

const s = 'Hello World';

// .property
x = s.length; // Don't need parentheses after length because it's a property, not a method/function

// Access value by key
x = s[1];

// OOP, object's have prototypes, which are the methods are stored
x = s.__proto__;

x = s.toUpperCase();

x = s.charAt(1);

x = s.indexOf('e');

x = s.substring(0, 4); // When taking 2 parameters, it's the start and end index

x = s.substring(7); // When taking 1 parameter, it's the start index (and runs to the end)

x = s.slice(-11, -6); // Slice lets us start at the end by using negative numbers

x = s.trim(); // Trim removes whitespace from both sides of a string

x = s.replace('World', 'Universe'); // First parameter is the string to replace, second parameter is the string to replace it with

x = s.includes('Hell'); // Checks if a string includes a substring, returns true or false

x = s.split(' '); // Split turns a string into an array of substrings, parameter is where to split

console.log(x)