# 易经64卦项目说明

## 如何避免macOS系统文件问题

### 快速清理（推荐）
每次发现项目有垃圾文件时，在终端运行：
```bash
./clean.sh
```

### 阻止macOS在外部存储创建 .DS_Store
在终端执行一次（影响全局）：
```bash
defaults write com.apple.desktopservices DSDontWriteNetworkStores true
defaults write com.apple.desktopservices DSDontWriteUSBStores true
```

### 手动清理命令
```bash
# 删除所有 ._ 文件
find . -name "._*" -delete

# 删除所有 .DS_Store
find . -name ".DS_Store" -delete
```

## 文件夹结构规范

正确的结构：
```
易64卦-codesaver.html/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── data.js
│   └── navigation.js
└── images/
    ├── bagua/
    └── liushisi/
```

⚠️ **注意事项**
- js文件夹应该在根目录，不在css里面
- 图片按类型分别放在 bagua 和 liushisi 文件夹
- 使用VS Code或命令行创建文件比Finder更可靠
