// High-Order Array Methods

// View any methods or properties for the array using prototype ** deprecated -> obj.__proto__, it's now  { __proto__: ... }
const arrOne = [1, 2, 3, 4, 5];
console.log({ __proto__: arrOne });

// Array.forEach()
// forEach() calls a function for each element in an array. Doesn't return anything / has an 'undefined' return value. 

// Syntax:
// array.forEach(function(currentValue, index, arr), thisValue)
// function()   - Required. It's the function to run for each element in the array
// currentValue - Required. The value of the current element.
// index        - Optional. The index of the current element.
// arr          - Optional. The array of the current element
// thisValue    - Optional (default is 'undefined'). A value passed to the function as it's 'this' value.

const socials = ["Twitter", "LinkedIN", "Facebook", "Instagram"];

socials.forEach(function (item) {
  // callback function - takes a function as an argument
  console.log(item);
});

// Array.forEach() using an arrow Function with anonymous callback function
const socialEvents = [
  "Birthdays",
  "House Party",
  "Dinner Party",
  "Nightclub",
  "Cocaine Session w/ the boys",
];

socialEvents.forEach((event, index, arr) =>
  console.log(`${index} - ${event}`, arr)
); // anonymous callback function

// Array.forEach() passing in a named function
function logSocials(canHaveAnyWord) {
  console.log(canHaveAnyWord + " are mighty fun!");
}

socialEvents.forEach(logSocials); // we want function logSocials to run forEach item in the array
// don't pass in the parantheses with function logSocials(), b/c you don't want to execute it here, it's a callback

// Array of Objects
const theFam = [
  {
    name: "Dad",
    age: 69,
  },
  {
    name: "Mom",
    age: 65,
  },
  {
    name: "Kyle",
    age: 37,
  },
  {
    name: "Peter",
    age: 36,
  },
  {
    name: "Alec",
    age: 33,
  },
];

theFam.forEach((anyWordWorks) => console.log(anyWordWorks));
// returns {"name": "Dad", "age": 69}, {name: 'Mom', age: 65} ... so on

// Accessing specific property
theFam.forEach((anyWordWorks) => console.log(anyWordWorks.age));
// returns  69, 65, 37, 36, 33

// Array.filter()
// another high-order array method, 
// it actually returns something - typically a modified array or array - based on a function that returns true or false

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// .filter() to return even numbers
const evens = numbers.filter((n) => n % 2 === 0);
console.log(evens);

// Returning evens with .forEach
numbers.forEach(function (n) {
  if (n % 2 === 0) {
    console.log(n);
  }
});

// Returning odds with .forEach as an arrow function
numbers.forEach((n) => {
  if (n % 2 != 0) {
    console.log(`Odds: ${n}`);
  }
});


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


// Get companies where the category is retail
const retail = companies.filter((company) => company.category === "Retail");
console.log(retail);
// { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
// { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
// { name: "Company Nine", category: "Retail", start: 1981, end: 1989 },


// Get companies that started in or after 1980, and ended in or before 2005
const companiesByTime = companies.filter(
  (company) => company.start >= 1980 && company.end <= 2005
);
console.log(companiesByTime);
// { name: "Company One", category: "Finance", start: 1981, end: 2004 },
// { name: "Company Seven", category: "Auto", start: 1986, end: 1996 }, 
// { name: "Company Nine", category: "Retail", start: 1981, end: 1989 },


// Get companies that lasted 10 years or more
const lastingCompanies = companies.filter(
    (company) => company.end - company.start >= 10
);
console.log(lastingCompanies);
//   { name: "Company One", category: "Finance", start: 1981, end: 2004 },
//   { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
//   { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
//   { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
//   { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
