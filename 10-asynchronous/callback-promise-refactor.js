// Callback to Promise Refactor
// Refactor code that uses callbacks into code that uses Promises. 
// We will see how using Promises can make code more readable and easier to maintain and how to handle errors when working with Promises.

const posts = [
    { title: 'Post One', content: 'This is our first post muddfukka.' },
    { title: 'Post Two', content: 'I like bops and vag. 2nd post!' }
];

// Code Using Callbacks:

// function createPost(post, cb) {
//     setTimeout(() => {
//         posts.push(post);
//         cb();
//     }, 2000);
// }

// function getPosts() {
//     setTimeout(() => {
//         posts.forEach(function(currentValue) {
//             const newDiv = document.createElement('div');
//             newDiv.textContent = currentValue.title;
//             document.querySelector('#posts').appendChild(newDiv);
//         })
//     }, 1000)
// }

// createPost({ title: 'Post Three', content: 'New shit dawg. 3rd post!' }, getPosts);

// Refactored to Use Promises:

function createPost(post) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = true; // error flag to either resolve (error = false) or reject promise (error = true)

            if (!error) { // if error is true
                posts.push(post); // then push 'post' onto our array 'posts'
                resolve(); // resolve promise
            } else {
                reject('Some shit fucked up!');
            }
        }, 2000);
    })
}

function getPosts() {
    setTimeout(() => {
        posts.forEach(function(currentValue) { //
            const newDiv = document.createElement('div');
            newDiv.textContent = currentValue.title + ':   ' + currentValue.content;
            document.querySelector('#posts').appendChild(newDiv);
        })
    }, 1000)
}

function showError(error) {
    const newH3 = document.createElement('h3');
    newH3.innerHTML = `<strong>${error}</strong>`;
    document.getElementById('posts').appendChild(newH3);
}

createPost({ title: 'Post Three', content: 'New shit dawg. 3rd post!' })
.then(getPosts) 
// .then() is a built-in Promise method that runs automatically if Promise resolves
// .then() gets value passed to resolve() -> there is none in this case, so getPosts runs its own thing
.catch(showError); 
// .catch() is built-in Promise method that runs automatically if Promise rejects
// .catch() gets value passed to reject() -> 'Some shit fucked up!' -> showError('Some shit fucked up!')

// .finally() is a built-in Promise method that runs regardless of Promise resolving or rejecting
// .finally() does not receive any arguments at all — as it doesn’t care whether the promise resolved or rejected
// It’s purely for something you want to run *no matter what*



// When Promise Resolves: 

// Post One: This is our first post muddfukka.
// Post Two: I like bops and vag. 2nd post!
// Post Three: New shit dawg. 3rd post!


// When Promise Rejects:

// Some shit fucked up!
