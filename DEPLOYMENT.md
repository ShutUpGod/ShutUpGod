# 园林绿化工程管理系统 - 部署指南

## 🚀 快速开始

### 1. 环境准备

#### 系统要求
- **操作系统**: Linux/Windows/macOS
- **Node.js**: >= 18.0.0
- **MySQL**: >= 8.0
- **Redis**: >= 6.0
- **Docker**: >= 20.10 (可选)
- **Docker Compose**: >= 2.0 (可选)

#### 开发工具
- **IDE**: VS Code + 插件包
- **数据库工具**: MySQL Workbench / phpMyAdmin
- **API测试**: Postman / Insomnia

### 2. 本地开发环境搭建

#### 克隆项目
```bash
git clone <repository-url>
cd landscape-engineering-management
```

#### 安装依赖
```bash
# 安装所有依赖
npm run install:all

# 或者分别安装
npm install                    # 根目录依赖
cd backend && npm install      # 后端依赖
cd ../frontend && npm install  # 前端依赖
```

#### 环境配置
```bash
# 复制环境变量文件
cp backend/.env.example backend/.env

# 编辑环境变量
vim backend/.env
```

#### 配置环境变量
```env
# 数据库配置
DATABASE_URL="mysql://root:password@localhost:3306/landscape_management"

# Redis配置
REDIS_URL="redis://localhost:6379"

# JWT配置
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRE="7d"

# 其他配置...
```

#### 数据库初始化
```bash
cd backend

# 生成Prisma客户端
npm run prisma:generate

# 推送数据库Schema
npm run prisma:push

# 运行种子数据（可选）
npm run seed
```

#### 启动开发服务器
```bash
# 同时启动前后端服务器
npm run dev

# 或分别启动
npm run dev:backend   # 后端: http://localhost:8000
npm run dev:frontend  # 前端: http://localhost:3000
```

### 3. Docker 部署

#### 使用 Docker Compose（推荐）
```bash
# 启动所有服务
npm run docker:up

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止服务
npm run docker:down
```

#### 单独构建镜像
```bash
# 构建后端镜像
docker build -t landscape-backend ./backend

# 构建前端镜像
docker build -t landscape-frontend ./frontend

# 运行容器
docker run -d -p 8000:8000 landscape-backend
docker run -d -p 3000:80 landscape-frontend
```

### 4. 生产环境部署

#### 4.1 服务器准备
```bash
# Ubuntu/Debian 系统
sudo apt update
sudo apt install -y nodejs npm nginx mysql-server redis-server

# CentOS/RHEL 系统
sudo yum install -y nodejs npm nginx mysql-server redis

# 启动服务
sudo systemctl enable nginx mysql redis
sudo systemctl start nginx mysql redis
```

#### 4.2 数据库配置
```bash
# 登录MySQL
sudo mysql -u root -p

# 创建数据库和用户
CREATE DATABASE landscape_management;
CREATE USER 'landscape_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON landscape_management.* TO 'landscape_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### 4.3 应用部署
```bash
# 创建应用目录
sudo mkdir -p /var/www/landscape-management
sudo chown $USER:$USER /var/www/landscape-management

# 克隆代码
cd /var/www/landscape-management
git clone <repository-url> .

# 安装依赖
npm run install:all

# 配置环境变量
cp backend/.env.example backend/.env
# 编辑 backend/.env 文件

# 构建项目
npm run build

# 安装PM2进程管理器
npm install -g pm2

# 启动后端服务
cd backend
pm2 start dist/index.js --name landscape-backend

# 构建前端
cd ../frontend
npm run build

# 配置Nginx
sudo cp nginx.conf /etc/nginx/sites-available/landscape-management
sudo ln -s /etc/nginx/sites-available/landscape-management /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 4.4 SSL配置（使用Let's Encrypt）
```bash
# 安装Certbot
sudo apt install certbot python3-certbot-nginx

# 获取SSL证书
sudo certbot --nginx -d your-domain.com

# 设置自动更新
sudo crontab -e
# 添加: 0 12 * * * /usr/bin/certbot renew --quiet
```

### 5. 监控和维护

#### 5.1 日志管理
```bash
# 查看应用日志
pm2 logs landscape-backend

# 查看Nginx日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# 查看系统日志
sudo journalctl -u nginx -f
```

#### 5.2 性能监控
```bash
# PM2监控
pm2 monit

# 系统资源监控
htop
free -h
df -h

# 数据库监控
mysqladmin -u root -p status
redis-cli info
```

#### 5.3 备份策略
```bash
# 数据库备份脚本
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u landscape_user -p landscape_management > /backup/db_$DATE.sql
find /backup -name "db_*.sql" -mtime +7 -delete

# 设置定时任务
crontab -e
# 添加: 0 2 * * * /path/to/backup-script.sh
```

### 6. 故障排除

#### 6.1 常见问题

**1. 前端无法访问后端API**
```bash
# 检查后端服务状态
pm2 status
curl http://localhost:8000/health

# 检查网络连接
netstat -tulpn | grep :8000
```

**2. 数据库连接失败**
```bash
# 检查MySQL服务
sudo systemctl status mysql

# 测试连接
mysql -u landscape_user -p -h localhost landscape_management
```

**3. Redis连接失败**
```bash
# 检查Redis服务
sudo systemctl status redis

# 测试连接
redis-cli ping
```

#### 6.2 性能优化

**1. 数据库优化**
```sql
-- 添加索引
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_users_role ON users(role);
```

**2. 缓存配置**
```bash
# Redis内存配置
# /etc/redis/redis.conf
maxmemory 1gb
maxmemory-policy allkeys-lru
```

**3. Nginx优化**
```nginx
# worker进程数
worker_processes auto;

# 连接数
worker_connections 2048;

# 缓存配置
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 7. 安全配置

#### 7.1 防火墙设置
```bash
# Ubuntu UFW
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable

# CentOS firewalld
sudo firewall-cmd --permanent --add-service=ssh
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

#### 7.2 安全加固
```bash
# 禁用root SSH登录
sudo vim /etc/ssh/sshd_config
# PermitRootLogin no

# 更新系统
sudo apt update && sudo apt upgrade

# 安装fail2ban
sudo apt install fail2ban
```

### 8. 更新部署

#### 8.1 滚动更新
```bash
# 拉取最新代码
git pull origin main

# 安装新依赖
npm install

# 构建项目
npm run build

# 重启服务
pm2 reload landscape-backend

# 更新前端
sudo cp -r frontend/dist/* /var/www/html/
```

#### 8.2 数据库迁移
```bash
cd backend

# 运行数据库迁移
npm run prisma:migrate

# 更新Prisma客户端
npm run prisma:generate
```

---

## 📞 技术支持

如果在部署过程中遇到问题，请联系：

- **技术支持**: support@landscape-management.com
- **文档地址**: https://docs.landscape-management.com
- **问题报告**: https://github.com/your-org/landscape-engineering-management/issues

## 📄 相关文档

- [API文档](http://localhost:8000/api-docs)
- [开发指南](./DEVELOPMENT.md)
- [架构设计](./ARCHITECTURE.md)
- [贡献指南](./CONTRIBUTING.md)