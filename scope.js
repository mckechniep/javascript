// Global & Function Scope
// Refers to the current area or context of a specific piece of code, certain rules for what we can access in specific scopes

// Global scope - global variables can be accessed from anywhere.
// window object is global
// can initiliaze our own global variables

// Function scope - if a variables defined inside of a function, it is function scoped and can't be accessed outside of the specific function. 

// Function scope overrides global scope when conflict?

// Block Scope - variables defined inside of if statements, or loops, function similarly to function-scop (not accessible outside of it)

// Exception is with "var" - "var" isnt block scoped, like "const" or "let"

// You WANT your variables to be block-scoped, thats why we don't use var


// Nested Scope 
// - nested functions (when function is defined within another function), how it affects variable scope.
function parent() {
    const x = 10;

    function child() {      // from the child (nested) function, you can access variables defined in the parent function
        const y = 3;
        console.log(x + y)
    }

    child();
    console.log(y); // returns undefined. from the parent function, you cannot access variables defined in the child (nested) function
}

parent();

// - nested blocks, affects variable scope essentially the same as nested function