import { createClient, RedisClientType } from 'redis';
import logger from './logger';

let redisClient: RedisClientType;

export async function connectRedis(): Promise<RedisClientType> {
  try {
    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
    
    redisClient = createClient({
      url: redisUrl,
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 1000)
      }
    });

    redisClient.on('error', (err) => {
      logger.error('Redis客户端错误:', err);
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
    logger.error('Redis连接失败:', error);
    throw error;
  }
}

export function getRedisClient(): RedisClientType {
  if (!redisClient) {
    throw new Error('Redis客户端未初始化');
  }
  return redisClient;
}

// 缓存工具函数
export const cache = {
  // 设置缓存
  async set(key: string, value: any, expireSeconds: number = 3600): Promise<void> {
    try {
      const client = getRedisClient();
      await client.setEx(key, expireSeconds, JSON.stringify(value));
    } catch (error) {
      logger.error('Redis设置缓存失败:', { key, error });
    }
  },

  // 获取缓存
  async get<T>(key: string): Promise<T | null> {
    try {
      const client = getRedisClient();
      const value = await client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      logger.error('Redis获取缓存失败:', { key, error });
      return null;
    }
  },

  // 删除缓存
  async del(key: string): Promise<void> {
    try {
      const client = getRedisClient();
      await client.del(key);
    } catch (error) {
      logger.error('Redis删除缓存失败:', { key, error });
    }
  },

  // 删除匹配的缓存键
  async delPattern(pattern: string): Promise<void> {
    try {
      const client = getRedisClient();
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        await client.del(keys);
      }
    } catch (error) {
      logger.error('Redis删除匹配缓存失败:', { pattern, error });
    }
  },

  // 检查缓存是否存在
  async exists(key: string): Promise<boolean> {
    try {
      const client = getRedisClient();
      const result = await client.exists(key);
      return result === 1;
    } catch (error) {
      logger.error('Redis检查缓存存在失败:', { key, error });
      return false;
    }
  }
};

export default redisClient;