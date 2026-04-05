// FizzBuzz Challenge
// print 1 to 100
// x3 print fizz
// x5 print buzz
// x3 both x5 print fizzbuzz

for (i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("Im gonna FizzBuzz in ya ass-pussy!");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else {
    console.log(i);
  }
}
