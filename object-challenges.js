// step 1
// array of objects called library, title author status, strings 
const library = [ 
    {
    title: "Tender Bar",
    author: "JR  Moehringer",
    status: {
        own: true,
        reading: false,
        read: false
        }
    }, 
    {
    title: "The Indoctrinated Brain",
    author: "Niehls, Michael",
    status: {
        own: true,
        reading: false,
        read: false
        }
    }, 
    {
    title: "Mein Kampf",
    author: "Adolf Hitler",
    status: {
        own: true,
        reading: false,
        read: false
        }
    } 
]

// Step 2, sest read value for all books to true using dot notation
library[0].status.read = true;
library[1].status.read = true;
library[2].status.read = true;

console.log(library);

// Step 3, destructure title from first book and rename variable to firstBook
const { title: firstBook } = library[0]; //  extract the title property and assign it to a variable named firstBook
console.log(firstBook);
console.log(library);

// change actual key inside an object
library[0].firstBook = library[0].title;
delete library[0].title; // have to delete original property
console.log(library);

// Step 4 turn library object into JSON string
const str = JSON.stringify(library);
console.log(str);