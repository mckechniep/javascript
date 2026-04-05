// Ternary Operator
// Shorter way of writing a conditional

const age = 19;

// Using an if statement
if (age >= 18) {
    console.log('You can vote');
} else {
    console.log('You cannot vote')
}

// Using the ternary operator
age >= 18 ? console.log('You can vote') : console.log('You cannot vote')

// 3 parts:
// (condition) ? (code that evaluates if condition is satisfied) : (code that happens if not)
// ? is like the 'if'
// : is sort of like the 'else'

// Using the ternary operator to assign a conditional value to a variable 
const canVote = age >= 18 ? true : false;
console.log(canVote) // true

const canVote2 = age >= 18 ? 'You can vote!' : 'You cannot vote';
console.log(canVote2) // You can vote

// Multiple Statements

const auth = true;
let redirect;

// Long Version
if (auth) { // auth is true
    alert('Welcome to dashboard!'); // code runs
    redirect = '/dshboard';
} else {
    alert('Access Denied');
    redirect = '/Login';
}
console.log(redirect); // '/dashboard'

// Shorter version with Ternary Operator:
// use a comma to do multiple things in one part of the ternary
const auth2 = false;
const redirect2 = auth2 ? (alert('Welcome to the dashboard'), '/dashboard') : (alert('Access denied'), '/Login');
console.log(redirect2); // '/Login'

// Using the && statement if there's no 'else' - or can use : null
const auth3 = false;
auth3 && console.log('Weclome to the dashboard'); 