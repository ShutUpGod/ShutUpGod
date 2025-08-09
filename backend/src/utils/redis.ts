import { createClient, RedisClientType } from 'redis';
import logger from './logger';

let redisClient: RedisClientType | null = null;

export async function connectRedis(): Promise<RedisClientType | null> {
  try {
    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
    
    redisClient = createClient({
      url: redisUrl,
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 1000),
        connectTimeout: 5000, // 5秒连接超时
      }
    });

    redisClient.on('error', (err) => {
      logger.warn('Redis客户端错误，继续使用内存缓存:', err.message);
      redisClient = null;
    });

    redisClient.on('connect', () => {
      logger.info('Redis客户端连接成功');
    });

    redisClient.on('reconnecting', () => {
      logger.info('Redis客户端重新连接中...');
    });

    redisClient.on('ready', () => {
      logger.info('Redis客户端就绪');
    });

    await redisClient.connect();
    return redisClient;
  } catch (error) {
    logger.warn('Redis连接失败，将使用内存缓存:', error instanceof Error ? error.message : 'Unknown error');
    redisClient = null;
    return null;
  }
}

export function getRedisClient(): RedisClientType | null {
  return redisClient;
}

// 内存缓存作为Redis的替代方案
const memoryCache = new Map<string, { value: any; expire: number }>();

// 清理过期的内存缓存
setInterval(() => {
  const now = Date.now();
  for (const [key, item] of memoryCache.entries()) {
    if (item.expire < now) {
      memoryCache.delete(key);
    }
  }
}, 60000); // 每分钟清理一次

// 缓存工具函数
export const cache = {
  // 设置缓存
  async set(key: string, value: any, expireSeconds: number = 3600): Promise<void> {
    try {
      const client = getRedisClient();
      if (client) {
        await client.setEx(key, expireSeconds, JSON.stringify(value));
      } else {
        // 使用内存缓存
        const expire = Date.now() + (expireSeconds * 1000);
        memoryCache.set(key, { value, expire });
      }
    } catch (error) {
      logger.error('缓存设置失败:', { key, error });
      // 如果Redis失败，尝试内存缓存
      const expire = Date.now() + (expireSeconds * 1000);
      memoryCache.set(key, { value, expire });
    }
  },

  // 获取缓存
  async get<T>(key: string): Promise<T | null> {
    try {
      const client = getRedisClient();
      if (client) {
        const value = await client.get(key);
        return value ? JSON.parse(value) : null;
      } else {
        // 使用内存缓存
        const item = memoryCache.get(key);
        if (item && item.expire > Date.now()) {
          return item.value;
        } else {
          memoryCache.delete(key);
          return null;
        }
      }
    } catch (error) {
      logger.error('缓存获取失败:', { key, error });
      // 如果Redis失败，尝试内存缓存
      const item = memoryCache.get(key);
      if (item && item.expire > Date.now()) {
        return item.value;
      }
      return null;
    }
  },

  // 删除缓存
  async del(key: string): Promise<void> {
    try {
      const client = getRedisClient();
      if (client) {
        await client.del(key);
      } else {
        memoryCache.delete(key);
      }
    } catch (error) {
      logger.error('缓存删除失败:', { key, error });
      memoryCache.delete(key);
    }
  },

  // 删除匹配的缓存键
  async delPattern(pattern: string): Promise<void> {
    try {
      const client = getRedisClient();
      if (client) {
        const keys = await client.keys(pattern);
        if (keys.length > 0) {
          await client.del(keys);
        }
      } else {
        // 内存缓存模式下的模式匹配删除
        const regex = new RegExp(pattern.replace(/\*/g, '.*'));
        for (const key of memoryCache.keys()) {
          if (regex.test(key)) {
            memoryCache.delete(key);
          }
        }
      }
    } catch (error) {
      logger.error('缓存模式删除失败:', { pattern, error });
    }
  },

  // 检查缓存是否存在
  async exists(key: string): Promise<boolean> {
    try {
      const client = getRedisClient();
      if (client) {
        const result = await client.exists(key);
        return result === 1;
      } else {
        const item = memoryCache.get(key);
        return item ? item.expire > Date.now() : false;
      }
    } catch (error) {
      logger.error('缓存存在检查失败:', { key, error });
      const item = memoryCache.get(key);
      return item ? item.expire > Date.now() : false;
    }
  }
};

export default redisClient;