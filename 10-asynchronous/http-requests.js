/* HTTP Requests

HyperText Transfer Protocol is the protocol for sending and receiving data on the web.

HTTP is a client/server protocol. Requests are initiated by the client (you / usually a webrowser) and the server will answer with a "response" which can be HTML, CSS, JS files, images, etc. 
or other resources or even data formatted as JSON or XML */

// Making Requests from JavaScript
// If you want to fetch some data and update a specific part of the page / DOM

// AJAX / XMLHttpRequest (XHR Object) is the old school way of doing this.

// Most common way is to use Fetch API, which is included with the window object in the browser.

// HTTP Methods:

// GET  - fetch data from a server
// POST - send data to a server
// PUT (PATCH)  - update data on a server
// DELETE - delete data from a server

// DevTools Network Tab -> extremely useful 


// AJAX / XHR Object

// AJAX - Asynchronous JavaScript And XML
// XML used to be most common data format, however it has been largely replaced by JSON

// XMLHttpRequest Object
// A built-in browser object that allows us to make HTTP requests. We can make requests to servers without having to refresh the page, making webpages much more dynamic.
// The Fetch API is best practice / modern way, but it's good to know how to use this.

// What are we doing here? TITLE?
// Initializing an XML HTTP Request Object
const xhr = new XMLHttpRequest();

// .open method 
// takes in 2 parameters -> 'type of HTTP request', 'the URL of the API we're fetching data from or the file'
xhr.open('GET', 'movies.json')

/* readyState has 5 possible values
    - 0: request not initialized
    - 1: server connection established
    - 2: request received
    - 3: processing request
    - 4: request finished and response is ready
*/
xhr.onreadystatechange = function() {
    if (this.readyState === 4 && this.status === 200) {
        // console.log(JSON.parse(this.responseText));
        const data = JSON.parse(this.responseText);
        data.forEach(function addMovie(movie){
            const listItem = document.createElement('li');
            listItem.innerHTML = `<strong>${movie.title}</strong>`;
            document.querySelector('#results').appendChild(listItem);
        })
    }
}

// Sending the Request with Send Method
xhr.send();
// Returns:
// 2
// 3
// 4
// Doesn't show 0 because request WAS initialized, and doesnt show 1 either when a connection's established.

// Could also use this.status to get the response (or status) code like '200'

