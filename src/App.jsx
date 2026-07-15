import { useEffect, useRef } from 'react'
import { initSite } from './site.js'

const bodyHtml = `

<!-- Boot sequence: a brief, skippable terminal-style entry gate before the site -->
<div id="boot-screen" role="dialog" aria-modal="true" aria-label="Site is loading">
  <div class="boot-bg boot-bg-top"></div>
  <div class="boot-bg boot-bg-bottom"></div>
  <div class="boot-inner-wrap">
    <div class="boot-inner">
      <p class="boot-title">Portfolio OS — v2.6</p>
      <div class="boot-log" id="boot-log" aria-live="polite"></div>
      <div class="boot-progress-track">
        <div class="boot-progress-fill" id="boot-progress"></div>
      </div>
      <div class="boot-seal-wrap" id="boot-seal-wrap">
        <button class="boot-seal" id="boot-seal" type="button" aria-label="Enter the portfolio">AM</button>
        <p class="boot-enter-label">Press <span class="key">Enter</span> or click the seal to continue</p>
      </div>
    </div>
  </div>
  <button class="boot-skip" id="boot-skip" type="button">Skip intro →</button>
</div>

<a href="#main" class="skip-link">Skip to main content</a>

<nav aria-label="Primary">
  <div class="sheet">
    <a href="#top" class="nav-mark"><span class="seal">AM</span> Sathwik Reddy Yarvala</a>
    <ul class="nav-links" id="nav-links">
      <li data-index="01"><a href="#about">About</a></li>
      <li data-index="02"><a href="#education">Education</a></li>
      <li data-index="03"><a href="#projects">Projects</a></li>
      <li data-index="04"><a href="#building">Building Now</a></li>
      <li data-index="05"><a href="#skills">Skills</a></li>
      <li data-index="06"><a href="#beyond">Beyond Code</a></li>
      <li data-index="07"><a href="#achievements">Achievements</a></li>
      <li data-index="08"><a href="#contact">Contact</a></li>
    </ul>
    <div class="nav-tools">
      <button type="button" class="nav-tool-btn" id="cmdk-trigger" aria-haspopup="dialog">
        <span aria-hidden="true">⌘</span><span class="cmdk-hint">Search</span>
      </button>
      <button type="button" class="nav-tool-btn theme-toggle" id="theme-toggle" aria-label="Toggle dark mode">
        <span class="moon" aria-hidden="true">☾</span><span class="sun" aria-hidden="true">☀</span>
      </button>
    </div>
  </div>
</nav>

<!-- Command palette: press Ctrl/Cmd+K or click the search button -->
<div class="cmdk-overlay" id="cmdk-overlay" role="dialog" aria-modal="true" aria-label="Command palette">
  <div class="cmdk-panel">
    <div class="cmdk-input-row">
      <span class="cmdk-prompt mono">&gt;</span>
      <input type="text" class="cmdk-input" id="cmdk-input" placeholder="Jump to a section, toggle theme, copy email…" autocomplete="off" spellcheck="false">
      <span class="cmdk-esc">esc</span>
    </div>
    <ul class="cmdk-list" id="cmdk-list"></ul>
  </div>
</div>

<div class="egg-toast" id="egg-toast" role="status" aria-live="polite"></div>

<main id="main">

<header class="cover" id="top">
  <div class="sheet">
    <p class="cover-eyebrow"><span class="line"></span> Computer Science Graduate — Class of 2025</p>
    <h1 class="cover-title">Ready to build <em>the first line</em> of something real.</h1>
    <p class="cover-sub">I'm a recent Computer Science graduate with a strong foundation in data structures and full-stack development with AI — looking for my first role as a software engineer.</p>
    <div class="cover-actions">
      <a class="btn btn-primary" href="#projects">View projects</a>
      <a class="btn btn-ghost" href="resume.pdf" download>Download résumé</a>
    </div>
    <div class="cover-meta">
      <div><span class="k">Based in</span><span class="v">Hyderabad, India</span></div>
      <div><span class="k">Focus</span><span class="v">Full-Stack Development with AI</span></div>
      <div><span class="k">Status</span><span class="v">Open to opportunities</span></div>
    </div>
    <div class="stamp" aria-hidden="true">B.TECH<br>2025<br>— CSE —</div>
  </div>
</header>

<section id="about" aria-labelledby="about-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">01</span>
      <h2 id="about-h">About</h2>
      <span class="section-rule"></span>
    </div>
    <div class="about-grid">
      <div>
        <p>I'm a Computer Science graduate (Class of 2025) who has spent the last few years learning to turn ideas into working software — starting with small class assignments and moving on to full-stack applications built and deployed on my own.</p>
        <p>I don't yet have years of production experience, but I've built real projects end to end: designing the data model, writing the backend, and getting it running somewhere other than my laptop. I learn quickly, ask good questions, and care about writing code that the next person can understand.</p>
        <p>I'm currently looking for an entry-level software engineering role where I can keep learning from experienced engineers while contributing from day one.</p>
      </div>
      <div class="about-side">
        <h3>At a glance</h3>
        <ul>
          <li><span>Degree</span><span>B.Tech CSE</span></li>
          <li><span>Graduating</span><span>2025</span></li>
          <li><span>CGPA</span><span>6.45 / 10</span></li>
          <li><span>Languages</span><span>JavaScript, SQL</span></li>
          <li><span>Internships</span><span>None yet</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="education" aria-labelledby="education-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">02</span>
      <h2 id="education-h">Education &amp; Training</h2>
      <span class="section-rule"></span>
    </div>
    <ul class="ledger">
      <li class="ledger-row">
        <span class="ledger-date mono">2021 — 2025</span>
        <div class="ledger-body">
          <h3>B.Tech in Computer Science &amp; Engineering</h3>
          <span class="ledger-role">Parul University</span>
          <p>Coursework in data structures &amp; algorithms, operating systems, database management systems, and computer networks. CGPA: 6.45/10.</p>
        </div>
      </li>
      <li class="ledger-row">
        <span class="ledger-date mono">2019 — 2021</span>
        <div class="ledger-body">
          <h3>Higher Secondary Certificate (PCM)</h3>
          <span class="ledger-role">NSR Impulse Junior College</span>
          <p>Physics, Chemistry, and Mathematics. Scored 88.6%.</p>
        </div>
      </li>
    </ul>
  </div>
</section>

<section id="projects" aria-labelledby="projects-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">03</span>
      <h2 id="projects-h">Selected Projects</h2>
      <span class="section-rule"></span>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      <div class="relative border border-[var(--rule)] bg-[var(--paper)] p-6 transition-shadow hover:shadow-lg">
        <div class="absolute -top-2 -left-2 h-3.5 w-3.5 rounded-full bg-[var(--brass)]" aria-hidden="true"></div>
        <div class="font-mono text-[11px] tracking-wide text-[var(--brass)] mb-2">No. 001</div>
        <h3 class="text-xl mt-1 mb-2">Connect Sphere</h3>
        <p class="text-[14.5px] leading-relaxed text-[var(--ink-soft)] mb-4">A dating app connecting people through shared interests and real-time matching.</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">React</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">Node.js</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">MySQL</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">Tailwind CSS</span>
        </div>
        <div class="flex gap-5">
          <span class="font-mono text-[12.5px] text-[var(--ink-soft)] italic">Not updated yet — coming soon</span>
        </div>
      </div>
      <div class="relative border border-[var(--rule)] bg-[var(--paper)] p-6 transition-shadow hover:shadow-lg">
        <div class="absolute -top-2 -left-2 h-3.5 w-3.5 rounded-full bg-[var(--brass)]" aria-hidden="true"></div>
        <div class="font-mono text-[11px] tracking-wide text-[var(--brass)] mb-2">No. 002</div>
        <h3 class="text-xl mt-1 mb-2">Campus One</h3>
        <p class="text-[14.5px] leading-relaxed text-[var(--ink-soft)] mb-4">A super app for college students and universities, bringing academics, campus life, and community together in one platform.</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">React</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">Node.js</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">MySQL</span>
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">Tailwind CSS</span>
        </div>
        <div class="flex gap-5">
          <span class="font-mono text-[12.5px] text-[var(--ink-soft)] italic">Not updated yet — coming soon</span>
        </div>
      </div>
      <div class="relative border border-[var(--rule)] bg-[var(--paper)] p-6 transition-shadow hover:shadow-lg">
        <div class="absolute -top-2 -left-2 h-3.5 w-3.5 rounded-full bg-[var(--brass)]" aria-hidden="true"></div>
        <div class="font-mono text-[11px] tracking-wide text-[var(--brass)] mb-2">No. 003</div>
        <h3 class="text-xl mt-1 mb-2">Moviai</h3>
        <p class="text-[14.5px] leading-relaxed text-[var(--ink-soft)] mb-4">An AI-powered movie recommendation app that suggests films tailored to your taste and viewing history.</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <span class="font-mono text-[10.5px] uppercase border border-[var(--rule)] px-2 py-1 text-[var(--ink-soft)]">React</span>
        </div>
        <div class="flex gap-5">
          <a class="font-mono text-[12.5px] text-[var(--brass)] hover:text-[var(--brass-light)] no-underline" href="https://movi-ai-one.vercel.app/browse" target="_blank" rel="noopener">Live demo →</a>
          <a class="font-mono text-[12.5px] text-[var(--brass)] hover:text-[var(--brass-light)] no-underline" href="https://github.com/sathwikreddy1014/MoviAI" target="_blank" rel="noopener">Source →</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="building" aria-labelledby="building-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">04</span>
      <h2 id="building-h">Currently Building</h2>
      <span class="section-rule"></span>
    </div>
    <div class="building-list">
      <div class="building-row">
        <div>
          <span class="status-pill"><span class="dot" aria-hidden="true"></span>In progress</span>
          <h3>Curasa</h3>
          <p>A healthcare discovery platform that detects your location and surfaces nearby hospitals and clinics in real time via Geolocation APIs. An integrated AI engine reads user-reported symptoms and recommends the right specialist, with fallback logic that uses provider ratings and availability to surface the best-rated nearby doctor when the top pick isn't available. Data modeled and queried in PostgreSQL; built solo end to end — data modeling, AI prompt engineering, API integration, and deployment.</p>
          <div class="progress-track" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Curasa progress">
            <div class="progress-fill" style="width:75%"></div>
          </div>
        </div>
        <div class="building-meta">
          <span class="building-eta mono">React · Node.js · PostgreSQL</span>
          <span class="building-eta mono">70–80% complete</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="skills" aria-labelledby="skills-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">05</span>
      <h2 id="skills-h">Toolkit</h2>
      <span class="section-rule"></span>
    </div>
    <div class="blueprint">
      <div class="blueprint-grid">
        <div class="blueprint-col">
          <h4>Languages &amp; Frameworks</h4>
          <ul><li>JavaScript</li><li>React.js</li><li>Node.js</li><li>Express.js</li><li>HTML5</li><li>CSS3</li><li>Tailwind CSS</li></ul>
        </div>
        <div class="blueprint-col">
          <h4>Databases</h4>
          <ul><li>MySQL</li><li>PostgreSQL</li><li>MongoDB</li><li>Firebase</li><li>Database design &amp; querying</li></ul>
        </div>
        <div class="blueprint-col">
          <h4>Backend &amp; APIs</h4>
          <ul><li>REST APIs</li><li>AI API integration</li><li>Geolocation APIs</li><li>Payment gateways</li><li>CRM tools</li></ul>
        </div>
        <div class="blueprint-col">
          <h4>Data Analysis</h4>
          <ul><li>SQL — queries, joins, aggregations</li><li>MS Excel — pivot tables, VLOOKUP, charts</li><li>Data cleaning</li><li>Data reporting &amp; visualization</li></ul>
        </div>
        <div class="blueprint-col">
          <h4>Tools &amp; Practices</h4>
          <ul><li>Git &amp; GitHub</li><li>Postman</li><li>MS Office (Excel, Word, PowerPoint)</li><li>Role-based access control</li><li>Agile</li></ul>
        </div>
        <div class="blueprint-col">
          <h4>Currently learning</h4>
          <ul><li>Epicor Prophet 21 (ERP) — ~50–60%</li></ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="beyond" aria-labelledby="beyond-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">06</span>
      <h2 id="beyond-h">Beyond Code</h2>
      <span class="section-rule"></span>
    </div>
    <div class="beyond-grid">
      <div class="beyond-item">
        <h3>Open Source</h3>
        <p>Merged four small fixes into an open-source CLI tool used by ~2k developers — mostly documentation and test coverage.</p>
      </div>
      <div class="beyond-item">
        <h3>Writing</h3>
        <p>Write occasional technical notes on data structures and interview prep, shared with juniors in my department.</p>
      </div>
      <div class="beyond-item">
        <h3>Volunteering</h3>
        <p>Taught basic web development to high schoolers through a weekend outreach program run by my college.</p>
      </div>
      <div class="beyond-item">
        <h3>Coding profiles</h3>
        <p>Active on LeetCode and Codeforces — see the Achievements section for standing.</p>
      </div>
      <div class="beyond-item">
        <h3>Languages</h3>
        <p>Fluent in English and Hindi; conversational in Kannada.</p>
      </div>
      <div class="beyond-item">
        <h3>Interests</h3>
        <p>Chess, long-distance running, and tinkering with a Raspberry Pi home server.</p>
      </div>
    </div>
  </div>
</section>

<section id="achievements" aria-labelledby="achievements-h">
  <div class="sheet">
    <div class="section-head">
      <span class="section-num">07</span>
      <h2 id="achievements-h">Achievements &amp; Certifications</h2>
      <span class="section-rule"></span>
    </div>
    <ul class="achieve-list">
      <li class="achieve-row">
        <span class="achieve-mark mono">—</span>
        <div>
          <h3>Campaigning Head of Projection, 2024</h3>
          <p>Led the projection/campaign team for student elections at Parul University.</p>
        </div>
      </li>
      <li class="achieve-row">
        <span class="achieve-mark mono">—</span>
        <div>
          <h3>Postman Student Expert</h3>
          <p>Postman — API testing, documentation, and automation workflow.</p>
        </div>
      </li>
    </ul>
  </div>
</section>

<section id="contact" aria-labelledby="contact-h">
  <div class="sheet">
    <div class="contact-wrap">
      <h2 id="contact-h">Let's talk about my first opportunity.</h2>
      <div class="contact-links">
        <a href="mailto:sreddy1014@gmail.com">sreddy1014@gmail.com</a>
        <a href="tel:+918520079772">+91 85200 79772</a>
        <a href="https://github.com/sathwikreddy1014" target="_blank" rel="noopener">github.com/sathwikreddy1014</a>
        <a href="https://www.linkedin.com/in/sathwik-reddy-06b67130b/" target="_blank" rel="noopener">linkedin.com/in/sathwik-reddy-06b67130b</a>
        <a href="https://portfolio-alpha-lyart-34.vercel.app/" target="_blank" rel="noopener">portfolio-alpha-lyart-34.vercel.app</a>
      </div>
    </div>
  </div>
</section>

</main>

<footer>
  Typeset in Fraunces &amp; JetBrains Mono — © 2026 Sathwik Reddy Yarvala
  <br>
  <span id="footer-uptime" class="mono">session uptime 00:00:00</span>
  <br>
  <button type="button" id="replay-boot" class="footer-replay">↺ Replay intro</button>
</footer>
`

export default function App() {
  const containerRef = useRef(null)

  useEffect(() => {
    const cleanup = initSite(containerRef.current)
    return cleanup
  }, [])

  return (
    <div ref={containerRef} dangerouslySetInnerHTML={{ __html: bodyHtml }} />
  )
}
