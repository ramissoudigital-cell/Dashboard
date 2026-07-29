const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // You can expose custom functions to the renderer process here
});
