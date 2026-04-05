// Input Events
// change, input and submit

// The input event fires every time the user types or edits something inside an input field.
// The change event fires when the value of an input or select is changed, and then the field loses focus (or the selection is made).

const itemInput = document.getElementById('item-input');
const priorityInput = document.getElementById('priority-input');
const checkboxInput = document.getElementById('checkbox');
const heading = document.querySelector('h1');



function onInput(e) {
    heading.textContent = e.target.value;
}

function onChecked(e) {
    const isChecked = e.target.checked;
    if (isChecked) {
        heading.textContent = 'Checked';
    } else {
        heading.textContent = 'Not Checked';
    }
}


// suggest using 'input' for most of your input fields
itemInput.addEventListener('input', onInput);
priorityInput.addEventListener('change', onInput); // could use 'change' event here, put input would be better
checkboxInput.addEventListener('input', onChecked);

// Focus &  Blur

// Focus - clicking in an input field
// you would use this is you want to have a specific outline around an input field 
function onFocus() {
    itemInput.style.outlineStyle = 'solid';
    itemInput.style.outlineWidth = '4px';
    itemInput.style.outlineColor = 'green';
}

itemInput.addEventListener('focus', onFocus);

// Blur - clicking outside of an input field
function onBlur() {
    itemInput.style.outlineStyle = 'none';
}

itemInput.addEventListener('blur', onBlur);