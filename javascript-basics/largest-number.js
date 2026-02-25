// Largest Number
let numbers = [12, 52, 2, 99, 23];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}
console.log("Largest number is:", largest);