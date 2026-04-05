// Dates & Times

// JavaScript has a Date object

// Anything that's not a primitive type is basically an object

let d;
d = new Date();

console.log(typeof d);
console.log(d);

// Setting a specific date, pass in year, month, day
let specificDate = new Date(2021, 6, 20) // Months are 0 indexed

// Can also pass in time with hours, minutes, seconds
let specificTime = new Date(2000, 6, 7, 12, 30, 0);

// Can also pass in date and time using a string (or just date)
let specificDateString = new Date('2021-07-20 12:30:00');

/* It's better to use slashes (YYYY/MM/DD) and not use hyphens (YYYY-MM-DD) 
because the day can appear off if your timezone is not set */
let specificDateSlashes = new Date('2021/07/20 12:30:00');

console.log(specificDate)

// Timestamps

// Timestamps are the number of milliseconds since January 1, 1970
let timeStamp;
timeStamp = Date.now();

console.log(timeStamp);

// Getting the timestamp of a specific date
// Using .gettime()
let timeStampOf = new Date('07-19-2022 12:30:00');
timeStampOf = timeStampOf.getTime();

console.log(timeStampOf);

// Using .valueOf()
let timeStampOfTwo = new Date('06/23/1989 12:30:00');
timeStampOfTwo = timeStampOfTwo.valueOf();

console.log(timeStampOfTwo);


// Can also use timestamp to create a date
let stampToDate;
stampToDate = new Date(1750474337689);

console.log(stampToDate);

// Methods on the Date Object

let dm;
let y = new Date();

dm = y.getFullYear();

console.log(dm);

dm = y.getMonth(); // Month index is 0 based *remember*

console.log(dm);

// also have getHours(), getMinutes(), getSeconds(), getMiliseconds()


/* Intl.DateTimeFormat() - built-in JavaScript API 
returns a string with the date in the local format */

// Calling the API and passing in the date as y variable
dateAPI = Intl.DateTimeFormat('en-US').format(y); 

// Can get more specific with it
dateAPI = Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
}).format(y); 

console.log(dateAPI);

// .toLocaleString()

/* you can use toLocaleString(), a method available on Date and Number objects
converts value into a string using the browser's locale and formatting options */
c = y.toLocaleString('default', { month: 'short' });
console.log(c);