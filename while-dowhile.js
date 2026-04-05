// While and Do While Loops

// Syntax of a While Loop
let i = 0;
while (i <= 20) {
    console.log('Number' + i);
    i++;
}

// For Loop when you know the number times you want to run, while loop when you don't

// Loop over arrays
const arr = [10, 20, 30, 40];
let a = 0;

while (a < arr.length) {
    console.log(arr[a]);
    a++;
}

// Nested While Loops
let b = 0;
while (b <= 5) {
    console.log('Number' + b);

    let c = 1;
    while (c <= 5) {
        console.log(`${c} * ${b} = ${c * b}`);
    c++;
    }
    b++;
}

// Do While Loops 
let d = 0;
do {
    console.log('Number' + d);
    d++;
} while (d <= 20);

// do while loops always run at least once, even if condition is false / never met, because the do block runs first, before the condition is checked.
let e = 20;
do {
    console.log('Number' + e);
    e++;
} while (e <= 6);