// Other Methods for Inserting into the DOM

// These are native DOM methods:
// .insertAdjacentElement(position, element)

// .insertAdjacentText(position, text)

// .insertAdjacentHTML(position, string)

// .insertBefore(newNode, referenceNode) 

// parentNode.insertBefore(newNode, referenceNode);
// It inserts newNode into parentNode, right before referenceNode.
// referenceNode must be a child of parentNode — or it will throw an error.




// insertAdjacentElement Example
function insertElement () {
    const filter = document.querySelector('.filter');

    const h1 = document.createElement('h1');
    h1.textContent = 'insertAdjacentElement Example';

    filter.insertAdjacentElement('beforebegin', h1); // ((First argument is the location - beforebeing, afterbeing, etc.), (second argument is what element to insert))
}

// insertAdjacentText Example
function insertText () {
    const item = document.querySelector('li');
    item.insertAdjacentText('afterend', 'insertAdjacentText Example')
}

// insertAdjacentHTML example
function insertHTML () {
    const htmlBtn = document.querySelector('#clear'); // or could access it with .clear-btn

    htmlBtn.insertAdjacentHTML('beforebegin', '<h2>insertAdjacentHTML Example</h2>');
}

// insertBefore Example
function insertBeforeItem() {
    const  ul = document.querySelector('ul');  // select the parent

    const li = document.createElement('li'); // create the element to insert
    li.textContent = 'insertBefore example'; // add text to our element

    const thirdItem = document.querySelector('li:nth-child(3)'); // select item inside the parent we want to insert before

    ul.insertBefore(li, thirdItem); // we call it on the parent
}


insertElement(); // 'insertAdjacentElement Example' above "Filter Items" heading

insertText(); // 'insertAdjacentText Example' after first list item

insertHTML(); // 'insertAdjacentHTML Example' as <h2> HTML shows before Clear All button

insertBeforeItem(); // 'insertBefore example' inserted before the 3rd list item 

/*
<!-- beforebegin -->
<p>
    <!-- afterbegin -->
    foo
    <!-- beforeend -->
</p>
<!-- afterend -->
*/


// Custom insertAfter() challenge
// newEl is a new elemnt

// existingEl is an element in the DOM that you want to insert your new element after

// existingEl = find it's child, then insert before the child

function insertAfter(newEl, existingEl) {
    const parent = existingEl.parentNode;
    parent.insertBefore(newEl, existingEl.nextSibling);
}

// New element to insert
const listNew = document.createElement('li');
listNew.textContent = 'NEW SHIT WHERE DA FUCK WE AT?'

// Existing element to insert after
const firstItem = document.querySelector('li:nth-child(2)');

// Calling Custom function
insertAfter(listNew, firstItem);