// Typicode Mini-Project
// This project demonstrates how to work with a REST API using the Fetch API
// It allows users to view, add, toggle completion status, and delete todos

// Set up the form submission handler
// When the user submits the form (presses Enter or clicks submit button)
document.getElementById("todo-form").addEventListener("submit", (e) => {
  // Prevent the default form submission behavior (which would reload the page)
  e.preventDefault();
  // Call our custom function to add the todo
  addTodo();
});

// Function to create a DOM element for a single todo item
// Takes a todo object (with id, title, and completed properties) as input
function render(todo) {
  // Create a new div element to represent this todo
  const el = document.createElement("div");

  // Add the CSS class 'todo-item' for styling
  el.className = 'todo-item';
  // Set a unique ID using the todo's ID from the server (prefixed with 'id-')
  el.id = `id-${todo.id}`;
  // Display the todo's title as the text content
  el.textContent = todo.title;

  // Store the completion status as a data attribute
  // if todo.completed is true, set el.dataset.completed to "true", otherwise set it to "false"
  el.dataset.completed = todo.completed ? "true" : "false";
  /* Same as writing this:
       if (todo.completed === true) {
           el.dataset.completed = 'true';
       } else {
           el.dataset.completed = 'false';
       } */

  // Return the fully constructed element so it can be added to the DOM
  return el;
}

// Function to fetch todos from the API and display them on the page
function getTodos() {
  // Make a GET request to the JSONPlaceholder API
  // The ?_limit=2 parameter limits the results to 2 todos for demo purposes
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=2")
    // When the response arrives, convert it from JSON format to a JavaScript object
    .then((response) => response.json())
    // Once we have the data (an array of todo objects)
    .then((data) => {
      // Get the container element where we'll add the todos
      const todoList = document.getElementById("todo-list");

      // Loop through each todo in the array
      data.forEach(function (todo) {
        // Create a DOM element for this todo using our render function
        const node = render(todo);
        // Add the element to the todo list container
        todoList.appendChild(node);
      });
    });
}

// Call getTodos() when the page loads to fetch and display initial todos
getTodos();

// Function to add a new todo to the API and display it on the page
function addTodo() {
  // Get the input element where the user types the todo
  const input = document.getElementById("todo-input");
  // Get the value and remove any extra whitespace from the beginning/end
  const newTitle = input.value.trim();
  // Guard clause: if the input is empty, exit the function early
  if (!newTitle) return;

  // Make a POST request to create a new todo on the server
  fetch("https://jsonplaceholder.typicode.com/todos", {
    // Specify POST method to create a new resource
    method: "POST",
    // Tell the server we're sending JSON data
    headers: { "Content-Type": "application/json" },
    // Convert our JavaScript object to a JSON string for the request body
    body: JSON.stringify({
      title: newTitle,        // The todo text from the input
      completed: false,       // New todos start as incomplete
      userId: 1,              // Associate with user ID 1
    }),
  })
    // Convert the response from JSON to a JavaScript object
    .then((res) => res.json())
    // Once we have the created todo back from the server
    .then((data) => {
      // Get the todo list container
      const todoList = document.getElementById("todo-list");
      // Create a DOM element for the new todo
      const node = render(data);
      // Add it to the page
      todoList.appendChild(node);
      // Clear the input field so the user can add another todo
      input.value = "";
    })
    // If there's an error (network issue, server error, etc.), log it to the console
    .catch((error) => console.error("Error:", error));
}

// Get the todo list container element
const todoList = document.getElementById("todo-list");

// Event listener for single-click: toggles the completion status of a todo
// We use event delegation here - one listener on the parent instead of one per todo
todoList.addEventListener('click', (e) => {
    // Get the element that was clicked
    const el = e.target;
    // Guard clause: only process clicks on todo items (which have IDs starting with 'id-')
    // This prevents clicks on the container itself from being processed
    if (!el.id.startsWith('id-')) return;

    // Extract the numeric ID by removing the 'id-' prefix
    const todoId = el.id.replace('id-', '');
    // Check the current completion status (converts string "true"/"false" to boolean)
    const currentCompleted = el.dataset.completed === "true";
    // Toggle the completion status: if completed, make it incomplete, and vice versa
    const newCompleted = !currentCompleted;
    // Update the data attribute to reflect the new status
    el.dataset.completed = newCompleted ? "true" : "false";
    // Toggle the 'completed' CSS class for visual styling (e.g., strikethrough)
    // The second parameter (newCompleted) tells toggle whether to add or remove the class
    el.classList.toggle("completed", newCompleted);

    // Send a PUT request to update the todo on the server
    fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`, {
        // PUT method is used to update an existing resource
        method: 'PUT',
        // Tell the server we're sending JSON data
        headers: { "Content-Type": "application/json" },
        // Send the complete todo object with the updated completion status
        body: JSON.stringify({
            title: el.textContent,      // Keep the same title
            completed: newCompleted,    // Use the new completion status
            userId: 1,                  // Keep the same user ID
            id: Number(todoId)          // Convert string ID to number for the server
        })
    })
    // Note: We're not handling the response here, but in production you might want to
})

// Event listener for double-click: deletes a todo
// We use a separate event type (dblclick) to avoid accidental deletions
todoList.addEventListener('dblclick', (e) => {
    // Get the element that was double-clicked
    const el = e.target;
    // Guard clause: only process double-clicks on todo items
    if (!el.id.startsWith('id-')) return;

    // Immediately remove the element from the DOM for responsive UI
    // (Optimistic update - we assume the server deletion will succeed)
    el.remove();

    // Extract the numeric ID by removing the 'id-' prefix
    const todoId = el.id.replace('id-', '');

    // Send a DELETE request to remove the todo from the server
    fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`, {
        // DELETE method is used to remove a resource
        method: 'DELETE'
    })
    // Handle the response
    .then((res) => {
        // Check if the deletion was successful
        // If not, throw an error to trigger the catch block
        if (!res.ok) throw new Error('Failed to delete');
        // Log success message to the console
        console.log(`Todo ${todoId} deleted on server`);
    })
    // If there's an error (network issue, server error, etc.), log it
    // Note: In production, you might want to re-add the todo to the DOM if deletion fails
    .catch((err) => console.error(err));

})
