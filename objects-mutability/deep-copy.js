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
console.log("Ori:", ori);
console.log("Copied:", copied);