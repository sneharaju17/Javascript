//optional params
function greet(name, greeting) {
    return greeting ? "".concat(greeting, ", ").concat(name) : "Hi, ".concat(name);
}
console.log(greet("Sneha")); // Hello, Sneha
console.log(greet("Sneha", "Hi")); // Hi, Sneha
