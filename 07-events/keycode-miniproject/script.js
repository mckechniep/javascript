// KeyCode Mini-Project
// User presses a key, and we get the key properties returned:
// e.key e.keyCode e.code
// Using a for...in loop, an object

const page = document.querySelector('body');

function onKeyPush(e) {
    const keyOne = document.getElementById('key');
    keyOne.innerText = e.key;

    document.getElementById('keyCode').innerText = e.keyCode;
    document.getElementById('code').innerText = e.code;

};

page.addEventListener('keydown', onKeyPush);