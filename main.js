const { app, BrowserWindow, ipcMain, session } = require('electron');
const path = require('path');
let win;
function createWindow() {
  win = new BrowserWindow({ width: 1440, height: 900, minWidth: 900, minHeight: 600, backgroundColor: '#17171b', title: 'Minimal', autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, webviewTag: true } });
  win.loadFile('index.html');
  win.on('closed', () => { win = null; });
}
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => callback(['fullscreen','clipboard-read','clipboard-sanitized-write'].includes(permission)));
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
ipcMain.handle('app:version', () => app.getVersion());
