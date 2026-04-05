// Other ways to create objects
// create an empty object
const todo = {};

// add properties
todo.id = 1;
todo.name = 'Shopping';

console.log(todo);

// We can also use the Object Constructor
const todos = new Object();

// add properties
todos.id = 2;
todos.name = 'Homework';
todos.completed = false;

console.log(todos);

const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};

const obj3 = {obj1, obj2}; // nesting

// Spread operator combines all objects at the top level
const obj4 = {...obj1, ...obj2} 
console.log(obj4);

// Object methods
// Assign method
const obj5 = Object.assign({}, obj1); // first argument is {} sets empty object, second argument gets assigned to first
console.log(obj5);

// Arrays of Objects
const getDone = [
    { id: 1, name: 'Jits Class'},
    { id: 2, name: 'Read'},
    { id: 3, name: 'Meditate'}
];
console.log(getDone);

// Accessing a specific object within an array
getDone[1];
console.log(getDone[1]);

// Accessing a property of an object within an array
getDone[2].name;
console.log(getDone[2].name);

// Keys method, returns an array of keys of an object
let x;
x = Object.keys(todo);
console.log(x);

// Getting the length of an object (how many properties it has)
x = Object.keys(todo).length;
console.log(x);

// Values method, returns an array of the values of an object
x = Object.values(todo);
console.log(x);

// Entries method, returns an array with arrays of key-value pairs of an object
x = Object.entries(todo);

// hasOwnProperty, we call this on the actual object, checks for property and returns a boolean 
x = todo.hasOwnProperty('name');
console.log(x);