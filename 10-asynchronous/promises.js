// Promises
// A promise is an object that represents the eventual completion or failure of an asynchronous operation
// Asynchronous and Non-Blocking (rest of the code continues to execute)
// Goes through microtask queue, not regular task queue
// For example, the Fetch API returns a promise

// Creating a Promise
// Promise constructor
const myPromise = new Promise((resolve, reject) => {
    // Do some async task
    setTimeout(() => {
        console.log('Async task complete');
        resolve();
    }, 1000);
}); 

myPromise.then(() => {
    console.log('Promise consumed..')
});

console.log('Hello from global scope - non-blocking shizz');

// Hello from global scope - non-blocking shizz promises.
// Async task complete promises.
// Promise consumed..

// .then can be put directly on the promise (instead of on a variable)

new Promise((resolve, reject) => {
    // Do some async task
    setTimeout(() => {
        console.log('Async task 2 complete');
        resolve();
    }, 1000);
}).then(() => console.log('promise 2 consumed')); 


// Returning data from a promise
// 1. Pass some value to resolve() 
// 2. This value then becomes the argument that .then() callback receives
new Promise((resolve, reject) => {
    // Do some async task
    setTimeout(() => {
        resolve({ name: 'Jimbob', age: 92 });
    }, 1000);
}).then((user) => console.log(user)); 
// whatever value you gave to resolve() will automatically be passed as the argument to the function in .then()

// Handling Errors
const getUser = new Promise((resolve, reject) => {
    // Do some async task
    setTimeout(() => {
        let error = true; // flag for an error, if false, runs and returns 'SmokeyPete' + age

        if (!error) {
            resolve({ name: 'SmokeyPete', age: 36 });
        } else {
            reject('Error: Some shit fucked up!!')
        }
    }, 1000);
});

getUser
    .then((user) => console.log(user))
    .catch((error) => console.log(error)) // .catch -> have to use catch to "catch" our error message
    .finally(() => console.log('Shit is happening')); // .finally -> will run either way (if promise is resolved or rejected)

// Hello from global scope - non-blocking shizz 
// Async task complete 
// Promise consumed.. 
// Async task 2 complete 
// promise 2 consumed 
// Object { name: "Jimbob", age: 92 }
// Error: Some shit fucked up!! 
// Shit is happening