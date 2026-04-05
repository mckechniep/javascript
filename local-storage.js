// Local Storage & Session Storage
// Properties on the window interface / window object that allow us to access a storage object, allowing us to store data directly in the browser.
// Data stored as key/value pairs, where the values *have* to be strings (as we cannot store JavaScript objects) 
// As we cannot store objects directly, we stringify objects to store them, and then later we parse them as an object to use them

// Local Storage & Session Storage are essentially the same - they share the same API, same methods, etc.
// Only minor difference:
// Local Storage -> does not expire
// Session Storage -> only lasts as long as the page is open

// Helpful methods
// 'key' -> the key that you want to use  'value' -> string value that you set
localStorage.setItem('key', 'value');       // Set a value with a key. 
localStorage.getItem('key');                // Get a value using the key
localStorage.removeItem('key');             // Remove item using the key
localStorage.clear();                       // Clear all values


// Example
function addItemToLocalStorage(item) {
    let itemsFromStorage; // Temporary variable that will hold array of items stored in local storage

    // Check if anything's in local storage already
    if (localStorage.getItem('items') === null) { // if nothing is in local storage
        itemsFromStorage = []; // then we set our variable to empty array
    } else { // if something does exist in local storage
        itemsFromStorage = JSON.parse(localStorage.getItem('items')); // then we assign it to our variable, but we have to convert it from a string to a real array with JSON.parse
    }

    itemsFromStorage.push(item); // push the new item (string) to the end of our array
    localStorage.setItem('items', JSON.stringify(itemsFromStorage)); // save our updated array to localStorage 
    // localStorage.setItem -> takes 2 arguments 'key' = 'items', and 'value' has to be a string so we use JSON.stringify
}
