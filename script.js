const portfolioData = {
  name: "Sreeman Reddy Gokula",
  heroTitle: "Hello, I am Sreeman!",
  role: "Third-year Computing Science student at the University of Alberta",
  initials: "SR",
  githubUsername: "sreeman7",
  profileImage: "assets/profile.JPG",
  about: [
    "I'm a third-year Computing Science student in the Artificial Intelligence option at the University of Alberta. I build full-stack software and AI/ML applications, and I'm developing my skills in cybersecurity fundamentals, cloud, and DevOps.",
    "Outside of computing, I enjoy running marathons, travelling, hiking, and training in taekwondo."
  ],
  facts: [
    "Edmonton, Alberta",
    "Available for Winter, Summer, and Fall 2027 internships and co-ops"
  ],
  education: [
    {
      school: "University of Alberta",
      meta: "BSc in Computing Science, Artificial Intelligence Option | Expected 2028",
      points: [
        "Third-year student with interests in software development, AI/ML, cybersecurity fundamentals, and cloud and DevOps."
      ]
    }
  ],
  experience: [
    {
      role: "Undergraduate Research Assistant, Mathematical Billiards Project",
      meta: "University of Alberta | May 2026 to September 2026",
      points: [
        "Investigated periodic trajectories and illumination in polygonal billiards through computational experiments.",
        "Ran parameter searches, verified geometric coverings, and documented results for the research team."
      ]
    },
    {
      role: "Student Consultant, Digital Transformation & Automation",
      meta: "May 2025 to August 2025",
      points: [
        "Analyzed business workflows and built AI-assisted workflows for reporting and summarization.",
        "Gathered stakeholder requirements and presented implementation recommendations."
      ]
    },
    {
      role: "Athletics Event Staff",
      meta: "Event Operations",
      points: []
    }
  ],
  featuredProjects: [
    {
      title: "DevPilot AI",
      description: "AI developer copilot for code review, voice debugging, and documentation research. Built for the 2026 Amazon Nova AI Hackathon.",
      tags: ["React", "FastAPI", "Python", "Amazon Bedrock", "Amazon Nova"],
      link: "https://github.com/sreeman7/devpilot-ai"
    },
    {
      title: "Cross-Platform Automation",
      description: "Full-stack workflow that processes Instagram Reels, generates captions, publishes to TikTok, and tracks job status.",
      tags: ["Python", "FastAPI", "Celery", "React"],
      link: "https://github.com/sreeman7/Cross-Platform-Automation"
    },
    {
      title: "SciMentor",
      description: "Independent mentoring portal with meeting scheduling, private messaging, and resource sharing.",
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
      link: "https://github.com/sreeman7/SciMentor"
    },
    {
      title: "YardSense",
      description: "natHacks 2026 team prototype for construction equipment planning. I contributed to group allocation, schedule replanning, and CSV imports.",
      tags: ["Python", "FastAPI", "React", "SQLite", "PuLP"],
      link: "https://github.com/singhg349-wq/yardsense-nathacks26"
    },
    {
      title: "Blackout Protocol OS",
      description: "Offline-first iOS decision-support app for Alberta power outages, with explainable risk assessments and local data storage.",
      tags: ["Next.js", "TypeScript", "React", "Capacitor"],
      link: "https://github.com/sreeman7/One-Stack_Blackout-Protocol-OS"
    },
    {
      title: "RunRoute AI",
      description: "Map-based running route planner that turns shapes, text, and image outlines into route designs and supports GPX and KML export.",
      tags: ["JavaScript", "React", "Leaflet", "Express", "Openrouteservice"],
      link: "https://github.com/sreeman7/RunRoute"
    }
  ],
  activities: [
    {
      title: "VP Social",
      meta: "UCSC",
      description: "Support the club's social programming and student engagement."
    },
    {
      title: "Science Mentor",
      meta: "Faculty of Science, University of Alberta",
      description: "Help first-year science students with course planning, study strategies, and campus resources."
    },
    {
      title: "Safewalk Patroller & Trainer",
      meta: "University of Alberta",
      description: "Provide evening walking escorts and train new volunteers on procedures and emergency response."
    },
    {
      title: "Taekwondo Club Member",
      meta: "University of Alberta",
      description: "Train in taekwondo and participate in club activities."
    }
  ],
  skills: [
    "Python", "JavaScript", "TypeScript", "Kotlin", "C", "SQL", "HTML/CSS",
    "React", "Next.js", "FastAPI", "REST APIs", "PostgreSQL", "Supabase",
    "Git", "Linux", "Integration Testing", "Authentication & Authorization",
    "AWS", "Amazon Bedrock", "Amazon Nova", "Vercel"
  ],
  contacts: {
    email: "gokula@ualberta.ca",
    github: "https://github.com/sreeman7",
    linkedin: "https://www.linkedin.com/in/sreeman-reddy-gokula-3674b02b5/",
    resume: "assets/resume.pdf",
    youtube: "https://www.youtube.com/@SreemanReddyGokula"
  }
};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function setLink(id, href, label) {
  const element = document.getElementById(id);
  if (!element) return;
  element.href = href;
  if (label) element.textContent = label;
}

