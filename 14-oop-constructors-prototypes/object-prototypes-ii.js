// Adding Methods to the Prototype

// we can store methods in the prototype
// .prototype Syntax
// <<< INSERT SYNTAX AND BASIC NOTES ON .prototype >>>
// it's more efficient
function Rectangle(width, height, name) {
    this.name = name;
    this.height = height;
    this.width = width;
}

Rectangle.prototype.area = function () {
    return this.width * this.height;
};

const rect = new Rectangle(10, 20, 'Get-wReckt-Faggot');


console.log(rect); 
// Outputs:
// Rectangle {name: 'Get-wReckt-Faggot', height: 20, width: 10}
// if you expand Rectangle in the console, you will see that the area function has moved to the [[Prototype]] : Object

console.log(rect.area()); // 200

Rectangle.prototype.perimeter = function () {
    return 2 * (this.width + this.height);
};

Rectangle.prototype.isSquare = function () {
    return this.width === this.height;
};

Rectangle.prototype.changeName = function (newName) {
    return (this.name = newName);
};

console.log(rect.perimeter()); // 60
console.log(rect.isSquare()); // false
console.log(rect.changeName('testing 123')); // tesitng 123

// any object instantiated from this constructor function will have access to all of those prototype methods
const rect2 = new Rectangle(30, 40, 'Rect2');

console.log(rect2.area()); // 1200
