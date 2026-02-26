//callback example
function greetUser(name, callback) {
  console.log("Hi " + name);
  callback();
}

function showDone() {
  console.log("Callback executed!");
}

greetUser("Sneha", showDone);