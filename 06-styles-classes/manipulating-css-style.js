// Manipulating CSS Style & Classes in the DOM using Javascript
// JavaScript with CSS -> dynamic functionality

const text = document.querySelector('p');
const itemList = document.querySelector('.item-list');
const items = document.querySelectorAll('li');


function run () {
    //className
    // console.log(itemList.className);
    // text.className = 'dark'; // applies the CSS dark class, but overwrites it, so write this instead text.className = 'card dark'; 

    //.classList property
    // better way to toggle classes
    // console.log(itemList.classList); gives us something similar to an array, we can loop through it with .forEach

    itemList.classList.forEach((c) => console.log(c));

    // .add method
    // text.classList.add('dark');

    // .remove method
    // text.classList.remove('card');

    // .toggle
    text.classList.toggle('dark');

    // .style propery
    // can apply this to any CSS style
    // itemList.style.lineHeight = '3'; // changes the CSS spacing

    items.forEach((item, index) => {
        item.style.color = 'red';

        if (index === 2) {
            item.style.color = 'blue';
        }
    });
}

// Setting the Click Event
document.querySelector('button').onclick = run; // don't have () after function or it'll run automatically
