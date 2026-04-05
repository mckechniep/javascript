// Fetch API
// More modern way to communicate with servers & make HTTP requests (to APIs, or backend server, etc.)
// Fetch API returns a promise
// Available on the window object (so could do window.fetch() - but nobody does this)

// Syntax with .then() because returning a promise
// fetch('./movies.json').then();
// ***Different than usual Promise.then() syntax***
// First promise returned is a response object
// If you don't specify HTTP request, it will assume it's 'GET'
fetch('./movies.json')
    .then((response) => {
        console.log(response); // Logs response object
        // Response { type: "basic", url: "http://127.0.0.1:5500/fetch-api-async/movies.json", redirected: false, status: 404, ok: false, statusText: "Not Found", headers: Headers(9), body: ReadableStream, bodyUsed: false }
    });

// Fetching a JSON File
// Getting the data from Fetch using .json() Method
fetch('./movies.json')
    .then((response) => {
        return response.json(); // Returns json of response object
    })
    .then((data) => { // this .then() gets value returned by previous .then()
        console.log(data); // Logs array of movies
        // 0: Object { title: "Inception", year: 2010 }
        // 1: Object { title: "The Matrix", year: 1999 }
        // 2: Object { title: "Interstellar", year: 2014 }
        // 3: Object { title: "The Dark Knight", year: 2008 }
        // 4: Object { title: "Pulp Fiction", year: 1994 }
    });

// Other HTTP Libraries for this that are a bit easier
// Like Axios, which syntax is:
// axios.get().then() 
// -> first .then() has the data

// Fetching a Text File
// You can also use fetch api to get text data
fetch('./test.txt')
    .then((response) => response.text())
    .then((data) => console.log(data));


// Fetching from an API
// Likely the most common way you'll use fetch api
// Can fetch from public APIs, or data from your own backend (could be Node.js and framework like express etc.)
fetch('https://api.github.com/users/mckechniep')
    .then((response) => response.json())
    .then((response) => console.log(response));

// When working with an API:
// understand what kind of endpoints there are
// understand what data it returns
// does it need authentication / token / key


// Async Await
// Newer syntax for working with Fetch API or any Promises
// More common than .then()

