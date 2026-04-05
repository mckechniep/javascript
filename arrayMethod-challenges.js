// Array Method Challenges

// 1st Challenge
// Take the people array and create an array called youngPeople that stores objects with only name and email properties 
// of all the people that are 25 and younger
// name property should have their first and last name
const people = [
  {
    firstName: "Alice",
    lastName: "Nguyen",
    email: "alice.nguyen@example.com",
    phone: "555-123-4567",
    age: 28
  },
  {
    firstName: "Jamal",
    lastName: "Brooks",
    email: "jamal.brooks@example.com",
    phone: "555-987-6543",
    age: 34
  },
  {
    firstName: "Sofia",
    lastName: "Martinez",
    email: "sofia.martinez@example.com",
    phone: "555-444-1122",
    age: 22
  },
  {
    firstName: "Ethan",
    lastName: "Khan",
    email: "ethan.khan@example.com",
    phone: "555-222-3344",
    age: 41
  },
  {
    firstName: "Grace",
    lastName: "Choi",
    email: "grace.choi@example.com",
    phone: "555-333-7788",
    age: 23
  }
];

const youngPeople = people
    .filter((person) => person.age <= 25)
    .map((youngPerson) => {
        return {
            name: youngPerson.firstName + ' ' + youngPerson.lastName,
            email: youngPerson.email
        }
    })
console.log(youngPeople); // [{name: 'Sofia Martinez', email: 'sofia.martinez@example.com'}, {name: 'Grace Choi', email: 'grace.choi@example.com'}]



// 2nd Challenge
// Add all the positive numbers in the array (array has both positive and negative numbers)
// console.log our variable that has our solution
const numbers = [12, -5, 8, -19, 3, -7, 0, 25, -2, 10];

const sum = numbers.reduce((acc, curr) => {
    if (curr >= 0 ) {
        acc += curr;
    }
    return acc;
}, 0)
console.log(sum); // 58



// 3rd Challenge
// Create a new array called capitalizedWords with the words from the words array with the first letter of each word capitalized
const words = ['coder', 'programmer', 'developer'];

const capitalizedWords = words.map((word) => {
    let newWord;
    newWord = word[0].toUpperCase() + word.substring(1);
    return newWord;
})
console.log(capitalizedWords); // [ "Coder", "Programmer", "Developer"]

