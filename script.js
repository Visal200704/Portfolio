// ---------- Theme ----------
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ---------- Mobile menu ----------
const burger = document.getElementById("burger");
const links = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  })
);

// ---------- Scroll progress ----------
const bar = document.getElementById("progress");
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  },
  { passive: true }
);

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  io.observe(el);
});

// ---------- Active nav link ----------
const navAnchors = [...links.querySelectorAll("a")];
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting)
        navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

// ---------- Typing effect ----------
const words = ["IT Support", "Hardware Troubleshooter", "Networking Enthusiast", "Fast Learner"];
const typedEl = document.getElementById("typed");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) {
  typedEl.textContent = words[0];
} else {
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    typedEl.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 38 : 80);
  })();
}

// ---------- Spotlight on cards ----------
document.querySelectorAll(".spot").forEach((el) =>
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  })
);

// ---------- Photo tilt ----------
const tilt = document.getElementById("tilt");
if (tilt && matchMedia("(hover: hover)").matches && !reduce) {
  tilt.addEventListener("pointermove", (e) => {
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  tilt.addEventListener("pointerleave", () => (tilt.style.transform = ""));
}

// ---------- Count-up stats ----------
const counters = document.querySelectorAll("[data-count]");
const co = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count;
      let n = 0;
      const t = setInterval(() => {
        el.textContent = ++n;
        if (n >= end) clearInterval(t);
      }, 160);
      co.unobserve(el);
    }),
  { threshold: 0.6 }
);
counters.forEach((c) => co.observe(c));

// ---------- Terminal animation ----------
const termBody = document.getElementById("termBody");
const script = [
  ["$ ", "p", "ticket open --issue \"PC will not boot\""],
  ["  ", "dim", "[1/4] Listening ... gathered symptoms from user"],
  ["  ", "dim", "[2/4] Diagnosing ... checking power, RAM, storage"],
  ["  ", "ok", "[3/4] Fix applied ... component reseated, OS boots"],
  ["  ", "ok", "[4/4] Documented ... notes saved to knowledge base"],
  ["$ ", "p", "ticket close --status resolved"],
  ["  ", "ok", "Done. User is happy. Ready for the next ticket."],
];
let started = false;
function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
function runTerminal() {
  if (reduce) {
    termBody.innerHTML = script.map(([pre, cls, txt]) => `<span class="${cls}">${esc(pre + txt)}</span>`).join("\n");
    return;
  }
  let line = 0, ch = 0, html = "";
  (function step() {
    if (line >= script.length) { termBody.innerHTML = html + '<span class="cur"></span>'; return; }
    const [pre, cls, txt] = script[line];
    const isCmd = cls === "p";
    const shown = isCmd ? txt.slice(0, ch) : txt;
    const cur = `<span class="${cls}">${esc(pre + shown)}</span>`;
    termBody.innerHTML = html + cur + '<span class="cur"></span>';
    if (isCmd && ch < txt.length) { ch++; return setTimeout(step, 32); }
    html += cur + "\n";
    line++; ch = 0;
    setTimeout(step, isCmd ? 450 : 650);
  })();
}
new IntersectionObserver((entries, o) => {
  if (entries[0].isIntersecting && !started) { started = true; runTerminal(); o.disconnect(); }
}, { threshold: 0.4 }).observe(document.getElementById("terminal"));

// ---------- Copy to clipboard ----------
const toast = document.getElementById("toast");
document.querySelectorAll(".copy").forEach((b) =>
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = "Copied: " + b.dataset.copy; }
    catch { toast.textContent = "Press Ctrl+C to copy: " + b.dataset.copy; }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  })
);

document.getElementById("year").textContent = new Date().getFullYear();
