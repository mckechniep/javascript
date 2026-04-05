// We have methods and properties we can use on Numbers

// Numbers are primitive 
const numberOne = 3;

// Number Constructor
const numberTwo = new Number(3); // Creates a Number object

let x;

x = numberTwo.toFixed(2) // String representation, sets the number of digits after the decimal point

x = numberTwo.toPrecision(2) // String representation, sets the total number of digits (not just after decimal point)

x = numberTwo.toExponential(2) // String representation, formats a number using scientific (exponential) notation


// Math object (built-in) has a bunch of useful methods and properties

let y;

y = Math.sqrt(9); // Returns square root of the number

y = Math.abs(-5); // Returns absolute number

y = Math.round(4.2); // Returns number rounded to nearest integer

y = Math.ceil(4.1); // Rounds up awalys

y = Math.floor(4.9); // Rounds down always

y = Math.pow(2, 3); // Returns value of a number raised to a power (1st number raised to 2nd number)

y = Math.min(4, 5, 1); // Returns minimum number of 2 or more numbers

y = Math.max(4, 5, 1); // Returns maximum number of 2 or more numbers

y = Math.random(); // Returns random number between 0 and 1