// Try/Catch Satement
// Works to catch errors in JavaScript
// Most common way to handle errors with Async Await
// Syntax that allows us to write specific code if there's no error, as wel as specific code if there is an error
// Use try/catch statements when you're doing something that may result in an error and you want to handle that error - don't just fill your code with try/catch statements
try {
    console.log(x);
} catch(error) { 
    console.log('Your error is: ' + error);
}
// Output:
// Your error is: ReferenceError: x is not defined


function double(number) {
    if (isNaN(number)) {
        throw new Error(number + ' is not an error!');
    }
    return number * 2;
}

try {
    const y = double('herrooo')
    console.log(y)
} catch (error) {
    console.log(error);
}

// When 'const y = double(3)'
// Output: 
// 6

// When 'const y = double(herrooo)'
// Output:
// Error: herrooo is not an error!
//     at double (try-catch.js:17:15)
//     at try-catch.js:23:15
