function groupArrayBy(array, key) {
  const result = {};

  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    const groupKey = item[key];

    if (!result[groupKey]) {
      result[groupKey] = [];
    }

    // Push a copy to keep original array immutable
    result[groupKey].push({ ...item });
  }

  return result;
}

// Test
const data = [
  { type: "fruit", name: "apple" },
  { type: "vegetable", name: "carrot" },
  { type: "fruit", name: "banana" }
];

console.log(groupArrayBy(data, "type"));
