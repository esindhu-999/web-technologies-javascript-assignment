function createRateLimiter(func, delay) {
  let canRun = true;

  return function () {
    if (!canRun) return;

    func();
    canRun = false;

    setTimeout(() => {
      canRun = true;
    }, delay);
  };
}

// Test
const logMessage = createRateLimiter(() => {
  console.log("Executed");
}, 1000);

logMessage();
logMessage();
