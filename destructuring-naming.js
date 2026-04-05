// Naming and destructing variable names from Object literals

// Creating an object where key and value are the same (where the value is a variable you're bringing in from somewhere else),
//  you don't have to add both, you can lose the value
const firstName = 'Pete';
const lastName = 'McKechnie';

const person = {
    firstName,
    lastName,
}

console.log(person.firstName); // returns 'Pete'

// Destructuring - pulling variables out of objects

const todo = {
    id: 1,
    title: 'clean up',
    completed: false,
    user: {
        name: 'Johnny',
    },
    dueDate: {
        day: 7,
        month: 'June',
    }
};

// If i want to create a variable of ID with the ID of that todo, could do:
const id = todo.id;
console.log(id)

// Better way is to Destructure properties from the object like so:
const { title, completed } = todo;
console.log(title);
console.log(completed);

// works with nested objects as well
const { user } = todo;
console.log(user); // returns {name: 'Johnny'}

// to get specific nested properties, you destructure again basically:
const { dueDate: { month } } = todo;
console.log(month);


// Renaming keys

const dog = {
    name: 'Wiggles',
    age: 3,
    weight: 55,
    isGoodGirl: true,
    breed: {
        first: 'Pitbull',
        second: 'Amstaff',
    },
};

const { 
    name: Snoopy, 
    age, 
    weight 
} = dog;

console.log(Snoopy); // returns 'Wiggles'

// Curly braces -> destructuring
// no curly braces -> renmaing

// Destructuring Arrays
const myArray = [1, 2, 3, 4, 5];
/* Use brackets for destructuring arrays:
    1. Setup like:
        const [] = myArray;  
    2. Enter in variable names for elements by index like [first, second]
    spread operator contains an array w/ remaining values in array: */
const [first, second, ...rest] = myArray; 

console.log(first, second, rest); // returns 1 2 [3, 4, 5]
