// Easy configuration — update your GitHub, LinkedIn, and email here!
const PORTFOLIO_CONFIG = {
  githubUsername: "YOUR_GITHUB_USERNAME",
  linkedinUsername: "YOUR_LINKEDIN_USERNAME",
  email: "your.email@example.com",
};

// Update dynamic links from config
document.querySelectorAll("[data-repo]").forEach((link) => {
  const repo = link.dataset.repo;
  link.href = `https://github.com/${PORTFOLIO_CONFIG.githubUsername}/${repo}`;
});

const emailLink = document.getElementById("emailLink");
const githubLink = document.getElementById("githubLink");
const linkedinLink = document.getElementById("linkedinLink");

if (PORTFOLIO_CONFIG.email !== "your.email@example.com") {
  emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;
  emailLink.textContent = `📧 ${PORTFOLIO_CONFIG.email}`;
}
if (PORTFOLIO_CONFIG.githubUsername !== "YOUR_GITHUB_USERNAME") {
  githubLink.href = `https://github.com/${PORTFOLIO_CONFIG.githubUsername}`;
  githubLink.textContent = `💻 github.com/${PORTFOLIO_CONFIG.githubUsername}`;
}
if (PORTFOLIO_CONFIG.linkedinUsername !== "YOUR_LINKEDIN_USERNAME") {
  linkedinLink.href = `https://linkedin.com/in/${PORTFOLIO_CONFIG.linkedinUsername}`;
  linkedinLink.textContent = `🔗 linkedin.com/in/${PORTFOLIO_CONFIG.linkedinUsername}`;
}

// Year in footer
document.getElementById("yearNow").textContent = new Date().getFullYear();

// Rotating hero role title
const roles = ["Frontend Developer", "UI Craftsperson", "JavaScript Builder"];
let roleIdx = 0;
const roleEl = document.getElementById("roleRotator");
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  roleEl.textContent = roles[roleIdx];
}, 2600);

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio_theme");
if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.dataset.theme = savedTheme;
  themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio_theme", next);
});

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-pills .pill");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// Resume modal
const resumeDialog = document.getElementById("resumeDialog");
document.getElementById("openResumeBtn").addEventListener("click", () => resumeDialog.showModal());
document.getElementById("printResumeBtn").addEventListener("click", () => resumeDialog.showModal());
document.getElementById("closeResumeBtn").addEventListener("click", () => resumeDialog.close());
document.getElementById("triggerPrintBtn").addEventListener("click", () => window.print());
resumeDialog.addEventListener("click", (e) => {
  if (e.target === resumeDialog) resumeDialog.close();
});

// Contact form validation + feedback
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  formFeedback.textContent = `Thanks, ${name}! Your message has been prepared. Connect via email or LinkedIn anytime.`;
  contactForm.reset();
});

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
