// Fibonacci using iteration
function fibs(num) {
  let fibArray = [0, 1];
  for (let i = 2; i < num; i++) {
    let newValue =
      fibArray[fibArray.length - 1] + fibArray[fibArray.length - 2];
    fibArray.push(newValue);
  }
  console.log(fibArray);
}
// Fibonacci using recursion
function fibsRec(num) {
  let fibArray = [0, 1];
  if (num === 2) {
    return fibArray;
  } else {
    let newValue =
      fibArray[fibArray.length - 1] + fibArray[fibArray.length - 2];
    fibArray.push(fibsRec(num - 1));
  }
}
