/* =========================================================
   CAPS UAS — main.js
   This file makes the pages interactive:
     1. Phone menu + footer year
     2. Scroll animations (data-anim, data-split, counters)
     3. Scroll effects (progress bar, floating shapes, timeline)
     4. Featured projects on the Home page
     5. Projects page, grouped by field
     6. Project details pop-up
     7. Guest speakers page
   You normally DON'T need to edit this file.
   To add or change projects, edit js/projects-data.js instead.
   ========================================================= */

/* ---------- 1. Phone menu + footer year ---------- */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}

const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

/* ---------- 2. Scroll animations ---------- */

// The "observer" watches elements and tells us when they scroll into view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      if (el.dataset.count) countUp(el);

      // Once the animation is finished, remove it so hover effects work normally
      if (el.classList.contains("reveal")) {
        const delay = parseFloat(getComputedStyle(el).transitionDelay) || 0;
        setTimeout(() => el.classList.remove("reveal"), 1100 + delay * 1000);
      }
      observer.unobserve(el); // only animate once
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
);

// Splits a heading into separate words so they can appear one by one
function splitWords(element) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const pieces = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            pieces.append(part);
          } else {
            const word = document.createElement("span");
            word.className = "word";
            word.style.setProperty("--i", i++);
            word.textContent = part;
            pieces.append(word);
          }
        });
        child.replaceWith(pieces);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(element);
}

