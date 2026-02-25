// Even or Odd
let number = 12;
if ((number & 1) === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// Reverse String
let str = "Sneha";
let reversed = str.split("").reverse().join("");
console.log("Original:", str);
console.log("Reversed:", reversed);

// Largest Number
let numbers = [12, 52, 2, 99, 23];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}
console.log("Largest number is:", largest);

// Factorial
let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
  factorial = factorial * i;
}

console.log("Factorial is:", factorial);

// palindrome
let text = "meena";
let rev = "";
for (let i = text.length - 1; i >= 0; i--) {
  rev += text[i];
}
if (text === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}

// vowels
let tex = "Sneha";
let count = 0;
let vowels = "aeiouAEIOU";
for (let i = 0; i < text.length; i++) {
  if (vowels.includes(text[i])) {
    count++;
  }
}
console.log("Number of vowels:", count);