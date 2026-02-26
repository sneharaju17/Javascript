// const object mutation example
const person = { name: "Sneha", age: 23 };
console.log("Original object:", person);

// Mutate property
person.age = 21;
console.log("After mutation:", person);

// Mutate array inside const
const numbers = [1, 2, 3];
numbers.push(4);
console.log("After push:", numbers);

// Reassign const variable → ❌ Error
// person = { name: "Someone" }; 