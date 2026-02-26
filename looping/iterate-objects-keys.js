//iterate objects keys
const person = { name: "Sneha", age: 22, city: "Chidambaram" };

for (let key in person) {
  console.log(key + ":", person[key]);
}