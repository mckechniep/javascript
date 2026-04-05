// create a function called calculator, takes in 3 parameters, num1, num2, operator, function should return the result o fthe calculation
// return an error messg if anything other than the 4 operators is passed in ( + - * or /)


function calculator(num1, num2, operator) {
    
    const validOperators = [ '+', '-', '*', '/'];
    if (!validOperators.includes(operator)) {
        console.log('Invalid Operator, please refresh / try again!')
    }

    switch (operator) {
        case '+':
            console.log(num1 + num2);
            break;
        case '-':
            console.log(num1 - num2);
            break;
        case '*':
            console.log(num1 * num2);
            break;
        case '/':
            console.log(num1 / num2);
            break;
    } 
}

let num1 = Number(prompt('Pick a valid number'));
let num2 = Number(prompt('Pick another number'));
let operator = prompt("What math we doing? Choose between plus +     minus -    multiplication *     or division / ");

let result = calculator(num1, num2, operator);
console.log(result)