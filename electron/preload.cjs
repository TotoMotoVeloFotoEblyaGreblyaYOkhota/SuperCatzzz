const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('towerCatsDesktop', {
  isDesktop: true,
  platform: process.platform,
  toggleFullscreen: () => ipcRenderer.invoke('desktop:toggle-fullscreen'),
  isFullscreen: () => ipcRenderer.invoke('desktop:is-fullscreen'),
});
