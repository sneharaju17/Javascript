// var vs let vs const scope difference

function Example() {
  if (true) {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log("Inside block:");
    console.log("var a:", a);
    console.log("let b:", b);
    console.log("const c:", c);
  }

  console.log("Outside block:");
  console.log("var a:", a);
}

Example();
// Block scope example using let
{
  let message = "Hi buddy";
  console.log("Inside block:", message);
}
// const object mutation example
const person = { name: "Sneha", age: 23 };
console.log("Original object:", person);
person.age = 21;
console.log("After mutation:", person);
const numbers = [1, 2, 3];
numbers.push(4);
console.log("After push:", numbers);