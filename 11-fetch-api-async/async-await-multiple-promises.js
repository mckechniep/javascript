// Async Await & Multiple Promises
// Getting multiple promises using Async/Await


function getData(endpoint) {
    // This function returns a Promise that will eventually resolve with data from the API
    // A Promise is an object representing the eventual completion (or failure) of an async operation
    return new Promise((resolve, reject) => {
        // Create a new XMLHttpRequest object - this is the older way to make HTTP requests
        // (modern code typically uses fetch() instead)
        const xhr = new XMLHttpRequest();

        // Configure the request: 'GET' method to the URL provided in 'endpoint' parameter
        xhr.open('GET', endpoint);

        // Set up a callback function that runs whenever the readyState of the request changes
        // readyState tracks the progress of the request (0=unsent, 1=opened, 2=headers received, 3=loading, 4=done)
        xhr.onreadystatechange = function () {
            // Check if request is complete (readyState 4) AND successful (status 200 = OK)
            if (this.readyState === 4) {
                if (this.status === 200) {
                // Request succeeded! Parse the JSON response text into a JavaScript object
                // and call resolve() to fulfill the Promise with this data
                resolve(JSON.parse(this.responseText));
            } else {
                // If we're here, either the request isn't done yet, or it failed
                // Call reject() to mark the Promise as failed with an error message
                reject('it fucked up!');
            }
        }
    };

        // Wrap the send() in a setTimeout to simulate network delay
        // This adds a random delay between 1-4 seconds (1000ms + random 0-3000ms)
        setTimeout(() => {
            // Actually send the HTTP request to the server
            xhr.send();
        }, Math.floor(Math.random() * 3000) + 1000);
    });
}

// Async Function to Return Multiple Promises
// looks much cleaner than old .then() method
async function getAllData()  {
    const movies = await getData("./movies.json");
    console.log(movies);
    const actors = await getData("./actors.json");
    console.log(actors);
    const directors = await getData("./directors.json");
    console.log(directors);
}

getAllData();


// in comparison to .then() method:
// getData('./movies.json')
//   .then((movies) => {
    //     console.log(movies);
    //     return getData('./actors.json');
    //   })
    //   .then((actors) => {
        //     console.log(actors);
        //     return getData('./directors.json');
        //   })
        //   .then((directors) => {
            //     console.log(directors);
            //   })
            //   .catch((error) => console.log(error));
            
console.log("This runs before the async functions, because they're async and this is not");

// Fetch API & Async/Await
// Using the Fetch API (instead of old XMLHttpRequest/XHR way)
async function getAllDataWithFetch() {
    const moviesRes = await fetch("./movies.json");
    const movies = await moviesRes.json();

    const actorsRes = await fetch("./actors.json");
    const actors = await actorsRes.json();

    const directorsRes = await fetch("./directors.json");
    const directors = await directorsRes.json();

    console.log('Using the FetchAPI is even cleaner:', movies, actors, directors);
}

getAllDataWithFetch();


// Using Promise.all() with Async/Await
async function getDataPromiseAll() {
    const [moviesRes, actorsRes, directorsRes] = await Promise.all([
        fetch('./movies.json'),
        fetch('./actors.json'),
        fetch('./directors.json')
    ]);
    
    const movies = await moviesRes.json();
    const actors = await actorsRes.json();
    const directors = await directorsRes.json();
    
    console.log(movies, actors, directors);
}

getDataPromiseAll();
// Promise.all() takes an array of Promises and runs them ALL IN PARALLEL (at the same time)
// Instead of waiting for each fetch to complete before starting the next (sequential),
// all three fetch requests fire off simultaneously, making this much faster!
//
// await pauses execution until ALL promises in the array have resolved
// Promise.all() returns an array with results in the SAME ORDER as the input promises
//
// Array destructuring [moviesRes, actorsRes, directorsRes] unpacks the results
// in the same order as the promises were passed in
// so moviesRes gets the first result, actorsRes gets the second, directorsRes gets the third
//
// IMPORTANT: If ANY promise rejects (fails), Promise.all() immediately rejects the whole thing


// Using .then() with Promise.all() and Async/Await
async function getDataPromiseAll2() {
    const [movies, actors, directors] = await Promise.all([
        fetch('./movies.json').then(res => res.json()),
        fetch('./actors.json').then(res => res.json()),
        fetch('./directors.json').then(res => res.json())
    ]);

    console.log(movies, actors, directors);

}

getDataPromiseAll2();