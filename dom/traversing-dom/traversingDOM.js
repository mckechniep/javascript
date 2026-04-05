// Treaversing the DOM - Elements

// DOM is all nodes
// types of nodes - text nodes, comment nodes

// element nodes - any html tag on the page is an element node
// relationship amongst nodes - parents, sibling, child, etc. 


// Get child elements from parent
const parent = document.querySelector('.parent');
console.log(parent); // div class="parent"

let children;
children = parent.children; // .children is a property, returns an array-like structure
console.log(children); // HTMLCollection { 0: div.child, 1: div.child, 2: div.child, length: 3 }

// can access specific children using brackets
let childSpecific = parent.children[0];
console.log(childSpecific); // <div class="child">

// can access specific children properties as well
childSpecific = parent.children[0].innerText;
console.log(childSpecific); // Child 1

console.dir(children); // tells us all properties and methods we can do on children

// can change properties as well
parent.children[1].innerText = 'child 2 Switched up on ya!';

// can use firstElementChild and lastElementChild relationships to change shit
parent.firstElementChild.innerText = 'Child 1 BLAH BLAH';
parent.lastElementChild.innerText = 'Child 3 is last, what a LOSER!';



// getting parent elements from child elements
// .parentElement
let test;
test = document.querySelector('.child').parentElement;
console.log(test); // <div class="parent" style="border: 2px solid;"> ... </div>

const daParent = document.querySelector('.child');
console.log(daParent.parentElement); // <div class="parent" style="border: 2px solid;"> ... </div>

// can change element properties as well
daParent.parentElement.style.border = '2px solid';


// can also get sibling elements
const secondItem = document.querySelector('.child:nth-child(2)'); // css sudo-selector
console.log(secondItem); // <div class="child">child 2 Switched up on ya!</div>

// .nextElementSibling
console.log(secondItem.nextElementSibling.innerText); // Child 3 is last, what a LOSER!
let sibling = parent.children[2];
console.log(sibling); //<div class="child">Child 3 is last, what a LOSER!</div>

// .previousElementSibling
sibling.previousElementSibling.style.color = 'blue'; // changed child 2 to blue



