async function processText(text) {
  let step1 = await removeSpaces(text);
  let step2 = await makeUpper(step1);
  let step3 = await reverseText(step2);
  return step3;
}

async function removeSpaces(value) {
  return value.trim();
}

async function makeUpper(value) {
  return value.toUpperCase();
}

async function reverseText(value) {
  return value.split("").reverse().join("");
}

// Test
processText(" hello ").then(result => console.log(result));
