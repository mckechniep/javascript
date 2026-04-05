// Challenge 1
// take Fahrenheit temp and return Celsius

function getCelsius(a) {
    temp = (a - 32) * 5 / 9;
    console.log(`The temperature is ${temp} \xB0C`);
}

const getTemp = () => {
    const a = Number(prompt("Enter temperature in Fahrenheit:"));
    let temp = (a - 32) * 5 / 9;
    console.log(`The temperature is ${temp} \xB0C`);
}

getTemp();

// Challenge 2
// arrow function minMax() takes in array and returns object with min and max #s

const minMax = () => {
    const array = [-1, 2, 3, 4, 5, 6, 7, 8, 91];

    const minNumber = Math.min(...array);
    const maxNumber = Math.max(...array);

    const minMaxObj = {
        min: minNumber,
        max: maxNumber,
    };

    console.log(minMaxObj);

}

minMax();


// The main difference between rest and spread 
// is that the rest operator puts the rest of some specific user-supplied values into a JavaScript array.
// But the spread syntax expands iterables into individual elements.