// Immediately Invoked Function Expressions

// Typically, we define functions and then we invoke them when we need to run them

// However, we can use IIFE, immediately invoked function expressions, which is useful for a number of reasons but primarily to avoid global scope pollution

(function () {
  var secret = "hidden";
  console.log(secret); // "hidden"
})();

console.log(secret); // ReferenceError: secret is not defined


// recursion, calling a function from itself

// modules avoid global scope pollution