// Switches
// a way to evaluate expressions and values
const d = new Date('2025/06/26 12:22:00');
console.log(d);
const month = d.getMonth();
console.log(month);
const hour = d.getHours();

//switches are most commonly used with immediate values
switch (month) {
    case 5: // remember, months are 0 indexed
        console.log('It is June');
        break; // breaks out of statement
    case 2:
        console.log('It is Feb');
        break;
    case 3:
        console.log('It is March');
        break;
    case 4:
        console.log('It is April');
        break;
    default:
        console.log('fuck knows the date bro');
}

// switches can be used with ranges though
switch (true) {
    case hour < 12:
        console.log('Good morning');
        break;
    case hour >= 12 && hour <=18:
        console.log('Good afternoon');
        break;
    case hour <= 24 && hour > 18:
        console.log('Good night');
        break;
}

//switches are not very common, but you see them in reducer functions (what the fuck are reducer functions?)