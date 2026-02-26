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