//user interface
interface User {
  name: string;
  age: number;
  email?: string; // optional
}

const user1: User = {
  name: "Sneha",
  age: 22,
};

console.log(user1);
export{};