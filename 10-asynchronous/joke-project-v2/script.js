// Joke Generator Project

// JSON Returned by API:
// {
//       "categories": [ ],
//       "created_at": "2020-01-05 13:42:22.089095",
//       "icon_url": "https://api.chucknorris.io/img/avatar/chuck-norris.png",
//       "id": "pAG1uEqPT9KHrA06OFevaw",
//       "updated_at": "2020-01-05 13:42:22.089095",
//       "url": "https://api.chucknorris.io/jokes/pAG1uEqPT9KHrA06OFevaw",
//       "value": "Chuck Norris can have his cake and eat it too."
// }

// Notes:
// when button pressed
// xhr fetchs from api
// parse response to get value part of json
// create a DOM element with value part in it
// append it to DOM correctly to display

const button = document.querySelector('#joke-btn'); // selecting button id

const displayArea = document.querySelector('.joke'); // selecting the div class (of joke)



function getJoke() {
     // Create a new XMLHttpRequest object — this lets us make HTTP requests to a server
    const xhr = new XMLHttpRequest();

    // Initialize a GET request to the Chuck Norris joke API endpoint (no request is sent yet — this just prepares the request)
    xhr.open('GET', 'https://api.chucknorris.io/jokes/random');

    // Define an event handler that runs every time the request’s readyState changes
    xhr.onreadystatechange = function() {
        // Check that the request is complete (readyState 4) and successful (HTTP status 200)
        if (this.readyState === 4 && this.status === 200) {
            // Parse the JSON string returned by the API into a JavaScript object
            const data = JSON.parse(this.responseText);

            // Display the 'value' property from the API in the .textContet of our 'displayArea (div of .joke)
            displayArea.textContent = data.value;
        }
    };

    // Actually send the request to the server (the GET request defined above)
    xhr.send();
    
}

// Attach an event listener to the "button" element that runs getJoke when clicked
button.addEventListener('click', getJoke);

// When the DOM content finishes loading, automatically call getJoke once
document.addEventListener('DOMContentLoaded', getJoke);
