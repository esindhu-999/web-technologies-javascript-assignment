class SimpleEmitter {
  constructor() {
    this.listeners = {};
  }

  on(eventName, callback) {
    if (!this.listeners[eventName]) {
      this.listeners[eventName] = [];
    }
    this.listeners[eventName].push(callback);
  }

  emit(eventName, value) {
    const handlers = this.listeners[eventName];
    if (!handlers) return;

    for (let i = 0; i < handlers.length; i++) {
      handlers[i](value);
    }
  }

  off(eventName, callback) {
    const handlers = this.listeners[eventName];
    if (!handlers) return;

    this.listeners[eventName] = handlers.filter(
      fn => fn !== callback
    );
  }
}

// Test
const emitter = new SimpleEmitter();
emitter.on("data", console.log);
emitter.emit("data", 10);
