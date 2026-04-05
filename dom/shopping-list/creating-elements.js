// We can create new elements using JavaScript and append them to the DOM. 
// createElement(), createTextNode(), appendChild()

// Creating an Element
const myDiv = document.createElement('div');
console.log(myDiv); // <div></div>

// Adding / Editing Attributes
// Adding a className
myDiv.className = 'myClassName';// <div class="myClassName"></div>

// Adding an ID
myDiv.id = 'myID'; // <div class="myClassName" id="myID"></div>

// .setAttribute() Method
myDiv.setAttribute('title', 'myTitle'); // <div class="myClassName" id="myID" title="myTitle"></div>

// .createTextNode() Method
// Preferred method for creating text and adding it to an element
const myText = document.createTextNode('Hello FuckFaces!'); // Hello FuckFaces!


// .appendChild() Method
// Appends, or inserts, what's in the () into whatever is before the .appendChild
myDiv.appendChild(myText); // <div class="myClassName" id="myID" title="myTitle">Hello FuckFaces!</div>

// Can also use .appendChild() to add stuff to the page as well
document.body.appendChild(myDiv); // "Hello FuckFaces!" is added to the html <body></body> (at the end)

// Can use .querySelector and .appendChild to be more precise about where you're adding elements
document.querySelector('ul').appendChild(myDiv); // "Hello FuckFaces!" is added to the html list <ul></ul>
