class SimpleTaskQueue {
  constructor() {
    this.lastTask = Promise.resolve();
  }

  add(task) {
    // Chain the new task after the last one
    this.lastTask = this.lastTask.then(() => task());
    return this.lastTask;
  }
}

// Test
const queue = new SimpleTaskQueue();

queue.add(() => Promise.resolve(console.log("task1 completed")));
queue.add(() => Promise.resolve(console.log("task2 completed")));
queue.add(() => Promise.resolve(console.log("task3 completed")));
