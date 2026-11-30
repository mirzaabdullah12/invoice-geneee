const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1300,
    height: 850,
    minWidth: 960,
    minHeight: 650,
    icon: path.join(__dirname, 'newstar.ico'),
    title: 'Star Cellular Wholesale - Invoice Generator',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: false,
      webSecurity: false
    },
    autoHideMenuBar: true
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
