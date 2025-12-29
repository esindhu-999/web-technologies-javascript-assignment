function addNumbers(start) {
  let total = start;

  return function next(num) {
    if (num === undefined) {
      return total;
    }

    total = total + num;
    return next;
  };
}

// Test
console.log(addNumbers(1)(2)(3)());
