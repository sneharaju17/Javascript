// object freze
const person = { name: "Thaslima", age: 20 };
console.log("Before freeze:", person);
Object.freeze(person);
person.age = 21;
person.name = "Someone";
console.log("After freeze attempt:", person);