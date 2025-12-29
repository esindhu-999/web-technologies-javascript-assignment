class SimpleCache {
  constructor() {
    this.store = {};
  }

  set(key, value, time) {
    this.store[key] = {
      data: value,
      expiresAt: Date.now() + time
    };
  }

  get(key) {
    const item = this.store[key];

    if (!item) {
      return null;
    }

    if (Date.now() > item.expiresAt) {
      delete this.store[key];
      return null;
    }

    return item.data;
  }
}

// Test
const cache = new SimpleCache();
cache.set("a", 10, 1000);
console.log(cache.get("a"));
