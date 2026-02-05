#!/bin/bash

# 易经64卦项目清理脚本
# 用途：删除macOS系统生成的垃圾文件

echo "🧹 开始清理项目..."

# 进入项目目录
cd "$(dirname "$0")"

# 删除 ._ 开头的文件
echo "删除 ._ 隐藏文件..."
find . -name "._*" -type f -delete

# 删除 .DS_Store 文件
echo "删除 .DS_Store 文件..."
find . -name ".DS_Store" -type f -delete

# 显示当前文件结构
echo ""
echo "✅ 清理完成！当前项目结构："
echo ""
ls -R | grep ":$" | sed -e 's/:$//' -e 's/[^-][^\/]*\//--/g' -e 's/^/   /' -e 's/-/|/'

echo ""
echo "📁 文件统计："
echo "CSS文件: $(find css -name "*.css" 2>/dev/null | wc -l | tr -d ' ')"
echo "JS文件: $(find js -name "*.js" 2>/dev/null | wc -l | tr -d ' ')"
echo "HTML文件: $(find . -maxdepth 1 -name "*.html" 2>/dev/null | wc -l | tr -d ' ')"