// Numbers that count up from 0 (used for the stats on the Home page)
function countUp(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const start = performance.now();
  const duration = 1400;
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Finds every element that should animate and starts watching it
function watchAnimations(root = document) {
  // Children of a [data-stagger] parent appear one after another
  root.querySelectorAll("[data-stagger]").forEach((parent) => {
    [...parent.children].forEach((child, index) => {
      child.style.setProperty("--delay", `${index * 0.12}s`);
    });
  });

  root.querySelectorAll("[data-anim]:not(.reveal)").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

  root.querySelectorAll("[data-split]:not(.split-ready)").forEach((el) => {
    splitWords(el);
    el.classList.add("split-ready");
    observer.observe(el);
  });

  root.querySelectorAll("[data-count], [data-watch]").forEach((el) => observer.observe(el));
}

/* ---------- 3. Scroll effects ---------- */
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.prepend(progressBar);

const floatingShapes = document.querySelectorAll("[data-speed]");
const timeline = document.querySelector(".timeline");
const timelineFill = document.querySelector(".timeline-fill");

function onScroll() {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  // Orange progress bar at the top
  progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrolled / maxScroll : 0})`;

  // Floating circles in the banner move at different speeds
  floatingShapes.forEach((shape) => {
    shape.style.transform = `translateY(${scrolled * shape.dataset.speed}px)`;
  });

  // About page: the orange timeline line grows as you scroll
  if (timeline && timelineFill) {
    const box = timeline.getBoundingClientRect();
    const amount = (window.innerHeight * 0.6 - box.top) / box.height;
    timelineFill.style.height = `${Math.min(Math.max(amount, 0), 1) * 100}%`;
  }
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    onScroll();
    ticking = false;
  });
});
onScroll();

/* ---------- Shared helpers for projects ---------- */
const hasProjects = typeof projects !== "undefined";

// Turns "Websites" into "websites" so it can be used in a link like #field-websites
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function visitButton(project) {
  return project.link
    ? `<a class="btn btn-primary" href="${project.link}" target="_blank" rel="noopener">Visit project ↗</a>`
    : "";
}

/* ---------- 4. Featured projects (Home page) ---------- */
const featuredGrid = document.getElementById("featured-projects");

function makeTile(project, position) {
  const index = projects.indexOf(project);
  const isBig = position === 0;
  return `
    <article class="tile" data-index="${index}" tabindex="0" role="button"
             aria-label="View details for ${project.title}"
             data-anim="${isBig ? "left" : "right"}" style="--delay:${position * 0.15}s">
      <img src="${project.image}" alt="" loading="lazy">
      <span class="tile-number">0${position + 1}</span>
      <div class="tile-content">
        <span class="chip">${project.category}</span>
        <h3>${project.title}</h3>
        <div class="tile-meta">${project.date} · By ${project.team}</div>
        ${isBig ? `<p class="tile-summary">${project.summary}</p>` : ""}
        <span class="tile-cta">View details →</span>
      </div>
    </article>
  `;
}

if (featuredGrid && hasProjects) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  featuredGrid.innerHTML = featured.map(makeTile).join("");
}

/* ---------- 5. Projects page, grouped by field ---------- */
const fieldNav = document.getElementById("field-nav");
const fieldSections = document.getElementById("field-sections");

function makeCard(project, position) {
  const index = projects.indexOf(project);
  const videoBadge = project.video ? `<span class="video-badge">▶ Video</span>` : "";
  return `
    <article class="project-card" data-anim="up" style="--delay:${(position % 3) * 0.12}s">
      <div class="project-media">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
        <span class="chip">${project.category}</span>
        ${videoBadge}
      </div>
      <div class="project-body">
        <h3>${project.title}</h3>
        <div class="project-meta-line">📅 ${project.date} · By ${project.team}</div>
        <p>${project.summary}</p>
        <div class="project-actions">
          <button class="btn btn-dark" data-index="${index}">Details</button>
          ${visitButton(project)}
        </div>
      </div>
    </article>
  `;
}

if (fieldSections && hasProjects) {
  // Use the fields from projects-data.js, plus "Other" for anything not listed
  const groups = fields.map((field) => ({
    ...field,
    list: projects.filter((p) => p.category === field.name),
  }));
  const known = fields.map((f) => f.name);
  const others = projects.filter((p) => !known.includes(p.category));
  if (others.length) {
    groups.push({ name: "Other", icon: "✨", blurb: "Projects from other fields.", list: others });
  }
  const filled = groups.filter((g) => g.list.length > 0);

  // Buttons at the top that jump to each field
  fieldNav.innerHTML = filled
    .map((g) => `<a class="field-link" href="#field-${slug(g.name)}">${g.icon} ${g.name} <small>${g.list.length}</small></a>`)
    .join("");

  // One section per field
  fieldSections.innerHTML = filled
    .map(
      (g) => `
      <section class="field-section" id="field-${slug(g.name)}">
        <div class="container">
          <div class="field-head" data-anim="left">
            <div class="field-icon">${g.icon}</div>
            <div>
              <h2>${g.name}</h2>
              <p>${g.blurb}</p>
            </div>
          </div>
          <div class="project-grid">
            ${g.list.map(makeCard).join("")}
          </div>
        </div>
      </section>`
    )
    .join("");

  // Highlight the field button for the section you're looking at
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        fieldNav.querySelectorAll(".field-link").forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  fieldSections.querySelectorAll(".field-section").forEach((s) => navObserver.observe(s));
}

/* ---------- 6. Project details pop-up ---------- */
const dialog = document.getElementById("project-dialog");

function openDetails(project) {
  const media = project.video
    ? `<iframe src="${project.video}" title="${project.title} video" allowfullscreen></iframe>`
    : `<img src="${project.image}" alt="${project.title}">`;

  dialog.innerHTML = `
    <button class="dialog-close" aria-label="Close">×</button>
    <div class="dialog-media">${media}</div>
    <div class="dialog-body">
      <span class="chip">${project.category}</span>
      <h2>${project.title}</h2>
      <div class="project-meta-line">📅 ${project.date} · By ${project.team}</div>
      <p>${project.description}</p>
      <div class="project-actions">${visitButton(project)}</div>
    </div>
  `;
  dialog.showModal();
}

if (dialog && hasProjects) {
  // Clicking a "Details" button or a featured tile opens the pop-up
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-index]");
    if (trigger) openDetails(projects[trigger.dataset.index]);
  });

  // Keyboard users can press Enter on a featured tile
  document.addEventListener("keydown", (event) => {
    const tile = event.target.closest(".tile[data-index]");
    if (tile && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openDetails(projects[tile.dataset.index]);
    }
  });

  // Close with the × button or by clicking the dark area outside
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
  });

  // Stop any video playing when the pop-up closes
  dialog.addEventListener("close", () => (dialog.innerHTML = ""));
}

/* ---------- 7. Guest speakers page ---------- */
const upcomingBox = document.getElementById("upcoming-speakers");
const previousBox = document.getElementById("previous-speakers");

// Turns "2026-12-02" into a real date the computer understands
function toDate(text) {
  const [year, month, day] = text.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Photo if there is one, otherwise a circle with their initials
function avatar(speaker, big = false) {
  const size = big ? "avatar avatar-big" : "avatar";
  if (speaker.photo) return `<img class="${size}" src="${speaker.photo}" alt="${speaker.name}">`;
  const initials = speaker.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return `<div class="${size}" aria-hidden="true">${initials}</div>`;
}

// "In 15 days", "Tomorrow" or "Today!"
function countdownText(date, today) {
  const days = Math.round((date - today) / 86400000);
  if (days === 0) return "Today!";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

if (upcomingBox && previousBox && typeof speakers !== "undefined") {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const longDate = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const shortDate = (d) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  // Split the list in two using today's date
  const upcoming = speakers
    .filter((s) => toDate(s.date) >= today)
    .sort((a, b) => toDate(a.date) - toDate(b.date)); // soonest first
  const previous = speakers
    .filter((s) => toDate(s.date) < today)
    .sort((a, b) => toDate(b.date) - toDate(a.date)); // newest first

  /* Upcoming: the next speaker gets a big spotlight card */
  if (upcoming.length === 0) {
    upcomingBox.innerHTML = `<p class="empty-message">No upcoming speakers have been announced yet. Check back soon!</p>`;
  } else {
    const [next, ...later] = upcoming;
    const nextDate = toDate(next.date);
    const details = [
      `📅 ${longDate(nextDate)}`,
      next.time && `🕙 ${next.time}`,
      next.location && `📍 ${next.location}`,
    ].filter(Boolean);

    let html = `
      <div class="spotlight" data-anim="zoom">
        ${avatar(next, true)}
        <div>
          <span class="countdown">Next up · ${countdownText(nextDate, today)}</span>
          <h3>${next.name}</h3>
          <div class="speaker-role">${next.role} · ${next.company}</div>
          <div class="speaker-topic">🎤 ${next.topic}</div>
          <p>${next.bio}</p>
          <div class="event-details">${details.map((d) => `<span>${d}</span>`).join("")}</div>
        </div>
      </div>
    `;

    if (later.length) {
      html += `<h3 class="list-label" data-anim="up">Also coming up</h3><div class="upcoming-list">`;
      html += later
        .map((s, i) => {
          const d = toDate(s.date);
          const month = d.toLocaleDateString("en-GB", { month: "short" });
          return `
            <div class="upcoming-item" data-anim="left" style="--delay:${i * 0.12}s">
              <div class="date-block"><strong>${d.getDate()}</strong>${month} ${d.getFullYear()}</div>
              <div>
                <h3>${s.name}</h3>
                <div class="speaker-role">${s.role} · ${s.company}</div>
                <div class="speaker-topic">🎤 ${s.topic}</div>
              </div>
            </div>`;
        })
        .join("");
      html += `</div>`;
    }
    upcomingBox.innerHTML = html;
  }

  /* Previous speakers: one card each */
  if (previous.length === 0) {
    previousBox.innerHTML = `<p class="empty-message">Our first guest speakers will appear here after their visit.</p>`;
  } else {
    previousBox.innerHTML = previous
      .map(
        (s, i) => `
        <article class="speaker-card" data-anim="up" style="--delay:${(i % 3) * 0.12}s">
          <div class="speaker-head">
            ${avatar(s)}
            <div>
              <h3>${s.name}</h3>
              <div class="speaker-role">${s.role} · ${s.company}</div>
            </div>
          </div>
          <div class="speaker-topic">🎤 ${s.topic}</div>
          <div class="project-meta-line">📅 Visited ${shortDate(toDate(s.date))}</div>
          <p>${s.bio}</p>
          ${s.takeaway ? `<div class="takeaway"><strong>💡 Key takeaway</strong>“${s.takeaway}”</div>` : ""}
          ${s.link ? `<a class="speaker-link" href="${s.link}" target="_blank" rel="noopener">More about ${s.name} ↗</a>` : ""}
        </article>`
      )
      .join("");
  }
}

/* Start the scroll animations (after the project cards exist) */
watchAnimations();
