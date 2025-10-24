// Create stars
const starsContainer = document.getElementById("stars");
for (let i = 0; i < 300; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.width = `${Math.random() * 3}px`;
  star.style.height = star.style.width;
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty("--duration", `${Math.random() * 3 + 2}s`);
  star.style.animationDelay = `${Math.random() * 5}s`;
  starsContainer.appendChild(star);
}

const currentDate = new Date();

// Ramadan date (February 17, 2026)
const ramadanStartDate = new Date("2026-02-17T00:00:00");

// Format the date for display
const options = { year: "numeric", month: "long", day: "numeric" };
document.getElementById("ramadan-date").textContent =
  ramadanStartDate.toLocaleDateString("en-US", options);

// Update countdown every second
function updateCountdown() {
  const now = currentDate; // Using the fixed date 

  const diff = ramadanStartDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days
    .toString()
    .padStart(2, "0");
  document.getElementById("hours").textContent = hours
    .toString()
    .padStart(2, "0");
  document.getElementById("minutes").textContent = minutes
    .toString()
    .padStart(2, "0");
  document.getElementById("seconds").textContent = seconds
    .toString()
    .padStart(2, "0");

  // For demo purposes, we'll increment the fixed date to show the countdown working
  // In a real implementation, i would use new Date() instead of currentDate
  currentDate.setSeconds(currentDate.getSeconds() + 1);
}

// Initial call
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);
