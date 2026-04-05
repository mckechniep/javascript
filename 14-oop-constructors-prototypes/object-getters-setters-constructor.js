// Objects Getters &  Setters 

// Getters & Setters Constructor Function

// to create a getter and setter with an object constructor, we use the define property on the object constructor
function Person(firstName, lastName) {
    this._firstName = firstName;
    this._lastName = lastName;

    // creating a getter & setter for firstName
    // Object.defineProperty takes in 3 things:
    //  1. the object itself which is 'this', 
    //  2. the property we want to add a getter and a setter for ('firstName in this case), 
    //  3. and then an object with a getter and setter function
    Object.defineProperty(this, 'firstName', {
        // getter function
        // get keyword
        get: function() {
            return this.capitalizeFirst(this._firstName);
        },
        // setter function
        // set keyword
        // always takes in a single value
        set: function(value) {
            this._firstName = value;
        }
    });

    // creating a getter & setter for lastName
    Object.defineProperty(this, 'lastName', {
        // getter function
        // get keyword
        get: function() {
            return this.capitalizeFirst(this._lastName);
        },
        // setter function
        // set keyword
        // always takes in a single value
        set: function(value) {
            this._lastName = value;
        }
    });

    Object.defineProperty(this, 'fullName', {
        // getter function
        // get keyword
        get: function() {
            // this.firstName -> refers to getter function earlier for firstName
            // this.lastName -> refers to getter function for lastName
            return this.firstName + ' ' + this.lastName;
        }
    });
}

// adding a function to the object prototype
Person.prototype.capitalizeFirst = function(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

const person1 = new Person('john', 'doe');
console.log(person1.firstName); // John
console.log(person1.lastName); // Doe


// Object Literals with Getters & Setters
// <<< give me brief explanation about getters and setters with object literals >>>
const PersonObj = {

    // we have to use : here (not =)
    _firstName : 'jane',
    _lastName : 'doe',

    get firstName() {
        return Person.prototype.capitalizeFirst(this._firstName)
    },

    set firstName(value) {
        this._firstName = value;
    },

    get lastName() {
        return Person.prototype.capitalizeFirst(this._lastName)
    },

    set lastName(value) {
        this._lastName = value;
    },

    get fullName() {
        return this.firstName + ' ' + this.lastName;
    }
};

// <<< why are we using Object.create here? >>>
const person2 = Object.create(PersonObj);
console.log(person2.firstName); // Jane
console.log(person2.lastName); // Doe
console.log(person2.fullName); // Jane Doe