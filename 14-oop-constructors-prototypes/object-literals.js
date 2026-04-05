// Object Literals

const rectangle = {
    name: 'Rectangle 1', // properties are key value pairs in objects
    width: 10,
    height: 10,
    area: function () {  // methods are functions that operateo on objects
        return this.width * this.height; // we can use this keyword inside of objects 
    },
};

console.log(rectangle.area());

// <<Insert Brief Notes on `this` keyword>>

// Note: outside of an object, "this" is the window object



const rectangle2 = {
    name: 'Rectangle 2', // properties are key value pairs in objects
    width: 30,
    height: 20,
    area: function () {  // methods are functions that operateo on objects
        return this.width * this.height; // we can use this keyword inside of objects 
    },
};


console.log(rectangle2.area());

// If we wanted to create lots of an object -> we are best served using constructor functions

// Constructor Functions
// <<Insert Brief Notes on Constructor Functions>>
const now = new Date(); // this is a constructor function we've used before

// When using `New` keyword, 4 things happen:
// 1. a new object is created
// 2. the constructor funciton is called with the arguments that we passed in
// 3. the `this` keyword is set to the new empty object
// 4. the new object is returned from the constructor function

// first letter is uppercase in constructor functions (whenever you create a constructor function)
function Rectangle(name, width, height) {  
    this.name = name;
    this.width = width;
    this.height = height;
    this.area = function () {
        return this.height * this.width;
    };
}

const rect1 = new Rectangle('big dick rectangle', 30, 25);

console.log(rect1);
console.log(rect1.name);
console.log(rect1.area());

// From the constructor function we can create multiple instances of the object
const rect2 = new Rectangle('medium dick rectangle', 20, 15);
const rect3 = new Rectangle('small dick rectangle', 10, 5);

console.log(rect2.name, rect3.name);
console.log(rect2.area(), rect3.area());





// .constructor
// a property that tells you which functio/class created an object
// basically it's used to get the constructor of an instance of an object
console.log(rect1.constructor);

// instanceof Operator
// - binary operator (takes in 2 operands, meaning itworks with 2 inputs, in this case the left operand is the object we're testing, and right operand is the constructor function (or class) we're checking it against)
// - checks whether an object was created by (or inherits from) a particular constructor function or class.
// - checks prototype linkage -> checks whether an object’s prototype chain includes a constructor’s .prototype.
// - returns a Boolean
console.log(rect2 instanceof Rectangle);

