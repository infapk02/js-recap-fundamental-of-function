// Task-1: Take four parameters. Multiply the four numbers and then return the result

function multiply(num1, num2, num3, num4) {
  return num1 * num2 * num3 * num4;
}
const result = multiply(2, 4, 3, 6);
console.log(result);

// Task-2:Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function processNumber(num) {
  // if the num is odd
  if (num % 2 !== 0) {
    return num * 2;
  }
  // if the num is even
  return num / 2;
}

const output1 = processNumber(5);
console.log(output1); // Output for odd number

const output2 = processNumber(8);
console.log(output2); // Output for even number

// Task-3: Write a function called makeAvg() which will take an array of integers and the size of that array and return the average of those values.
function makeAvg(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}
const numbers = [2, 4, 6, 8, 10];
const average = makeAvg(numbers);
console.log(average);

// Task-4: Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.
function countZero(binaryStr) {
  let count = 0;
  for (const char of binaryStr) {
    if (char === "0") {
      count++;
    }
  }
  return count;
}
const binaryString = "1101001010001";
const zeroCount = countZero(binaryString);
console.log(zeroCount);

// ask-5: Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd
function oddEven(num) {
  if (num % 2 === 0) {
    return "Even";
  }
  return "Odd";
}
const numberToCheck = 19;
const resultCheck = oddEven(numberToCheck);
console.log(resultCheck);
