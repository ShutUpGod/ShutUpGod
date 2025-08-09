# 使用Node.js 18 Alpine作为基础镜像
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制package文件
COPY package*.json ./
COPY prisma ./prisma/

# 安装依赖
RUN npm ci --only=production && npm cache clean --force

# 生成Prisma客户端
RUN npx prisma generate

# 复制源代码
COPY . .

# 构建TypeScript
RUN npm run build

# 生产阶段
FROM node:18-alpine AS production

# 安装dumb-init用于处理信号
RUN apk add --no-cache dumb-init

# 创建非root用户
RUN addgroup -g 1001 -S nodejs
RUN adduser -S landscape -u 1001

# 设置工作目录
WORKDIR /app

# 复制构建产物和必要文件
COPY --from=builder --chown=landscape:nodejs /app/dist ./dist
COPY --from=builder --chown=landscape:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=landscape:nodejs /app/package*.json ./
COPY --from=builder --chown=landscape:nodejs /app/prisma ./prisma

# 创建必要的目录
RUN mkdir -p uploads logs && chown -R landscape:nodejs uploads logs

# 切换到非root用户
USER landscape

# 暴露端口
EXPOSE 8000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# 启动应用
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/index.js"]