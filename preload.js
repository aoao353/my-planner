const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getTasks: () => ipcRenderer.invoke('get-tasks'),
  saveTasks: (tasks) => ipcRenderer.invoke('save-tasks', tasks),
  addTask: (task) => ipcRenderer.invoke('add-task', task),
  deleteTask: (taskId) => ipcRenderer.invoke('delete-task', taskId),
  toggleTask: (taskId) => ipcRenderer.invoke('toggle-task', taskId),
  updateTask: (taskId, updates) => ipcRenderer.invoke('update-task', taskId, updates),
  requestNotificationPermission: () => ipcRenderer.invoke('request-notification-permission'),
});
