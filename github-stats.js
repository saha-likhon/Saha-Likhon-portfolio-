/* Live GitHub stats for @saha-likhon.
   Fetches stars, public repositories and followers from the public
   GitHub API on every page load — no numbers are hard-coded. */
(() => {
  const USER = "saha-likhon";
  const API = "https://api.github.com/users/" + USER;
  const LABELS = {
    en: {
      eyebrow: "GitHub — Live",
      title: "On GitHub, right now.",
      stars: "Total stars",
      repos: "Public repositories",
      followers: "Followers",
      note: "Fetched live from the GitHub API just now.",
      error: "Live stats could not be loaded right now — please visit the GitHub profile.",
      profile: "Visit GitHub profile ↗"
    },
    bn: {
      eyebrow: "GitHub — লাইভ",
      title: "GitHub-এ এখন যা আছে।",
      stars: "মোট স্টার",
      repos: "পাবলিক রিপোজিটরি",
      followers: "ফলোয়ার",
      note: "GitHub API থেকে এইমাত্র লাইভ আনা হয়েছে।",
      error: "এই মুহূর্তে লাইভ স্ট্যাটস লোড করা যায়নি — GitHub প্রোফাইলটি দেখুন।",
      profile: "GitHub প্রোফাইল দেখুন ↗"
    }
  };

  const style = document.createElement("style");
  style.textContent = [
    ".gh-stats{padding-top:0}",
    ".gh-stats-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px;margin-bottom:22px}",
    ".gh-stats-eyebrow{font-family:var(--mono,monospace);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent,#c9a24b)}",
    ".gh-stats-title{margin:6px 0 0;font-size:clamp(26px,4vw,40px);line-height:1.1}",
    ".gh-stats-live{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono,monospace);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#a49b88)}",
    ".gh-stats-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;animation:ghPulse 1.8s ease-in-out infinite}",
    "@keyframes ghPulse{0%,100%{opacity:1}50%{opacity:.25}}",
    ".gh-stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}",
    ".gh-stat{background:var(--panel,#17150f);border:1px solid var(--line,rgba(255,255,255,.12));border-radius:18px;padding:22px}",
    ".gh-stat-icon{font-size:20px;line-height:1}",
    ".gh-stat-value{display:block;margin-top:12px;font-size:clamp(32px,5vw,46px);font-weight:700;line-height:1;color:var(--accent,#c9a24b)}",
    ".gh-stat-label{display:block;margin-top:8px;color:var(--muted,#a49b88);font-size:14px}",
    ".gh-stats-foot{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;margin-top:16px;color:var(--muted,#a49b88);font-size:13px}",
    ".gh-stats-foot a{color:var(--accent,#c9a24b);text-decoration:none}",
    ".gh-stats-foot a:hover{text-decoration:underline}"
  ].join("\n");
  document.head.appendChild(style);

  const section = document.createElement("section");
  section.id = "github";
  section.className = "wrap sec gh-stats";
  section.setAttribute("aria-label", "GitHub statistics");
  section.innerHTML =
    '<div class="gh-stats-head"><div>' +
    '<div class="gh-stats-eyebrow" data-gh="eyebrow"></div>' +
    '<h2 class="gh-stats-title" data-gh="title"></h2></div>' +
    '<span class="gh-stats-live"><span class="gh-stats-dot"></span>Live</span></div>' +
    '<div class="gh-stats-grid" aria-live="polite">' +
    '<div class="gh-stat"><span class="gh-stat-icon">⭐</span>' +
    '<span class="gh-stat-value" data-gh-value="stars">…</span>' +
    '<span class="gh-stat-label" data-gh="stars"></span></div>' +
    '<div class="gh-stat"><span class="gh-stat-icon">📦</span>' +
    '<span class="gh-stat-value" data-gh-value="repos">…</span>' +
    '<span class="gh-stat-label" data-gh="repos"></span></div>' +
    '<div class="gh-stat"><span class="gh-stat-icon">👥</span>' +
    '<span class="gh-stat-value" data-gh-value="followers">…</span>' +
    '<span class="gh-stat-label" data-gh="followers"></span></div>' +
    "</div>" +
    '<div class="gh-stats-foot"><span data-gh="note"></span>' +
    '<a href="https://github.com/' + USER + '" target="_blank" rel="noopener" data-gh="profile"></a></div>';

  const faq = document.querySelector("#faq");
  if (faq) faq.before(section);
  else document.querySelector("main").appendChild(section);

  let stats = null;
  let failed = false;

  function render() {
    const lang = document.documentElement.dataset.lang === "bn" ? "bn" : "en";
    const t = LABELS[lang];
    section.querySelectorAll("[data-gh]").forEach((el) => {
      const key = el.dataset.gh;
      el.textContent = key === "note" && failed ? t.error : t[key];
    });
    if (stats) {
      const fmt = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB");
      section.querySelectorAll("[data-gh-value]").forEach((el) => {
        el.textContent = fmt.format(stats[el.dataset.ghValue]);
      });
    } else if (failed) {
      section.querySelectorAll("[data-gh-value]").forEach((el) => {
        el.textContent = "—";
      });
    }
  }
  render();
  new MutationObserver(render).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-lang", "lang"]
  });

  async function getJSON(url) {
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error("GitHub API " + res.status);
    return res.json();
  }

  (async () => {
    try {
      const user = await getJSON(API);
      let stars = 0;
      for (let page = 1; ; page++) {
        const repos = await getJSON(API + "/repos?per_page=100&type=owner&page=" + page);
        repos.forEach((repo) => {
          if (!repo.fork) stars += repo.stargazers_count || 0;
        });
        if (repos.length < 100) break;
      }
      stats = {
        stars: stars,
        repos: user.public_repos,
        followers: user.followers
      };
    } catch (err) {
      failed = true;
    }
    render();
  })();
})();
