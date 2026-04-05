// Async Await & Error Handling

// Try/Catch Statement
// Example of a functional/working Try/Catch statement
const getUsers = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }
};

getUsers();
// Output:
// (10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]0: {id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz', address: {…}, …}1: {id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'Shanna@melissa.tv', address: {…}, …}2: {id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'Nathan@yesenia.net', address: {…}, …}3: {id: 4, name: 'Patricia Lebsack', username: 'Karianne', email: 'Julianne.OConner@kory.org', address: {…}, …}4: {id: 5, name: 'Chelsey Dietrich', username: 'Kamren', email: 'Lucio_Hettinger@annie.ca', address: {…}, …}5: {id: 6, name: 'Mrs. Dennis Schulist', username: 'Leopoldo_Corkery', email: 'Karley_Dach@jasper.info', address: {…}, …}6: {id: 7, name: 'Kurtis Weissnat', username: 'Elwyn.Skiles', email: 'Telly.Hoeger@billy.biz', address: {…}, …}7: {id: 8, name: 'Nicholas Runolfsdottir V', username: 'Maxime_Nienow', email: 'Sherwood@rosamond.me', address: {…}, …}8: {id: 9, name: 'Glenna Reichert', username: 'Delphine', email: 'Chaim_McDermott@dana.io', address: {…}, …}9: {id: 10, name: 'Clementina DuBuque', username: 'Moriah.Stanton', email: 'Rey.Padberg@karina.biz', address: {…}, …}length: 10[[Prototype]]: Array(0)

// ReferenceError vs Uncaught
// Error is happening inside of a Try/Catch return ReferenceError
// If this error wasn't within a Try/Catch statememnt, it would say Uncaught
const getUsers2 = async () => {
    try {
        // const response = await fetch('https://jsonplaceholder.typicode.com/users');

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }
};

getUsers2();

// Output:
// ReferenceError: response is not defined
//     at getUsers (async-await-errors.js:8:22)
//     at async-await-errors.js:17:1

// Try/Catch & Error Handling
// an error doesnt get automatically thrown if you hit a 404 or 500, you've got to handle that yourself
// this is hte preferred method for error handling, as it's encapsulated within the function
const getUsers3 = async () => {
    try {
        const response = await fetch('https://httpstat.us/404');

        // Throwing an error / stopping the running of code if we hit an error
        if (!response.ok) {
            throw new Error('Request Failed');
        }

        const data = await response.text(); // .text() because 404 returns a text file

        console.log(data);

    } catch (error) {
        console.log(error);
    }
};

getUsers3();

// Error Handling without a Try/Catch Statement
// handle the error outside the function with .catch()
const getPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/500');

    if (!response.ok) {
        throw new Error('Failing dude!!!');
    }

    const data = await response.json();

    console.log(data);

}

getPosts().catch((error) => console.log(error));

// Output:
// GET https://jsonplaceholder.typicode.com/500 404 (Not Found)
// getPosts @ async-await-errors.js:70
// (anonymous) @ async-await-errors.js:82Understand this error
// async-await-errors.js:82 Error: Failing dude!!!
//     at getPosts (async-await-errors.js:73:15)