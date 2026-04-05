// Asynchronous JavaScript
// Events are asynchronous


// At it's core, JavaScript is synchronous - meaning everything happens one at a time, each line of code is executed one at a time, and one line has to be executed before the next line starts
// JavaScript is also single-threaded
// Execution context contains the currently running code and everything that aids in its execution. It runs on the thread of execution (a single thread), a thread has a call stack & memory
// Thread of execution - single sequential thread of control


// We can write asynchronous JS with APIs

// Task Queue (Callback / Event Queue) - data structure just like a stack, FIFO (first in first out)

// Event Loop - monitors task queue and call stack, and once call stack is empty, the event loop lets in the next callback to the call stack to get executed like any other function.
// Promises - we can use promises instead of callbacks

// Timing Functions

// setTimeout & clearTimeout Functions

// setTimeout
// 1st argument - takes in a function, 2nd argument - time in miliseconds
setTimeout(function () {
    console.log('Hello from callback');
}, 2000)

console.log('Hello from global scope');

// we will always get "Hello from global scope" returned first 
// even if we change miliseconds to zero, because the callback function gets put onto the task queue and waits for the call stack to clear 

// passing setTimeout a function
setTimeout(changeText, 2000);

function changeText() {
    document.querySelector('h1').textContent = 'Hello from callback';
}

// clearTimeout
// can clear a timeout
const timerId = setTimeout(changeText, 3000);

document.querySelector('.cancel').addEventListener('click', () => {
    console.log(timerId);
    clearTimeout(timerId); //clearTimeout has to get the timerId
});


// setInterval & clearInterval

// setInterval
const intervalID = setInterval(myCallback, 1000);

function myCallback() {
    console.log(Date.now());
};

// clearInterval
document.querySelector('.clear').addEventListener('click', () => {
    clearInterval(secondInterval);
})

let secondInterval;

function startChange() {
    if (!secondInterval) {
        secondInterval = setInterval(changeColor, 1000);
    }
}

function changeColor() {
    if (document.body.style.backgroundColor !== 'black') {
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
    } else {
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
    }
}

document.querySelector('.start').addEventListener('click', startChange);