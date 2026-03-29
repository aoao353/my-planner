const { app, BrowserWindow, ipcMain, Notification } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;
let DATA_PATH;

// 获取数据文件路径
function getDataPath() {
  if (!DATA_PATH) {
    DATA_PATH = path.join(app.getPath('userData'), 'tasks.json');
  }
  return DATA_PATH;
}

// 读取任务数据
function loadTasks() {
  const dataPath = getDataPath();
  try {
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('加载任务失败:', error);
  }
  return { tasks: [] };
}

// 保存任务数据
function saveTasks(tasks) {
  const dataPath = getDataPath();
  try {
    fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('保存任务失败:', error);
    return false;
  }
}

// 创建主窗口
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    minWidth: 600,
    minHeight: 500,
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    trafficLightPosition: { x: 15, y: 15 },
  });

  mainWindow.loadFile('index.html');

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 检查并发送提醒
function checkReminders() {
  const { tasks } = loadTasks();
  const now = new Date();

  tasks.forEach(task => {
    if (task.reminder && !task.completed) {
      const reminderTime = new Date(task.reminder);
      if (reminderTime <= now && !task.reminderSent) {
        new Notification({
          title: '任务提醒',
          body: task.title,
          urgency: 'normal',
        }).show();

        task.reminderSent = true;
        saveTasks({ tasks });
      }
    }
  });
}

// 注册 IPC 处理程序
function registerIpcHandlers() {
  ipcMain.handle('get-tasks', () => {
    return loadTasks();
  });

  ipcMain.handle('save-tasks', (event, tasks) => {
    return saveTasks(tasks);
  });

  ipcMain.handle('add-task', (event, task) => {
    const data = loadTasks();
    data.tasks.push({
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      reminderSent: false,
    });
    saveTasks(data);
    return data;
  });

  ipcMain.handle('delete-task', (event, taskId) => {
    const data = loadTasks();
    data.tasks = data.tasks.filter(t => t.id !== taskId);
    saveTasks(data);
    return data;
  });

  ipcMain.handle('toggle-task', (event, taskId) => {
    const data = loadTasks();
    const task = data.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      saveTasks(data);
    }
    return data;
  });

  ipcMain.handle('update-task', (event, taskId, updates) => {
    const data = loadTasks();
    const task = data.tasks.find(t => t.id === taskId);
    if (task) {
      Object.assign(task, updates);
      saveTasks(data);
    }
    return data;
  });

  ipcMain.handle('request-notification-permission', async () => {
    return Notification.isSupported();
  });
}

// 应用准备就绪
app.whenReady().then(() => {
  registerIpcHandlers();
  createWindow();

  // 每分钟检查一次提醒
  setInterval(checkReminders, 60000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 所有窗口关闭时退出（macOS 除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
