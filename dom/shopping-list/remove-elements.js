// Removing DOM Elements
// useful for like a delete button etc.

// 2 Methods: remove and removeChild

// .remove()
function removeClearButton() {
    document.querySelector('#clear').remove(); // selecting by ID #clear and then appending with .remove()
}

removeClearButton();

// .removeChild()
// expects the parameter you pass it to be a direct child of the parent // only works if the element you’re trying to remove is a direct child of the parent element you call it on.
function removeFirstItem() {
    const parent = document.querySelector('ul'); // selects first <ul>
    const child = document.querySelector('li'); // selects the first <li> 

    parent.removeChild(child); // removes the <li> from it's <ul> parent
}

// removeFirstItem(); // removes first item in shopping list

function removeItem(itemNumber) {
    const arrItems = document.querySelectorAll('.item');

    arrItems[itemNumber].remove();
}

removeItem(0); // Removes first item from shopping list
