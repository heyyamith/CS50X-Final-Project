// // chrome.alarms.onAlarm.addListener((alarm) => {
// //   if (alarm.name === "waterReminder") {
// //     chrome.notifications.create({
// //       type: "basic",
// //       iconUrl: "icon.png",
// //       title: "Time to Hydrate!",
// //       message: "Drink a glass of water and log it in your tracker."
// //     });
// //   } else if (alarm.name === "standReminder") {
// //     chrome.notifications.create({
// //       type: "basic",
// //       iconUrl: "icon.png",
// //       title: "Stand Up & Stretch!",
// //       message: "Take 2 minutes to stand up, stretch, and rest your eyes."
// //     });
// //   }
// // });


// const STRETCH_TIPS = [
//   "Roll your shoulders back 10 times and unclench your jaw.",
//   "Stand up, reach for the ceiling, and hold for 15 seconds.",
//   "Look at something 20 feet away for 20 seconds (20-20-20 rule).",
//   "Do 10 calf raises at your desk to boost circulation.",
//   "Gently tilt your ear toward each shoulder for 10 seconds.",
//   "Walk around the room for 2 minutes before sitting back down."
// ];

// // Helper: Reset water count if the stored date is not today
// function checkMidnightReset(callback) {
//   const today = new Date().toDateString();
//   chrome.storage.local.get(["lastDate", "waterCount"], (data) => {
//     if (data.lastDate !== today) {
//       chrome.storage.local.set({ lastDate: today, waterCount: 0 }, () => {
//         if (callback) callback(0);
//       });
//     } else {
//       if (callback) callback(data.waterCount || 0);
//     }
//   });
// }

// // Run check on browser startup or extension install
// chrome.runtime.onInstalled.addListener(() => checkMidnightReset());
// chrome.runtime.onStartup.addListener(() => checkMidnightReset());

// // Trigger notifications when alarms fire
// chrome.alarms.onAlarm.addListener((alarm) => {
//   checkMidnightReset();

//   if (alarm.name === "waterReminder" || alarm.name === "waterSnooze") {
//     chrome.notifications.create("waterNotif", {
//       type: "basic",
// iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
//       title: "Time to Hydrate!",
//       message: "Drink a glass of water to hit your daily goal.",
//       buttons: [{ title: "+1 Glass Logged" }, { title: "Snooze 5 mins" }],
//       requireInteraction: true
//     });
//   } else if (alarm.name === "standReminder" || alarm.name === "standSnooze") {
//     const randomTip = STRETCH_TIPS[Math.floor(Math.random() * STRETCH_TIPS.length)];
//     chrome.notifications.create("standNotif", {
//       type: "basic",
// iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
//       title: "Stand Up & Stretch!",
//       message: randomTip,
//       buttons: [{ title: "Done Stretching" }, { title: "Snooze 5 mins" }],
//       requireInteraction: true
//     });
//   }
// });

// // Handle clicks on notification action buttons
// chrome.notifications.onButtonClicked.addListener((notifId, btnIndex) => {
//   if (notifId === "waterNotif") {
//     if (btnIndex === 0) {
//       // "+1 Glass Logged"
//       checkMidnightReset((currentCount) => {
//         chrome.storage.local.set({ waterCount: currentCount + 1 });
//       });
//     } else if (btnIndex === 1) {
//       // "Snooze 5 mins" (one-time alarm)
//       chrome.alarms.create("waterSnooze", { delayInMinutes: 5 });
//     }
//     chrome.notifications.clear(notifId);
//   }

//   if (notifId === "standNotif") {
//     if (btnIndex === 1) {
//       // "Snooze 5 mins"
//       chrome.alarms.create("standSnooze", { delayInMinutes: 5 });
//     }
//     chrome.notifications.clear(notifId);
//   }
// });

const STRETCH_TIPS = [
  "Roll your shoulders back 10 times and unclench your jaw.",
  "Stand up, reach for the ceiling, and hold for 15 seconds.",
  "Look at something 20 feet away for 20 seconds (20-20-20 rule).",
  "Do 10 calf raises at your desk to boost circulation.",
  "Gently tilt your ear toward each shoulder for 10 seconds.",
  "Walk around the room for 2 minutes before sitting back down."
];

// Helper: Reset water count if the stored date is not today
function checkMidnightReset(callback) {
  const today = new Date().toDateString();
  chrome.storage.local.get(["lastDate", "waterCount"], (data) => {
    if (data.lastDate !== today) {
      chrome.storage.local.set({ lastDate: today, waterCount: 0 }, () => {
        if (callback) callback(0);
      });
    } else {
      if (callback) callback(data.waterCount || 0);
    }
  });
}

// Run check on browser startup or extension install
chrome.runtime.onInstalled.addListener(() => checkMidnightReset());
chrome.runtime.onStartup.addListener(() => checkMidnightReset());

// Trigger notifications when alarms fire
chrome.alarms.onAlarm.addListener((alarm) => {
  checkMidnightReset();

  if (alarm.name === "waterReminder" || alarm.name === "waterSnooze") {
    chrome.notifications.create("waterNotif", {
      type: "basic",
      iconUrl: "icon.png",
      title: "Time to Hydrate!",
      message: "Drink a glass of water to hit your daily goal.",
      buttons: [{ title: "+1 Glass Logged" }, { title: "Snooze 5 mins" }],
      requireInteraction: true
    });
  } else if (alarm.name === "standReminder" || alarm.name === "standSnooze") {
    const randomTip = STRETCH_TIPS[Math.floor(Math.random() * STRETCH_TIPS.length)];
    chrome.notifications.create("standNotif", {
      type: "basic",
      iconUrl: "icon.png",
      title: "Stand Up & Stretch!",
      message: randomTip,
      buttons: [{ title: "Done Stretching" }, { title: "Snooze 5 mins" }],
      requireInteraction: true
    });
  }
});

// Handle clicks on notification action buttons
chrome.notifications.onButtonClicked.addListener((notifId, btnIndex) => {
  if (notifId === "waterNotif") {
    if (btnIndex === 0) {
      checkMidnightReset((currentCount) => {
        chrome.storage.local.set({ waterCount: currentCount + 1 });
      });
    } else if (btnIndex === 1) {
      chrome.alarms.create("waterSnooze", { delayInMinutes: 5 });
    }
    chrome.notifications.clear(notifId);
  }

  if (notifId === "standNotif") {
    if (btnIndex === 1) {
      chrome.alarms.create("standSnooze", { delayInMinutes: 5 });
    }
    chrome.notifications.clear(notifId);
  }
});
