// Callback Hell

// function getData(endpoint) {
//     const xhr = new XMLHttpRequest();

//     xhr.open('GET', endpoint);

//     xhr.onreadystatechange = function () {
//         if ((this.readyState === 4) && (this.status === 200)) {
//             console.log(JSON.parse(this.responseText));
//         }
//     };

//     setTimeout(() => {
//         xhr.send();
//     }, Math.floor(Math.random() * 3000) + 1000);
// }

// getData('./movies.json');
// getData('./actors.json');
// getData('./directors.json');


// Promise.all() Method
// Can be used to handle multiple Promises at once
// This method can be particularly useful when working with APIs that return multiple datasets, or fetching data from multiple endpoints at the same time
// Takes in an array of promises
// Syntax:
// Promise.all([])
// Promise.all() can stand alone, but you usually need a .then() (and .catch()) to handle its results — otherwise, you won’t access the resolved values or errors.
function getData(endpoint) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
    
        xhr.open('GET', endpoint);
    
        xhr.onreadystatechange = function () {
            if (this.readyState === 4) {
                if (this.status === 200) {
                    resolve(JSON.parse(this.responseText));
                } else {
                    reject('Something fucked up!');
                }
            }
        };

        setTimeout(() => {
            xhr.send();
        }, Math.floor(Math.random() * 3000) + 1000);
    });
}


const moviesPromise = getData('./movies.json');
const actorsPromise = getData('./actors.json');
const directorsPromise = getData('./directors.json');

Promise.all([moviesPromise, actorsPromise, directorsPromise])
    .then((data) => {
        console.log(data); // returns array of arrays (movie array, actors arrray, directors array)
    })
    .catch((error) => console.log(error));

