// vowels
let tex = "Sneha";
let count = 0;
let vowels = "aeiouAEIOU";
for (let i = 0; i < tex.length; i++) {
  if (vowels.includes(tex[i])) {
    count++;
  }
}
console.log("Number of vowels:", count);