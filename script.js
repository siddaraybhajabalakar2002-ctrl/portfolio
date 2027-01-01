(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-data-override";
  var STORAGE_BASE_KEY = "portfolio-data-base";
  if (!window.PORTFOLIO_DATA) return;

  /* Owner-only edit mode: enabled ONLY on your own computer (localhost / 127.0.0.1 / file://) */
  var host = (window.location && window.location.hostname) || "";
  var isLocalOwnerMode =
    window.location.protocol === "file:" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]" ||
    host === "::1";

  var defaultJson = JSON.stringify(window.PORTFOLIO_DATA);
  window.PORTFOLIO_DEFAULT_DATA = JSON.parse(defaultJson);

  function loadSavedOverride() {
    if (!isLocalOwnerMode) return null;
    try {
      var savedBase = localStorage.getItem(STORAGE_BASE_KEY);
      if (savedBase !== defaultJson) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.setItem(STORAGE_BASE_KEY, defaultJson);
        return null;
      }
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.profile) return parsed;
    } catch (e) {
      /* ignore corrupt storage */
    }
    return null;
  }

  var data = loadSavedOverride() || JSON.parse(defaultJson);
  window.PORTFOLIO_DATA = data;
  if (isLocalOwnerMode) {
    window.PORTFOLIO_STORAGE_KEY = STORAGE_KEY;
    window.PORTFOLIO_STORAGE_BASE_KEY = STORAGE_BASE_KEY;
  }

  var ICONS = {
    external:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><polyline points="22,6 12,13 2,6"></polyline></svg>',
    globe:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg>',
  };

  var SKILL_ICONS = {
    code: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    terminal: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    globe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    atom: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"></circle><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-30 12 12)"></ellipse></svg>',
    zap: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    chart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    server: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"></rect><rect x="2" y="13" width="20" height="8" rx="2"></rect><line x1="6" y1="7" x2="6.01" y2="7"></line><line x1="6" y1="17" x2="6.01" y2="17"></line></svg>',
    shield: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>',
    cpu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"></path></svg>',
    brain: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3a3.5 3.5 0 0 0-3 5.2A3.5 3.5 0 0 0 5 14a3.5 3.5 0 0 0 3.5 4.8A3 3 0 0 0 12 20V3.5A2.5 2.5 0 0 0 9.5 3z"></path><path d="M14.5 3a3.5 3.5 0 0 1 3 5.2A3.5 3.5 0 0 1 19 14a3.5 3.5 0 0 1-3.5 4.8A3 3 0 0 1 12 20V3.5A2.5 2.5 0 0 1 14.5 3z"></path></svg>',
    network: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="18" r="2.5"></circle><circle cx="19" cy="18" r="2.5"></circle><path d="M10.5 7L6.5 16M13.5 7l4 9M7.5 18h9"></path></svg>',
    database: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    box: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    git: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M6 21V9a9 9 0 0 0 9 9"></path></svg>',
    file: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"></path></svg>',
  };

  function getSkillIcon(name, category) {
    var key = String(name).toLowerCase();
    if (key.indexOf("react") !== -1) return SKILL_ICONS.atom;
    if (key.indexOf("vite") !== -1 || key.indexOf("fastapi") !== -1 || key.indexOf("uvicorn") !== -1) return SKILL_ICONS.zap;
    if (key.indexOf("chart") !== -1) return SKILL_ICONS.chart;
    if (key.indexOf("shell") !== -1 || key.indexOf("powershell") !== -1) return SKILL_ICONS.terminal;
    if (key.indexOf("html") !== -1 || key.indexOf("css") !== -1 || key.indexOf("router") !== -1) return SKILL_ICONS.globe;
    if (key.indexOf("jwt") !== -1 || key.indexOf("rbac") !== -1 || key.indexOf("zod") !== -1) return SKILL_ICONS.shield;
    if (key.indexOf("node") !== -1 || key.indexOf("express") !== -1 || key.indexOf("flask") !== -1 || key.indexOf("nginx") !== -1 || key.indexOf("rest") !== -1) return SKILL_ICONS.server;
    if (key.indexOf("networkx") !== -1) return SKILL_ICONS.network;
    if (key.indexOf("llm") !== -1 || key.indexOf("transformer") !== -1 || key.indexOf("motion") !== -1) return SKILL_ICONS.sparkles;
    if (key.indexOf("torch") !== -1 || key.indexOf("scikit") !== -1 || key.indexOf("spacy") !== -1 || key.indexOf("nltk") !== -1 || key.indexOf("vader") !== -1) return SKILL_ICONS.brain;
    if (key.indexOf("sql") !== -1 || key.indexOf("prisma") !== -1) return SKILL_ICONS.database;
    if (key.indexOf("docker") !== -1) return SKILL_ICONS.box;
    if (key.indexOf("git") !== -1) return SKILL_ICONS.git;
    if (key.indexOf("pdf") !== -1) return SKILL_ICONS.file;
    if (key.indexOf("python") !== -1 || key.indexOf("typescript") !== -1 || key.indexOf("javascript") !== -1) return SKILL_ICONS.code;
    if (category === "ML, NLP & Data") return SKILL_ICONS.cpu;
    if (category === "Frontend") return SKILL_ICONS.layers;
    if (category === "Databases & ORM") return SKILL_ICONS.database;
    return SKILL_ICONS.code;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "";
    var trimmed = url.trim();
    if (/^(https?:\/\/|mailto:|assets\/|\.\/)/i.test(trimmed)) return trimmed;
    if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) return trimmed;
    return "";
  }

  function normalizeToken(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/\.js\b/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function skillMatchesProject(skillName, proj) {
    var s = normalizeToken(skillName);
    if (!s) return false;
    var tools = (proj.tools || []).map(normalizeToken);
    if (tools.some(function (t) { return t === s || t.indexOf(s) !== -1 || s.indexOf(t) !== -1; })) {
      return true;
    }
    var haystack = normalizeToken([proj.title, proj.category, proj.contribution, proj.result].join(" "));
    return s.length >= 4 && haystack.indexOf(s) !== -1;
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* --------------------------------------------------------------------------
     1. Profile & Poster Hero
     -------------------------------------------------------------------------- */
  function renderProfile() {
    var p = data.profile;
    document.title = p.name + " — " + p.targetRole;

    var brandMark = document.getElementById("brand-monogram");
    var brandName = document.getElementById("brand-name");
    var brandRole = document.getElementById("brand-role-micro");
    var headerAvail = document.getElementById("header-availability");
    var heroName = document.getElementById("hero-name");
    var heroRole = document.getElementById("hero-role");
    var heroValue = document.getElementById("hero-value");
    var heroMeta = document.getElementById("hero-meta");
    var quoteSig = document.getElementById("quote-sig");
    var allProjectsLink = document.getElementById("all-projects-link");
    var heroMedia = document.getElementById("hero-media");
    var avatarFallback = document.getElementById("avatar-fallback");
    var resumeBtn = document.getElementById("resume-btn");
    var resumeNotice = document.getElementById("resume-notice");

    if (brandMark) brandMark.textContent = p.monogram || "SB";
    if (brandName) brandName.textContent = p.name;
    if (brandRole) brandRole.textContent = p.targetRole;
    if (headerAvail && p.availability) headerAvail.textContent = p.availability;
    var factLoc = document.getElementById("fact-location");
    var factStatus = document.getElementById("fact-status");
    if (factLoc && p.location) factLoc.textContent = p.location;
    if (factStatus && p.availability) factStatus.textContent = p.availability;

    if (heroName) {
      var parts = String(p.name || "").trim().split(/\s+/);
      heroName.innerHTML = "";
      if (parts.length >= 2) {
        heroName.appendChild(document.createTextNode(parts[0]));
        heroName.appendChild(document.createElement("br"));
        heroName.appendChild(document.createTextNode(parts.slice(1).join(" ")));
      } else {
        heroName.textContent = p.name;
      }
      if (quoteSig) quoteSig.textContent = parts[0] || p.name;
    }

    if (heroRole) heroRole.textContent = p.targetRole;
    if (heroValue) heroValue.textContent = p.valueStatement;

    if (heroMeta) {
      var metaSpan = heroMeta.querySelector("span:last-child");
      var text = [p.location, p.experienceLevel].filter(Boolean).join(" · ");
      if (metaSpan) metaSpan.textContent = text;
    }

    if (allProjectsLink && data.links && safeUrl(data.links.github)) {
      allProjectsLink.href = safeUrl(data.links.github);
    }

    /* Dynamic Stats */
    var statProjects = document.getElementById("stat-projects");
    var statCerts = document.getElementById("stat-certs");
    var statSkills = document.getElementById("stat-skills");
    var projCount = Array.isArray(data.projects) ? data.projects.length : 0;
    var certCount = Array.isArray(data.timeline)
      ? data.timeline.filter(function (e) { return String(e.type || "").toLowerCase() === "certification"; }).length
      : 0;
    var skillCount = Array.isArray(data.skills)
      ? data.skills.reduce(function (sum, g) { return sum + (Array.isArray(g.items) ? g.items.length : 0); }, 0)
      : 0;

    if (statProjects) statProjects.textContent = pad2(projCount);
    if (statCerts) statCerts.textContent = pad2(certCount);
    if (statSkills) statSkills.textContent = skillCount + "+";

    /* Portrait Image ONLY (no SB box) */
    if (heroMedia) {
      var oldImg = heroMedia.querySelector(".avatar-photo");
      if (oldImg) oldImg.remove();
      var photoSrc = safeUrl(p.photo);
      if (photoSrc) {
        var img = document.createElement("img");
        img.src = photoSrc;
        img.alt = p.photoAlt || p.name;
        img.className = "avatar-photo";
        img.width = 440;
        img.height = 550;
        img.decoding = "async";
        heroMedia.appendChild(img);
      }
    }

    if (resumeBtn) {
      if (resumeNotice) resumeNotice.hidden = true;
      var resumeHref = safeUrl(p.resumeUrl);
      if (resumeHref) {
        resumeBtn.setAttribute("href", resumeHref);
        resumeBtn.setAttribute("target", "_blank");
        resumeBtn.setAttribute("rel", "noopener noreferrer");
        resumeBtn.setAttribute("download", "");
        resumeBtn.onclick = null;
      } else {
        resumeBtn.setAttribute("href", "#contact");
        resumeBtn.removeAttribute("target");
        resumeBtn.removeAttribute("rel");
        resumeBtn.removeAttribute("download");
        resumeBtn.onclick = function (event) {
          if (!resumeNotice) return;
          event.preventDefault();
          resumeNotice.textContent =
            "Resume PDF is available on request — reach out via LinkedIn" +
            (data.links && data.links.email ? " or email." : ".");
          resumeNotice.hidden = false;
        };
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. Selected Projects (Numbered 01..N Editorial Grid)
     -------------------------------------------------------------------------- */
  var projectCards = [];

  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.innerHTML = "";
    projectCards = [];
    if (!Array.isArray(data.projects)) return;

    var frag = document.createDocumentFragment();
    data.projects.forEach(function (proj, index) {
      var card = el("article", "project-card");

      var videoSrc = safeUrl(proj.video);
      var imgSrc = safeUrl(proj.image);
      if (videoSrc || imgSrc) {
        var media = el("div", "project-media");
        if (videoSrc) {
          var vid = document.createElement("video");
          vid.src = videoSrc;
          if (imgSrc) vid.poster = imgSrc;
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = "metadata";
          vid.setAttribute("aria-label", proj.imageAlt || proj.title + " demo video");
          media.appendChild(vid);
        } else {
          var img = document.createElement("img");
          img.src = imgSrc;
          img.alt = proj.imageAlt || proj.title + " preview";
          img.width = 1200;
          img.height = 675;
          img.loading = "lazy";
          img.decoding = "async";
          media.appendChild(img);
        }
        card.appendChild(media);
      }

      var body = el("div", "project-body");
      var headRow = el("div", "project-head-row");
      headRow.appendChild(el("span", "project-num", pad2(index + 1)));

      var titleWrap = el("div", "project-title-wrap");
      titleWrap.appendChild(el("h3", "project-title", proj.title));
      if (proj.category) titleWrap.appendChild(el("span", "project-category", proj.category));
      headRow.appendChild(titleWrap);
      body.appendChild(headRow);

      var summary = proj.contribution || proj.problem || "";
      if (summary) body.appendChild(el("p", "project-desc", summary));
      if (proj.attribution) body.appendChild(el("p", "project-attribution", proj.attribution));

      if (Array.isArray(proj.tools) && proj.tools.length) {
        var tags = el("ul", "tag-list");
        tags.setAttribute("aria-label", "Technologies used");
        proj.tools.slice(0, 6).forEach(function (tool) {
          tags.appendChild(el("li", "tag", tool));
        });
        body.appendChild(tags);
      }

      var links = el("div", "project-links");
      var liveHref = safeUrl(proj.liveUrl);
      var repoHref = safeUrl(proj.githubUrl);

      if (repoHref) {
        var repo = el("a", "text-link");
        repo.href = repoHref;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.innerHTML = ICONS.github + "<span>GitHub →</span>";
        links.appendChild(repo);
      }
      if (liveHref) {
        var live = el("a", "text-link");
        live.href = liveHref;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        live.innerHTML = "<span>Live Demo</span>" + ICONS.external;
        links.appendChild(live);
      }

      if (links.childElementCount > 0) body.appendChild(links);
      card.appendChild(body);
      frag.appendChild(card);
      projectCards.push({ node: card, data: proj });
    });

    grid.appendChild(frag);
  }

  /* --------------------------------------------------------------------------
     3. Education & Certifications + Interactive Skills Pills
     -------------------------------------------------------------------------- */
  function renderEducationAndCerts() {
    var eduList = document.getElementById("edu-list");
    var certsGrid = document.getElementById("certs-grid");
    var certsSection = document.getElementById("certifications");
    if (eduList) eduList.innerHTML = "";
    if (certsGrid) certsGrid.innerHTML = "";
    if (!Array.isArray(data.timeline)) return;

    var eduEntries = [];
    var certEntries = [];

    data.timeline.forEach(function (entry) {
      if (String(entry.type || "").toLowerCase() === "certification") {
        certEntries.push(entry);
      } else {
        eduEntries.push(entry);
      }
    });

    if (eduList) {
      eduEntries.forEach(function (entry) {
        var li = el("li", "edu-item");
        var top = el("div", "edu-top");
        top.appendChild(el("h4", "edu-title", entry.title));
        if (entry.period) top.appendChild(el("span", "edu-period", entry.period));
        li.appendChild(top);
        if (entry.organization) li.appendChild(el("p", "edu-org", entry.organization));
        if (Array.isArray(entry.highlights) && entry.highlights.length) {
          var ul = el("ul", "edu-highlights");
          entry.highlights.forEach(function (pt) {
            ul.appendChild(el("li", "", pt));
          });
          li.appendChild(ul);
        }
        eduList.appendChild(li);
      });
    }

    if (certsGrid) {
      if (!certEntries.length && certsSection) {
        certsSection.hidden = true;
        return;
      }
      if (certsSection) certsSection.hidden = false;

      certEntries.forEach(function (entry) {
        var card = el("article", "cert-card");
        var imgSrc = safeUrl(entry.image);
        var credHref = safeUrl(entry.credentialUrl);

        if (imgSrc) {
          var thumb = el("a", "cert-thumb-link");
          thumb.href = imgSrc;
          thumb.target = "_blank";
          thumb.rel = "noopener noreferrer";
          thumb.setAttribute("aria-label", "View full certificate: " + (entry.title || "Certificate"));
          var img = document.createElement("img");
          img.src = imgSrc;
          img.alt = entry.imageAlt || (entry.title || "Certificate") + " preview";
          img.loading = "lazy";
          img.decoding = "async";
          thumb.appendChild(img);
          card.appendChild(thumb);
        }

        var body = el("div", "cert-body");
        var meta = el("div", "cert-meta");
        meta.appendChild(el("span", "", entry.type || "Certification"));
        if (entry.period) meta.appendChild(el("span", "", entry.period));
        body.appendChild(meta);

        body.appendChild(el("h3", "cert-title", entry.title));
        if (entry.organization) body.appendChild(el("p", "cert-org", entry.organization));

        if (imgSrc || credHref) {
          var links = el("div", "cert-links");
          if (imgSrc) {
            var viewA = el("a", "text-link");
            viewA.href = imgSrc;
            viewA.target = "_blank";
            viewA.rel = "noopener noreferrer";
            viewA.innerHTML = "<span>View Certificate</span>" + ICONS.external;
            links.appendChild(viewA);
          }
          if (credHref) {
            var verA = el("a", "text-link");
            verA.href = credHref;
            verA.target = "_blank";
            verA.rel = "noopener noreferrer";
            verA.innerHTML = "<span>Verify / Issuer</span>" + ICONS.external;
            links.appendChild(verA);
          }
          body.appendChild(links);
        }

        card.appendChild(body);
        certsGrid.appendChild(card);
      });
    }
  }

  function renderSkills() {
    var filterBar = document.getElementById("skill-filters");
    var grid = document.getElementById("skills-grid");
    var status = document.getElementById("skill-status");
    if (!grid) return;
    if (filterBar) filterBar.innerHTML = "";
    grid.innerHTML = "";
    if (status) {
      status.hidden = true;
      status.innerHTML = "";
    }
    if (!Array.isArray(data.skills)) return;

    var selectedSkill = null;
    var activeCategory = "All";
    var pills = [];

    function clearHighlight() {
      selectedSkill = null;
      pills.forEach(function (btn) {
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-pressed", "false");
      });
      projectCards.forEach(function (p) {
        p.node.classList.remove("is-highlighted", "is-dimmed");
      });
      if (status) {
        status.hidden = true;
        status.innerHTML = "";
      }
    }

    function applyHighlight(skillName, btn) {
      if (selectedSkill === skillName) {
        clearHighlight();
        return;
      }
      selectedSkill = skillName;
      pills.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });

      var count = 0;
      projectCards.forEach(function (p) {
        var match = skillMatchesProject(skillName, p.data);
        if (match) count += 1;
        p.node.classList.toggle("is-highlighted", match);
        p.node.classList.toggle("is-dimmed", !match);
      });

      if (status) {
        status.innerHTML = "";
        status.appendChild(
          el(
            "span",
            "",
            count > 0
              ? skillName + " — used in " + count + (count === 1 ? " project." : " projects.")
              : skillName + " — core skill."
          )
        );
        var clearBtn = el("button", "skill-status-clear", "Clear");
        clearBtn.type = "button";
        clearBtn.addEventListener("click", clearHighlight);
        status.appendChild(clearBtn);
        status.hidden = false;
      }
    }

    if (filterBar) {
      var cats = ["All"].concat(data.skills.map(function (g) { return g.category; }));
      cats.forEach(function (cat) {
        var btn = el("button", "filter-btn" + (cat === "All" ? " is-active" : ""), cat);
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(cat === "All"));
        btn.addEventListener("click", function () {
          activeCategory = cat;
          filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
            var act = b.textContent === activeCategory;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-pressed", String(act));
          });
          pills.forEach(function (p) {
            p.hidden = activeCategory !== "All" && p.dataset.cat !== activeCategory;
          });
        });
        filterBar.appendChild(btn);
      });
    }

    var frag = document.createDocumentFragment();
    data.skills.forEach(function (group) {
      (group.items || []).forEach(function (item) {
        var tile = el("button", "skill-tile");
        tile.type = "button";
        tile.dataset.cat = group.category;
        tile.setAttribute("aria-pressed", "false");
        tile.title = "Highlight projects using " + item;

        var iconBox = el("span", "skill-icon-box");
        iconBox.innerHTML = getSkillIcon(item, group.category);
        tile.appendChild(iconBox);
        tile.appendChild(el("span", "skill-name", item));
        tile.appendChild(el("span", "skill-cat-label", group.category.split(" ")[0]));

        tile.addEventListener("click", function () {
          applyHighlight(item, tile);
        });
        frag.appendChild(tile);
        pills.push(tile);
      });
    });
    grid.appendChild(frag);
  }

  function renderAbout() {
    var container = document.getElementById("about-copy");
    if (!container) return;
    container.innerHTML = "";
    if (!Array.isArray(data.about)) return;
    data.about.forEach(function (paragraph) {
      container.appendChild(el("p", "", paragraph));
    });
  }

  /* --------------------------------------------------------------------------
     4. Contact & Footer
     -------------------------------------------------------------------------- */
  function renderContact() {
    var container = document.getElementById("contact-links");
    var subtitle = document.getElementById("contact-subtitle");
    if (!container) return;
    container.innerHTML = "";
    if (!data.links) return;

    if (subtitle) {
      var availability = (data.profile && data.profile.availability) || "Open to new opportunities";
      subtitle.textContent = availability + ". Reach out anytime to collaborate or discuss roles.";
    }

    function addRow(href, iconSvg, label, external) {
      var a = el("a", "contact-row");
      a.href = href;
      if (external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      var iconWrap = el("span", "contact-row-icon");
      iconWrap.innerHTML = iconSvg;
      a.appendChild(iconWrap);
      a.appendChild(el("span", "", label));
      a.appendChild(el("span", "contact-row-arrow", "→"));
      container.appendChild(a);
    }

    if (data.links.email && data.links.email.trim()) {
      var email = data.links.email.trim();
      addRow("mailto:" + email, ICONS.mail, email, false);
    }
    var linkedinHref = safeUrl(data.links.linkedin);
    if (linkedinHref) addRow(linkedinHref, ICONS.linkedin, "LinkedIn Profile", true);
    var githubHref = safeUrl(data.links.github);
    if (githubHref) addRow(githubHref, ICONS.github, "GitHub Repositories", true);
    var siteHref = safeUrl(data.profile && data.profile.siteUrl);
    if (siteHref) addRow(siteHref, ICONS.globe, siteHref.replace(/^https?:\/\//, ""), true);
  }

  function renderFooter() {
    var copy = document.getElementById("footer-copy");
    var note = document.getElementById("footer-note");
    if (copy) copy.textContent = "© " + new Date().getFullYear() + " " + data.profile.name;
    if (note) note.textContent = data.profile.location || "";
  }

  /* --------------------------------------------------------------------------
     5. Theme Toggle & Mobile Nav
     -------------------------------------------------------------------------- */
  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function sync(theme) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#080808" : "#f4f2ee");
    }

    sync(document.documentElement.getAttribute("data-theme") || "dark");

    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "dark";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      sync(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        /* ignore */
      }
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 820 && !drawer.hidden) setOpen(false);
    });
  }

  /* --------------------------------------------------------------------------
     6. Private Local-Only Editor Hook (#edit or pencil icon on 127.0.0.1 only)
     -------------------------------------------------------------------------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function refreshPortfolio(nextData) {
    if (nextData && typeof nextData === "object") {
      data = nextData;
      window.PORTFOLIO_DATA = nextData;
    }
    renderProfile();
    renderProjects();
    renderEducationAndCerts();
    renderAbout();
    renderSkills();
    renderContact();
    renderFooter();
  }

  function initEditorTrigger() {
    var btn = document.getElementById("edit-toggle");
    if (!btn) return;

    if (!isLocalOwnerMode) {
      btn.remove();
      return;
    }

    btn.hidden = false;
    window.PORTFOLIO_REFRESH = refreshPortfolio;
    window.PORTFOLIO_GET_DATA = function () {
      return JSON.parse(JSON.stringify(data));
    };

    var loading = false;

    function openEditor() {
      if (window.PORTFOLIO_OPEN_EDITOR) {
        window.PORTFOLIO_OPEN_EDITOR();
        return;
      }
      if (loading) return;
      loading = true;
      btn.setAttribute("aria-busy", "true");

      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "editor.css";
      document.head.appendChild(css);

      loadScript("editor.js")
        .then(function () {
          btn.removeAttribute("aria-busy");
          loading = false;
          if (window.PORTFOLIO_OPEN_EDITOR) window.PORTFOLIO_OPEN_EDITOR();
        })
        .catch(function () {
          btn.removeAttribute("aria-busy");
          loading = false;
          btn.hidden = true;
        });
    }

    btn.addEventListener("click", openEditor);

    function checkEditHash() {
      if (window.location.hash === "#edit" || /(^|[?&])edit=1(&|$)/.test(window.location.search)) {
        openEditor();
      }
    }

    window.addEventListener("hashchange", checkEditHash);
    setTimeout(checkEditHash, 80);
  }

  renderProfile();
  renderProjects();
  renderEducationAndCerts();
  renderAbout();
  renderSkills();
  renderContact();
  renderFooter();
  initThemeToggle();
  initMobileNav();
  initEditorTrigger();
})();
