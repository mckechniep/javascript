//Events
//Actions or occurences that happen in the sytem you are programming, which the system tells you about so your code can react to them.
/* Clicking an element
 Typing into a text field
 hovering over an element
 submitting a form
 closing a window
 dragging/resizing an element */

// Event Listeners (
const clearBtn = document.querySelector("#clear");

// The JavaScript Way
//  .onclick
// clearBtn.onclick = function () {
//     alert('Clear Items!');
// };

// The most modern way, you take an HTMLL element or a DOM element and you an add an event listener
//  .addEventListener(type of event, callback func)
// clearBtn.addEventListener('click', function () {
//     alert('JS CLEARING WAY!');
// });

function onClear() {
  alert("call back function!");
}

// Passing in a callback function, drop the () otherwise it runs automatically
// clearBtn.addEventListener('click', onClear);

// .removeEventListener
// takes away the event listener for click and onclear - after 5 seconds here
// setTimeout(() => clearBtn.removeEventListener('click', onClear), 5000); // SetTimeout() takes in a function and miliseconds

// Clearing the shopping list
function remove() {
  const items = document.querySelectorAll("li");
  items.forEach((item) => item.remove());
}

clearBtn.addEventListener("click", remove);

// another way to clearing a list by changing innerHTML

// const clearBtn2 = document.querySelector('.btn-clear')

// function removeList() {
//     const list = document.querySelector('ul')
//     list.innerHTML= '';
// }

// clearBtn2.addEventListener('click', removeList);

// MOUSE EVENTS

const logo = document.querySelector("img");

function changeColor() {
  if (document.body.style.backgroundColor !== "hotpink") {
    document.body.style.backgroundColor = "hotpink";
  } else {
    document.body.style.backgroundColor = "white";
  }
}

function rightClick() {
    document.body.style.backgroundColor = 'blue';
}

// dblclick
logo.addEventListener("dblclick", changeColor);

// contextmenu (right click)
logo.addEventListener('contextmenu', rightClick);

// mousedown (fires when clicking and hold)
// mouseup (events fires after mousedown event - releasing the click)
// wheel (fires when scrolling with mouse wheel)

// mouseover (fires when mouse is over something)
// mouseout (fires when mouse leaves an event)

// dragstart (fires when dragging starts)
// drag (fires when dragging constantly)
// dragend (fires when dragging stops)