// For...Of Loop
// allows us to iterate over the values of an iterable object

// Loop through Arrays
const arr = ['book', 'table', 'chair'];

for (const whatever of arr) {  // syntax is <word> of <array (or whatever iterable object)>
    console.log(whatever); // 'book, 'table', 'chair'
}

// Loop through Array of Objects
const users = [
    {
        name: 'Peteey'
    },
    {
        name: 'Tommy'
    },
    {
        name: 'Caleob'
    }
]

for (let user of users) {
    console.log(user.name); // peteey, tommy, caleb
}

// Loop over Strings
const str = 'Hey whats good';

for (const letter of str) {
    console.log(letter);
}

// Loop over Maps
const map = new Map()
map.set('name', 'John');
map.set('age', 36);

for (const [key, value] of map) {
    console.log(key, value); // name john, age 36
}

// For..In Loop
// Loop through an object's keys and values
const colorObj = {
    color1: 'red',
    color2: 'blue',
    color3: 'yellow',
}

// to get object's keys
for (const key in colorObj) {   // loop through keys
    console.log(key) // color1, color2, color3
}
const colorObj2 = {
    color1: 'red',
    color2: 'blue',
    color3: 'yellow',
}

// to get Object's values
for (const key in colorObj2) {   // loop through keys
    console.log(colorObj2[key]) // red, blue, yellow
}

// For...In Loops with Arrays
const colorArr = ['blue', 'green', 'yellow', 'pink'];

for (const color in colorArr) {
    console.log(colorArr[color]);
} 