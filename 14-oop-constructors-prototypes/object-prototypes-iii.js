// Object.create() 
// method to create objects with a specific prototype
// <<< give brief notes on fundamentals Object.create(), include it's syntax, parameters etc. >>>


// <<< what is this called here?? >>>
// <<< why are we seeing "area: function etc." >>> ?
const rectanglePrototypes = {
    area: function () {
        return this.width * this. height
    },
    perimeter: function () {
        return 2 * (this.width + this.height)
    },
    isSquare: function () {
        return this.height === this.width
    }
}

// example
// <<< explain whats happening >>>
function createRectangle(height, width) {
    return Object.create(rectanglePrototypes, {
        height: {
            value: height
        },
        width: {
            value: width
        },
    });
}

const rect = createRectangle(10, 30);

console.log(rect); 
// Outputs:
// {height: 10, width: 30}   <-- when expanded, notice there is NO constructor function on it's prototype


console.log(rect.area()); // 300
console.log(rect.isSquare()); // false

// <<< brief notes on making another object out of this shit >>>
const rect2 = createRectangle(40, 80);
// and the methods are accessible still 
console.log(rect2.area()); // 3200