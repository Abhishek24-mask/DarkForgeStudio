const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("darkforge", {
  appName: "DarkForge Studio",
  version: "1.0.0",
});
