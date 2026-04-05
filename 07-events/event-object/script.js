


/*

'target' - element that triggered the event
'currentTarget' = the element that the event listener is attached to (can be the same as the 'target')
'type' - the type of event that was trigged

*/
const logo = document.querySelector('img');

function onClick(e) {
    console.log(e.target);
    console.log(e.currentTarget); // will do the same thing in our example, b/c event is attached to image (and nothings nested in img)  <img src="images/note.png" alt>​
    e.target.style.backgroundColor = 'black'; // you can access the event that's click on with e.target and do shit like change color
}

logo.addEventListener('click', onClick); // <img src="images/note.png" alt>​

document.body.addEventListener('click', function (e) {
    console.log(e.target);
    console.log(e.currentTarget); 
}) 
// returns two different things:
// <li>​…​</li>​flex
// <body>​…​</body>​
// On the webpage, I clicked the list item, but because the event listener is attached to the Body (above the list item)
// then i got the <li>​…​</li>​flex returned (logged in console) for e.target, and the <body>..</.body> returned for e.currentTarget

// this is event bubbling, events bubble up.

//---------------------


// 'type' - the type of event that was trigged

function typeExample(e) {
    console.log(e.type);
}

const header = document.querySelector('h1');

header.addEventListener('click', typeExample); // returns click (the type of event)


// 'timeStamp' - the time that the event was triggered (in miliseconds? i think?)
// 'clientX'- x position of the mouse click, relative to the window/browser's viewport (x is left to right), so the value returned is relative to the left side. Origin 0,0: top-left of window
// 'clientY'- Y position of the mouse click, relative to the window/browser's viewport (y is top to bottom), so the value returned is relative to the top side. Origin 0,0: top-left of window
// 'offsetX'- mouseclick relative to the element's top left corner (Origin 0,0: top-left of element's content area)
// 'offsetY'- mouseclick relative to the element's top left corner (Origin 0,0: top-left of element's content area)
// 'pageX' - x position of the mouse click, relative to the entire web page (similar to window)
// 'pageY' - y position of the mouse click, relative to the web page (similar to window)
// 'screenX' - x position of the mouse click, relative to the entire monitor


// prevent default method, stop a method's default behavior

document.querySelector('a').addEventListener('click', function (e) {
    e.preventDefault();

    console.log('Link clicked, but stopping default behavior')
})
// when clicking 'Google Mofo' link, doesn't go through, get console message:  'Link clicked, but stopping default behavior'