// deep copy
const original = {
  name: "Sneha",
  age: 22,
  address: { city: "Chennai", pin: 600112 }
};
function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}
const copied = deepCopy(original);
copied.address.city = "chidambaram";
console.log("Original:", original);
console.log("Copied:", copied);