// Promise Chaining
// Used if you have a sequence of asynchronous tasks you need to complete
// Or if you have a promise that returns a value that you need to use in another promise
// You can chain as many .then()'s as you want


// Promise Chaining
// Using the result of one Promsie as the input for the next Promise

const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
    
        if (!error) {
            resolve({ name: 'BigDick Pete', age: '78' })
        } else {
            reject('Whoops, I shit in the bed again.')
        }
    }, 1000);
});

myPromise
    .then((user) => {
        console.log(user);
        return user.name; // whatever you return from .then() we can access from another .then()
    })
    // we can chain another .then(), where parameter is whatever was returned by the prevous .then()
    .then((name) => {
        console.log(name);
        return name.length;
    })
    .then((nameLength) => {
        console.log(nameLength);
        return nameLength;
    })
    .catch((error) => {
        console.log(error);
        return 123;
    })
    // we can also chain .then() after .catch()
    // similarly to chaining .then(), the value returned by .chain() can be passed to this .then()
    .then((x) => console.log('This will run if promsie resolves or rejects', x));