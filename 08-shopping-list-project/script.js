

const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const clearButton = document.getElementById('clear');
const itemFilter = document.getElementById('filter');
const formBtn = itemForm.querySelector('button');

let isEditMode = false;

function displayItems() {
    const itemsFromStorage = getItemsFromStorage();

    itemsFromStorage.forEach(addItemToDOM);
    // itemsFromStorage.forEach((item) => addItemToDOM(item));

    checkUI();
}

function onAddItemSubmit(e) {
    e.preventDefault();

    const newItem = itemInput.value;

    // Validate Input
    if (newItem === '') {
        alert('Please add an item!');
        return;
    }

    // Check for edit mode
    if (isEditMode) {
        const itemToEdit = itemList.querySelector('.edit-mode');

        removeItemFromStorage(itemToEdit.textContent); // remove from local storage
        itemToEdit.classList.remove('edit-mode'); // remove the class of .edit-mode
        itemToEdit.remove(); // remove from DOM
        isEditMode = false;
    } else {
        if (checkIfItemExists(newItem)) {
            alert('That item already exists!');
            return;
        }
    }

    // Create item as a DOM element
    addItemToDOM(newItem);

    // Add item to Local Storage
    addItemToLocalStorage(newItem);

    checkUI();

    itemInput.value = '';
}

// Create List Item on DOM
function addItemToDOM(item) {
    const li = document.createElement('li');
    li.appendChild(document.createTextNode(item))

    const button = createButton('remove-item btn-link text-red');
    li.appendChild(button);

    itemList.appendChild(li);
}


// Helper Functions
function createButton(classes) {
    const button = document.createElement('button'); // Creates a button - with no style just a reuglar, plain <button></button> element
    button.className = classes; // Assign 'classes' to the button's class attribute to give it visual stylings (assigned in our main function)
    const icon = createIcon('fa-solid fa-xmark');
    button.appendChild(icon);
    return button;
}

function createIcon(classes) {
    const icon = document.createElement('i'); // Creates an HTML tag <i> (originally meaning italics but modern web design sees it used as an inline incon element)
    icon.className = classes; // Assign 'classes' to the icon that we again get from the other helper function 
    return icon;
}

// Add List Item to Local Storage
function addItemToLocalStorage(item) {
    const itemsFromStorage = getItemsFromStorage();

    itemsFromStorage.push(item); // push the new item (string) to the end of our array
    localStorage.setItem('items', JSON.stringify(itemsFromStorage)); // save our updated array to localStorage 
    // localStorage.setItem -> takes 2 arguments 'key' = 'items', and 'value' has to be a string so we use JSON.stringify
}

// Get Items from Local Storage
function getItemsFromStorage(){
     let itemsFromStorage; // Temporary variable that will hold array of items stored in local storage

    // Check if anything's in local storage already
    if (localStorage.getItem('items') === null) { // if nothing is in local storage
        itemsFromStorage = []; // then we set our variable to empty array
    } else { // if something does exist in local storage
        itemsFromStorage = JSON.parse(localStorage.getItem('items')); // then we assign it to our variable, but we have to convert it from a string to a real array with JSON.parse
    }

    return itemsFromStorage;
}

function onClickItem(e) {
    if (e.target.parentElement.classList.contains('remove-item')) {
        removeItem(e.target.parentElement.parentElement);
    } else {
        setItemToEdit(e.target);
    }
}

function checkIfItemExists(item) {
    const itemsFromStorage = getItemsFromStorage();
    return itemsFromStorage.includes(item);
    // Is the same as doing this below  (because .includes returns true or false)
    // if (itemsFromStorage.inclues(item)) {
    //     return true;
    // } else {
    //     return false;
    // }
}

function setItemToEdit(item) {
    isEditMode = true;

    itemList.querySelectorAll('li').forEach((i) => i.classList.remove('edit-mode'));

    // Changing the color of the text when editing
    //item.style.color = '#ccc';
    // Could also set it to a CSS class: 
    item.classList.add('edit-mode')

    // Change 'Add Item' button into 'Update Item'
    formBtn.innerHTML = '<i class = "fa-solid fa-pen"></i> Update Item';
    formBtn.style.backgroundColor = '#228B22';

    itemInput.value = item.textContent;
}

function removeItem(item) {
    if (confirm('Are you sure?')) {

        // Remove item from DOM
        item.remove();

        // Remove item from local storage
        removeItemFromStorage(item.textContent); // we use .textContent because we're passing in the entire <li> DOM element originally
        // so we use .textContent to get "Milk" instead of <li>Milk <button class="remove-item">×</button></li>


        checkUI();
    }
}

function removeItemFromStorage(item) {
    let itemsFromStorage = getItemsFromStorage();

    // Filter out item to be removed
    itemsFromStorage = itemsFromStorage.filter((i) => i !== item); // .filter() returns a new array which we have to "capture"

    // Set items back to local storage
    localStorage.setItem('items', JSON.stringify(itemsFromStorage));
}

function clearAll(e) { // two ways to do this
    // First way, easiest way:
    // itemList.innerHTML = '';

    // Second way, more DOM-safe
    while (itemList.firstChild) { // while loop means it runs until list is empty
        itemList.removeChild(itemList.firstChild); // saying, while theres a firstChild in the itemList, remove it
    }

    // Clear from Local Storage
    localStorage.removeItem('items');
    // localStorage.clear() would also work here

    checkUI();
}

// Hide Filter when no items are on our list
function checkUI() {
    // clear input when UI is check
    itemInput.value = '';

    const items = itemList.querySelectorAll('li'); // can't be in global scope because it returns a static NodeList, so a frozen list of whatever <li> is at that moment, 
    // we need it within our function to get an up-to-date <li>

    if (items.length === 0) {
        clearButton.style.display = 'none';
        itemFilter.style.display = 'none';
    } else {
        clearButton.style.display = 'block';
        itemFilter.style.display = 'block';
    }

    formBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Item';
    formBtn.style.backgroundColor = '#333';
}

function filterList(e) {
    const items = itemList.querySelectorAll('li');
    const filterString = e.target.value.trim().toLowerCase();
    
    items.forEach(checkStrings); 
    
    function checkStrings(li) {
        const text = li.firstChild?.textContent?.toLowerCase() || '';
        if (text.includes(filterString)) {
            li.style.display = 'flex';
        } else {
            li.style.display = 'none';
        }
    };
}




// Event Listeners
itemForm.addEventListener('submit', onAddItemSubmit);
itemList.addEventListener('click', onClickItem);
clearButton.addEventListener('click', clearAll);
itemFilter.addEventListener('input', filterList);
document.addEventListener('DOMContentLoaded', displayItems)

checkUI();