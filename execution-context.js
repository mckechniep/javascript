// Execution Context - environment created to handle execution of code, contains running code & everything needed to run it
// JavaScript engine in browser, or V8 engine in Node.js
// global execution context when its first created
// function execution context - anytime you invoke a function, will last for span of function

// Variable Environment - all your variables and functions stored as key:value pairs in memory
// Exectuion - thread of execution, each line of code is executed line by line b/c JavaScript is single-threaded langauge, and synchronous (at its core)

// Two Phases of Execution Context
// 1. Memory creation phase
// first "swoop" through code, creates global object (browser = window, Node.js = global)
// Creates "this" object and binds it to the global object
// Setup memory heap for storing variables (allocates memory for variables) and function references (stores the code)
// Store functions and variables in global execution context and set to "undefined," not filled w/ variables until executed

// 2. Execution Phase
// Execute code line by line
// Create a new execution context for each function call (new execution context, like a nested on, for each function, going through memory creation phase etc.)