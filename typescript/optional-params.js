//optional params
function greet(name, greeting) {
    return greeting ? "".concat(greeting, ", ").concat(name) : "Hi, ".concat(name);
}
console.log(greet("ami")); // Hello, Sneha
console.log(greet("ami", "Hi")); // Hi, Sneha
