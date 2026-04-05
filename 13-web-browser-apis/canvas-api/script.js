// Canvas API
// Used to draw graphics on the fly via JavaScript.
// Based on a 2D rendering context, and this context is created by canvas element 
//      -> so you actually have an HTML tag called canvas
//         for example: <canvas id="my-canvas" width="600" height="600"></canvas>
// Useful for games, data visualization, photo manipulation, etc.


// Select the canvas element from the DOM
const canvas = document.getElementById('my-canvas');


// Access the 2D rendering context for drawing
const ctx = canvas.getContext('2d');



// Draw Rectangle
// .fillStyle is to fill something in
ctx.fillStyle = 'green';

// .fillRect(x-axis, y-axis, width, height)
ctx.fillRect(10, 10, 150, 100);


// Draw Circle
// .arc(x-axis, y-axis, radius, startAngle, endAngle)
ctx.arc(300, 300, 100, 0, Math.PI * 2)
// Change fill color to red for the circle
ctx.fillStyle = 'red';

// .fill uses the last fillStyle
ctx.fill();


// Draw Lines
// Start a fresh path for the line drawing
ctx.beginPath();

// Line uses strokeStyle
ctx.strokeStyle = 'orange';

// ctx.lineWidth sets the thickness (in CSS pixels) for all subsequent “stroke” operations—lines, arcs, and also text outlines
ctx.lineWidth = 5;

// Starting at a specific position (we otherwise start at 0,0)
ctx.moveTo(10, 10);
// Draw the line to the ending coordinates
ctx.lineTo(300, 300);

// .stroke finally draws line on the page
ctx.stroke();


// Draw Text
// Set the text font and size
ctx.font = '30px Arial';
// ctx.lineWidth sets the thickness (in CSS pixels) for all subsequent “stroke” operations—lines, arcs, and also text outlines
ctx.lineWidth = 1;
// Change fill style to blue
ctx.fillStyle = 'blue';
// Change stroke style to blue
ctx.strokeStyle = 'blue';
// .fillText(string, x-axis, y-axis, maxwidth(optional))
ctx.fillText('Hello Mothafuckaa', 300, 100, 300);
// Creates an outline for the text -  draws only the text’s outline using the current stroke color and lineWidth
ctx.strokeText('Hello Mothafuckaa', 300, 500, 300);

// Draw Image
// Adding Images to Canvas
const image = document.querySelector('img');
// Hide image
image.style.display = "none";

// waits for that image’s load event and draws it onto the canvas at (250, 250) sized 200×200 with ctx.drawImage.
image.addEventListener('load', () => ctx.drawImage(image, 250, 250, 100, 100));