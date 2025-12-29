// Synchronous code → runs immediately
console.log(1);

// Microtask (Promise) → runs after sync code
Promise.resolve().then(() => {
  console.log(2);
});

// Macrotask (setTimeout) → runs after microtasks
setTimeout(() => {
  console.log(3);
});

// Synchronous code → runs immediately
console.log(4);
