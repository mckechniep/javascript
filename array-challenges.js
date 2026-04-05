// create array 1 - 5
// change it to array 6 - 0

const arr = [1, 2, 3, 4, 5];
arr.push(6);
arr.unshift(0);
let x = arr.reverse();
console.log(x);

// concatenate two arrays 1 - 5 and 5 - 10
// remove extra 5 so result is a clean 1 - 10
const arrOne = [1, 2, 3, 4, 5];
const arrTwo = [5, 6, 7, 8, 9, 10];

const arrThree = [...arrOne, ...arrTwo];
arrThree.splice(4, 1);
console.log(arrThree);