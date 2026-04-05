// Fetch API
// There are options you can pass into your request
// Method, Headers and Body Options

// Method
// If you want to make a POST, PUT or DELETE request, you have to specify that as the method

// Headers
// Headers option to send any custom HTTP headers that we want, for example to specify the type of data we're sending in a POST request
// or custom headers for authentication

// Body
// Body option, usually carries data to submit to the backend

// RESTful API -> a type of API that has standards as far as methods you use, and the endpoints follow a certain structure
// usually RESTful API's have CRUD functionality (create, read, update, delete)

function createPost(post) {
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: post.title,
            body: post.body
        }),
        headers: {
            'Content-Type': 'application/json',
            token: 'abc123'
        }
    })
        .then((res) => res.json())
        .then((data) => console.log(data));
}

createPost({title: 'TitleFUCK', body: 'SUCK MY DICK'});

// console logs:
// {
//     "title": "TitleFUCK",
//     "body": "SUCK MY DICK",
//     "id": 101
// }

// You can use network tab to see headers, payload, and status code (HTTP status)