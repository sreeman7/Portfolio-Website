const portfolioData = {
  githubUsername: "sreeman7",
  featuredProjects: [
    {
      title: "DevPilot AI",
      image: "devpilot",
      description: "A developer assistant for reviewing code, debugging by voice, and finding relevant documentation.",
      tags: ["Python", "FastAPI", "React", "Amazon Nova", "Bedrock"],
      link: "https://github.com/sreeman7/devpilot-ai",
      details: [
        "Built for the 2026 Amazon Nova AI Hackathon. Developers can review a code snippet, inspect a repository, or share a screenshot of an issue.",
        "Integrated Amazon Nova through Bedrock and validated the model’s responses. The review panel ranks findings by severity and shows suggested changes alongside the original code."
      ]
    },
    {
      title: "Cross-Platform Automation",
      image: "automation",
      description: "A video publishing pipeline that takes Instagram Reels through caption generation and TikTok publishing.",
      tags: ["FastAPI", "Celery", "Redis", "React", "Docker"],
      link: "https://github.com/sreeman7/Cross-Platform-Automation",
      details: [
        "Built REST endpoints and background jobs for processing videos. A React dashboard shows how each job progresses, with status stored in PostgreSQL and media stored in Cloudflare R2.",
        "Configured Docker Compose for local development and GitHub Actions to run backend tests, enforce a coverage threshold, and check the frontend build."
      ]
    },
    {
      title: "SciMentor",
      image: "scimentor",
      description: "A private workspace where science mentors and students can schedule meetings, message each other, and share resources.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
      link: "https://github.com/sreeman7/SciMentor",
      details: [
        "Created an independent mentoring portal with verified sign-in, invitations tied to an email address, and private conversations.",
        "Enforced access permissions on the server and in the database. Tested overlapping bookings and verified that a failed reschedule preserves the original appointment."
      ]
    },
    {
      title: "YardSense",
      image: "yardsense",
      description: "A planning tool that compares the cost of moving, renting, or buying construction equipment across job sites.",
      tags: ["Python", "FastAPI", "SQLite", "PuLP/CBC"],
      link: "https://github.com/singhg349-wq/yardsense-nathacks26",
      details: [
        "Our natHacks 2026 team built a prototype that replans equipment assignments as construction schedules change.",
        "I contributed to backend APIs, CSV imports, and allocation logic that accounts for overlapping dates. On a test set of 16 synthetic requests, the exact solver modelled a 2.1% lower cost than the greedy approach."
      ]
    },
    {
      title: "Blackout Protocol OS",
      image: "blackout",
      description: "An offline-first iOS app that helps Alberta households prioritize actions during power outages.",
      tags: ["Next.js", "TypeScript", "React", "Capacitor"],
      link: "https://github.com/sreeman7/One-Stack_Blackout-Protocol-OS",
      details: [
        "Built a rules-based assessment that uses household needs, available supplies, and outage conditions to explain which actions to take first.",
        "Kept profiles and checklists on the device so they remain available during network outages. Added local backup and restore, emergency message templates, and location-based resources."
      ]
    },
    {
      title: "RunRoute AI",
      image: "runroute",
      description: "A running route planner that fits designs made from shapes, text, and image outlines to nearby streets.",
      tags: ["JavaScript", "React", "Leaflet", "Express", "Openrouteservice"],
      link: "https://github.com/sreeman7/RunRoute",
      details: [
        "The editor extracts an outline in the browser. Runners can rotate, resize, and place it on the map before requesting a street route.",
        "Built a comparison view that overlays the walking route on the original design and shows the difference in distance and shape. Runners can save a route locally or export GPX and KML files."
      ]
    }
  ],
  experience: [
    {
      title: "Undergraduate Research Assistant",
      meta: "University of Alberta · May to September 2026",
      description: "Studied how paths repeat and how light travels across polygonal billiard tables. I ran computational experiments, checked trajectory patterns, and documented results for the research team."
    },
    {
      title: "Student Consultant",
      meta: "Digital Transformation & Automation · May to August 2025",
      description: "Mapped business processes with stakeholders and built four AI-assisted workflows to automate recurring reports and summaries."
    },
    {
      title: "Athletics Event Staff",
      meta: "Event operations"
    }
  ],
  activities: [
    {
      title: "Media & Public Representative",
      meta: "Undergraduate Cybersecurity Club (UCSC) · October 2026 to present",
      description: "I coordinate outreach and promote cybersecurity workshops, technical events, and networking opportunities for students."
    },
    {
      title: "Junior Science Mentor",
      meta: "Faculty of Science, University of Alberta · January 2026 to present",
      description: "I help first-year science students plan courses, develop study habits, and find campus resources."
    },
    {
      title: "Safewalk Patroller & Trainer",
      meta: "University of Alberta · January 2025 to present",
      description: "I provide evening walking escorts and train volunteers in safety procedures, communication, and emergency response."
    },
    {
      title: "Taekwondo Club Member",
      meta: "University of Alberta"
    }
  ],
  skills: {
    "Software development": "Python, TypeScript, JavaScript, SQL, Kotlin, C, HTML/CSS, React, Next.js, FastAPI",
    "AI & machine learning": "Amazon Bedrock, Amazon Nova, LLM integration, reinforcement learning, search and planning",
    "Data & backend": "PostgreSQL, Supabase, SQLite, Redis, Celery, REST APIs",
    "Cybersecurity fundamentals": "Authentication, role-based access control, row-level security, input validation",
    "Cloud & DevOps": "AWS, Cloudflare R2, Docker, GitHub Actions, CI/CD, Git, Linux, unit and integration testing"
  }
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function icon(id) {
  return `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
}

function renderFeatured(projects) {
  const grid = document.getElementById("featured-project-grid");
  grid.innerHTML = projects.map((project, index) => {
    const title = escapeHtml(project.title);
    const source = `<a class="text-link source" href="${project.link}" target="_blank" rel="noreferrer"
      aria-label="Source code for ${title} on GitHub">${icon("github")} Source code</a>`;
    const image = `<img src="assets/${project.image}.webp" loading="lazy" alt="">`;
    const tags = `<div class="project-tags">${project.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>`;
    return `
      <article class="project-card">
        ${image}
        <div class="project-body">
          <h3><a href="${project.link}" target="_blank" rel="noreferrer">${title}</a></h3>
          <p>${escapeHtml(project.description)}</p>
          ${tags}
          <div class="project-actions">
            <button type="button" class="text-link" aria-haspopup="dialog" aria-label="View details for ${title}">
              View details ${icon("arrow")}
            </button>
            ${source}
          </div>
        </div>
        <dialog aria-labelledby="detail-${index}">
          <form method="dialog">
            <button class="close" aria-label="Close details" autofocus>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg>
            </button>
          </form>
          ${image}
          <div class="project-body">
            <h2 id="detail-${index}">${title}</h2>
            ${project.details.map(text => `<p>${escapeHtml(text)}</p>`).join("")}
            ${tags}
            ${source}
          </div>
        </dialog>
      </article>`;
  }).join("");

  for (const card of grid.children) {
    const dialog = card.querySelector("dialog");
    card.querySelector(".project-actions button").addEventListener("click", () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }
}

function renderTimeline(items, id) {
  document.getElementById(id).innerHTML = items.map(item => `
    <article>
      <h4>${escapeHtml(item.title)}</h4>
      <p class="meta">${escapeHtml(item.meta)}</p>
      ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
    </article>
  `).join("");
}

function renderSkills(skills) {
  document.getElementById("skills-grid").innerHTML = Object.entries(skills)
    .map(([area, tools]) => `
      <div class="skill-group">
        <h4>${escapeHtml(area)}</h4>
        <p>${escapeHtml(tools)}</p>
      </div>
    `).join("");
}

async function fetchAllGitHubRepos(username) {
  const repos = [];
  const perPage = 100;
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=${perPage}&page=${page}&sort=updated`,
      { signal: AbortSignal.timeout(12000) }
    );
    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
    const items = await response.json();
    repos.push(...items);
    if (items.length < perPage) return repos;
  }
}

