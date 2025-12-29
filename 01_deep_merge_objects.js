function deepMergeObjects(obj1, obj2) {
  let result = {};

  for (let key in obj1) {
    result[key] = obj1[key];
  }

  for (let key in obj2) {
    if (
      typeof result[key] === "object" &&
      typeof obj2[key] === "object"
    ) {
      result[key] = deepMergeObjects(result[key], obj2[key]);
    } else {
      result[key] = obj2[key];
    }
  }

  return result;
}

// Test
console.log(
  deepMergeObjects(
    { a: 1, b: { x: 2, y: 3 } },
    { b: { y: 99 }, c: 4 }
  )
);
