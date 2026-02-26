//optional params
function greet(name: string, greeting?: string): string {
  return greeting ? `${greeting}, ${name}` : `Hi, ${name}`;
}

console.log(greet("Sneha"));            // Hello, Sneha
console.log(greet("Sneha", "Hi"));      // Hi, Sneha
export{};