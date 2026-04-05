// Traversing the DOM - All Nodes

// Child Nodes

let output;
const parent = document.querySelector('.parent'); // get the parent node (to find the children of)

// .childNodes returns a NodeList of all child nodes of a DOM element / the parent node
output = parent.childNodes;
console.log(output); // NodeList(7) [text, div.child, text, div.child, text, div.child, text]  

console.log(parent.childNodes[3].textContent); // Child 2
console.log(parent.childNodes[0].textContent); // *Returns nothing just blank spaces in console*  It has a value — but it’s just the indentation and newline before your first child element, so white space.
                    // ^^^  This is a classic example of how .childNodes includes text nodes, not just elements — and how HTML whitespace (line breaks, spaces) affects the indexing.

// .firstChild & .lastChild
console.log(parent.firstChild); 
console.log(parent.lastChild.textContent = 'Hello'); 


// Parent Node

const child = document.querySelector('.child'); // get the child node (to find the parent of)
console.log(child); // <div class="child">Child 1</div>

console.log(child.parentNode); // <div class="parent">...</div>
console.log(child.parentElement); // <div class="parent">...</div>


// Sibling Nodes

const sibling = document.querySelector('.child:nth-child(2)');
console.log(sibling); // <div class="child">Child 2</div>

console.log(sibling.nextSibling); // #text (text node)
console.log(sibling.previousSibling); // #text (text node)


