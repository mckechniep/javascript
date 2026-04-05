// Property Flags & Descriptors

// Properties in objects have permissions that we can set

// Configurable => if 'true', the property can be deleted and 
// these attributes can be modified, otherwise not

// Enumerable => if 'true', the property can be returned in a 'for...in' loop, 
// otherwise not, hides the property from enumeration

// Writable => if 'true', the value of the property can be changed, otherwise not

// Value => the value of the property


// When creating an object, these are all set to true to by default

// Example of an object where some of these are locked / set to false

// 'use strict';

Math.PI = 6;
console.log(Math.PI); // 3.141592653589793

// Object.getOwnPropertyDescriptor
// <<< insertr little blurb about this, syntax etc >>>
let descriptor = Object.getOwnPropertyDescriptor(Math, 'PI');
console.log(descriptor); 
// Returns:
/* {
  value: 3.141592653589793,
  writable: false,
  enumerable: false,
  configurable: false
} */

const rectObj = {
    name: 'rectangle onezy',
    width: 10,
    height: 10,
};

descriptor = Object.getOwnPropertyDescriptor(rectObj, 'name');
console.log(descriptor);
// Returns:
/* {
  value: 'rectangle onezy',
  writable: true,
  enumerable: true,
  configurable: true
} */

// If we want to change these permissions, we can use the Define property method
Object.defineProperty(rectObj, 'name', {
    writable: false,
    configurable: false,
    enumerable: false
});

let descriptor2 = Object.getOwnPropertyDescriptor(rectObj, 'name');
console.log(descriptor2);
// Returns
/* {
  value: 'rectangle onezy',
  writable: false,
  enumerable: false,
  configurable: false
} */

// Can't change the name
rectObj.name = 'New Name';
// Can't delete the name now
delete rectObj.name;
console.log(rectObj);
// Returns:
/* Object { width: 10, height: 10, … }
height: 10
name: "rectangle onezy"
width: 10 */

// We CAN delete the width though, because we didn't change that property's flags
delete rectObj.width;
console.log(rectObj);
// Returns:
/* Object { height: 10, … }
height: 10
name: "rectangle onezy" */

// enumerable: false
// for name property, means we can't enumerate through it
for(let [key, value] of Object.entries(rectObj)) {
    console.log(`${key}: ${value}`);
}
// Returns:
// height: 10
// note: doesn't return 'width' either because we deleted it

// Object.getOwnPropertyDescriptors()
// we can get the descriptors for all of an object's properties
// <<< insert blurb here about this, syntax, etc >>>
console.log(Object.getOwnPropertyDescriptors(rectObj));
// Returns:
/* Object { name: {…}, height: {…} }
height: Object { value: 10, writable: true, enumerable: true, … }
name: Object { value: "rectangle onezy", writable: false, enumerable: false, … } */
// <<< insert blurb explaining why it's returning what we see above >>>