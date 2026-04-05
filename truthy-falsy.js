// Truthy & Falsy
// When you pass something into an if-statement, it's going to be coerced to a Boolean *b/c type coercion - javascript implicitly changes the type*


let email = 'wank@wank.com';

if (email) { // coerced to a boolean, evaluates to true
    console.log("strings are 'truthy'")
}


const x = false;

if (x) {
    console.log('This is truthy')
} else {
    console.log('This is falsy')
}

// Falsy Values:
// - false
// - 0
// - """ or '' - empty string (no spaces)
// - null
// - undefined
// - NaN

// Truthy Values:
// - Everything else that is not falsy
// - true
// - '0' (as a String type)
// - 'fasle' (as a String type)
// - [] empty array
// - {} empty object
// - function () {} empty function