async function loadGitHubProjects(username) {
  const grid = document.getElementById("project-grid");
  const count = document.getElementById("project-count");
  const search = document.getElementById("project-search");
  const language = document.getElementById("project-language");
  count.textContent = "Loading repositories…";

  let repos;
  try {
    repos = await fetchAllGitHubRepos(username);
  } catch {
    count.textContent = "Couldn’t load repositories. Browse them directly on GitHub.";
    return;
  }
  if (!repos.length) {
    count.textContent = "No public repositories found.";
    return;
  }

  const languages = new Set(repos.map(repo => repo.language || "Other"));
  for (const name of [...languages].sort()) language.add(new Option(name, name));

  function filter() {
    const query = search.value.trim().toLowerCase();
    const visible = repos.filter(repo =>
      (!language.value || language.value === (repo.language || "Other")) &&
      `${repo.name} ${repo.description || ""}`.toLowerCase().includes(query)
    );
    count.textContent = visible.length
      ? `Showing ${visible.length} of ${repos.length} repositories`
      : "No matches. Try another search or language.";
    grid.innerHTML = visible.map(repo => {
      const tags = [repo.language, `Stars ${repo.stargazers_count}`, `Forks ${repo.forks_count}`].filter(Boolean);
      return `
        <a class="repo" href="https://github.com/${username}/${encodeURIComponent(repo.name)}" target="_blank" rel="noreferrer">
          <h3>${escapeHtml(repo.name)} ${icon("out")}</h3>
          ${repo.description ? `<p>${escapeHtml(repo.description)}</p>` : ""}
          <small>${escapeHtml(tags.join(" · "))}</small>
        </a>`;
    }).join("");
  }

  search.disabled = language.disabled = false;
  search.addEventListener("input", filter);
  language.addEventListener("change", filter);
  filter();
}

function setupNavigation() {
  const menu = document.getElementById("menu");
  const nav = document.getElementById("main-nav");
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map(link => document.querySelector(link.hash));

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  menu.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    setMenu(open);
    if (open) links[0].focus({ preventScroll: true });
  });
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });

  function highlightSection() {
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = bottom ? links.length - 1 :
      sections.findLastIndex(section => section.getBoundingClientRect().top <= 120);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", () => {
    if (menu.offsetWidth === 0) setMenu(false);
    highlightSection();
  });
  highlightSection();

  const repositories = document.getElementById("repositories");
  document.getElementById("browse").addEventListener("click", () => repositories.open = true);
  if (location.hash === "#repositories") repositories.open = true;
}

function setupTheme() {
  const button = document.getElementById("theme");
  const root = document.documentElement;
  button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  button.addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    root.dataset.theme = dark ? "dark" : "light";
    button.setAttribute("aria-pressed", String(dark));
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // The toggle still works when storage is disabled.
    }
  });
}

renderFeatured(portfolioData.featuredProjects);
renderTimeline(portfolioData.experience, "experience-list");
renderTimeline(portfolioData.activities, "activity-grid");
renderSkills(portfolioData.skills);
setupTheme();
setupNavigation();
loadGitHubProjects(portfolioData.githubUsername);
document.getElementById("year").textContent = new Date().getFullYear();
