// Iterators, Generators & Data Structures

// Iterators - objects that define a sequence of values

// Geneators - special kinds of functions used to create iterators

// Data Structures - <<< wtf are these in 1 sentence? some shit like structures / objects that hold data in JS ? idk >>>

// Symbols
// - primitive data types, introduced in ES6
// - used to create unique identifiers for objects
// - always unique
// = there are some well known Symbols used by JavaScript, generally to create special objects that have special properties

const sym = Symbol();
const sym1 = Symbol("foo");
const sym2 = Symbol("bar");

console.log(sym, sym1, sym2); // Symbol() Symbol(foo) Symbol(bar)
console.log(typeof sym); // symbol
console.log(sym1.description); // foo

console.log(Symbol("sym") === Symbol("sym")); // false

const user = {
  [Symbol("id")]: 1, // when using a variable for a key in an object property, you use brackets
  name: "john doe",
  email: "john@doe.com",
};

console.log(user); // { name: 'john doe', email: 'john@doe.com', [Symbol(id)]: 1 }

// Symbols are not enumberable <<< means what exactly? >>>
console.log(Object.keys(user)); // [ 'name', 'email' ]
console.log(Object.values(user)); // [ 'john doe', 'john@doe.com' ]

for (let key in user) {
  console.log(key);
}
// name
// email

// getOwnPropertySymbols;
console.log(Object.getOwnPropertySymbols(user)); // [ Symbol(id) ]

// Symbol.for()
// - another way to create s ymbols
// - takes a string as its parameter and will search for existing symbols that have the same string as its description
// - either returns what its found, or if none, creates a new symbol
const sym3 = Symbol.for("foo");
const sym4 = Symbol.for("foo");

console.log(sym3 === sym4); // true

///<<< why are these signficant? >>>
console.log(Symbol.keyFor(sym3)); // foo
console.log(Symbol.keyFor(sym4)); // foo
///<<< why are these signficant? >>>
console.log(sym1.toString()); // Symbol(foo)
console.log(sym3.toString()); // Symbol(foo)
///<<< why are these signficant? >>>
console.log(sym1.valueOf()); // Symbol(foo)
console.log(sym3.valueOf()); // Symbol(foo)

console.log(Object.getOwnPropertyNames(Symbol));
/* 
[
  'length',      'name',
  'prototype',   'for',
  'keyFor',      'asyncIterator',
  'hasInstance', 'isConcatSpreadable',
  'iterator',    'match',
  'matchAll',    'replace',
  'search',      'species',
  'split',       'toPrimitive',
  'toStringTag', 'unscopables',
  'dispose',     'asyncDispose'
]
*/

// Iterators
// - Objects that define a sequence and potentially a return value upon completion
// - These objects implement the Iterator protocol by having a next method,
// - that next method returns an object with two specific properties:
//      { value: 1, done: false }
// the value is whatever we're iterating & outputting as a value, done is a boolean

const app = {
  nextIndex: 0,
  teams: ["Fulham", "Chelsea", "Man City", "Arsenal"],
  next() {
    if (this.nextIndex >= this.teams.length) {
      return { done: true };
    }

    const returnValue = { value: this.teams[this.nextIndex], done: false };
    this.nextIndex++;
    return returnValue;
  },
};

console.log(app.next()); // { value: 'Fulham', done: false }
console.log(app.next()); // { value: 'Chelsea', done: false }
console.log(app.next()); // { value: 'Man City', done: false }
console.log(app.next()); // { value: 'Arsenal', done: false }
console.log(app.next()); // { done: true }

// Despite this being an iterator, it's not iterable, as we can verify:
for (const team of app) {
  console.log(team);
}
// TypeError: app is not iterable

// Symbol.iterator
// a special built-in operator, also called a 'well known' iterator
const app2 = {
  teams: ["Red Sox", "Yankees", "Astros", "Dodgers"],
  [Symbol.iterator]: function () {
    let nextIndex = 0;
    return {
      next: () => {
        return nextIndex < this.teams.length
          ? { value: this.teams[nextIndex++], done: false }
          : { done: true };
      },
    };
  },
};

const iterator = app2[Symbol.iterator]();
console.log(iterator.next().value); // Red Sox
console.log(iterator.next().value); // Yankees
console.log(iterator.next().value); // Astros
console.log(iterator.next().value); // Dodgers
console.log(iterator.next()); // { done: true }

for (const team of app2) {
  console.log(team);
}
/*
Red Sox
Yankees
Astros
Dodgers */

// Difference between an iterator and an iterable!

// Generators
// - similar to iterators, they're basically used to create or generate iterators and can be used for the same things
// - easier syntax and easier to maintain than iterators
// - functions that can be paused and resumed
// - yield keyword can pause the function, and then can be used similar to next() to show the value

// creating a generator
// - function keyword and asterisk

function* createTeamIterator(teams) {
  for (let i = 0; i < teams.length; i++) {
    yield teams[i];
  }
}

const teams = ["Knicks", "Nets", "Phoenix Suns", "Orlando Magic"];

const iterator2 = createTeamIterator(teams);

console.log(iterator2.next()); // { value: 'Knicks', done: false }
console.log(iterator2.next()); // { value: 'Nets', done: false }
console.log(iterator2.next()); // { value: 'Phoenix Suns', done: false }
console.log(iterator2.next()); // { value: 'Orlando Magic', done: false }
console.log(iterator2.next()); // { value: undefined, done: true }

// Generators are iterable, as proved by this test:
for (const team of createTeamIterator(teams)) {
  console.log(team);
}
/*
Knicks
Nets
Phoenix Suns
Orlando Magic
*/

// Using spread operator
console.log([...createTeamIterator(teams)]); // [ 'Knicks', 'Nets', 'Phoenix Suns', 'Orlando Magic' ]

// Destructuring
const [first, second, third] = createTeamIterator(teams);
console.log(first, second, third); // Knicks Nets Phoenix Suns
