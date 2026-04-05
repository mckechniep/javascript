// OOPs - Classes, Getters, Setters & Private Properties

// Static methods
// a method that is available on the class itself, not the instance of the class
// meaning we can call a method on the class directly
class Rectangle {
    constructor(name, height, width) {
        this.name = name;
        this.height = height;
        this.width = width;
    }

    // regular method (available on instance of teh class)
    area() {
        return this.height * this.width;
    }

    // static method, uses 'static' keyword
    static getClass() {
        return 'Rectangle';
    }
}

const rect = new Rectangle('rect1', 10, 20);
console.log(rect.area()); // 200

// call static methods directly on the class itself
console.log(Rectangle.getClass()); // Rectangle
// we couldn't call this on 'rect' for example
// console.log(rect.getClass()); throws an error: 'TypeError: rect.getClass is not a function'