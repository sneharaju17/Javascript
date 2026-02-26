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