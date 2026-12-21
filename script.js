const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const periodElement = document.getElementById("period");
const dayNameElement = document.getElementById("dayName");
const fullDateElement = document.getElementById("fullDate");
const greetingElement = document.getElementById("greeting");
const timezoneElement = document.getElementById("timezone");
const themeToggle = document.getElementById("themeToggle");
const format12Button = document.getElementById("format12");
const format24Button = document.getElementById("format24");
let is24HourFormat = false;
function updateClock() {
const now = new Date();
let hours = now.getHours();
const minutes = String(now.getMinutes()).padStart(2, "0");
const seconds = String(now.getSeconds()).padStart(2, "0");
const period = hours >= 12 ? "PM" : "AM";
if (!is24HourFormat) {
hours = hours % 12 || 12;
}
hoursElement.textContent = String(hours).padStart(2, "0");
minutesElement.textContent = minutes;
secondsElement.textContent = seconds;
periodElement.textContent = is24HourFormat ? "" : period;
const dayName = now.toLocaleDateString("en-US", {
weekday: "long"
});
const fullDate = now.toLocaleDateString("en-US", {
month: "long",
day: "numeric",
year: "numeric"
});
dayNameElement.textContent = dayName;
fullDateElement.textContent = fullDate;
const currentHour = now.getHours();
if (currentHour < 12) {
greetingElement.textContent = "Good morning. Make today count.";
}
else if (currentHour < 18) {
greetingElement.textContent = "Good afternoon. Stay focused.";
}
else{
greetingElement.textContent = "Good evening. Every moment matters.";
}
const timezone = Intl.DateTimeFormat()
.resolvedOptions()
.timeZone;
timezoneElement.textContent = timezone || "Local Time";
}
format12Button.addEventListener("click", function () {
is24HourFormat = false;
format12Button.classList.add("active");
format24Button.classList.remove("active");
updateClock();
});
format24Button.addEventListener("click", function () {
is24HourFormat = true;
format24Button.classList.add("active");
format12Button.classList.remove("active");
updateClock();
});
function updateThemeButton() {
const isLightMode = document.body.classList.contains("light");
themeToggle.textContent = isLightMode ? "☾" : "☀";
themeToggle.setAttribute(
"aria-label",
isLightMode ? "Switch to dark mode" : "Switch to light mode"
);
}
themeToggle.addEventListener("click", function () {
document.body.classList.toggle("light");
const currentTheme = document.body.classList.contains("light")
? "light"
: "dark";
try {
localStorage.setItem("chronova-theme", currentTheme);
}
catch (error) {
console.warn("Theme preference could not be saved.");
}
updateThemeButton();
});
function loadTheme() {
let savedTheme = "dark";
try {
savedTheme = localStorage.getItem("chronova-theme") || "dark";
}
catch (error) {
console.warn("Saved theme could not be loaded.");
}
if (savedTheme === "light") {
document.body.classList.add("light");
}
else {
document.body.classList.remove("light");
}
updateThemeButton();
}
function initializeClock() {
loadTheme();
updateClock();
setInterval(updateClock, 1000);
}
initializeClock();