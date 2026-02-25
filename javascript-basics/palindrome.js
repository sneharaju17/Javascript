// palindrome
let text = "meena";
let rev = "";
for (let i = text.length - 1; i >= 0; i--) {
  rev += text[i];
}
if (text === rev) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}