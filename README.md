# My Planner - Mac 桌面计划表应用

一个简洁高效的 Mac 桌面计划表应用，使用 Electron 构建。

## 功能特性

- ✅ **添加和删除任务** - 快速管理待办事项
- 📅 **按日期管理任务** - 切换查看不同日期的任务
- 💾 **数据持久化** - 数据自动保存，关掉重开数据还在
- 🔔 **提醒/通知功能** - 支持任务提醒通知
- 🎨 **深色模式支持** - 自动适配系统深色/浅色模式

## 项目结构

```
my-planner/
├── package.json      # 项目配置文件
├── main.js           # Electron 主进程
├── preload.js        # 预加载脚本（安全桥接）
├── index.html        # 应用界面和渲染进程
└── README.md         # 说明文档
```

## 安装和运行

### 1. 安装依赖

```bash
cd /Users/jyc/Projects/my-planner
npm install
```

### 2. 运行应用

```bash
npm start
```

或者开启日志调试模式：

```bash
npm run dev
```

## 使用说明

1. **添加任务**：在顶部的表单中填写任务信息，点击"添加任务"按钮
2. **切换日期**：使用"前一天"/"后一天"按钮查看不同日期的任务
3. **完成任务**：点击任务前面的复选框标记完成/未完成
4. **删除任务**：点击任务右侧的"删除"按钮
5. **筛选任务**：使用"全部"/"进行中"/"已完成"标签筛选显示

## 数据存储位置

应用数据存储在：
```
~/Library/Application Support/my-planner/tasks.json
```

## 打包成 App（可选）

如需将应用打包成独立的 .app 文件：

```bash
npm install electron-packager -g
electron-packager . "My Planner" --platform=darwin --arch=x64 --out=dist
```

## 技术栈

- Electron 29
- Node.js
- 原生 macOS 通知系统
- localStorage 文件系统存储
