// Challenge is to insert a button to the shopping list that looks just like the previous one.

// grab a list item using brackets then change it / duplicate it?

// const newItemText = document.createTextNode('2 bricks of black tar heroin please');

// const newShoppingItem = document.createElement('li');
// newShoppingItem.className = 'item';

// newShoppingItem.appendChild(newItemText);

// document.querySelector('ul').appendChild(newShoppingItem);



// Quick Method
function createListItem(item) {
    const li = document.createElement('li'); // create an element node

    li.innerHTML = `<strong>${item}</strong> 
        <button class="remove-btn"><i class="fas fa-times"></i></button>`; // set the inner HTML to that element node
    
    document.querySelector('.item-list').appendChild(li); // appended our element "li" to the appropriate class .item-list
};



// Cleaner Way & More Performative
// creating ourselves is safer as we avoid html injection
// better when using event handlers
function createNewItem(item) {
    const li = document.createElement('li'); // create our list item
    const text = document.createTextNode(`${item}`); // creating text
    li.appendChild(text); // appending text to our list item

    const button = document.createElement('button'); // create button
    button.className = 'remove-btn'; // set button className to the same as HTML ones
    
    const icon = document.createElement('i'); // create icon
    icon.className = 'fas fa-times'; // set icon className to the same as HTML ones

    button.appendChild(icon); // button needs the icon
    li.appendChild(button); // list item needs the button
    
    document.querySelector('.item-list').appendChild(li); // append our list item to the DOM
}

createListItem('2 kilos of smack my bru');
createNewItem('6 bricks of yakk')

// Better method would b e to separate out and create new functions for creating icon, buttons, etc. 
// more modular and easier to reuse.