const { app, BrowserWindow } = require('electron');

console.log('app type:', typeof app);
console.log('app:', app);

app.whenReady().then(() => {
  console.log('App is ready!');
  app.quit();
});
