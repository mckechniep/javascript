// requestAnimationFrame() is a method on the window object
// it tells the browser that you wish to perform an animation, 
// requests that the browser calls a specific function to update an animation before the next "repaint"
// Repainting -> The browser redraws whatever changed visually onto the pixels of the screen.


// Get the first <img> element from the page to animate
const image = document.querySelector('img');

// Store the timestamp when the animation first starts
let start;

// Flag to indicate when the animation should stop
let done = false;

// This function runs once per animation frame
function step(timestamp) {
    // Set the start time on the very first frame
    if (start === undefined) {
        start = timestamp;
    }

    // Calculate how much time has passed since the animation started
    const elapsed = timestamp - start;

    // After 10 seconds, mark the animation as done
    if (elapsed > 10000) {
        done = true;
    }

    // If animation is done, stop requesting new frames
    if (done) {
        return;
    }

    // Move and rotate the image based on how much time has passed
    image.style.transform = `translateX(${elapsed / 20}px) rotate(${elapsed / 20}deg)`;

    // Ask the browser to call step() again before the next repaint
    requestAnimationFrame(step);
}

// Kick off the animation by requesting the first frame
requestAnimationFrame(step);
