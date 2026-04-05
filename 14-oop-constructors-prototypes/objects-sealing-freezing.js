// Sealing - Prevents properties from being added or removed. Can still be changed

// Freezing - Prevents properties from being added, removed or changed

const rectObj = {
  name: "object1",
  height: 10,
  width: 20,
};

// Get Descriptors for all the Object's properties
// by default, we'll see that they are all 'true'
console.log(Object.getOwnPropertyDescriptors(rectObj));
// Returns:
/* {
  name: {
    value: 'object1',
    writable: true,
    enumerable: true,
    configurable: true
  },
  height: { value: 10, writable: true, enumerable: true, configurable: true },
  width: { value: 20, writable: true, enumerable: true, configurable: true }
} */

// Sealing an Object
// <<< ultra brief blurb, syntax >>>
Object.seal(rectObj);
// once we've sealed this object, we'll see configurable becomes 'false' for all property descriptors
console.log(Object.getOwnPropertyDescriptors(rectObj));
// Returns:
/* {
  name: {
    value: 'object1',
    writable: true,
    enumerable: true,
    configurable: false
  },
  height: { value: 10, writable: true, enumerable: true, configurable: false },
  width: { value: 20, writable: true, enumerable: true, configurable: false }
} */

// once an object is sealed, we can't add properties
rectObj.color = "red";
delete rectObj.name;
console.log(rectObj); // { name: 'object1', height: 10, width: 20 }

// however, we can can change, or 'write', existing properties
rectObj.width = 50;
console.log(rectObj); // { name: 'object1', height: 10, width: 50 }

const circleObj = {
  name: "cir1",
  radius: 30,
};

// Freezing an Object
// <<< ultra brief blurb, syntax >>>
Object.freeze(circleObj);

console.log(Object.getOwnPropertyDescriptors(circleObj));
// Returns:
/*{
  name: {
    value: 'cir1',
    writable: false,
    enumerable: true,
    configurable: false
  },
  radius: { value: 30, writable: false, enumerable: true, configurable: false }
} */

// once an object is frozen, we can't add properties or change properties
circleObj.color = "blue";
delete circleObj.name;
circleObj.name = "New name";
console.log(circleObj); // { name: 'cir1', radius: 30 }


// Object.isSealed()
// <<< blurb about this, syntax >>>
console.log('rectObj is seald?', Object.isSealed(rectObj)); // rectObj is seald? true
console.log('circleObj is seald?', Object.isSealed(circleObj)); // circleObj is seald? true

//Object.isFrozen()
// <<< blurb about this, syntax >>>
console.log('rectObj is frozen?', Object.isFrozen(rectObj)); // rectObj is frozen? false
console.log('circleObj is frozen?', Object.isFrozen(circleObj)); // circleObj is frozen? true