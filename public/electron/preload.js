const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  requestCameraPermission: async () => {
    try {
      
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      return stream;
    } catch (error) {
      console.error('Error al acceder a la cámara:', error);
      throw error;
    }
  }
});