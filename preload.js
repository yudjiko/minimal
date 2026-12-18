const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('minimalAPI', { version: () => ipcRenderer.invoke('app:version') });
