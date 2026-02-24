import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

const api = {
  selectFolder: () => ipcRenderer.invoke('dialog:select-folder'),
  startTraining: (config: object) => ipcRenderer.invoke('training:start', config),
  getTrainingStatus: () => ipcRenderer.invoke('training:status'),
  searchImages: (query: string) => ipcRenderer.invoke('search:query', query),
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.api = api
}
