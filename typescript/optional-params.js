//optional params
function greet(name, greeting) {
    return greeting ? "".concat(greeting, ", ").concat(name) : "Hi, ".concat(name);
}
console.log(greet("sneha"));
console.log(greet("sneha", "Hi"));
