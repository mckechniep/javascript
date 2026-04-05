// Objects Getters & Setters

// Used to get or set properties for an object
// Can use them with classes, constructor functions, or even object literals

// Getters & Setters with Classes
// Classes is the most common way
// Getters & Setters useful for more than just accessing a property directly
// - modifying a value before its returned
// - using private properties (properties that the user shouldn't have direct access to)
// - set properties and then add additional functionality 

class Person {
    constructor(firstName, lastName) {
        this._firstName = firstName; // _ signifies it's a private property (older syntax)
        this._lastName = lastName;
    }

    // a getter is a method prefixed with 'get'
    // it's a method but we call it like a property
    // using a getter to modify the firstName of an object (make it capitalized)
    get firstName() {
        return this._firstName.charAt(0).toUpperCase() + this._firstName.slice(1);
    }

    // a setter 
    // setters always take in a single value that we want to set it to
    set firstName(value) {
        this._firstName = value.charAt(0).toUpperCase() + value.slice(1);
    }
}

const person1 = new Person('johnBoy', 'smallDick');
// a getter is a method but called like a property
console.log(person1.firstName); // JohnBoy

// a setter can be used to change the name
// <<< why does this call the setter and not the getter ? >>>
person1.firstName = 'joe';
console.log(person1); // Person { _firstName: 'Joe', _lastName: 'smallDick' }


class PersonTwo {
    constructor(streetName, surname) {
        this._streetName = streetName;
        this._surname = surname;
    }

    get streetName() {
        return this.capitalizeFirst(this._streetName); // <<< we have to use the this keyword to access this capitalizeFirst method? yes? why? >>>
    }

    set streetName(value) {
        return this._streetName = this.capitalizeFirst(value); // <<< we have to use the this keyword to access this capitalizeFirst method? yes? why? >>>
    }

    get surname() {
        return this.capitalizeFirst(this._surname); // <<< we have to use the this keyword to access this capitalizeFirst method? yes? why? >>>
    }

    set surname(value) {
        return this._surname = this.capitalizeFirst(value); // <<< we have to use the this keyword to access this capitalizeFirst method? yes? why? >>>
    }

    get fullName() {
        return `${this.streetName} ${this.surname}`; 
    }

    capitalizeFirst(value) {
        return value.charAt(0).toUpperCase() + value.slice(1);
    }
}

const person2 = new PersonTwo('lil Tee', 'da-nigga');

console.log(person2.streetName); // Lil Tee

console.log(person2.surname); // Da-nigga

person2.streetName = 'tyreese';
person2.surname = 'thuggedout';
console.log(person2); // PersonTwo { _streetName: 'Tyreese', _surname: 'Thuggedout' }