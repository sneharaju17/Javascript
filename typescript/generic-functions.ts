//generic function
function identity<T>(arg: T): T {
  return arg;
}

console.log(identity<string>("Hi"));
console.log(identity<number>(123));
export{};