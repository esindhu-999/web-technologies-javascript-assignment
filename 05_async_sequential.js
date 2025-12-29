async function executeOneByOne(functions) {
  let results = [];

  for (let i = 0; i < functions.length; i++) {
    const value = await functions[i]();
    results.push(value);
  }

  return results;
}

// Test
executeOneByOne([
  () => Promise.resolve("res1"),
  () => Promise.resolve("res2")
]).then(data => console.log(data));
