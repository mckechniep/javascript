// High Order Array Methods (cont')

// Array.map()
// allows us to create a new array by applying a function to each element of an existing array
// we can return anything we want to be put in this new array

// Array.map to return an array with doubled values
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const doubleNumbers = numbers.map((n) => n * 2);
console.log(doubleNumbers);

// Doing the same w/ Array.forEach()
const doubleNumbers2 = [];

numbers.forEach((n) => {
  let x = n * 2;
  doubleNumbers2.push(x);
});
console.log(doubleNumbers2);



const companies = [
  { name: "Company One", category: "Finance", start: 1981, end: 2004 },
  { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
  { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
  { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
  { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
  { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
  { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
  { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
  { name: "Company Nine", category: "Retail", start: 1981, end: 1989 },
];

// create an array of company names -  no objects / just strings
const companyNames = companies.map((n) => 
    n.name
);
console.log(companyNames);

// create array with company names + categories
const namesCategories = companies.map((n) => {
    return {
        name: n.name,
        category: n.category
    };
});
console.log(namesCategories);

// create an array of the length of each company in years
const companyAge = companies.map((company) => {
    // let age = company.end - company.start;
    return {
        name: company.name,
        age: company.end - company.start
    }
});
console.log(companyAge);


// Chaining map methods
const squareAndDouble = numbers
    .map((number) => Math.sqrt(number)) // whatever returned from this .map, becomes the .map(parameter) so the (sqRoot)
    .map((sqRoot) => sqRoot * 2);
console.log(squareAndDouble);

// Chaining different methods
const evenDoubled = numbers
    .filter((number) => number % 2 === 0)
    .map((evenNumber) => evenNumber * 2 );
console.log(evenDoubled);


// Array.reduce Method
// Used to reduce an array down to a single value 
// (i.e. an array for a shopping cart of products + prices, use .reduce to get total price)
// Array.reduce takes in:
//  - a function (like all the other high level array methods)
//  - three arguments: 
//          1. accumulator (aka previousValue ) - the single value returned by the reduce() method. It will contain the value returned by the callback function in each iteration.
//          2. currentValue - the current element that we're on, will change in each iteration
//          3. initial value - can be passed in as additional argument, whatever you want you're initial previousValue to be
//             (because the first loop wont have a previous value)


const array1 = [1, 2, 3, 4, 5]

const sum = array1.reduce(function (accumulator, currentValue) { 
    return accumulator + currentValue;
}, 0); // initial value
console.log(sum); // 15

// Array.reduce() as an arrow function
const sum2 = array1.reduce((acc, cur) => {
    return acc + cur;
}, 0);
console.log(sum2) // 15

// Using a for loop to do the same thing
const sum3 = function() {
    let acc = 0;
    for (const cur of array1) {
        acc += cur; // saying acc = acc + cur;
    }
    return acc;
}
console.log(sum3()); // 15


// Using Array.reduce() to get total price of items in an array:
const cart = [
    {
        id: 1, name: 'Product 1', price: 90
    },
    {
        id: 2, name: 'Product 2', price: 130
    },
    {
        id: 3, name: 'Product 3', price: 175
    },
];

const cost = cart.reduce((acc, cur) => {
    return acc += cur.price; // acc = acc + cur.price
}, 0);
console.log(cost); // 395