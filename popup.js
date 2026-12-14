// const waterCountEl = document.getElementById("waterCount");
// const waterMinsEl = document.getElementById("waterMins");
// const standMinsEl = document.getElementById("standMins");
// const statusEl = document.getElementById("status");

// // Load saved state when popup opens
// chrome.storage.local.get(["waterCount", "waterMins", "standMins"], (data) => {
//   waterCountEl.textContent = data.waterCount || 0;
//   if (data.waterMins) waterMinsEl.value = data.waterMins;
//   if (data.standMins) standMinsEl.value = data.standMins;
// });

// document.getElementById("addWaterBtn").addEventListener("click", () => {
//   const updated = Number(waterCountEl.textContent) + 1;
//   waterCountEl.textContent = updated;
//   chrome.storage.local.set({ waterCount: updated });
// });

// document.getElementById("resetWaterBtn").addEventListener("click", () => {
//   waterCountEl.textContent = 0;
//   chrome.storage.local.set({ waterCount: 0 });
// });

// document.getElementById("saveBtn").addEventListener("click", () => {
//   const waterMins = Number(waterMinsEl.value);
//   const standMins = Number(standMinsEl.value);

//   chrome.storage.local.set({ waterMins, standMins });
//   chrome.alarms.create("waterReminder", { periodInMinutes: waterMins });
//   chrome.alarms.create("standReminder", { periodInMinutes: standMins });

//   statusEl.textContent = "Timers active!";
// });

// document.getElementById("stopBtn").addEventListener("click", () => {
//   chrome.alarms.clearAll();
//   statusEl.textContent = "Timers paused.";
// });


const waterCountEl = document.getElementById("waterCount");
const goalDisplayEl = document.getElementById("goalDisplay");
const goalBadgeEl = document.getElementById("goalBadge");
const progressFillEl = document.getElementById("progressFill");
const dailyGoalEl = document.getElementById("dailyGoal");
const waterMinsEl = document.getElementById("waterMins");
const standMinsEl = document.getElementById("standMins");
const statusEl = document.getElementById("status");

function updateUI(count, goal) {
  waterCountEl.textContent = count;
  goalDisplayEl.textContent = goal;
  const pct = Math.min(100, Math.round((count / goal) * 100));
  progressFillEl.style.width = `${pct}%`;
  goalBadgeEl.textContent = count >= goal ? "Goal reached!" : "";
}

// Load saved state & check if a new day has started
chrome.storage.local.get(
  ["waterCount", "dailyGoal", "waterMins", "standMins", "lastDate"],
  (data) => {
    const today = new Date().toDateString();
    const goal = data.dailyGoal || 8;
    let count = data.waterCount || 0;

    if (data.lastDate !== today) {
      count = 0;
      chrome.storage.local.set({ lastDate: today, waterCount: 0 });
    }

    dailyGoalEl.value = goal;
    if (data.waterMins) waterMinsEl.value = data.waterMins;
    if (data.standMins) standMinsEl.value = data.standMins;

    updateUI(count, goal);
  }
);

// Keep popup UI synced if user clicks "+1 Glass" on a notification while popup is open
chrome.storage.onChanged.addListener((changes) => {
  if (changes.waterCount) {
    updateUI(changes.waterCount.newValue, Number(dailyGoalEl.value));
  }
});

document.getElementById("addWaterBtn").addEventListener("click", () => {
  const updated = Number(waterCountEl.textContent) + 1;
  const goal = Number(dailyGoalEl.value);
  chrome.storage.local.set({ waterCount: updated, lastDate: new Date().toDateString() });
  updateUI(updated, goal);
});

document.getElementById("resetWaterBtn").addEventListener("click", () => {
  const goal = Number(dailyGoalEl.value);
  chrome.storage.local.set({ waterCount: 0, lastDate: new Date().toDateString() });
  updateUI(0, goal);
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const dailyGoal = Math.max(1, Number(dailyGoalEl.value));
  const waterMins = Math.max(1, Number(waterMinsEl.value));
  const standMins = Math.max(1, Number(standMinsEl.value));

  chrome.storage.local.set({ dailyGoal, waterMins, standMins });
  chrome.alarms.create("waterReminder", { periodInMinutes: waterMins });
  chrome.alarms.create("standReminder", { periodInMinutes: standMins });

  updateUI(Number(waterCountEl.textContent), dailyGoal);
  statusEl.textContent = "Settings saved & timers active!";
});

document.getElementById("stopBtn").addEventListener("click", () => {
  chrome.alarms.clearAll();
  statusEl.textContent = "All timers paused.";
});
