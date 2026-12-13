const trialDays = 14;

function checkTrial() {
  let start = localStorage.getItem("trialStart");

  if (!start) {
    localStorage.setItem("trialStart", Date.now());
    return true;
  }

  const days = (Date.now() - start) / (1000 * 60 * 60 * 24);

  return days < trialDays;
}

function lockApp() {
  document.body.innerHTML = `
    <h1>🚫 Trial Expired</h1>
    <p>Upgrade to continue using CreatorVerse</p>
    <button onclick="upgrade()">Upgrade (R30/month)</button>
  `;
}

function upgrade() {
  window.open("https://YOUR_PAYMENT_LINK");
}

if (!checkTrial()) {
  lockApp();
}

function unlockApp(code) {
  if (code === "CREATORVERSE2026") {
    localStorage.setItem("premium", true);
    alert("Unlocked!");
  } else {
    alert("Invalid Code");
  }
}

function navigate(page) {
  const main = document.getElementById("main-content");

  if (page === "record") {
    main.innerHTML = `
      <h2>Recording Studio</h2>
      <button onclick="startRecording()">Start Recording</button>
    `;
  }

  if (page === "scripts") {
    main.innerHTML = `
      <h2>Script Portal</h2>
      <textarea style="width:100%;height:200px;"></textarea>
    `;
  }
}

async function startRecording() {
  alert("Recording started (basic placeholder)");
}
