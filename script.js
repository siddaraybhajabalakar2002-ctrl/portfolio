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

  /* Preserve original data.js snapshot for Reset */
  var defaultJson = JSON.stringify(window.PORTFOLIO_DATA);
  window.PORTFOLIO_DEFAULT_DATA = JSON.parse(defaultJson);

  function loadSavedOverride() {
    if (!isLocalOwnerMode) return null;
    try {
      var savedBase = localStorage.getItem(STORAGE_BASE_KEY);
      /* If data.js on disk changed since the browser draft was saved, prefer fresh data.js */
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

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var prefersReducedMotion = reducedMotionQuery.matches;
  var isWideViewport = window.matchMedia("(min-width: 768px)").matches;
  var activeThreeApi = null;

  var ICONS = {
    external:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><polyline points="22,6 12,13 2,6"></polyline></svg>',
  };

  /* Crisp inline SVG icons for skills (zero external requests) */
  var SKILL_ICONS = {
    code: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    terminal:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    globe:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg>',
    layers:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    atom: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"></circle><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-30 12 12)"></ellipse></svg>',
    zap: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    chart:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    server:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"></rect><rect x="2" y="13" width="20" height="8" rx="2"></rect><line x1="6" y1="7" x2="6.01" y2="7"></line><line x1="6" y1="17" x2="6.01" y2="17"></line></svg>',
    shield:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>',
    cpu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"></path></svg>',
    brain:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3a3.5 3.5 0 0 0-3 5.2A3.5 3.5 0 0 0 5 14a3.5 3.5 0 0 0 3.5 4.8A3 3 0 0 0 12 20V3.5A2.5 2.5 0 0 0 9.5 3z"></path><path d="M14.5 3a3.5 3.5 0 0 1 3 5.2A3.5 3.5 0 0 1 19 14a3.5 3.5 0 0 1-3.5 4.8A3 3 0 0 1 12 20V3.5A2.5 2.5 0 0 1 14.5 3z"></path></svg>',
    network:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="18" r="2.5"></circle><circle cx="19" cy="18" r="2.5"></circle><path d="M10.5 7L6.5 16M13.5 7l4 9M7.5 18h9"></path></svg>',
    database:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    box: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    git: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M6 21V9a9 9 0 0 0 9 9"></path></svg>',
    file: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"></path></svg>',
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
    if (s.length >= 4 && haystack.indexOf(s) !== -1) return true;
    return false;
  }

  /* --------------------------------------------------------------------------
     1. Render Profile
     -------------------------------------------------------------------------- */
  function renderProfile() {
    var p = data.profile;
    document.title = p.name + " — " + p.targetRole;

    var brandMark = document.getElementById("brand-monogram");
    var brandName = document.getElementById("brand-name");
    var heroMeta = document.getElementById("hero-meta");
    var heroName = document.getElementById("hero-name");
    var heroRole = document.getElementById("hero-role");
    var heroValue = document.getElementById("hero-value");
    var heroAvail = document.getElementById("hero-availability");
    var heroMedia = document.getElementById("hero-media");
    var avatarFallback = document.getElementById("avatar-fallback");
    var resumeBtn = document.getElementById("resume-btn");
    var resumeNotice = document.getElementById("resume-notice");

    if (brandMark) brandMark.textContent = p.monogram;
    if (brandName) brandName.textContent = p.name;
    if (heroName) heroName.textContent = p.name;
    if (heroRole) heroRole.textContent = p.targetRole;
    if (heroValue) heroValue.textContent = p.valueStatement;
    if (heroAvail && p.availability) heroAvail.textContent = p.availability;

    if (heroMeta) {
      var parts = [p.experienceLevel, p.location].filter(Boolean);
      var metaSpan = heroMeta.querySelector("span:last-child");
      if (metaSpan) metaSpan.textContent = parts.join(" · ");
      else heroMeta.textContent = parts.join(" · ");
    }

    if (heroMedia && avatarFallback) {
      avatarFallback.textContent = p.monogram;
      var oldImg = heroMedia.querySelector(".avatar-photo");
      if (oldImg) oldImg.remove();
      var photoSrc = safeUrl(p.photo);
      if (photoSrc) {
        var img = document.createElement("img");
        img.src = photoSrc;
        img.alt = p.photoAlt || p.name;
        img.className = "avatar-photo";
        img.width = 68;
        img.height = 68;
        img.onerror = function () {
          img.remove();
          avatarFallback.hidden = false;
        };
        avatarFallback.hidden = true;
        heroMedia.insertBefore(img, heroMedia.firstChild);
      } else {
        avatarFallback.hidden = false;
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
     2. Terminal Typing Animation (respects prefers-reduced-motion)
     -------------------------------------------------------------------------- */
  var terminalRunId = 0;

  function initTerminal(instant) {
    var body = document.getElementById("terminal-body");
    var lines = Array.isArray(data.terminal) ? data.terminal : [];
    terminalRunId += 1;
    var myRun = terminalRunId;
    if (!body) return;
    body.innerHTML = "";
    if (!lines.length) return;

    function buildFullLine(entry) {
      var cmdRow = el("div", "terminal-line");
      cmdRow.appendChild(el("span", "term-prompt", "$"));
      cmdRow.appendChild(el("span", "term-cmd", entry.cmd));
      var outRow = el("div", "terminal-out" + (entry.highlight ? " is-highlight" : ""), entry.out);
      return [cmdRow, outRow];
    }

    if (prefersReducedMotion || instant) {
      lines.forEach(function (entry) {
        var pair = buildFullLine(entry);
        body.appendChild(pair[0]);
        body.appendChild(pair[1]);
      });
      return;
    }

    var cursor = el("span", "term-cursor");
    cursor.setAttribute("aria-hidden", "true");

    var lineIndex = 0;
    var charIndex = 0;
    var currentCmdSpan = null;
    var currentCmdRow = null;

    function startLine() {
      if (myRun !== terminalRunId) return;
      if (lineIndex >= lines.length) {
        var idleRow = el("div", "terminal-line");
        idleRow.appendChild(el("span", "term-prompt", "$"));
        idleRow.appendChild(cursor);
        body.appendChild(idleRow);
        return;
      }

      currentCmdRow = el("div", "terminal-line");
      currentCmdRow.appendChild(el("span", "term-prompt", "$"));
      currentCmdSpan = el("span", "term-cmd", "");
      currentCmdRow.appendChild(currentCmdSpan);
      currentCmdRow.appendChild(cursor);
      body.appendChild(currentCmdRow);
      charIndex = 0;
      setTimeout(typeChar, 90);
    }

    function typeChar() {
      if (myRun !== terminalRunId) return;
      var entry = lines[lineIndex];
      if (!entry) return;
      if (charIndex < entry.cmd.length) {
        currentCmdSpan.textContent += entry.cmd.charAt(charIndex);
        charIndex += 1;
        setTimeout(typeChar, 24);
      } else {
        setTimeout(function () {
          if (myRun !== terminalRunId) return;
          var outRow = el("div", "terminal-out" + (entry.highlight ? " is-highlight" : ""), entry.out);
          body.appendChild(outRow);
          lineIndex += 1;
          setTimeout(startLine, 120);
        }, 90);
      }
    }

    /* Delay slightly so mobile paint completes before typing begins */
    var kickOff = function () {
      setTimeout(startLine, 220);
    };
    if (document.readyState === "complete") kickOff();
    else window.addEventListener("load", kickOff, { once: true });
  }

  /* --------------------------------------------------------------------------
     3. Projects (Glassmorphism, Large Preview, 3D Hover Tilt)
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
      card.dataset.index = String(index);

      /* Media Preview (Video or Screenshot) */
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

      var top = el("div", "project-top");
      if (proj.category) top.appendChild(el("span", "project-category", proj.category));
      top.appendChild(el("h3", "project-title", proj.title));
      card.appendChild(top);

      var dl = el("dl", "project-details");
      [
        ["Problem", proj.problem],
        ["My contribution", proj.contribution],
        ["Result", proj.result],
      ].forEach(function (pair) {
        if (!pair[1]) return;
        var row = el("div", "project-detail-row");
        row.appendChild(el("dt", "", pair[0] + ": "));
        row.appendChild(el("dd", "", pair[1]));
        dl.appendChild(row);
      });
      card.appendChild(dl);

      if (proj.attribution) {
        card.appendChild(el("p", "project-attribution", proj.attribution));
      }

      if (Array.isArray(proj.tools) && proj.tools.length) {
        var tags = el("ul", "tag-list");
        tags.setAttribute("aria-label", "Tools used");
        proj.tools.forEach(function (tool) {
          tags.appendChild(el("li", "tag", tool));
        });
        card.appendChild(tags);
      }

      var links = el("div", "project-links");
      var liveHref = safeUrl(proj.liveUrl);
      var repoHref = safeUrl(proj.githubUrl);

      if (liveHref) {
        var live = el("a", "text-link");
        live.href = liveHref;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        live.innerHTML = "<span>Live Demo</span>" + ICONS.external;
        links.appendChild(live);
      }
      if (repoHref) {
        var repo = el("a", "text-link");
        repo.href = repoHref;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.innerHTML = ICONS.github + "<span>GitHub Repository</span>";
        links.appendChild(repo);
      }
      if (links.childElementCount > 0) card.appendChild(links);

      frag.appendChild(card);
      projectCards.push({ node: card, data: proj });
    });
    grid.appendChild(frag);
  }

  function initProjectTilt() {
    if (prefersReducedMotion) return;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    projectCards.forEach(function (entry) {
      var card = entry.node;
      var rafId = null;

      card.addEventListener("pointerenter", function () {
        card.classList.add("is-tilting");
      });

      card.addEventListener("pointermove", function (event) {
        if (rafId) return;
        rafId = window.requestAnimationFrame(function () {
          var rect = card.getBoundingClientRect();
          var x = (event.clientX - rect.left) / rect.width;
          var y = (event.clientY - rect.top) / rect.height;
          var rx = (0.5 - y) * 6;
          var ry = (x - 0.5) * 6;
          card.style.setProperty("--rx", rx.toFixed(2) + "deg");
          card.style.setProperty("--ry", ry.toFixed(2) + "deg");
          card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
          rafId = null;
        });
      });

      card.addEventListener("pointerleave", function () {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Interactive Skills Icon Grid
     -------------------------------------------------------------------------- */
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
    var tiles = [];

    function clearSkillHighlight() {
      selectedSkill = null;
      tiles.forEach(function (t) {
        t.classList.remove("is-selected");
        t.setAttribute("aria-pressed", "false");
      });
      projectCards.forEach(function (p) {
        p.node.classList.remove("is-highlighted", "is-dimmed");
      });
      if (status) {
        status.hidden = true;
        status.innerHTML = "";
      }
    }

    function applySkillHighlight(skillName, tile) {
      if (selectedSkill === skillName) {
        clearSkillHighlight();
        return;
      }

      selectedSkill = skillName;
      tiles.forEach(function (t) {
        var active = t === tile;
        t.classList.toggle("is-selected", active);
        t.setAttribute("aria-pressed", String(active));
      });

      var matchedCount = 0;
      projectCards.forEach(function (p) {
        var match = skillMatchesProject(skillName, p.data);
        if (match) matchedCount += 1;
        p.node.classList.toggle("is-highlighted", match);
        p.node.classList.toggle("is-dimmed", !match);
      });

      if (status) {
        status.innerHTML = "";
        var msg = el(
          "span",
          "",
          matchedCount > 0
            ? skillName + " — highlighted in " + matchedCount + (matchedCount === 1 ? " project." : " projects.")
            : skillName + " — core toolkit technology."
        );
        status.appendChild(msg);

        var actions = el("div", "");
        actions.style.display = "flex";
        actions.style.gap = "8px";

        if (matchedCount > 0) {
          var jump = el("a", "skill-status-clear", "View projects ↑");
          jump.href = "#projects";
          actions.appendChild(jump);
        }

        var clearBtn = el("button", "skill-status-clear", "Clear");
        clearBtn.type = "button";
        clearBtn.addEventListener("click", clearSkillHighlight);
        actions.appendChild(clearBtn);

        status.appendChild(actions);
        status.hidden = false;
      }
    }

    function applyCategoryFilter(category) {
      activeCategory = category;
      if (filterBar) {
        filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
          var isAct = b.dataset.category === activeCategory;
          b.classList.toggle("is-active", isAct);
          b.setAttribute("aria-pressed", String(isAct));
        });
      }
      tiles.forEach(function (t) {
        t.hidden = activeCategory !== "All" && t.dataset.cat !== activeCategory;
      });
    }

    if (filterBar) {
      var cats = ["All"].concat(
        data.skills.map(function (g) {
          return g.category;
        })
      );
      cats.forEach(function (cat) {
        var btn = el("button", "filter-btn" + (cat === "All" ? " is-active" : ""), cat);
        btn.type = "button";
        btn.dataset.category = cat;
        btn.setAttribute("aria-pressed", String(cat === "All"));
        btn.addEventListener("click", function () {
          applyCategoryFilter(cat);
        });
        filterBar.appendChild(btn);
      });
    }

    var skillFrag = document.createDocumentFragment();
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
          applySkillHighlight(item, tile);
        });

        skillFrag.appendChild(tile);
        tiles.push(tile);
      });
    });
    grid.appendChild(skillFrag);
  }

  /* --------------------------------------------------------------------------
     5. Timeline, About, Contact, Footer
     -------------------------------------------------------------------------- */
  function renderTimeline() {
    var list = document.getElementById("timeline-list");
    if (!list) return;
    list.innerHTML = "";
    if (!Array.isArray(data.timeline)) return;

    data.timeline.forEach(function (entry) {
      var li = el("li", "timeline-item");

      var meta = el("div", "timeline-meta");
      if (entry.type) meta.appendChild(el("span", "timeline-badge", entry.type));
      if (entry.period) meta.appendChild(el("span", "timeline-period", entry.period));
      li.appendChild(meta);

      li.appendChild(el("h3", "timeline-title", entry.title));
      if (entry.organization) li.appendChild(el("p", "timeline-org", entry.organization));

      if (Array.isArray(entry.highlights) && entry.highlights.length) {
        var ul = el("ul", "timeline-highlights");
        entry.highlights.forEach(function (point) {
          ul.appendChild(el("li", "", point));
        });
        li.appendChild(ul);
      }

      var certImgSrc = safeUrl(entry.image);
      var credHref = safeUrl(entry.credentialUrl);
      if (entry.type && entry.type.toLowerCase() === "certification" && !list.querySelector("#certifications")) {
        li.id = "certifications";
      }
      if (certImgSrc) {
        var certWrap = el("div", "timeline-cert-wrap");
        var certLink = el("a", "timeline-cert-thumb");
        certLink.href = certImgSrc;
        certLink.target = "_blank";
        certLink.rel = "noopener noreferrer";
        certLink.setAttribute("aria-label", "View full certificate: " + (entry.title || "Certificate"));

        var certImg = document.createElement("img");
        certImg.src = certImgSrc;
        certImg.alt = entry.imageAlt || (entry.title || "Certificate") + " preview";
        certImg.loading = "lazy";
        certImg.decoding = "async";
        certLink.appendChild(certImg);
        certWrap.appendChild(certLink);
        li.appendChild(certWrap);
      }

      if (certImgSrc || credHref) {
        var tLinks = el("div", "timeline-links");
        if (certImgSrc) {
          var viewA = el("a", "text-link");
          viewA.href = certImgSrc;
          viewA.target = "_blank";
          viewA.rel = "noopener noreferrer";
          viewA.innerHTML = "<span>View Certificate</span>" + ICONS.external;
          tLinks.appendChild(viewA);
        }
        if (credHref) {
          var verifyA = el("a", "text-link");
          verifyA.href = credHref;
          verifyA.target = "_blank";
          verifyA.rel = "noopener noreferrer";
          verifyA.innerHTML = "<span>Verify / Issuer</span>" + ICONS.external;
          tLinks.appendChild(verifyA);
        }
        li.appendChild(tLinks);
      }

      list.appendChild(li);
    });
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

  function renderContact() {
    var container = document.getElementById("contact-links");
    var subtitle = document.getElementById("contact-subtitle");
    if (!container) return;
    container.innerHTML = "";
    if (!data.links) return;

    var hasEmail = Boolean(data.links.email && data.links.email.trim());
    if (subtitle) {
      var availability = data.profile.availability || "Open to new opportunities";
      subtitle.textContent = hasEmail
        ? availability + ". Reach out anytime by email, LinkedIn, or GitHub."
        : availability + ". Connect with me on LinkedIn or explore my work on GitHub.";
    }

    if (hasEmail) {
      var emailAddress = data.links.email.trim();
      var mail = el("a", "contact-pill");
      mail.href = "mailto:" + emailAddress;
      mail.innerHTML = ICONS.mail + "<span></span>";
      mail.querySelector("span").textContent = emailAddress;
      container.appendChild(mail);
    }

    var linkedinHref = safeUrl(data.links.linkedin);
    if (linkedinHref) {
      var li = el("a", "contact-pill");
      li.href = linkedinHref;
      li.target = "_blank";
      li.rel = "noopener noreferrer";
      li.innerHTML = ICONS.linkedin + "<span>LinkedIn</span>";
      container.appendChild(li);
    }

    var githubHref = safeUrl(data.links.github);
    if (githubHref) {
      var gh = el("a", "contact-pill");
      gh.href = githubHref;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.innerHTML = ICONS.github + "<span>GitHub</span>";
      container.appendChild(gh);
    }
  }

  function renderFooter() {
    var copy = document.getElementById("footer-copy");
    var note = document.getElementById("footer-note");
    if (copy) copy.textContent = "© " + new Date().getFullYear() + " " + data.profile.name;
    if (note && data.footerNote) note.textContent = data.footerNote;
  }

  /* --------------------------------------------------------------------------
     6. Theme Toggle & Mobile Nav
     -------------------------------------------------------------------------- */
  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function syncTheme(theme) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#050814" : "#f6f8fc");
      if (activeThreeApi && typeof activeThreeApi.setTheme === "function") {
        activeThreeApi.setTheme(theme);
      }
    }

    syncTheme(document.documentElement.getAttribute("data-theme") || "dark");

    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "dark";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        /* ignore storage errors */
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
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && !drawer.hidden) setOpen(false);
    });
  }

  /* --------------------------------------------------------------------------
     7. Lazy-loaded Three.js Interactive 3D Particle Network
        (Skipped on phones, low-power devices, data-saver & reduced motion)
     -------------------------------------------------------------------------- */
  function shouldEnable3D() {
    if (prefersReducedMotion) return false;
    if (!isWideViewport) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
    return true;
  }

  function initThreeHero() {
    if (!shouldEnable3D()) return;
    var canvas = document.getElementById("hero-canvas");
    var hero = document.getElementById("hero");
    if (!canvas || !hero) return;

    var start = function () {
      import("https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.min.js")
        .then(function (THREE) {
          var renderer;
          try {
            renderer = new THREE.WebGLRenderer({
              canvas: canvas,
              alpha: true,
              antialias: true,
              powerPreference: "low-power",
            });
          } catch (e) {
            return;
          }

          var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          renderer.setPixelRatio(dpr);

          var scene = new THREE.Scene();
          var camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
          camera.position.z = 22;

          var count = 78;
          var spreadX = 34;
          var spreadY = 18;
          var spreadZ = 14;
          var linkDist = 6.6;

          var positions = new Float32Array(count * 3);
          var colors = new Float32Array(count * 3);
          var velocities = [];

          var cyan = new THREE.Color("#00e5ff");
          var violet = new THREE.Color("#a855f7");

          function applyPalette(theme) {
            if (theme === "light") {
              cyan.set("#0891b2");
              violet.set("#7c3aed");
            } else {
              cyan.set("#00e5ff");
              violet.set("#a855f7");
            }
            for (var i = 0; i < count; i++) {
              var c = i % 3 === 0 ? violet : cyan;
              colors[i * 3] = c.r;
              colors[i * 3 + 1] = c.g;
              colors[i * 3 + 2] = c.b;
            }
            if (pointsGeo) pointsGeo.attributes.color.needsUpdate = true;
            if (lineMat) lineMat.color.copy(cyan);
          }

          for (var i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * spreadX;
            positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
            positions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
            velocities.push({
              x: (Math.random() - 0.5) * 0.018,
              y: (Math.random() - 0.5) * 0.014,
              z: (Math.random() - 0.5) * 0.01,
            });
          }

          var group = new THREE.Group();
          scene.add(group);

          var pointsGeo = new THREE.BufferGeometry();
          pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
          pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

          var pointsMat = new THREE.PointsMaterial({
            size: 0.28,
            vertexColors: true,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
          });
          var points = new THREE.Points(pointsGeo, pointsMat);
          group.add(points);

          var maxSegments = count * count;
          var linePos = new Float32Array(maxSegments * 3);
          var lineGeo = new THREE.BufferGeometry();
          lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));

          var lineMat = new THREE.LineBasicMaterial({
            color: cyan,
            transparent: true,
            opacity: 0.22,
            depthWrite: false,
          });
          var lines = new THREE.LineSegments(lineGeo, lineMat);
          group.add(lines);

          applyPalette(document.documentElement.getAttribute("data-theme") || "dark");

          var targetX = 0;
          var targetY = 0;

          function onPointerMove(e) {
            var rect = hero.getBoundingClientRect();
            var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            var ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            targetX = nx * 0.28;
            targetY = -ny * 0.2;
          }

          hero.addEventListener("pointermove", onPointerMove, { passive: true });
          hero.addEventListener("touchmove", function (e) {
            if (!e.touches || !e.touches[0]) return;
            onPointerMove(e.touches[0]);
          }, { passive: true });

          function resize() {
            var w = hero.clientWidth || window.innerWidth;
            var h = hero.clientHeight || 560;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
          }
          resize();
          window.addEventListener("resize", resize, { passive: true });

          var heroVisible = true;
          var tabVisible = !document.hidden;
          var rafId = null;

          if ("IntersectionObserver" in window) {
            var obs = new IntersectionObserver(
              function (entries) {
                heroVisible = entries[0] ? entries[0].isIntersecting : true;
                if (heroVisible && tabVisible && !rafId) loop();
              },
              { threshold: 0 }
            );
            obs.observe(hero);
          }

          document.addEventListener("visibilitychange", function () {
            tabVisible = !document.hidden;
            if (heroVisible && tabVisible && !rafId) loop();
          });

          function loop() {
            if (!heroVisible || !tabVisible || reducedMotionQuery.matches) {
              rafId = null;
              return;
            }
            rafId = window.requestAnimationFrame(loop);

            var posArr = pointsGeo.attributes.position.array;
            for (var i = 0; i < count; i++) {
              var idx = i * 3;
              var v = velocities[i];
              posArr[idx] += v.x;
              posArr[idx + 1] += v.y;
              posArr[idx + 2] += v.z;

              if (posArr[idx] > spreadX * 0.5 || posArr[idx] < -spreadX * 0.5) v.x *= -1;
              if (posArr[idx + 1] > spreadY * 0.5 || posArr[idx + 1] < -spreadY * 0.5) v.y *= -1;
              if (posArr[idx + 2] > spreadZ * 0.5 || posArr[idx + 2] < -spreadZ * 0.5) v.z *= -1;
            }
            pointsGeo.attributes.position.needsUpdate = true;

            /* Rebuild nearby connections */
            var lineArr = lineGeo.attributes.position.array;
            var ptr = 0;
            for (var a = 0; a < count; a++) {
              var ax = posArr[a * 3];
              var ay = posArr[a * 3 + 1];
              var az = posArr[a * 3 + 2];
              for (var b = a + 1; b < count; b++) {
                var dx = ax - posArr[b * 3];
                var dy = ay - posArr[b * 3 + 1];
                var dz = az - posArr[b * 3 + 2];
                var distSq = dx * dx + dy * dy + dz * dz;
                if (distSq < linkDist * linkDist) {
                  lineArr[ptr++] = ax;
                  lineArr[ptr++] = ay;
                  lineArr[ptr++] = az;
                  lineArr[ptr++] = posArr[b * 3];
                  lineArr[ptr++] = posArr[b * 3 + 1];
                  lineArr[ptr++] = posArr[b * 3 + 2];
                }
              }
            }
            lineGeo.setDrawRange(0, ptr / 3);
            lineGeo.attributes.position.needsUpdate = true;

            group.rotation.y += (targetX - group.rotation.y) * 0.04;
            group.rotation.x += (targetY - group.rotation.x) * 0.04;

            renderer.render(scene, camera);
          }

          activeThreeApi = {
            setTheme: function (theme) {
              applyPalette(theme);
            },
          };

          canvas.classList.add("is-ready");
          loop();
        })
        .catch(function () {
          /* Silently keep crisp CSS fallback background */
        });
    };

    var schedule = function () {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(start, { timeout: 1500 });
      } else {
        setTimeout(start, 700);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
  }

  /* --------------------------------------------------------------------------
     8. Lazy-loaded GSAP + ScrollTrigger (smooth scroll animations + timeline)
     -------------------------------------------------------------------------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.crossOrigin = "anonymous";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function initGSAP() {
    if (prefersReducedMotion) return;
    var loaded = false;

    function boot() {
      if (loaded) return;
      loaded = true;
      loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js")
        .then(function () {
          return loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js");
        })
        .then(function () {
          if (!window.gsap || !window.ScrollTrigger) return;
          var gsap = window.gsap;
          var ScrollTrigger = window.ScrollTrigger;
          gsap.registerPlugin(ScrollTrigger);

          /* Animated timeline progress line filling with scroll */
          var progress = document.getElementById("timeline-progress");
          var timelineWrap = document.querySelector(".timeline-wrap");
          if (progress && timelineWrap) {
            gsap.fromTo(
              progress,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: timelineWrap,
                  start: "top 80%",
                  end: "bottom 45%",
                  scrub: 0.4,
                },
              }
            );
          }

          /* Gentle scroll-triggered motion (elements stay readable at opacity 1) */
          gsap.utils.toArray(".timeline-item").forEach(function (item) {
            gsap.from(item, {
              x: -18,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 88%",
                once: true,
              },
            });
          });

          gsap.utils.toArray(".project-card").forEach(function (card, idx) {
            gsap.from(card, {
              y: 22,
              duration: 0.5,
              delay: (idx % 2) * 0.08,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            });
          });

          gsap.utils.toArray(".section-head").forEach(function (head) {
            gsap.from(head, {
              y: 16,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: head,
                start: "top 92%",
                once: true,
              },
            });
          });
        })
        .catch(function () {
          /* Silently skip if CDN unreachable */
        });
    }

    /* Load GSAP on first user scroll or pointer/touch/key interaction so
       mobile first load & Time-to-Interactive stay blazing fast */
    var events = ["scroll", "pointerdown", "touchstart", "keydown", "wheel"];
    var onFirstInteract = function () {
      events.forEach(function (evt) {
        window.removeEventListener(evt, onFirstInteract);
      });
      boot();
    };
    events.forEach(function (evt) {
      window.addEventListener(evt, onFirstInteract, { once: true, passive: true });
    });
  }

  /* --------------------------------------------------------------------------
     9. Live Refresh API + Lazy-loaded Portfolio Editor
     -------------------------------------------------------------------------- */
  function refreshPortfolio(nextData) {
    if (nextData && typeof nextData === "object") {
      data = nextData;
      window.PORTFOLIO_DATA = nextData;
    }
    renderProfile();
    renderProjects();
    renderSkills();
    renderTimeline();
    renderAbout();
    renderContact();
    renderFooter();
    initTerminal(true);
    initProjectTilt();
  }

  function initEditorTrigger() {
    var btn = document.getElementById("edit-toggle");
    if (!btn) return;

    /* Hide and remove edit UI completely for public visitors */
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

  /* Run immediately so hero, resume button, and projects render without delay */
  renderProfile();
  renderProjects();
  renderSkills();
  renderTimeline();
  renderAbout();
  renderContact();
  renderFooter();
  initThemeToggle();
  initMobileNav();
  initEditorTrigger();
  initTerminal(false);
  initProjectTilt();
  initThreeHero();
  initGSAP();
})();
