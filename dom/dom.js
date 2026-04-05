// Document Object Model
// Programming interface for web/HTML elements
// DOM is the Structure of the web page that we can interact with / interface with using JavaScript (or other languages)
// Includes HTML tags, attributes, text nodes (text between tags)
// Tree structure - when you visualize the DOM, it's generally represented as a tree structure
// Everything in the DOM is a node

console.log(window); // top-most object in browser, document object is within it
console.log(window.document); // don't need window. because window is top level
console.dir(window.document); // to see properties and shit for document object

console.log(document); // preferred way of writing this (don't need window b/c its top level)
console.log(document.body); // to see the body element (Actual element and what is in it)
console.log(document.body.innerHTML); // we can use properties like innerHTML to see inner HTML / other properties like innerText etc

// Access all Links on a DOM
console.log(document.links[0]); // links is an array, so we can access them like an array with brackets

// document.body.innerHTML = '<h1>Hello World, we can change shit</h1>'; 

// document.write('Hello');

console.log(document.getElementById('main'));

