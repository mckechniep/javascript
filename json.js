// JSON - JavaScript Object Notation, a way of storing data in human-readable format

// Structured similarly to JavaScript objects except uses ""

// Can get JSON from API's by hitting endpoints, or in JSON files

// Converting JSON <-> JavaScript 

const post = {
    id: 1,
    title: 'Post One',
    body: 'This is body',
};

// Convert JavaScript object to JSON string 
const str = JSON.stringify(post);  // (this is what you would do to send data to a server)
console.log(str)

// Can't access a specific property of a JSON string (you have to parse it first)

// Parse JSON into JavaScript object
const obj = JSON.parse(str);
console.log(obj);

// Arrays of objects can be done as well

const posts = [
    {
    id: 2,
    title: 'Post Two',
    body: 'This is body',
},
{
    id: 3,
    title: 'Post Three',
    body: 'BRRRRRRT, PEW PEW PEW FUCK U',
}
]

const str2 = JSON.stringify(posts);
console.log(str2);

