# Hydrate & Stand Reminder (Chrome Extension)

#### Video Demo: <URL HERE>

#### Description:

**Hydrate & Stand Reminder** is a lightweight, Manifest V3 Google Chrome extension designed to help students, developers, and desk workers maintain healthy hydration and posture habits during long computer sessions. Rather than relying on separate mobile apps or noisy websites, this extension runs quietly in the browser background and delivers customizable desktop notifications for drinking water and taking stretch breaks.

---

### Features

* **Customizable Reminder Intervals:** Users can independently configure how frequently (in minutes) they want to be reminded to drink water and stand up/stretch.
* **Daily Water Intake Tracker & Custom Goal:** Includes a clean popup interface displaying current water intake against a user-defined daily glass goal, complete with a dynamic progress bar and a `"Goal reached!"` indicator.
* **Interactive Desktop Notifications:**
  * **Hydration Alerts:** Feature a one-click **`+1 Glass Logged`** button that increments the daily water count directly from the OS notification without even opening the popup, alongside a **`Snooze 5 mins`** option.
  * **Stand & Stretch Alerts:** Display randomized, actionable desk-stretch and eye-rest tips (such as the 20-20-20 rule and shoulder rolls) with **`Done Stretching`** and **`Snooze 5 mins`** buttons.
* **Automatic Midnight Reset:** Compares the stored date string against the current system date whenever the browser starts, an alarm fires, or the popup opens—automatically resetting the daily water counter to `0` at the start of a new day.
* **Live State Synchronization:** Uses `chrome.storage.onChanged` listeners so that logging a glass of water from a desktop notification immediately updates the popup progress bar in real time if the popup is open.

---

### Project Structure

* **`manifest.json`**  
  Configures the extension using **Chrome Manifest V3**. It defines the extension's metadata, toolbar popup (`popup.html`), background service worker (`background.js`), icons, and required browser permissions (`alarms`, `notifications`, and `storage`).

* **`background.js`**  
  Acts as the persistent background **Service Worker**. Because Manifest V3 service workers can become inactive when idle, this file uses the `chrome.alarms` API rather than JavaScript's `setInterval()` to ensure reliable scheduling. It listens for `waterReminder`, `standReminder`, and snooze alarms, selects random stretch tips from an array, checks for midnight date rollovers, and handles user clicks on notification action buttons via `chrome.notifications.onButtonClicked`.

* **`popup.html`**  
  Defines the semantic structure of the extension's toolbar popup window. It is divided into two main cards: a daily hydration progress tracker (with a progress bar and quick-log/reset buttons) and a timer settings panel for customizing intervals and daily goals.

* **`popup.css`**  
  Provides a clean, modern, and responsive layout (`270px` wide) styled with system fonts, soft card borders, flexbox button rows, and smooth CSS width transitions for the hydration progress bar.

* **`popup.js`**  
  Manages all user interactions within the popup window. When opened, it retrieves saved user preferences and daily counts from `chrome.storage.local`, performs a midnight rollover check, binds event listeners to the `+1 Glass`, `Reset`, `Save & Start`, and `Pause All` buttons, and updates the UI dynamically.

* **`icon.png`**  
  A `128x128` pixel icon displayed in Chrome's toolbar, extension management page, and desktop notifications.

---

### Design Choices & Technical Considerations

1. **Manifest V3 & `chrome.alarms` over `setInterval()`:**  
   In Chrome's Manifest V3 architecture, background scripts run as event-driven service workers that terminate after ~30 seconds of inactivity. Using standard JavaScript timers (`setTimeout`/`setInterval`) would fail once the worker sleeps. Using `chrome.alarms` ensures timers persist reliably across browser inactivity.
2. **One-Time Snooze Alarms:**  
   When a user clicks `"Snooze 5 mins"`, creating a separate one-off alarm (`waterSnooze` or `standSnooze` with `delayInMinutes: 5`) avoids overwriting or drifting the user's primary recurring `periodInMinutes` schedule.
3. **Dual Midnight-Reset Checks:**  
   Because a user might leave Chrome closed overnight or keep it open past midnight, `checkMidnightReset()` is triggered both in `background.js` (on startup and on every alarm) and in `popup.js` (whenever the popup is opened), guaranteeing the counter never carries yesterday's glasses into today.

---

### How to Install & Run Locally

1. Clone or download this repository to your local machine.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the project folder containing `manifest.json`.
5. Pin **Hydrate & Stand Reminder** to your Chrome toolbar, click the icon, set your intervals, and click **Save & Start**.
