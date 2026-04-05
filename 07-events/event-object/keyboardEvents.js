// Keyboard events such as keydown, keyup, and keypress in JavaScript


const inputField = document.getElementById('item-input')



function onKeyPress(e) {
    console.log('keypress example');
}

function onKeyUp(e) {
    console.log('key up example');
}

function onKeyDown(e) {
    if (e.key === 'Enter') {
        alert('Ya done it now!') // pushing "Enter" key gives alert
    }

    if (e.keyCode === 8) {
        alert('KeyCore for Backspace / Delete, nice 1 faggot') // pushing "Backspace" key gives alert
    }

    if (e.code === 'Digit3') {
        console.log(`Nice job dickface, you pushed ${e.code}`) // pushing "3" key => Nice job dickface, you pushed Digit3
    }


}


//inputField.addEventListener('keypress', onKeyPress); // 'keypress' Fires when a pressed key produces a character (deprecated). **deprecated in modern browsers**
//inputField.addEventListener('keyup', onKeyUp); // 'keyup' fires when a pressed key is RELEASED. 
inputField.addEventListener('keydown', onKeyDown); // 'keydown' Fires when a key is pressed down (includes all keys).


// Properties of keyboard events:

// key
// key property is the actual character or key name ("a", "B", or "Enter", "ArrowLeft" etc.)



// keyCode
// keyCode is a numeric value associated with each key, i.e. Backspace keyCode is 8
// Every key on a keyboard has a keyCode, see them all here -> https://www.toptal.com/developers/keycode/table



// code
// code is the actual physical key's identifier on the keyboard, (pressing 'a' or 'A' ==> "KeyA")
// puts Key, or Digit (or it's name, etc.) before the key (pressing '1' ==> "Digit1")


// repeat
// repeat is really only meaningiful on keydown, because repeat is a boolean value that indicates whether a key is being held down. If a user presses & holds a key on the keyboard, the repeat value is "True" and repeats
// note that repeat is "False" for the very first keydown event


// shiftKey
// shiftKey => true if Shift was held during the event
// document.addEventListener('keydown', e => console.log(e.shiftKey)); // Hold Shift → true



// ctrlKey
// ctrlKey => true if Control (Ctrl) was held during the event
// document.addEventListener('keydown', e => console.log(e.ctrlKey)); // Hold Ctrl → true


// altKey
// altKey => true if Alt was held during the event (Option on Mac's)
// document.addEventListener('keydown', e => console.log(e.altKey)); // Hold Alt → true




// Example of .key:

// function onKeyDown2(e) {
//     document.querySelector('h1').innerText = e.key;
// };

// inputField.addEventListener('keydown', onKeyDown2); // h1's text changes to the key being pressed down


