const { app, BrowserWindow, Menu, shell, ipcMain } = require("electron");
const fs = require("fs");
const os = require("os");
const path = require("path");

const desktopHostName = (process.env.COMPUTERNAME || os.hostname() || "").trim();
ipcMain.on("amp-desktop-info-sync", (event) => {
  event.returnValue = {
    platform: process.platform === "darwin" ? "macOS" : (process.platform === "linux" ? "Linux" : "Windows"),
    computerName: desktopHostName,
    appVersion: app.getVersion()
  };
});

const gotSingleLock = app.requestSingleInstanceLock();
let mainWindow = null;

function resolveIndexPath() {
  const bundled = path.join(__dirname, "assets", "index.html");
  if (fs.existsSync(bundled)) return bundled;
  return path.join(__dirname, "..", "app", "src", "main", "assets", "index.html");
}

function createWindow() {
  Menu.setApplicationMenu(null);
  mainWindow = new BrowserWindow({
    width: 1220,
    height: 820,
    minWidth: 390,
    minHeight: 600,
    show: false,
    backgroundColor: "#FFFFFF",
    title: "ilm Grid prep v2.0 — Offline Study Companion",
    icon: path.join(__dirname, "icon.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  mainWindow.once("ready-to-show", () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (typeof url === "string" && url.startsWith("https://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });

  mainWindow.loadFile(resolveIndexPath());
}

if (!gotSingleLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    createWindow();
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
