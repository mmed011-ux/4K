const { app, BrowserWindow, ipcMain, dialog, safeStorage } = require('electron');
const path = require('path');
const fs = require('fs');

const dataFile = () => path.join(app.getPath('userData'), 'vision4k-settings.json');
const backupFile = () => path.join(app.getPath('userData'), 'vision4k-settings.backup.json');

function readSettings() {
  try {
    const raw = fs.readFileSync(dataFile(), 'utf8');
    if (raw.startsWith('V4KENC1:') && safeStorage.isEncryptionAvailable()) {
      return JSON.parse(safeStorage.decryptString(Buffer.from(raw.slice(8), 'base64')));
    }
    return JSON.parse(raw);
  } catch {
    try { return JSON.parse(fs.readFileSync(backupFile(), 'utf8')); }
    catch { return { sources: [], playlists: [], favorites: [], history: [], settings: {} }; }
  }
}

function writeSettings(data) {
  fs.mkdirSync(path.dirname(dataFile()), { recursive: true });
  const payload = JSON.stringify(data, null, 2);
  if (safeStorage.isEncryptionAvailable()) {
    const encrypted = 'V4KENC1:' + safeStorage.encryptString(payload).toString('base64');
    fs.writeFileSync(dataFile(), encrypted, 'utf8');
  } else {
    fs.writeFileSync(dataFile(), payload, 'utf8');
  }
  try { fs.writeFileSync(backupFile(), payload, 'utf8'); } catch {}
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1050, minHeight: 650,
    backgroundColor: '#0b0b16', title: 'Vision 4K Pro',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

ipcMain.handle('settings:load', () => readSettings());
ipcMain.handle('settings:save', (_event, data) => { writeSettings(data); return true; });
ipcMain.handle('file:open-m3u', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openFile'], filters: [{ name: 'Playlists IPTV', extensions: ['m3u', 'm3u8'] }] });
  return result.canceled ? null : result.filePaths[0];
});

app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
