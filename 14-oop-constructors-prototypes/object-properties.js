// Object Properties

// Create an Object (review)
// Instantiating a rectangle object with a constructor function
function Rectangle(width, height, name) {
    this.name = name;
    this.height = height;
    this.width = width;
    this.area = function () {
        return this.width * this.height;
    };
}

const rect1 = new Rectangle(20, 30, "Rectangle 1");
const rect2 = new Rectangle(10, 20, "Rectangle 2");

// Accessing Properties
// Dot Notation
console.log(rect1.name, rect2.width); // Rectangle 1 10

// Bracket Notation
console.log(rect1['width']); // 20

// Adding New Properties
rect1.color = 'red';
console.log(rect1); /* Rectangle {
                        name: 'Rectangle 1',
                        height: 30,
                        width: 20,
                        area: [Function (anonymous)],
                        color: 'red'
                    } */

// Adding Functions
rect2.perimeter = () => 2 * (rect2.width + rect2.height);
console.log(rect2.perimeter()); // 60
console.log(rect2) // Rectangle {name: 'Rectangle 2', height: 20, width: 10, area: ƒ, perimeter: ƒ}

// Remove a Property
delete rect2.perimeter;
console.log(rect2); // Rectangle {name: 'Rectangle 2', height: 20, width: 10, area: ƒ}

// Check for a Property
// <<< INSERT A COUPLE NOTES ABOUT .hasOwnProperty HERE BEFORE EXAMPLES >>>
console.log(rect2.hasOwnProperty('color')); // false
console.log(rect1.hasOwnProperty('color')); // true

// Functions/Methods on Objects
// Get Keys
console.log(Object.keys(rect1)); // ['name', 'height', 'width', 'area', 'color']

// Get Values
console.log(Object.values(rect2)); // ['Rectangle 2', 20, 10, ƒ]

// Get Entries
// gives us an array of arrays, where each array has 2 elements, the key and the value
console.log(Object.entries(rect1)); /* (5) [Array(2), Array(2), Array(2), Array(2), Array(2)]
                                        0: (2) ['name', 'Rectangle 1']
                                        1: (2) ['height', 30]
                                        2: (2) ['width', 20]
                                        3: (2) ['area', ƒ]
                                        4: (2) ['color', 'red']  */

// Looping through Entries Array
// we can loop through entries
for (let [key, value] of Object.entries(rect1)) {
    console.log(`${key} - ${value}`);
}
// Output:
/*  name - Rectangle 1
    height - 30
    width - 20
    area - function () {
        return this.width * this.height;
    }
    color - red */

// to return properties only and not the functions of an object
for (let [key, value] of Object.entries(rect2)) {
    if (typeof value !== 'function') {
        console.log(`${key} - ${value}`);
    }
}
// Ouput:
/*  color - red
    name - Rectangle 2
    height - 20
    width - 10  */