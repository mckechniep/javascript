// Class Inheritance
// a lot of stuff is abstracted with classes, so easier than constructors

// Parent Class
class Shape {
    constructor(name) {
        this.name = name;
    }

    logName() {
        console.log('Shape name:' + this.name);
    }
}

// Sub Class
// to inherit a class, we want to 'extend' it
// <<< what does 'extends' do?
class Rectangle extends Shape {
    constructor(name, width, height) {
        // 'super' method
        // calls the constructor of the parent class
        // whenever you extend a class, call super and pass in any arguments that it's going to take in
        // <<< am i missing anything here about the 'super' method?
        super(name);
        
        this.height = height;
        this.width = width;
    }
}

class Circle extends Shape {
    constructor(name, radius) {
        super(name);
        
        this.radius = radius;
    }
}

const rect = new Rectangle('rect1', 20, 20);
console.log(rect); // Rectangle { name: 'rect1', height: 20, width: 20 }
// looking at Rectangle prototype, we see its using Rectangle constructor, 
// and inherits Ojbect protoype which uses the Shape constructor
rect.logName(); // Shape name:rect1

const cir = new Circle('cir1', 5);
cir.logName(); // Shape name:cir1

// Polymorphism
// we can overwrite methods we have in the parent class
class Triangle extends Shape {
    constructor(name, sideA, sideB, sideC) {
        super(name);
        this.sideA = sideA;
        this.sideB = sideB;
        this.sideC = sideC;
    }

        logName() {
            console.log('Triangle name:' + this.name);
    }
    
}

const tri = new Triangle('tri1', 3, 5, 6);
tri.logName(); // Triangle name:tri1

// using instanceof
// should be true that rect is an instance of both Rectangle & Shape
console.log(rect instanceof Rectangle); // true
console.log(rect instanceof Shape); // true