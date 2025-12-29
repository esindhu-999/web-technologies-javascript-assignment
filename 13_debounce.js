function createDebounce(fn, wait) {
  let timer = null;

  return function (...args) {
    // Clear previous timer
    if (timer) {
      clearTimeout(timer);
    }

    // Set new timer
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}

// Test
const debouncedLog = createDebounce(() => {
  console.log("Called");
}, 500);

debouncedLog();
debouncedLog();
debouncedLog(); // Only this call will trigger after 500ms
