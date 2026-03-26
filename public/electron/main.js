const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const express = require("express");
const next = require("next");
const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");

const isDev = process.env.NODE_ENV === "development";

const nextApp = next({ dev: isDev, dir: path.join(__dirname, "../../") });
const handle = nextApp.getRequestHandler();

let mainWindow;

function createFolder(folderName) {
  const dir = path.join(app.getPath("userData"), folderName);

  fs.mkdir(dir, { recursive: true }, (err) => {
    if (err) {
      console.error("Error creando la carpeta:", err);
    } else {
      console.log("Carpeta creada:", dir);
    }
  });
}

createFolder("pdfs");

const dbPath = isDev
  ? path.join(__dirname, "prisma", "dev.db")
  : path.join(app.getPath("userData"), "dev.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al conectar con la base de datos:", err.message);
  } else {
    console.log("Base de datos conectada en:", dbPath);
  }
});

async function createServer() {
  await nextApp.prepare();

  const server = express();
  server.use("/pdfs", express.static(path.join(process.cwd(), "public", "pdfs")));
  server.use("/img/logo/", express.static(path.join(process.cwd(), "public", "img", "logo")));

  server.all("*", (req, res) => {
    return handle(req, res);
  });

  const PORT = 3000;
  server.listen(PORT, () => {
    console.log(`Servidor Next.js corriendo en http://localhost:${PORT}`);
  });

  return `http://localhost:${PORT}/license`;
}

async function createWindow() {
  const serverUrl = await createServer();

  mainWindow = new BrowserWindow({
    width: 1320,
    height: 600,
    icon: path.join(__dirname, "../../assets/icons/logo-prazise.icns"), // Agrega esta línea
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      webSecurity: true,
    },
  });

  const { Menu } = require('electron');
  Menu.setApplicationMenu(null);
  mainWindow.loadURL(serverUrl);

  mainWindow.once("ready-to-show", () => {
    mainWindow.maximize();
  });

  mainWindow.setTitle("Colposcopia");
}


app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});