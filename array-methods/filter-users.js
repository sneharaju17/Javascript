// filter users
const users = [
  { name: "Sneha", age: 22 },
  { name: "Thasli", age: 18 },
  { name: "Amit", age: 23 }
];

const adults = users.filter(user => user.age > 18);
console.log("Users above 18:", adults);