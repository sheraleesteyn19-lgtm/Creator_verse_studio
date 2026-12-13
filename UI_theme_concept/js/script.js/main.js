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

// Add Trial System (local storage) //

const trialDays = 14;

function checkTrial() {
  let startDate =
    localStorage.getItem("trialStart");

  If(!startDate) {
    localStorage.setItem("trialStart", 
    Date.now());
    return true;
  } 

  const diff = (Date.now() - startDate) /
    (1000 * 60 * 60 * 24);

  return diff < trialDays;
} 

if(!checkTrial()) {
  document.body.innerHTML = '
    <h1>Trial Expired</h1>
  <button onclick="upgrade()">Upgrade for
    R30/month</button>
';
} 

 function upgrade() {

window.open("YOUR_PAYMENT_LINK");
 }

// app window //

const { app, Browser Window } =
required("electron");
const path = require("path");

function create Window() {
const win = new Browser Window({
  width: 1200,
  height: 800,
  webPreferences: {
    preload: path.join(__dirname,
                       "preload.js")
  }
});

win.loadFile("render/index.html");
}

app.whenReady().then(create Window);

const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
  version: "1.0.0"
}):
