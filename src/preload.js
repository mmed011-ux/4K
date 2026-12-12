const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('visionAPI', {
  loadSettings: () => ipcRenderer.invoke('settings:load'),
  saveSettings: (data) => ipcRenderer.invoke('settings:save', data),
  openM3U: () => ipcRenderer.invoke('file:open-m3u')
});
