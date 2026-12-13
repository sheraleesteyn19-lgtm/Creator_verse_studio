const { app, Browser Window} =
required("electron");

function create Window() {
const win = new Browser Window({
  width: 1200,
  height: 800,
});

win.loadFile("index.html");
}

app.whenReady().then(create Window);
