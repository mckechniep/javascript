let faceColorValue = '#ffffff';
let borderColorValue = '#800000';
let numberLinesColorValue = '#000000';
let bigHandsColorValue = '#800000';
let secondHandColorValue = '#FF7F50';

const canvas = document.getElementById('canvas');

function clock() {
    const now = new Date();

    const ctx = canvas.getContext('2d');

    // Setup canvas
    ctx.save(); // save the default state
    ctx.clearRect(0, 0, 500, 500); // will clear a rectangle the size we specifiy (x, y, width height)
    ctx.translate(250,250); // put 0,0 in the middle, instead of upper corner (where it is by default)
    ctx.rotate(-Math.PI / 2); // rotate clock-90 degrees

    // Set default styles
    ctx.strokeStyle = '#000000';
    ctx.fillStyle = faceColorValue;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    // Draw clock face/border
    ctx.save(); // saves everything before
    ctx.beginPath();
    ctx.strokeStyle = borderColorValue;
    ctx.lineWidth = 14;
    ctx.arc(0, 0, 142, 0, Math.PI * 2, true);
    ctx.stroke(); // actually draw it
    ctx.fill();
    ctx.restore(); // restore the state after changes we've made

    // Draw hour lines
    ctx.save();
    for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.rotate(Math.PI / 6); // moving after each line we draw (so they're not on top of eachother)
        ctx.moveTo(110, 0);
        ctx.lineTo(130, 0);
        ctx.strokeStyle = numberLinesColorValue;
        ctx.stroke();
    }
    ctx.restore();

     // Draw minute lines
    ctx.save();
    for (let i = 0; i < 60; i++) {
        if (i % 5 !== 0) { 
            ctx.beginPath();
            ctx.lineWidth = 1;
            ctx.moveTo(110, 0);
            ctx.lineTo(130, 0);
            ctx.strokeStyle = numberLinesColorValue;
            ctx.stroke();
        }
        ctx.rotate(Math.PI / 30); // moving after each line we draw (so they're not on top of eachother)
    }
    ctx.restore();

    // Get Current Time
    const hr = now.getHours() % 12;
    const min = now.getMinutes();
    const sec = now.getSeconds();

    // Draw Hour Hand
    ctx.save();
    ctx.rotate((Math.PI / 6) * hr + (Math.PI / 360) * min + (Math.PI / 2160) * sec);
    ctx.strokeStyle = bigHandsColorValue;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(80, 0);
    ctx.stroke();
    ctx.restore();


    // Draw Minute Hand
    ctx.save();
    ctx.rotate((Math.PI / 30) * min + (Math.PI / 1800) * sec);
    ctx.strokeStyle = bigHandsColorValue;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.lineTo(112, 0);
    ctx.stroke();
    ctx.restore();

    // Draw Second Hand
    ctx.save();
    ctx.rotate((sec * Math.PI / 30));
    ctx.strokeStyle = secondHandColorValue;
    ctx.fillStyle = secondHandColorValue;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-30, 0);
    ctx.lineTo(100, 0);
    ctx.stroke();

    // Draw litte inner circle on minute hand
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.restore();

    ctx.restore(); // restore the default state

    requestAnimationFrame(clock);
}

requestAnimationFrame(clock);



const faceColor = document.querySelector("#face-color");
const borderColor = document.querySelector("#border-color");
const numberLinesColor = document.querySelector("#number-lines-color");
const bigHandsColor = document.querySelector("#big-hands-color");
const secondHandColor = document.querySelector("#second-hand-color");


function changeFaceColor() {
    faceColorValue = faceColor.value;
}

function changeBorderColor() {
    borderColorValue = borderColor.value;
}

function changeNumberLinesColor() {
    numberLinesColorValue = numberLinesColor.value;
}

function changeBigHandsColor() {
    bigHandsColorValue = bigHandsColor.value;
}

function changeSecondHandColor() {
    secondHandColorValue = secondHandColor.value;
}

faceColor.addEventListener('input', changeFaceColor);
borderColor.addEventListener('input', changeBorderColor);
numberLinesColor.addEventListener('input', changeNumberLinesColor);
bigHandsColor.addEventListener('input', changeBigHandsColor);
secondHandColor.addEventListener('input', changeSecondHandColor);

// saving a canvas as an image
document.getElementById("save-image-btn").addEventListener('click', () => { 
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'clock.png';
    link.href = dataURL;
    link.click();
});