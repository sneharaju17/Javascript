// Create user object
const user = {
  name: "Sneha",
  age: 23,
  email: "sneha@example.com"
};
console.log("Original user:", user);
user.age = 21;
console.log("After update:", user);
const original = { name: "Sneha", age: 23 };

// Clone object
const clone = { ...original };
console.log("Original:", original);
console.log("Cloned:", clone);
clone.age = 30;
console.log("After changing clone:");
console.log("Original:", original);
console.log("Clone:", clone);
// object freze
const person = { name: "ami", age: 20 };
console.log("Before freeze:", person);
Object.freeze(person);
person.age = 21;
person.name = "Someone";
console.log("After freeze attempt:", person);
// deep copy
const ori = {
  name: "Sneha",
  age: 23,
  address: { city: "Chennai", pin: 600112 }
};
function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}
const copied = deepCopy(ori);
copied.address.city = "chidambaram";
console.log("Ori:", orig);
console.log("Copied:", copied);