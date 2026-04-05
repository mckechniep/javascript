// Logical Operators 

console.log(10 > 20 && 30 > 15); // false, b/c && means 'and', meaning all expressions have to be true
console.log(10 > 20 || 30 < 15 || 4 > 1); // true, b/c || means 'or', meaning only one expression has to be true

// && - Will return first falsy value or the last value
    //The && operator is used to say:
    // “Both sides (all values) must be truthy for the whole thing to be true.”
    // If it finds a falsy value anywhere, the whole expression is falsy—so it stops and returns that value immediately (this is called short-circuit evaluation).
let a;
a = 10 && 20; // returns 20
console.log(a)
a = 10 && 0 && 30; // returns 0
console.log(a)

// Real world application of this, say we're getting these posts from a database or API
const posts = ['post 1', 'posts 2'];
// and we want to show the first post on some page / part of our front-end
console.log(posts[0])
// if there's no 'post 1', then we're going to get 'undefined' showing up
const posts2 = [];
console.log(posts2[0]); // undefined

// we don't want 'undefined' displayed obviously, so we can use && to avoid this
posts.length > 0 && console.log(posts2[0]); // won't show 'undefined'
posts.length > 0 && console.log(posts[0]); // will show 'post 1'


// || - will return the first truthy value or the last value
let b;
b = 10 || 20;
console.log(b) // 10
b = 0 || 20;
console.log(b) // 20

// ?? - returns the right side operand when the left is null or undefined, (otherwise returns left side)

let c;
c = 10 ?? 20; // not null or undefined
console.log(c) // returns 20

c = "" ?? 42; // not null or undefined
console.log(c) // returns ""

c = undefined ?? 17; // is undefined
console.log(c) // returns 17