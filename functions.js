// Function Basics

// creating a function
function sayFuckOff() {
    console.log('Fuck off');
}

// calling or invoking a function
sayFuckOff();

// defining or declaring a function
function add(num1, num2) { // Parameters - when you declare a function, parameters are the data/placeholders that you can pass in
    console.log(num1 + num2);
}

add(5, 10); // Arguments - when you call the function, the values you pass in are technically arguments

// parameters and arguments often user interchangeably but technically have diff meanings

function subtract(num1, num2) { // can use num1 and num2 again are okay because they're parameters of different functions. not global scope?**
    return num1 - num2; // return exits the function
}

const result = subtract(10, 2);
console.log(result);
console.log(subtract(20, 5));

// Default Parameters
function registerUser(user = 'Bot') {  // 'user' variable is not available outside of the function, it's in the function scope, not global, good to have a default value
// old way for defaulting:
    // if (!user) {
    //     user = 'Bot';
    // }
    return user + ' is registered';
}

console.log(registerUser('John'));


// Rest Parameter - gives an array of all arguments we passed in
function sum(...numbers) {
    return numbers;
}

console.log(sum(1, 2, 3)); // gives an array of all arguments we passed in

// can pass in an unlimited number of arguments using the rest operator
function loopy(...numbers) {
    let total = 0;

    for (const num of numbers) {
        total += num;
    }

    return total;
}

console.log(loopy(1, 2, 3, 9, 7));


// Objects as params
function loginUser(user) {
    return `The user ${user.name} with the ID of ${user.id} is logged in.`;
}

const user = {
    id: 1,
    name: 'Petey',
};

console.log(loginUser(user))

const user2 = {
    id: 2,
    name: 'Jimbo',
};

console.log(loginUser(user2));

// Can also pass in arguments like this:
console.log(
    loginUser({
        id: 3,
        name: 'Sara',
    })
);

// Arrays as Parameters
// function to get random number from array we pass in
function randomFromArray(array) {
    x = array.length;
    pick = Math.floor(Math.random() * (x));
    item = array[pick];

    console.log(item);
};

randomFromArray([1, 2, 3, 4, 5, 6, 7, 8, 9])