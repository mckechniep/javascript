// Object Literal, a type of object, basically key-value pairs

const person = {
    name: 'Petey',
    age: 36,
    isAdmin: true,
};

let x;

// Accessing a property of an object using dot notation *More popular*
x = person.name;

// Accesing a property using brackets
x = person['age'];


// Nestsing - can have object within an object. We can also have an array within an object
const family = {
    name: 'McKechnie',
    size: 5,
    isAdmin: true,
    address: {
        street: '123 Main St',
        city: 'New York City',
        state: 'NY'
    },
    hobbies: ['music', 'sports']
};

// Accessing property of object within an object - you just chain them
x = family.address.city;

// Accessing array within an object using indexing
x = family.hobbies[1]
console.log(x);

// We can update properties of an object
person.name = 'Tommy';
console.log(person);

// We can delete properties altogether
delete person.age;
console.log(person);

// We can add new properties
person.hasChildren = false;
console.log(person);

// We can add a function as a property (a method) of an object
person.greet = function () {
    console.log(`Hello, my name is ${this.name}`) // or can do person.name
};

person.greet();

