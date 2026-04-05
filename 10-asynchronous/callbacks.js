// Callback functions - function passed to another function

// function toggle(e) {
//     e.target.classList.toggle('danger');
// }

// toggle is a callback function here, and note you lose the parenthesis when passing it in, otherwise it would call immediately
// document.querySelector('button').addEventListener('click', toggle); // not toggle()

const posts = [
    {title: 'Post One', body: 'This is our first post'},
    {title: 'Post Two', body: 'yoyo, second post muddafukka'}
];

// cb is naming convention for a callback function
function createPost(post, cb) {
    setTimeout(() => {
        posts.push(post);
        cb();
    }, 2000);
}

function getPosts() {
    setTimeout(() => {
        posts.forEach(function(post) {
            const newDiv = document.createElement('div'); // creates a new element but it exists in JavaScript memory only
            newDiv.innerHTML = `<strong>${post.title}</strong> - ${post.body}`;
            document.querySelector('#posts').appendChild(newDiv); // actually adds new HTML (newDiv) to our webpage
        });
    }, 1000);
};

// pass getPosts as a callback function
createPost({title: 'Post Three', body: 'Third post, make sure the structure here matches the posts array fool!'}, getPosts);

