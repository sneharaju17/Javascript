// var vs let vs const scope difference

function Example() {
  if (true) {
    var a = 100;
    let b = 200;
    const c = 300;

    console.log("Inside block:");
    console.log("var a:", a);
    console.log("let b:", b);
    console.log("const c:", c);
  }

  console.log("Outside block:");
  console.log("var a:", a);
}

Example();