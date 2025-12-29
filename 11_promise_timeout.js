function promiseWithTimeout(task, timeLimit) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject("Timeout");
    }, timeLimit);

    task
      .then(result => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch(error => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

// Test
promiseWithTimeout(
  new Promise(resolve => setTimeout(() => resolve("Done"), 5000)),
  2000
).catch(err => console.log(err));
