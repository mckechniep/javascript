// Accessing the DOM
// DOM Selectors - Single Elements

let output;

output = document.documentElement; // gets everything in HTML tag
console.log(output);

let output3 = document.body; // can access just the body - usually where app lives
console.log(output3);

let output4 = document.head.children; // returns the direct children of the head
console.log(output4);

// document.doctype
// document.URL
// document.characterSet
// document.contentType

// document.forms - returns an array, you can access specific with [], and .id or .method to return ID or method (get)
// document.forms[0].id;
// document.forms[0].id = 'new-Id' - you can manipulate the html and change shit with JS

// document.links - returns an array, same as .forms
// document.links[0].href - get the link
// document.links[0].href = 'www.changingshitup.com' - can manipulate this too
// document.links[0].className = 'links-class' - can set the className via JS

// document.images; - returns a collection of images
// document.images[0].src; - returns a specific image source


let output2 = document.querySelectorAll('*'); // returns a node list, slighlty different, as this returns html collections which are array like but not arrays
console.log(output2);

// DOM Selectors - Multiple Elements

// querySeslectorAll()

const listItems = document.querySelectorAll('.item'); // returns a node list of class .items (an array)
// accessing properties of this array
console.log(listItems[1].innerText); // Orange Juice

// change color of these items to red
listItems.forEach((item, index) => { 
    item.style.color = 'red';
// using "if" statements to change propertiess
    if (index === 0) {
        item.innerText = 'Switching it Up'
    }
})

// we can use the forEach to change the properties because the way it works, it's structured like:
// forEach(function callback(currentItem, index, array)

// Returns all items by class name, as an HTML collection
const listItems2 = document.getElementsByClassName('item');
console.log(listItems2);

// To work with HTML collections using .forEach or other high order array methods, convert HTML collection to Array first
const listItems2Array = Array.from(listItems2);

listItems2Array.forEach((item) => {
    item.style.color = 'blue';
})

const listItems3 = document.getElementsByTagName('li');
console.log(listItems3);