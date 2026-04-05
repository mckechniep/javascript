// Replacing Elements

// .replaceWith function
function replaceFirstItem() {
    const firstItem = document.querySelector('li:first-child');

    const liMine = document.createElement('li');
    liMine.textContent = 'sHIT i made up';

    firstItem.replaceWith(liMine);
}

replaceFirstItem();


// .outerHTML
function replaceSecondItem() {
    const secondItem = document.querySelector('li:nth-child(2)')

    secondItem.outerHTML = '<li> CHANGED SHIT UP YA SEE</li>';
}

replaceSecondItem();


// replace all items as an array, with a .forEach
const listOfItems = document.querySelectorAll('li') // get all items as a lsit with .querySelectorAll, assign to listOfItems [array]

function nameChange(scrub) {
    scrub.outerHTML = '<li>dumbass mothafucka</li>';
}

listOfItems.forEach(nameChange);



// .replaceChild - replace something by selecting parent element
function replaceChildHeading() {
    const header = document.querySelector('header');   // ✅ selects the <header> element
    const h1 = document.querySelector('header h1');   // ✅ selects the <h1> inside <header>

    const h2 = document.createElement('h2');  // ✅ creates a new <h2> element
    h2.id = 'app-title';                    // ✅ sets the ID
    h2.textContent = 'shoppinglist numero dos';  // ✅ sets text content

    header.replaceChild(h2, h1);         // ✅ replaces the old h1 with new h2
}

replaceChildHeading();