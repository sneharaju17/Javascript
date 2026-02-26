// Normal function
function greet(name) {
  return "Hi " + name;
}
console.log(greet("Sneha"));

// Arrow function
const greetArrow = (name) => "Hi " + name;
console.log(greetArrow("Sneha"));
//add two number
const add = (a, b) => a + b;

console.log("5 + 10 =", add(5, 10));
console.log("7 + 3 =", add(7, 3));
//callback example
function greetUser(name, callback) {
  console.log("Hi " + name);
  callback();
}

function showDone() {
  console.log("Callback executed!");
}

greetUser("Sneha", showDone);
//return function
function multiplier(factor) {
  return function(number) {
    return number * factor;
  }
}

const double = multiplier(2);
const triple = multiplier(3);

console.log("Double 5:", double(5));
console.log("Triple 2:", triple(9));