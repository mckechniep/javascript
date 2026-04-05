// bind()

// JavaScript gives us different methods that we can use to manually define what 'this' keyword means or points to
// call, bind and apply
// bind allows us to set 'this' value, 
// and returns a new function where 'this' value is bound to whatever the value is that we passed in

// common case for this is callback functions

class App {
    constructor() {
        this.serverName = 'localhost';

        document.querySelector('button').addEventListener('click', this.getServerName.bind(this)); // whatever we pass in here to bind is going to be what 'this' is inside our method
    }

    getServerName() {
        console.log(this.serverName); // if you're going to use 'this' keyword, you need to use bind
    }
}

const app = new App();

app.getServerName();