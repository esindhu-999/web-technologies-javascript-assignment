function updateValue(object, keys, newValue) {
  let result = { ...object };
  let current = result;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    current[key] = { ...current[key] };
    current = current[key];
  }

  current[keys[keys.length - 1]] = newValue;
  return result;
}

// Test
const user = { user: { profile: { age: 25 } } };

console.log(
  updateValue(user, ["user", "profile", "age"], 30)
);
