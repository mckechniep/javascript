// If Statements
// Controls flow of programming
// if (condition) then execute { }
if (true) {
    console.log('Runs if true passes');
};

;

// Can do if statements with a number of different operators like > >= != === etc.

// Can use 'else'
let x = 12;
let y = 10;
if (x) {
    console.log('nothing')
} else {
    console.log('this runs in cases where if { } doesnt')
}

// if statement blocks have their own scope (can't access variables outside of them)

// short-hand exists for if statements, but not recommended
if (x > y) console.log('this is an if statement');
else console.log('with an else part');


// Else-If and Nesting
const d = new Date(10, 30, 2022, 8, 0, 0);
const hour = d.getHours();

console.log(hour);

if (hour < 12) {
    console.log('good morning');
} else if (hour < 18) {
    console.log('good afternoon');
} 
else {
    console.log('good night');
}

// Nested If Statements
// can nest if statements within if statements
if (hour < 12) {
    console.log('good morning');

    if (hour === 6) {
        console.log('wake up')
    }
} else if (hour < 18) {
    console.log('good afternoon');
} 
else {
    console.log('good night');
}

// can use && 'and'
// can use || 'or'