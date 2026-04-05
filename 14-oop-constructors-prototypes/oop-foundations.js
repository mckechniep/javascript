// Object Oriented Programming (OOP)

// Object literals

// Constructor functions

// Prototypes

// Prototype chain & inheritance

// Object.create()

// call() method

// Classes

// Inheritance / sub-classes

// Static methods

// Getters & setters

// Private properties

// Flags & descriptors

// Sealing & freezing

// What is OOP?
// OOP is a programming paradigm, basically a way of thinking about programming, and a way of structuring yoru code.
// Other common paradigms are procudral, functional and logic.
// JavaScript is extremely flexible langauge, can do procedural programming, which we have, meaning you just write functions to perform actions. 
// OOP is writing objeccts that contain data and methods

// Objects
//  - "self-contained" piece of code that is a collection of methods and properties
//  - objects can interact with one another

//  - various ways to create objects in JS
//      - object literals
//      - constructor functions
//      - classes
//      - factories
//      - and more!

// object literal syntax

// wrapper object -> temporary object (under the hood) that gets applied when using certain methods on primitives, like .toUppercase on a String

// other ways to create multiple objects, rather than literals which are used to create single objects.

// Why use OOP?
// makes code easier to read & understand
// flexibile, allows for complex applications
// go read notes on 4 pillars of OOP, link here <NEED TO INSERT MYSELF>

// Components of OOP
// Constructor Functions -> creates a blueprint for an objectc
// Prototypes -> a way for objects to inherit properties and methods from one another
// Classes -> another way to create a blueprint. "Syntactic Sugar" in JS, as in we're creating constructor functions and prototypes under the hood, but this looks better
// Instances -> objects are instantiated using the blueprint (constructor or class). Done by using the "New" keyword.


// Classes
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    createProfile() {
        // ....
    }

    logout() {
        // ....
    }
}

const user1 = new User('Brad', 'brad@gmail.com');
user1.createProfile();

const user2 = new User('Johnny', 'johnny@gmail.com');
user2.createProfile();

const user3 = new User('James', 'james@gmail.com');
user3.createProfile();

