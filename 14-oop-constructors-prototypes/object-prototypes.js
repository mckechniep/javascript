// Prototypes and the Prototype Chain

// Prototype is a special object, where additional methods and properties can be attached and shared across all instances of it's constructor function
// Prototype object appears as a hidden property on an object (if we console log an object, you'll see it's regular properties, and we also have the prototype object as a hidden property)

function Rectangle(width, height, name) {
    this.name = name;
    this.height = height;
    this.width = width;
    this.area = function () {
        return this.width * this.height;
    };
}

const rect = new Rectangle(10, 20, 'Get-wReckt-Faggot');
console.log(rect); 
// Outputs:
/*  Rectangle {name: 'Get-wReckt-Faggot', height: 20, width: 10, area: ƒ}
    area: ƒ ()
    height: 20
    name: "Get-wReckt-Faggot"
    width: 10
    [[Prototype]]: Object */

// Prototype object
// by default when we instantiate an object from a constructor function, the constructor is going to be in the prototype
// since a prototype is an object, it also has a prototype, this is the prototype chain
// we can use any of the properties / methods in the prototype chain on the object

// Expanding [[Prototype]]: Object Shows:

/*  [[Prototype]]: Object
      constructor: f Rectangle(width, height, name)   <--- Constructor Function appearing in prototype
      [[Prototype]]: Object     <--- Prototype is an object, so it has a prototype (the chain)
      constructor: f Object()
      hasOwnProperty: f hasOwnProperty()
      isPrototypeOf: f isPrototypeOf()
      propertyIsEnumerable: f propertyIsEnumerable()
      toLocaleString: f toLocaleString()
      toString: f toString()
      valueOf: f valueOf()
      __defineGetter__: f __defineGetter__()
      __defineSetter__: f __defineSetter__()
      __lookupGetter__: f __lookupGetter__()
      __lookupSetter__: f __lookupSetter__()
      __proto__: (...)
      get __proto__: f __proto__()
      set __proto__: f __proto__() */

// For example:
// method .toString on our object works because its part of prototype chain
console.log(rect.toString()); // [object Object]
// first it looks for .toString directly in object
// then it looks in the Rectangle prototype
// then it loks in the Object Prototype, where it finds it, and uses it.

// Array Prototype inherits the Object Prototype

// Object Literals Prototype has object Prototype directly

// String (like new String) has it's own prototype, that inherits from the object prototype

// Object's Constructor in the Object Prototype 
// .getPrototypeOf()

console.log(Object.getPrototypeOf(rect));
// Outputs:
/* {}
    constructor: ƒ Rectangle(width, height, name)
    [[Prototype]]: Object */


