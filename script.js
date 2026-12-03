// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (defaults to moody dark green)
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
  themeToggle.textContent = "🌙";
} else {
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "🌙" : "☀️";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// Subtle interactive ambient glow following the cursor
document.addEventListener("mousemove", (e) => {
  body.style.setProperty("--mouse-x", `${e.clientX}px`);
  body.style.setProperty("--mouse-y", `${e.clientY}px`);
});

// Contact form submission handler
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  
  formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
  contactForm.reset();
});
