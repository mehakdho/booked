const { contextBridge, ipcRenderer } = require("electron");
const call = (ch) => (...a) => ipcRenderer.invoke(ch, ...a);
contextBridge.exposeInMainWorld("booked", {
  wsPath: call("ws:path"),
  shows: { list: call("shows:list"), set: call("shows:set"), edit: call("shows:edit"), send: call("shows:send") },
  engine: call("engine"),
  file: { read: call("file:read"), write: call("file:write"), list: call("dir:list") },
  config: { get: call("config:get"), set: call("config:set") },
  key: { set: call("key:set"), has: call("key:has") },
  claudeCheck: call("claude:check"),
  claude: { login: call("claude:login"), token: call("claude:token"), hasToken: call("claude:hasToken") },
  open: call("open"),
  chat: { send: call("chat:send"), stop: call("chat:stop"), on: (fn) => ipcRenderer.on("chat:event", (_, ev) => fn(ev)) },
});
