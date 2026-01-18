const { app, BrowserWindow, globalShortcut } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // Check if we're in development
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged

  if (isDev) {
    // Development: Load from localhost
    console.log('Loading from localhost:3000...')
    win.loadURL('http://localhost:3000')

    // Open DevTools automatically
    win.webContents.openDevTools()

    // Handle loading errors - retry connection
    win.webContents.on('did-fail-load', () => {
      console.log('Failed to load - retrying in 1 second...')
      console.log('Make sure Next.js dev server is running on port 3000')
      setTimeout(() => {
        win.loadURL('http://localhost:3000')
      }, 1000)
    })

    // Log when page loads successfully
    win.webContents.on('did-finish-load', () => {
      console.log('✅ Page loaded successfully')
    })
  } else {
    // Production: Load from built files
    const indexPath = path.join(__dirname, '../out/index.html')
    console.log('Loading production build from:', indexPath)
    win.loadFile(indexPath)
  }
}

app.whenReady().then(() => {
  console.log('Environment:', process.env.NODE_ENV || 'development')
  console.log('Is Packaged:', app.isPackaged)

  createWindow()

  // Register keyboard shortcuts
  globalShortcut.register('CmdOrCtrl+R', () => {
    const focusedWindow = BrowserWindow.getFocusedWindow()
    if (focusedWindow) {
      console.log('Reloading window...')
      focusedWindow.reload()
    }
  })

  globalShortcut.register('CmdOrCtrl+Shift+I', () => {
    const focusedWindow = BrowserWindow.getFocusedWindow()
    if (focusedWindow) {
      focusedWindow.webContents.toggleDevTools()
    }
  })
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
