#!/bin/bash

echo "📮 启动第七封信..."

# 检查 .env 文件是否存在
if [ ! -f .env ]; then
    echo "📝 创建 .env 文件..."
    cp .env.example .env
    echo "⚠️  请编辑 .env 文件，填入您的 OpenAI API Key"
fi

# 检查数据库
if [ ! -f prisma/dev.db ]; then
    echo "🗄️  初始化数据库..."
    npx prisma db push
fi

# 启动开发服务器
echo "🚀 启动开发服务器..."
pnpm dev
