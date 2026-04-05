// Fetch API & Error Handling

// Sometimes when dealing with HTTP & making requests, you'll get response back that you don't want - like a 404 Not Found, or 401 Not Authorized

// Common Responses
// 200 - Success
// 201 - Created
// 204 - No Content

// 301 - Resource Moved

// 400 - Bad Request
// 401 - Unauthorized
// 403 - Forbidden
// 404 - Not Found

// 500 - Error on Server

fetch('https://tools-httpstatus.pickup-services.com/200')
    .then((res) => {
        return res;
    })
    .then(() => {
        console.log('success!');
    });
// Output:
// success!

// Note this issue with Fetch & 404 / other error responses:
// Even though we're getting a 404 error here, our .then 'success' will run
// and our .catch will not run here 
fetch('https://tools-httpstatus.pickup-services.com/404')
    .then((res) => {
        return res;
    })
    .then(() => {
        console.log('success #2 ya boi!');
    })
    .catch((error) => {
        console.log(error)
    });
// Output:
// GET https://tools-httpstatus.pickup-services.com/404 404 (Not Found)
// success #2 ya boi!

// .catch() does run on a network error
fetch('https://hello44.net')
    .then((res) => {
        return res;
    })
    .then(() => {
        console.log('success #2 ya boi!');
    })
    .catch((error) => {
        console.log(error)
    });
// Output:
// GET https://hello44.net/ net::ERR_NAME_NOT_RESOLVED
// TypeError: Failed to fetch
//    at fetch-api-errors.js:42:1

// Using .catch() to handle error response

// .status, .statusText & .ok

// .status 
// - contains the HTTP status code of the response

// .statusText 
// - contains the status message corresponding to the HTTP status code

// .ok 
// - contains a Boolean stating whether the response was successful (true) or not (false)
// - anything outside of 200 - 299 returns false 
fetch('https://tools-httpstatus.pickup-services.com/404')
    .then((res) => {
        console.log(res.status);
        console.log(res.statusText);
        console.log(res.ok);
        return res;
    })
    .then(() => {
        console.log('we are getting there!');
    })
    .catch((error) => {
        console.log(error)
    });
// Output:
// GET https://tools-httpstatus.pickup-services.com/404 404 (Not Found)
// 404
// Not Found 
// false
//  we are getting there!

// .ok & catch()
// catch() will run here, and it gets passed the new error thrown
fetch('https://tools-httpstatus.pickup-services.com/404')
    .then((res) => { 
        if (!res.ok) { // if response is not ok
            throw new Error('Request Failed!'); // then throw a new Error
        }
    })
    .then(() => {
        console.log('success #3 ya boi!')
    })
    .catch((error) => {
        console.log(error);
    })

// .status & catch()
// Checking for a specific error response
fetch('https://tools-httpstatus.pickup-services.com/500')
    .then((res) => { 
        if (res.status === 404) { 
            throw new Error('404 Error bubba!')
        } else if (res.status === 500) {
            throw new Error('500 server error')
        } else if (res.status !== 200) {
            throw new Error('Request failed!!!')
        }
    })
    .then(() => {
        console.log('success #4 ya boi!')
    })
    .catch((error) => {
        console.log(error);
    })
// Output
// From API's /404 Endpoint: 
// GET https://tools-httpstatus.pickup-services.com/404 404 (Not Found)
// Error: 404 Error bubba!

// From API's /500 Endpoint:
// GET https://tools-httpstatus.pickup-services.com/500 500 (Internal Server Error)
// Error: 500 server error





// Axios vs Fetch
// Axios is a 3rd party library
// Unlike Fetch API, Axios does fire off .catch if we hit an error (see example above)

