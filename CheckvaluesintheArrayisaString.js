// Check values in the Array is a String



// Given an array myArray, write a JS program to check whether each value of the array is a string or not using the array method every().
// Input
//    The input will be a single line containing an array myArray
// Output
//    The output should be a single line containing a boolean value

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

/* Please do not modify anything above this line */

function main() {
  const myArray = JSON.parse(readLine().replace(/'/g, '"'));
  
  const allStrings = myArray.every(item => typeof item === 'string');
  
  console.log(allStrings);


}
