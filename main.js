const { app, BrowserWindow } = require('electron');
const path = require('path');

const REMOTE_URL = 'https://invoice-geneee-neon.vercel.app/';
const LOCAL_FALLBACK = path.join(__dirname, 'index.html');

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

  // Always clear cache so live Vercel updates are received immediately
  try { win.webContents.session.clearCache(); } catch (e) {}

  let loadedOnline = false;

  // Try loading live cloud-deployed version from Vercel
  win.loadURL(REMOTE_URL).catch(() => {
    win.loadFile(LOCAL_FALLBACK);
  });

  // If network is offline or Vercel is unreachable, fall back to bundled local files
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    if (validatedURL && validatedURL.startsWith(REMOTE_URL) && !loadedOnline) {
      console.log('Network offline, switching to bundled local files.');
      win.loadFile(LOCAL_FALLBACK);
    }
  });

  win.webContents.on('did-finish-load', () => {
    const currentURL = win.webContents.getURL();
    if (currentURL.startsWith(REMOTE_URL)) {
      loadedOnline = true;
    }
  });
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
