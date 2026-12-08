/* =========================================================
   Shared helpers for the design explorations in /designs.
   Every design reads the SAME data files as the real site
   (js/projects-data.js and js/speakers-data.js), so when you
   swap in real content, all four designs update too.
   ========================================================= */

const CAPS = (() => {
  const toDate = (text) => {
    const [y, m, d] = text.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const list = typeof speakers !== "undefined" ? speakers : [];
  const upcoming = list.filter((s) => toDate(s.date) >= today).sort((a, b) => toDate(a.date) - toDate(b.date));
  const previous = list.filter((s) => toDate(s.date) < today).sort((a, b) => toDate(b.date) - toDate(a.date));

  const allProjects = typeof projects !== "undefined" ? projects : [];
  const featured = allProjects.filter((p) => p.featured);

  return {
    projects: allProjects,
    featured: featured.length ? featured : allProjects.slice(0, 3),
    fields: typeof fields !== "undefined" ? fields : [],
    upcoming,
    previous,
    toDate,
    initials: (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase(),
    day: (s) => toDate(s.date).getDate(),
    month: (s) => toDate(s.date).toLocaleDateString("en-GB", { month: "short" }),
    longDate: (s) => toDate(s.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    // Escape text before putting it into HTML
    esc: (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
    // Fill an element with HTML built from a list
    fill: (id, items, render) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = items.map(render).join("");
    },
    year: () => new Date().getFullYear(),
  };
})();
