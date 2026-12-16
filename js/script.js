const DATA_URL = "data/portfolio.json";

let allProjects = [];
let activeTechFilter = "All";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initProjectControls();
  initBackToTop();
  loadPortfolio();

  document.getElementById("retry-btn").addEventListener("click", loadPortfolio);
});

/* 1. Fetch, Error Handling, Loading State & Master Render */
async function loadPortfolio() {
  const statusContainer = document.getElementById("status-container");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const errorText = document.getElementById("error-text");
  const portfolioContent = document.getElementById("portfolio-content");

  statusContainer.hidden = false;
  loadingState.hidden = false;
  errorState.hidden = true;
  portfolioContent.hidden = true;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: Failed to fetch ${DATA_URL}`);
    }

    const data = await response.json();

    renderHero(data.personalInfo);
    renderAbout(data.personalInfo.about);
    renderSkills(data.skills);

    allProjects = Array.isArray(data.projects) ? data.projects : [];
    renderFilterButtons(allProjects);
    renderProjects(allProjects);

    renderEducation(data.education);
    renderContact(data.personalInfo, data.socialLinks);
    renderFooter(data.personalInfo);

    document.title = `${data.personalInfo.fullName} | Portfolio`;
    document.getElementById("nav-brand").textContent = data.personalInfo.fullName;

    statusContainer.hidden = true;
    portfolioContent.hidden = false;
  } catch (error) {
    console.error("Portfolio loading error:", error);
    loadingState.hidden = true;
    errorState.hidden = false;
    errorText.textContent = `Could not load portfolio content (${error.message}).`;
  }
}

/* 2. Dynamic DOM Renderers */
function renderHero(info) {
  const container = document.getElementById("hero-container");
  container.innerHTML = `
    <div class="hero-text">
      <p class="hero-role">${escapeHTML(info.role)}</p>
      <h1 class="hero-title">${escapeHTML(info.fullName)}</h1>
      <p class="hero-tagline">${escapeHTML(info.tagline)}</p>
      <a href="${escapeHTML(info.ctaLink)}" class="btn">${escapeHTML(info.ctaText)}</a>
    </div>
    <div class="hero-media">
      <img
        src="${escapeHTML(info.profileImage)}"
        alt="${escapeHTML(info.profileAlt)}"
        class="hero-image"
      />
    </div>
  `;
}

function renderAbout(about) {
  const container = document.getElementById("about-container");
  const entries = [
    { label: "Introduction", text: about.introduction },
    { label: "Background", text: about.background },
    { label: "Interests", text: about.interests },
    { label: "Goals", text: about.goals }
  ];

  container.innerHTML = entries
    .map(
      (item) => `
      <article class="card">
        <h3>${escapeHTML(item.label)}</h3>
        <p>${escapeHTML(item.text)}</p>
      </article>
    `
    )
    .join("");
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.innerHTML = skills
    .map(
      (group) => `
      <article class="card">
        <h3>${escapeHTML(group.category)}</h3>
        <ul class="skill-tags">
          ${group.items.map((skill) => `<li class="tag">${escapeHTML(skill)}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderFilterButtons(projects) {
  const filterBar = document.getElementById("filter-buttons");
  const techSet = new Set(["All"]);
  projects.forEach((proj) => {
    proj.technologies.forEach((tech) => techSet.add(tech));
  });

  filterBar.innerHTML = Array.from(techSet)
    .map(
      (tech) => `
      <button
        type="button"
        class="filter-btn ${tech === activeTechFilter ? "active" : ""}"
        data-tech="${escapeHTML(tech)}"
      >
        ${escapeHTML(tech)}
      </button>
    `
    )
    .join("");
}

function renderProjects(projects) {
  const container = document.getElementById("projects-container");

  const filtered = projects.filter((project) => {
    const matchesTech =
      activeTechFilter === "All" || project.technologies.includes(activeTechFilter);
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery) ||
      project.description.toLowerCase().includes(searchQuery) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery));
    return matchesTech && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p>No matching projects found.</p>`;
    return;
  }

  container.innerHTML = filtered
    .map(
      (project) => `
      <article class="card project-card">
        <img
          src="${escapeHTML(project.image)}"
          alt="${escapeHTML(project.imageAlt || project.title)}"
        />
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <ul class="tech-tags">
          ${project.technologies.map((tech) => `<li class="tag">${escapeHTML(tech)}</li>`).join("")}
        </ul>
        <a
          href="${escapeHTML(project.link)}"
          class="project-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </a>
      </article>
    `
    )
    .join("");
}

function renderEducation(educationList) {
  const container = document.getElementById("education-container");
  container.innerHTML = educationList
    .map(
      (edu) => `
      <article class="card">
        <h3>${escapeHTML(edu.program)}</h3>
        <p><strong>${escapeHTML(edu.institution)}</strong> </p>
        <p>${escapeHTML(edu.description)}</p>
      </article>
    `
    )
    .join("");
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.innerHTML = `
    <article class="card">
      <p>Feel free to reach out via email or connect on my profiles below:</p>
      <p><strong>Email:</strong> <a href="mailto:${escapeHTML(info.email)}">${escapeHTML(info.email)}</a></p>
      <ul class="social-links">
        ${socialLinks
          .map(
            (social) => `
            <li>
              <a href="${escapeHTML(social.url)}" class="btn" target="_blank" rel="noopener noreferrer">
                ${escapeHTML(social.platform)} (${escapeHTML(social.handle)})
              </a>
            </li>
          `
          )
          .join("")}
      </ul>
    </article>
  `;
}

function renderFooter(info) {
  const container = document.getElementById("footer-container");
  container.innerHTML = `
    <p>&copy; ${escapeHTML(info.copyrightYear)} ${escapeHTML(info.fullName)}. All rights reserved.</p>
  `;
}

/* 3. Interactive Feature 1: Dark/Light Theme Toggle */
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }
}

/* 4. Interactive Features 2 & 3: Mobile Menu & Active Nav Highlighting */
function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("main section[id]");
    let currentId = "home";

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      currentId = sections[sections.length - 1]?.id ?? currentId;
    } else {
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) {
          currentId = sec.id;
        }
      });
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
}

/* 5. Interactive Features 4 & 5: Technology Filter & Live Search */
function initProjectControls() {
  const filterBar = document.getElementById("filter-buttons");
  const searchInput = document.getElementById("project-search");

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    activeTechFilter = btn.dataset.tech;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(allProjects);
  });

  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value.trim().toLowerCase();
    renderProjects(allProjects);
  });
}

/* 6. Interactive Feature 6: Back to Top Button */
function initBackToTop() {
  const backBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    backBtn.hidden = window.scrollY < 300;
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Utility to prevent HTML injection from JSON strings */
function escapeHTML(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}