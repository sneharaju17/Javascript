const original = { name: "Sneha", age: 22 };

// Clone object
const clone = { ...original };
console.log("Original:", original);
console.log("Cloned:", clone);
clone.age = 30;
console.log("After changing clone:");
console.log("Original:", original);
console.log("Clone:", clone);