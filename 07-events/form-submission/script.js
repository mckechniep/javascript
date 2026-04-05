// Form Submission & FormData Object

// This is concerned with front-end JavaScript, so forms aren't submitting to the backend.
// Normally, forms are used to send data to the backend (Node.js, PHP, etc.) through the action attribute. But here, we’re not concerned with the backend at all.

/* Instead, we’re learning how to:
    - Catch the form’s submit event with JavaScript.
    - Use e.preventDefault() so the page doesn’t reload.
    - Grab and validate the form values right in the frontend. */

const form = document.getElementById('item-form');

function onSubmit(e) {
    e.preventDefault(); // preventDefault is necessary to stop form from trying to 'submit' (it'll submit to the same page if there's no action attribute on the form to submit to a backend)
    
    const item = document.getElementById('item-input').value; // use .value, HTMLInputElement.value, aka the value property of an input element, to get the actual data the user entered
    const priority = document.getElementById('priority-input');

    // Form Validation, if submitting form to a backend, you'll want to do validation here as well on the server-side.
    if (item === '' || priority === '0') {
        alert('Please fill in all fields');
        return; // stops the console logging / stops the function basically , completing the validation.
    }

    console.log(item, priority.value); // another way to use .value, example of property access in JavaScript, aka accessing a property of the DOM element.
}

form.addEventListener('submit', onSubmit);


// FormData
// FormData is another way to get user data from a form

// .get
function onSubmit2(e) {
    e.preventDefault();

    const formData = new FormData(form);
    
    // const item = formData.get('item');
    // const priority = formData.get('priority');

    // console.log(item, priority);

// .entries
    const entriesMine = formData.entries();

    for (let entry of entriesMine) {
        console.log(entry[1]);
    }
}


form.addEventListener('submit', onSubmit2);