const { app, BrowserWindow, ipcMain, session } = require('electron');
const path = require('path');

// Modo incógnito: al cerrar la última pestaña privada se borra todo lo de su sesión en memoria
ipcMain.on('panda-clear-incognito', (_event, partition) => {
  if (typeof partition !== 'string' || !partition.startsWith('panda-incognito-')) return;
  const ses = session.fromPartition(partition);
  ses.clearStorageData().catch(() => {});
  ses.clearCache().catch(() => {});
});

function createWindow () {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    icon: path.join(__dirname, 'source/logo.ico'), // Ruta de tu icono personalizado
    webPreferences: {
      webviewTag: true, // CRÍTICO: Permite cargar webs externas como Chrome
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile('index.html');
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