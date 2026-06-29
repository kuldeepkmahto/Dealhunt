import { createClient } from 'redis';

const memoryCache = new Map();
let redisClient;
let redisReady = false;

export async function getCache(key) {
  if (await ensureRedis()) {
    const value = await redisClient.get(key);
    return value ? JSON.parse(value) : null;
  }

  const item = memoryCache.get(key);
  if (!item) return null;
  if (Date.now() > item.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return item.value;
}

export async function setCache(key, value, ttlSeconds = 600) {
  if (await ensureRedis()) {
    await redisClient.set(key, JSON.stringify(value), { EX: ttlSeconds });
    return;
  }

  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000
  });
}

async function ensureRedis() {
  if (!process.env.REDIS_URL) return false;
  if (redisReady) return true;
  if (!redisClient) {
    redisClient = createClient({ url: process.env.REDIS_URL });
    redisClient.on('error', (error) => {
      redisReady = false;
      console.warn(`Redis unavailable, using memory cache: ${error.message}`);
    });
  }

  try {
    if (!redisClient.isOpen) await redisClient.connect();
    redisReady = true;
    return true;
  } catch {
    redisReady = false;
    return false;
  }
}