function renderFacts(facts) {
  const list = document.getElementById("profile-facts");
  if (!list) return;
  list.innerHTML = facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTimeline(items, id, headingKey) {
  const container = document.getElementById(id);
  if (!container) return;
  container.innerHTML = items
    .map(
      (item) => `
        <article class="timeline-item">
          <h3>${item[headingKey]}</h3>
          <p class="timeline-meta">${item.meta}</p>
          ${item.points.length ? `<ul>${item.points.map((point) => `<li>${point}</li>`).join("")}</ul>` : ""}
        </article>
      `
    )
    .join("");
}

let loadedProjects = [];

function renderProjects(projects) {
  loadedProjects = projects;
  fillLanguageOptions(projects);
  applyProjectFilter();
}

function fillLanguageOptions(projects) {
  const select = document.getElementById("project-language");
  if (!select) return;

  const previous = select.value;
  const languages = [...new Set(projects.map((project) => project.language).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));

  select.innerHTML = [
    `<option value="">All languages</option>`,
    ...languages.map((language) => `<option value="${escapeHtml(language)}">${escapeHtml(language)}</option>`)
  ].join("");

  if (languages.includes(previous)) select.value = previous;
}

function applyProjectFilter() {
  const query = (document.getElementById("project-search")?.value || "").trim().toLowerCase();
  const language = document.getElementById("project-language")?.value || "";

  const visible = loadedProjects.filter((project) => {
    const haystack = `${project.title} ${project.description}`.toLowerCase();
    const matchesQuery = haystack.includes(query);
    const matchesLanguage = !language || project.language === language;
    return matchesQuery && matchesLanguage;
  });

  paintProjectCards(visible);
  setProjectCount(visible.length, loadedProjects.length);
}

function paintProjectCards(projects, gridId = "project-grid") {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  if (!projects.length) {
    grid.innerHTML = `<p class="project-status">No projects match that search.</p>`;
    return;
  }

  grid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <h3><a class="project-title-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">${escapeHtml(project.title)}</a></h3>
          ${project.description ? `<p>${escapeHtml(project.description)}</p>` : ""}
          <div class="project-tags">
            ${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
          </div>
          <a class="project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">${escapeHtml(project.linkLabel || "Source Code")}</a>
        </article>
      `
    )
    .join("");
}

function setProjectCount(shown, total) {
  const count = document.getElementById("project-count");
  if (!count) return;
  if (!total) {
    count.textContent = "";
    return;
  }
  count.textContent = shown === total
    ? `${total} project${total === 1 ? "" : "s"}`
    : `Showing ${shown} of ${total}`;
}

function setupProjectFilters() {
  document.getElementById("project-search")?.addEventListener("input", applyProjectFilter);
  document.getElementById("project-language")?.addEventListener("change", applyProjectFilter);
}

function renderProjectStatus(message) {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = `<p class="project-status">${message}</p>`;
}

async function fetchAllGitHubRepos(username) {
  const repos = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=${perPage}&page=${page}&sort=updated`
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const pageItems = await response.json();
    repos.push(...pageItems);

    if (pageItems.length < perPage) break;
    page += 1;
  }

  return repos;
}

function mapGitHubReposToProjects(repos) {
  return repos
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .map((repo) => {
      const tags = [];
      if (repo.language) tags.push(repo.language);
      tags.push(`★ ${repo.stargazers_count}`);
      tags.push(`Forks ${repo.forks_count}`);

      return {
        title: repo.name,
        description: repo.description || "",
        tags,
        link: repo.html_url,
        linkLabel: "Open Repo",
        language: repo.language || "Other"
      };
    });
}

async function loadGitHubProjects(username) {
  renderProjectStatus("Loading projects from GitHub...");

  try {
    const repos = await fetchAllGitHubRepos(username);
    if (!repos.length) {
      renderProjectStatus("No public repositories found yet.");
      return;
    }
    renderProjects(mapGitHubReposToProjects(repos));
  } catch {
    renderProjectStatus("Repositories are temporarily unavailable. Use the GitHub link to browse them directly.");
  }
}

function renderSkills(skills) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.className = "chip-list";
  grid.innerHTML = skills.map((skill) => `<span>${skill}</span>`).join("");
}

function renderActivities(activities) {
  const grid = document.getElementById("activity-grid");
  if (!grid) return;
  grid.innerHTML = activities
    .map(
      (activity) => `
        <article class="activity-card">
          <h3>${activity.title}</h3>
          <p class="activity-meta">${activity.meta}</p>
          <p>${activity.description}</p>
        </article>
      `
    )
    .join("");
}

function renderAboutParagraphs(paragraphs) {
  const container = document.getElementById("about-copy");
  if (!container) return;
  container.innerHTML = paragraphs.map((text) => `<p>${text}</p>`).join("");
}

function setupProfileImage(imagePath) {
  const image = document.getElementById("profile-image");
  const wrap = document.getElementById("profile-avatar-wrap");
  if (!image || !wrap) return;

  image.onload = () => wrap.classList.add("has-image");
  image.onerror = () => wrap.classList.remove("has-image");
  image.src = imagePath;
  if (image.complete && image.naturalWidth) wrap.classList.add("has-image");
}

function initializePage(data) {
  setText("brand-name", data.name);
  setText("hero-name", data.heroTitle);
  setText("hero-role", data.role);
  setText("profile-avatar", data.initials);
  setText("footer-name", data.name);
  setupProfileImage(data.profileImage);

  renderAboutParagraphs(data.about);
  renderFacts(data.facts);
  renderTimeline(data.education, "education-list", "school");
  renderTimeline(data.experience, "experience-list", "role");
  paintProjectCards(data.featuredProjects, "featured-project-grid");
  loadGitHubProjects(data.githubUsername);
  renderActivities(data.activities);
  renderSkills(data.skills);
  setupProjectFilters();

  setLink("email-link", `mailto:${data.contacts.email}`);
  setLink("github-link", data.contacts.github);
  setLink("linkedin-link", data.contacts.linkedin);
  setLink("youtube-link", data.contacts.youtube);
  setLink("resume-link", data.contacts.resume);
}

initializePage(portfolioData);

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
