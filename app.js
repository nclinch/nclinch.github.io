/* ==========================================================================
   Neil Clinch (@nclinch) — GitHub Pages Portfolio
   Combines curated project spotlights with live GitHub REST API hydration.
   ========================================================================== */

(function () {
  'use strict';

  const GITHUB_USER = 'nclinch';
  const SITE_REPO = 'nclinch.github.io';
  const THEME_KEY = 'nclinch_site_theme_v1';

  const LANG_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Rust: '#dea584',
    PowerShell: '#38bdf8',
    Python: '#3572a5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    'C#': '#178600'
  };

  /* ---------- Custom Inline SVG Project Icons ---------- */
  const ICONS = {
    ZorkMapExplorer: `<svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="3.6" r="1.7" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
      <path d="M9.5 11.2C9.5 6.8 12.2 5 16 5s6.5 1.8 6.5 6.2" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M12.2 7.5h7.6l1.7 2.7H10.5z" fill="#d97706"/>
      <rect x="10.8" y="11.5" width="10.4" height="11" rx="3" fill="#fde047" stroke="#f59e0b" stroke-width="1.2"/>
      <path d="M16 14c1.7 2.1 2.2 3.5 2.2 4.7a2.2 2.2 0 0 1-4.4 0c0-1.2.5-2.6 2.2-4.7z" fill="#ffffff"/>
      <path d="M10.4 24h11.2l1.4 4H9z" fill="#b45309" stroke="#fbbf24" stroke-width="0.9" stroke-linejoin="round"/>
    </svg>`,
    'tui-ise': `<svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="5" width="26" height="22" rx="4" fill="none" stroke="#dea584" stroke-width="2"/>
      <line x1="3" y1="11" x2="29" y2="11" stroke="#dea584" stroke-width="1.6"/>
      <path d="M8 16l4 3-4 3" fill="none" stroke="#f59e0b" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="15" y1="22" x2="23" y2="22" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"/>
    </svg>`,
    PSModuleExplorer: `<svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="5" width="26" height="22" rx="4" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <line x1="3" y1="11" x2="29" y2="11" stroke="#38bdf8" stroke-width="1.6"/>
      <line x1="12" y1="11" x2="12" y2="27" stroke="#38bdf8" stroke-width="1.6"/>
      <line x1="6" y1="15" x2="9.5" y2="15" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="6" y1="19" x2="9.5" y2="19" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="15.5" y1="15.5" x2="25.5" y2="15.5" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="15.5" y1="19.5" x2="23.5" y2="19.5" stroke="#93c5fd" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="15.5" y1="23" x2="21" y2="23" stroke="#93c5fd" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
    UpdateSysInternalsSuite: `<svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="none" stroke="#34d399" stroke-width="2"/>
      <path d="M16 10v10m0 0l-4-4m4 4l4-4" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="10.5" y1="23" x2="21.5" y2="23" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    default: `<svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 9h7l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
    </svg>`
  };

  /* ---------- Curated Spotlight Metadata (hydrated with live GitHub data) ---------- */
  const SPOTLIGHTS = {
    ZorkMapExplorer: {
      accent: '#f59e0b',
      fallbackDesc: 'Browser-based Infocom Z-Machine (v1-v5, v8, Blorb) interpreter with a live 3D non-grid auto-mapper and built-in Voice Narrator for Zork and interactive fiction.',
      fallbackLang: 'JavaScript',
      fallbackRelease: 'v2.1',
      fallbackUpdated: '2026-12-29T17:30:39Z',
      highlights: [
        '<strong>Pure JS Z-Machine VM</strong> supporting v1–v5, v8, and <code>.zblorb</code> story files with live Object Tree introspection.',
        '<strong>Dynamic 3D Live Auto-Mapper</strong> with non-grid compass routing, multi-level floors, Object-ID maze disambiguation, and click-to-fast-travel.',
        '<strong>Built-in Web Speech Voice Narrator</strong> featuring Auto-Read, Read Last, Read Highlighted text, and voice/speed controls.',
        '<strong>Zero dependencies</strong>—unzip and open <code>index.html</code> locally with a playable Z3 demo included.'
      ],
      quickStart: `# Clone or download the latest ZIP from Releases
git clone https://github.com/nclinch/ZorkMapExplorer.git
cd ZorkMapExplorer
start index.html   # Open in any browser — drop ZORK1.DAT or click Demo!`
    },
    'tui-ise': {
      accent: '#dea584',
      fallbackDesc: 'A standalone Rust TUI PowerShell Integrated Scripting Environment (ISE) with ConPTY terminal, IntelliSense, menus, and tabs.',
      fallbackLang: 'Rust',
      fallbackRelease: 'v1.0',
      fallbackUpdated: '2026-12-15T02:21:41Z',
      highlights: [
        '<strong>Full ConPTY + VT100 Terminal</strong> with PSReadLine, ANSI/TrueColor output, native <code>Ctrl+C</code>, and 5,000-line scrollback.',
        '<strong>PowerShell IntelliSense</strong> powered by live <code>TabExpansion2</code> with kind badges, tooltips, and local script completions.',
        '<strong>Classic ISE Workflow</strong>: multi-tab script editor, <code>F5</code> run script, <code>F8</code> run selection/line, and live PowerShell version switcher.',
        '<strong>Single standalone binary</strong> (plus per-user Windows Installer) with zero runtime dependencies.'
      ],
      quickStart: `# Install via Windows Installer / portable .exe from Releases, or build with Cargo:
cargo install --path . --force

# Launch TUI-ISE with a blank script or open existing scripts in tabs:
tui-ise
tui-ise .\\ScriptA.ps1 .\\ScriptB.ps1`
    },
    PSModuleExplorer: {
      accent: '#38bdf8',
      fallbackDesc: 'A lightweight WPF PowerShell GUI for browsing installed PowerShell modules, exported commands, and full Get-Help documentation.',
      fallbackLang: 'PowerShell',
      fallbackRelease: 'v1.0',
      fallbackUpdated: '2026-12-15T18:41:03Z',
      highlights: [
        '<strong>Instant Module Discovery</strong> listing all installed modules via <code>Get-Module -ListAvailable</code>.',
        '<strong>Side-by-Side Split View</strong> with resizable <code>GridSplitter</code> separating Commands and full <code>Get-Help -Full</code> docs.',
        '<strong>Zero Install Overhead</strong>—single self-contained PowerShell script using built-in Windows WPF (<code>PresentationFramework</code>).'
      ],
      quickStart: `# Clone or download PSModuleExplorer.ps1
git clone https://github.com/nclinch/PSModuleExplorer.git
cd PSModuleExplorer
.\\PSModuleExplorer.ps1`
    },
    UpdateSysInternalsSuite: {
      accent: '#34d399',
      fallbackDesc: 'PowerShell script to automatically download, update, unblock, and register the Microsoft Sysinternals Suite on Windows Machine PATH.',
      fallbackLang: 'PowerShell',
      fallbackRelease: 'v1.0',
      fallbackUpdated: '2026-12-15T17:31:08Z',
      highlights: [
        '<strong>BITS Transfer Download</strong> fetches the latest official <code>SysinternalsSuite.zip</code> and automatically unblocks files.',
        '<strong>Deduplicated PATH Management</strong> via built-in <code>Set-PathVariable</code> helper for persistent Machine-level <code>PATH</code>.',
        '<strong>Customizable Target Directory</strong> (defaults to <code>C:\\SysInt</code>) with clean error handling and comment-based help.'
      ],
      quickStart: `# Run from an elevated (Administrator) PowerShell prompt:
.\\Update-Sysinternals.ps1

# Or install to a custom folder:
.\\Update-Sysinternals.ps1 -SysIntPath 'C:\\Tools\\Sysinternals'`
    }
  };

  const FEATURED_ORDER = ['ZorkMapExplorer', 'tui-ise', 'PSModuleExplorer', 'UpdateSysInternalsSuite'];

  /* ---------- Fallback Snapshot (instant first paint before API returns) ---------- */
  function buildFallbackRepos() {
    return FEATURED_ORDER.map((name) => {
      const sp = SPOTLIGHTS[name];
      return {
        name,
        description: sp.fallbackDesc,
        html_url: `https://github.com/${GITHUB_USER}/${name}`,
        homepage: '',
        language: sp.fallbackLang,
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        archived: false,
        pushed_at: sp.fallbackUpdated,
        latestRelease: {
          tag_name: sp.fallbackRelease,
          name: `${name} ${sp.fallbackRelease}`,
          html_url: `https://github.com/${GITHUB_USER}/${name}/releases/tag/${sp.fallbackRelease}`,
          published_at: sp.fallbackUpdated,
          body: ''
        }
      };
    });
  }

  class PortfolioApp {
    constructor() {
      this.repos = buildFallbackRepos();
      this.activeLang = 'All';
      this.searchQuery = '';
      this.sortBy = 'pushed';

      this.cacheDom();
      this.initTheme();
      this.bindEvents();
      this.renderAll();
      this.hydrateFromGitHub();
    }

    cacheDom() {
      this.el = {
        btnThemeToggle: document.getElementById('btnThemeToggle'),
        themeIcon: document.getElementById('themeIcon'),
        profileAvatar: document.getElementById('profileAvatar'),
        profileLocation: document.getElementById('profileLocation'),
        statRepoCount: document.getElementById('statRepoCount'),
        statReleaseCount: document.getElementById('statReleaseCount'),
        statLangCount: document.getElementById('statLangCount'),
        statSyncStatus: document.getElementById('statSyncStatus'),
        statSyncSub: document.getElementById('statSyncSub'),
        featuredGrid: document.getElementById('featuredGrid'),
        repoSearch: document.getElementById('repoSearch'),
        langFilterPills: document.getElementById('langFilterPills'),
        repoSort: document.getElementById('repoSort'),
        allReposGrid: document.getElementById('allReposGrid'),
        footerSyncNote: document.getElementById('footerSyncNote'),
        projectModal: document.getElementById('projectModal'),
        btnModalClose: document.getElementById('btnModalClose'),
        modalIcon: document.getElementById('modalIcon'),
        modalTitle: document.getElementById('modalTitle'),
        modalMeta: document.getElementById('modalMeta'),
        modalDesc: document.getElementById('modalDesc'),
        modalHighlights: document.getElementById('modalHighlights'),
        modalQuickStartBlock: document.getElementById('modalQuickStartBlock'),
        modalQuickStart: document.getElementById('modalQuickStart'),
        btnCopyQuickStart: document.getElementById('btnCopyQuickStart'),
        modalReleaseBlock: document.getElementById('modalReleaseBlock'),
        modalReleaseHeading: document.getElementById('modalReleaseHeading'),
        modalReleaseDate: document.getElementById('modalReleaseDate'),
        modalReleaseNotes: document.getElementById('modalReleaseNotes'),
        modalRepoLink: document.getElementById('modalRepoLink'),
        modalReleaseLink: document.getElementById('modalReleaseLink')
      };
    }

    initTheme() {
      let saved = 'dark';
      try {
        saved = localStorage.getItem(THEME_KEY) || 'dark';
      } catch (_) {}
      this.applyTheme(saved);
    }

    applyTheme(theme) {
      const mode = theme === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', mode);
      this.el.themeIcon.textContent = mode === 'dark' ? '☀️' : '🌙';
      try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
    }

    bindEvents() {
      this.el.btnThemeToggle.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        this.applyTheme(cur === 'dark' ? 'light' : 'dark');
      });

      this.el.repoSearch.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        this.renderRepoExplorer();
      });

      this.el.repoSort.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.renderRepoExplorer();
      });

      // Modal close & copy
      const closeModal = () => this.el.projectModal.classList.add('hidden');
      this.el.btnModalClose.addEventListener('click', closeModal);
      this.el.projectModal.addEventListener('click', (e) => {
        if (e.target === this.el.projectModal) closeModal();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !this.el.projectModal.classList.contains('hidden')) closeModal();
      });
      this.el.btnCopyQuickStart.addEventListener('click', async () => {
        const txt = this.el.modalQuickStart.textContent;
        if (!txt) return;
        try {
          await navigator.clipboard.writeText(txt);
          this.el.btnCopyQuickStart.textContent = 'Copied!';
          setTimeout(() => { this.el.btnCopyQuickStart.textContent = 'Copy'; }, 1600);
        } catch (_) {}
      });
    }

    async hydrateFromGitHub() {
      const headers = { Accept: 'application/vnd.github+json' };
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers }),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?type=public&sort=pushed&per_page=100`, { headers })
        ]);

        if (userRes.ok) {
          const user = await userRes.json();
          if (user.avatar_url) this.el.profileAvatar.src = user.avatar_url;
          if (user.location) this.el.profileLocation.textContent = user.location;
        }

        if (!reposRes.ok) throw new Error(`HTTP ${reposRes.status}`);
        const liveRepos = await reposRes.json();
        if (!Array.isArray(liveRepos)) return;

        // Exclude this portfolio repo itself from the project showcase
        const projectRepos = liveRepos.filter(
          (r) => r.name.toLowerCase() !== SITE_REPO.toLowerCase() && !r.private
        );

        // Fetch latest release for each public repo in parallel
        await Promise.all(
          projectRepos.map(async (repo) => {
            try {
              const relRes = await fetch(
                `https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(repo.name)}/releases/latest`,
                { headers }
              );
              if (relRes.ok) {
                repo.latestRelease = await relRes.json();
              } else if (SPOTLIGHTS[repo.name]) {
                repo.latestRelease = {
                  tag_name: SPOTLIGHTS[repo.name].fallbackRelease,
                  html_url: `${repo.html_url}/releases`
                };
              }
            } catch (_) {}
          })
        );

        if (projectRepos.length > 0) {
          this.repos = projectRepos;
        }

        const now = new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
        this.el.statSyncStatus.textContent = 'Live';
        this.el.statSyncSub.textContent = `Synced ${now}`;
        this.el.footerSyncNote.textContent = `Live GitHub sync · ${now}`;
        this.renderAll();
      } catch (_) {
        // Fallback snapshot already rendered — keep UI graceful
        this.el.statSyncStatus.textContent = 'Cached';
        this.el.statSyncSub.textContent = 'Snapshot mode';
      }
    }

    renderAll() {
      this.renderStats();
      this.renderFeatured();
      this.renderLangFilters();
      this.renderRepoExplorer();
    }

    renderStats() {
      const visible = this.repos.filter((r) => !r.archived);
      const langs = new Set(visible.map((r) => r.language).filter(Boolean));
      const releases = visible.filter((r) => r.latestRelease && r.latestRelease.tag_name).length;

      this.el.statRepoCount.textContent = String(visible.length);
      this.el.statReleaseCount.textContent = String(releases);
      this.el.statLangCount.textContent = String(langs.size);
    }

    renderFeatured() {
      const grid = this.el.featuredGrid;
      grid.innerHTML = '';

      const byName = new Map(this.repos.map((r) => [r.name, r]));
      const ordered = FEATURED_ORDER.map((n) => byName.get(n)).filter(Boolean);

      for (const repo of ordered) {
        const sp = SPOTLIGHTS[repo.name];
        const lang = repo.language || sp.fallbackLang;
        const langColor = LANG_COLORS[lang] || '#94a3b8';
        const rel = repo.latestRelease;
        const relTag = rel && rel.tag_name ? rel.tag_name : sp.fallbackRelease;
        const relUrl = rel && rel.html_url ? rel.html_url : `${repo.html_url}/releases`;

        const card = document.createElement('article');
        card.className = 'featured-card';
        card.style.setProperty('--card-accent', sp.accent);

        card.innerHTML = `
          <div class="card-top">
            <div class="card-identity">
              <div class="project-emblem">${ICONS[repo.name] || ICONS.default}</div>
              <div>
                <h3 class="card-title">
                  <a href="${this.esc(repo.html_url)}" target="_blank" rel="noopener noreferrer">${this.esc(repo.name)}</a>
                </h3>
                <div class="card-badges">
                  <span class="lang-pill"><i class="lang-dot" style="background:${langColor}"></i>${this.esc(lang)}</span>
                  <a class="release-pill" href="${this.esc(relUrl)}" target="_blank" rel="noopener noreferrer">🏷 ${this.esc(relTag)}</a>
                </div>
              </div>
            </div>
          </div>
          <p class="card-desc">${this.esc(repo.description || sp.fallbackDesc)}</p>
          <ul class="feature-bullets">
            ${sp.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="card-footer">
            <span class="card-updated">Updated ${this.formatDate(repo.pushed_at)}</span>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-details="${this.esc(repo.name)}">Details</button>
              <a class="btn btn-primary btn-sm" href="${this.esc(relUrl)}" target="_blank" rel="noopener noreferrer">Download ${this.esc(relTag)}</a>
            </div>
          </div>
        `;

        card.querySelector('[data-details]').addEventListener('click', () => this.openProjectModal(repo));
        grid.appendChild(card);
      }
    }

    renderLangFilters() {
      const langs = ['All', ...Array.from(new Set(this.repos.map((r) => r.language).filter(Boolean))).sort()];
      if (!langs.includes(this.activeLang)) this.activeLang = 'All';

      const wrap = this.el.langFilterPills;
      wrap.innerHTML = '';
      for (const lang of langs) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `filter-pill ${lang === this.activeLang ? 'active' : ''}`;
        btn.textContent = lang;
        btn.addEventListener('click', () => {
          this.activeLang = lang;
          this.renderLangFilters();
          this.renderRepoExplorer();
        });
        wrap.appendChild(btn);
      }
    }

    renderRepoExplorer() {
      const grid = this.el.allReposGrid;
      grid.innerHTML = '';

      let list = this.repos.filter((r) => {
        if (this.activeLang !== 'All' && r.language !== this.activeLang) return false;
        if (this.searchQuery) {
          const hay = `${r.name} ${r.description || ''} ${r.language || ''}`.toLowerCase();
          if (!hay.includes(this.searchQuery)) return false;
        }
        return true;
      });

      if (this.sortBy === 'stars') {
        list = list.slice().sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
      } else if (this.sortBy === 'name') {
        list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
      } else {
        list = list.slice().sort((a, b) => new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0));
      }

      if (list.length === 0) {
        grid.innerHTML = '<div class="empty-repos">No public repositories match your current filter.</div>';
        return;
      }

      for (const repo of list) {
        const lang = repo.language || 'Code';
        const langColor = LANG_COLORS[lang] || '#94a3b8';
        const rel = repo.latestRelease;
        const relBadge = rel && rel.tag_name
          ? `<a class="release-pill" href="${this.esc(rel.html_url)}" target="_blank" rel="noopener noreferrer">${this.esc(rel.tag_name)}</a>`
          : '';

        const card = document.createElement('article');
        card.className = 'repo-card';
        card.innerHTML = `
          <div class="repo-card-head">
            <a href="${this.esc(repo.html_url)}" target="_blank" rel="noopener noreferrer">${this.esc(repo.name)} ↗</a>
            ${relBadge}
          </div>
          <p>${this.esc(repo.description || 'Public GitHub repository.')}</p>
          <div class="repo-card-meta">
            <div class="repo-meta-left">
              <span style="display:inline-flex;align-items:center;gap:5px;"><i class="lang-dot" style="background:${langColor}"></i>${this.esc(lang)}</span>
              ${repo.stargazers_count ? `<span>★ ${repo.stargazers_count}</span>` : ''}
              ${repo.forks_count ? `<span>⑂ ${repo.forks_count}</span>` : ''}
            </div>
            <span>${this.formatDate(repo.pushed_at)}</span>
          </div>
        `;
        grid.appendChild(card);
      }
    }

    openProjectModal(repo) {
      const sp = SPOTLIGHTS[repo.name] || {};
      const lang = repo.language || sp.fallbackLang || 'Code';
      const langColor = LANG_COLORS[lang] || '#94a3b8';
      const rel = repo.latestRelease;
      const relTag = rel && rel.tag_name ? rel.tag_name : (sp.fallbackRelease || '');
      const relUrl = rel && rel.html_url ? rel.html_url : `${repo.html_url}/releases`;

      this.el.modalIcon.innerHTML = ICONS[repo.name] || ICONS.default;
      this.el.modalTitle.textContent = repo.name;
      this.el.modalMeta.innerHTML = `
        <span class="lang-pill"><i class="lang-dot" style="background:${langColor}"></i>${this.esc(lang)}</span>
        ${relTag ? `<span class="release-pill">🏷 ${this.esc(relTag)}</span>` : ''}
      `;
      this.el.modalDesc.textContent = repo.description || sp.fallbackDesc || '';
      this.el.modalHighlights.innerHTML = (sp.highlights || [])
        .map((h) => `<li>${h}</li>`)
        .join('');

      if (sp.quickStart) {
        this.el.modalQuickStart.textContent = sp.quickStart;
        this.el.modalQuickStartBlock.classList.remove('hidden');
      } else {
        this.el.modalQuickStartBlock.classList.add('hidden');
      }

      if (rel && rel.body) {
        this.el.modalReleaseHeading.textContent = `Latest Release (${rel.tag_name})`;
        this.el.modalReleaseDate.textContent = rel.published_at ? this.formatDate(rel.published_at) : '';
        this.el.modalReleaseNotes.textContent = rel.body.trim();
        this.el.modalReleaseBlock.classList.remove('hidden');
      } else {
        this.el.modalReleaseBlock.classList.add('hidden');
      }

      this.el.modalRepoLink.href = repo.html_url;
      this.el.modalReleaseLink.href = relUrl;
      this.el.modalReleaseLink.textContent = relTag ? `Download ${relTag} ⬇` : 'View Releases ⬇';
      this.el.projectModal.classList.remove('hidden');
    }

    formatDate(iso) {
      if (!iso) return 'Recently';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return 'Recently';
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    }

    esc(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
  });
})();
