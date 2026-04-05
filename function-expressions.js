// Function Declaration
function addDollarSign(value) {
    return '$' + value;
}

console.log(addDollarSign(100));

// Function Expression
// Declared differently, the function is assigned to a variable
// At the end of a function expression we add a semi-colon ;
const addPlusSign = function (value) {
    return '+' + value;
};

console.log(addPlusSign(200))

// Function declaration and expression are invoked the same way 

// Hoisting - JavaScript’s behavior of moving declarations to the top of their scope before code is executed.
// Hoisting allows you to call function declarations before they're called in the code (NOT function expressions)