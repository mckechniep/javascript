// Loop is a control structure that allows iteration in a program
// iteration is a process that's repeated again & again until a condition is met (or not met)

// For Loop
// for ([initialExpression]; [conditionExpression]; [incrementExpression])
//     statement;

// initialExpression - Initializes a variable/counter
// conditionExpression - As long as this is true, the loop runs. It is the condition that the loop will continue to run as long as it is met (or until the condition is false)
// incrementExpression - Expression that will be executed after each iteration of the loop. Usually increments the variable
// statement - Code that will be excecuted each time the loop is run, in the { } syntax

for (let i = 0; i <= 10; i++) { // can't use const, because it changes in each iteration
    console.log('Number ' + i);
}


// For Loop & If-Statement
for (let a = 0; a <= 10; a++) {
    if ( a === 7 ) {
        console.log('7 is my lucky #');
    } else {
        console.log('Number ' + a);
    }
}

// Nested Loops
for (let b = 1; b <= 10; b++) {
    console.log('Number ' + b);
    
    for (let j = 1; j <= 3; j++) {
        console.log(`${b} * ${j} = ${b * j}`);  // 
    }
}
// Number 1
// 1 * 2 = 2
// 1 * 1 = 1
// 1 * 3 = 3
// Number 2
// 2 * 1 = 2
// 2 * 2 = 4
// 2 * 3 = 6

// Loop through an Array 
// Access 'Kyle' and write something
// (forEach method is better though)
const names = ['Brad', 'Petey', 'Kyle', 'Alec', 'Tommy']

for (let n = 0; n < names.length; n++) {
    if (n === 2 ) {
        console.log(`${names[2]} is my older bro!`);
    } else {
        console.log(names[n]);
    }
}

// Break & Continue Statements

// Break - break out of an entire loop

// Continue - skip code and move along to the next iteration