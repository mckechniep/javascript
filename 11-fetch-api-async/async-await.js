// Async & Await

// alternate way to consume promises instead of .then syntax
// Modern and often considerd best-practice
// async await is cleaner than .thens because it reads like asynchronous code, from top to bottom.

// How to Consume a Promise
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({ name: 'Pistol Pete', age: 36 })
    }, 2000)
});

// To consume with .then(), it'd be like this:
// myPromise.then((data) => console.log(data));

// To consume this using Async Await
// It has to be in a function that is asynchronous
// Create function and add 'async' to make this asynchronous
async function getPromise() {
    // set a variable to the promise:
    const response = await myPromise; // need to use await here because this is an asynchronous operation, needto wait for it
    console.log(response);
}

getPromise();

// Output:
// {name: 'Pistol Pete', age: 36}


// This is the preferred method for most developers
// It reads better top -> bottom, and it is cleaner etc
async function getUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users'); // no .then() here, because we're awaiting the request and putting it into 'res'
    const data = await res.json();

    console.log(data);
}

getUsers();

// Output:
// Array(10) [ {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…} ]

// This is the .then() way, an example so we can clearly compare how much cleaner and better the Async way is. 
function getUsersOldWay() {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((res) => {
        return res.json()
    })
    .then((data) => {
        console.log(data)
    });
}

getUsersOldWay();

// Output:
// Array(10) [ {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…} ]

// Async with Arrow Functions
// The 'async' placement goes before the paranthesis
const getPosts = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts'); // no .then() here, because we're awaiting the request and putting it into 'res'
    const data = await res.json();

    console.log(data)
}

getPosts();

// Output:
// Array(100) [ {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, … ]