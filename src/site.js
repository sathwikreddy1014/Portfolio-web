// All interactive behavior for the static markup rendered by App.jsx.
// Kept as plain DOM code (rather than rewritten as React state) since it's
// simple, self-contained, and works the same way it did as a static site —
// this just wires it up safely inside a React effect with proper cleanup.
export function initSite() {
  const controller = new AbortController();
  const { signal } = controller;

  // ---------- Highlight active nav link based on scroll position ----------
  (function () {
    const sections = document.querySelectorAll('main section[id], header[id]');
    const links = document.querySelectorAll('.nav-links a');
    if (!sections.length || !links.length) return;

    const map = {};
    links.forEach((link) => {
      map[link.getAttribute('href').slice(1)] = link;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = map[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    signal.addEventListener('abort', () => observer.disconnect());
  })();

  // ---------- Boot sequence: typewriter log, progress bar, click/Enter gate ----------
  (function () {
    const bootScreen = document.getElementById('boot-screen');
    if (!bootScreen) return;

    if (sessionStorage.getItem('bootComplete') === '1') {
      bootScreen.classList.add('done');
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('boot-lock');

    const logEl = document.getElementById('boot-log');
    const progressEl = document.getElementById('boot-progress');
    const sealWrap = document.getElementById('boot-seal-wrap');
    const sealBtn = document.getElementById('boot-seal');
    const skipBtn = document.getElementById('boot-skip');

    const lines = [
      '> booting portfolio.sys ...',
      '> mounting /dev/curiosity <span class="ok">OK</span>',
      '> loading typefaces [Fraunces, Source Serif, JetBrains Mono] <span class="ok">OK</span>',
      '> git log --oneline | wc -l  →  counting commits <span class="ok">OK</span>',
      '> indexing 3 projects, 1 internship, 0 excuses <span class="ok">OK</span>',
      '> compiling achievements &amp; caffeine reserves <span class="ok">OK</span>',
      '> checking wax seal integrity — intact',
      '> sealing document — ready',
    ];

    const lineDelay = reduceMotion ? 0 : 380;
    let i = 0;
    let typeTimeout;

    function typeNextLine() {
      if (i >= lines.length) {
        progressEl.style.width = '100%';
        setTimeout(() => {
          sealWrap.classList.add('show');
          sealBtn.focus();
        }, reduceMotion ? 0 : 200);
        return;
      }
      const div = document.createElement('div');
      div.className = 'line';
      div.innerHTML = lines[i];
      logEl.appendChild(div);
      requestAnimationFrame(() => div.classList.add('show'));
      progressEl.style.width = Math.round(((i + 1) / lines.length) * 92) + '%';
      i++;
      typeTimeout = setTimeout(typeNextLine, lineDelay);
    }

    const startTimeout = setTimeout(typeNextLine, reduceMotion ? 0 : 300);

    function enterSite() {
      if (bootScreen.classList.contains('exiting')) return;
      bootScreen.classList.add('exiting');
      sessionStorage.setItem('bootComplete', '1');
      const exitDuration = reduceMotion ? 20 : 850;
      setTimeout(() => {
        bootScreen.classList.add('done');
        document.documentElement.classList.remove('boot-lock');
        const main = document.getElementById('main');
        if (main) {
          main.setAttribute('tabindex', '-1');
          main.focus();
        }
      }, exitDuration);
    }

    sealBtn.addEventListener('click', enterSite, { signal });
    skipBtn.addEventListener('click', enterSite, { signal });
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Enter') enterSite();
      },
      { signal }
    );

    signal.addEventListener('abort', () => {
      clearTimeout(startTimeout);
      clearTimeout(typeTimeout);
    });
  })();

  // ---------- Replay boot sequence button ----------
  (function () {
    const replayBtn = document.getElementById('replay-boot');
    if (!replayBtn) return;
    replayBtn.addEventListener(
      'click',
      () => {
        sessionStorage.removeItem('bootComplete');
        window.location.reload();
      },
      { signal }
    );
  })();

  // ---------- Theme toggle (day / night mode), persisted across visits ----------
  (function () {
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('portfolioTheme');
    if (saved === 'dark') root.setAttribute('data-theme', 'dark');

    function apply(theme) {
      if (theme === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      localStorage.setItem('portfolioTheme', theme);
    }
    if (toggle) {
      toggle.addEventListener(
        'click',
        () => {
          const isDark = root.getAttribute('data-theme') === 'dark';
          apply(isDark ? 'light' : 'dark');
        },
        { signal }
      );
    }
  })();

  // ---------- Command palette (Ctrl/Cmd+K) ----------
  (function () {
    const overlay = document.getElementById('cmdk-overlay');
    const input = document.getElementById('cmdk-input');
    const list = document.getElementById('cmdk-list');
    const trigger = document.getElementById('cmdk-trigger');
    const egg = document.getElementById('egg-toast');
    if (!overlay || !input || !list) return;

    const commands = [
      { group: 'Navigate', label: 'About', hint: '#about', action: () => go('about') },
      { group: 'Navigate', label: 'Education & Training', hint: '#education', action: () => go('education') },
      { group: 'Navigate', label: 'Selected Projects', hint: '#projects', action: () => go('projects') },
      { group: 'Navigate', label: 'Currently Building', hint: '#building', action: () => go('building') },
      { group: 'Navigate', label: 'Toolkit', hint: '#skills', action: () => go('skills') },
      { group: 'Navigate', label: 'Beyond Code', hint: '#beyond', action: () => go('beyond') },
      { group: 'Navigate', label: 'Achievements', hint: '#achievements', action: () => go('achievements') },
      { group: 'Navigate', label: 'Contact', hint: '#contact', action: () => go('contact') },
      { group: 'Actions', label: 'Toggle day / night mode', hint: '⌘/Ctrl+D', action: () => document.getElementById('theme-toggle').click() },
      { group: 'Actions', label: 'Copy email address', hint: 'sreddy1014@gmail.com', action: () => copyEmail() },
      { group: 'Actions', label: 'Download résumé', hint: 'resume.pdf', action: () => { window.location.href = 'resume.pdf'; } },
      { group: 'Actions', label: 'Open GitHub', hint: '↗', action: () => openLink('https://github.com/sathwikreddy1014') },
      { group: 'Actions', label: 'Open LinkedIn', hint: '↗', action: () => openLink('https://www.linkedin.com/in/sathwik-reddy-06b67130b/') },
      { group: 'Actions', label: 'Replay boot sequence', hint: '↺', action: () => document.getElementById('replay-boot').click() },
      { group: 'System', label: 'sudo hire me', hint: 'run', action: () => runEasterEgg() },
      { group: 'System', label: 'whoami', hint: 'run', action: () => showEgg("sathwik — b.tech cse '25 · open to opportunities · probably debugging something right now") },
    ];

    function go(id) {
      close();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function copyEmail() {
      close();
      const text = 'sreddy1014@gmail.com';
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      showEgg('Copied to clipboard → ' + text);
    }
    function openLink(url) {
      close();
      window.open(url, '_blank', 'noopener');
    }
    function runEasterEgg() {
      close();
      showEgg("Permission granted. Initiating hiring sequence... (kidding — but I really am looking!) →  scroll to Contact");
      setTimeout(() => go('contact'), 900);
    }
    let eggTimeout;
    function showEgg(msg) {
      if (!egg) return;
      egg.textContent = msg;
      egg.classList.add('show');
      clearTimeout(eggTimeout);
      eggTimeout = setTimeout(() => egg.classList.remove('show'), 3200);
    }

    let activeIndex = 0;
    let filtered = commands.slice();

    function render() {
      list.innerHTML = '';
      if (!filtered.length) {
        const empty = document.createElement('li');
        empty.className = 'cmdk-empty';
        empty.textContent = 'No matching command.';
        list.appendChild(empty);
        return;
      }
      let lastGroup = null;
      filtered.forEach((cmd, i) => {
        if (cmd.group !== lastGroup) {
          const g = document.createElement('li');
          g.className = 'cmdk-group';
          g.textContent = cmd.group;
          list.appendChild(g);
          lastGroup = cmd.group;
        }
        const item = document.createElement('li');
        item.className = 'cmdk-item' + (i === activeIndex ? ' active' : '');
        item.innerHTML = '<span>' + cmd.label + '</span><span class="hint mono">' + cmd.hint + '</span>';
        item.addEventListener('mouseenter', () => { activeIndex = i; render(); });
        item.addEventListener('click', () => cmd.action());
        list.appendChild(item);
      });
    }

    function filterCommands(q) {
      q = q.trim().toLowerCase();
      filtered = !q ? commands.slice() : commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
      activeIndex = 0;
      render();
    }

    function open() {
      overlay.classList.add('open');
      input.value = '';
      filterCommands('');
      setTimeout(() => input.focus(), 10);
    }
    function close() {
      overlay.classList.remove('open');
    }

    if (trigger) trigger.addEventListener('click', open, { signal });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); }, { signal });
    input.addEventListener('input', () => filterCommands(input.value), { signal });
    input.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = Math.min(activeIndex + 1, filtered.length - 1); render(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = Math.max(activeIndex - 1, 0); render(); }
        else if (e.key === 'Enter') { e.preventDefault(); if (filtered[activeIndex]) filtered[activeIndex].action(); }
        else if (e.key === 'Escape') close();
      },
      { signal }
    );

    document.addEventListener(
      'keydown',
      (e) => {
        const isMeta = e.metaKey || e.ctrlKey;
        if (isMeta && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('open') ? close() : open(); }
        if (isMeta && e.key.toLowerCase() === 'd') { e.preventDefault(); document.getElementById('theme-toggle').click(); }
        if (e.key === 'Escape') close();
      },
      { signal }
    );
  })();

  // ---------- Session uptime readout, terminal-style ----------
  (function () {
    const el = document.getElementById('footer-uptime');
    if (!el) return;
    const start = Date.now();
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      const s = Math.floor((Date.now() - start) / 1000);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      el.textContent = 'session uptime ' + pad(h) + ':' + pad(m) + ':' + pad(sec);
    }
    tick();
    const interval = setInterval(tick, 1000);
    signal.addEventListener('abort', () => clearInterval(interval));
  })();

  // ---------- Konami code easter egg: ↑ ↑ ↓ ↓ ← → ← → b a ----------
  (function () {
    const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let pos = 0;
    const egg = document.getElementById('egg-toast');
    document.addEventListener(
      'keydown',
      (e) => {
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        pos = key === sequence[pos] ? pos + 1 : key === sequence[0] ? 1 : 0;
        if (pos === sequence.length) {
          pos = 0;
          if (egg) {
            egg.textContent = '🎉 Achievement unlocked: Konami Coder — thanks for exploring the whole page.';
            egg.classList.add('show');
            setTimeout(() => egg.classList.remove('show'), 3500);
          }
        }
      },
      { signal }
    );
  })();

  // Cleanup: called when the App component unmounts.
  return () => controller.abort();
}
