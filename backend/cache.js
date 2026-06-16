class MemoryCache {
  constructor(ttlSeconds = 300) {
    this.cache = {};
    this.ttl = ttlSeconds * 1000;
  }

  get(key) {
    const item = this.cache[key];
    if (!item) return null;
    if (Date.now() - item.ts > this.ttl) {
      delete this.cache[key];
      return null;
    }
    return item.data;
  }

  set(key, data) {
    this.cache[key] = { data, ts: Date.now() };
  }

  del(key) {
    delete this.cache[key];
  }

  flush() {
    this.cache = {};
  }
}

module.exports = new MemoryCache(300);
