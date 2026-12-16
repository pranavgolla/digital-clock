let is24Hour = false;

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const ampm = hours >= 12 ? 'PM' : 'AM';

    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    const formattedHours = String(hours).padStart(2, '0');

    document.getElementById("time").textContent =
        `${formattedHours}:${minutes}:${seconds}`;

    document.getElementById("ampm").textContent =
        is24Hour ? "" : ampm;

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString('en-IN', options);
}

function toggleFormat() {
    is24Hour = !is24Hour;

    document.getElementById("formatBtn").textContent =
        is24Hour
        ? "Switch to 12-Hour Format"
        : "Switch to 24-Hour Format";

    updateClock();
}

updateClock();
setInterval(updateClock, 1000);
