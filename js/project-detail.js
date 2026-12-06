(() => {
  const data = window.portfolioData;
  const root = document.getElementById('project-detail');
  const id = new URLSearchParams(window.location.search).get('id');
  const order = data.projectOrder || data.projects.map((item) => item.id);
  const projects = order.map((key) => data.projects.find((item) => item.id === key)).filter(Boolean);
  const index = projects.findIndex((item) => item.id === id);
  const project = projects[index];
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  if (!project) {
    document.title = 'Project not found — CHAERIN YEO';
    root.innerHTML = '<section class="not-found container"><h1 class="display-title">PROJECT NOT FOUND</h1><a class="button button-primary" href="./index.html#projects">프로젝트 목록으로 →</a></section>';
    return;
  }
  document.title = `${project.title} — CHAERIN YEO`;

  /* ---------- helpers ---------- */
  const arr = (value) => Array.isArray(value) ? value : value ? [value] : [];
  const paras = (value) => arr(value).map((text) => `<p>${text}</p>`).join('');
  const bullets = (items) => items?.length ? `<ul class="check-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>` : '';
  const splitTitle = (title) => {
    const match = title.match(/^(\d+)\.\s*(.*)$/);
    const body = match ? match[2] : title;
    const [head, ...rest] = body.split(' — ');
    return { no: match ? match[1].padStart(2, '0') : '', head, sub: rest.join(' — ') };
  };
  const LABELS = { '원인': 'cause', '해결': 'solve', '검토 배경': 'cause', '구성': 'solve', '반영 내용': 'solve', '정리한 기준': 'solve' };
  const subsection = (section) => {
    const tone = LABELS[section.title] || 'note';
    return `<div class="sub sub-${tone}"><p class="sub-label">${section.title}</p>${paras(section.paragraphs || section.description)}${bullets(section.bullets)}${paras(section.closing)}</div>`;
  };
  const githubIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.27 9.27 0 0 1 12 6.94c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>';

  /* ---------- media ---------- */
  const gallery = project.gallery?.length ? project.gallery : arr(project.detailImages).map((src) => ({ src, caption: '' }));
  const phones = gallery.filter((item) => item.phone);
  const wides = gallery.filter((item) => !item.phone);
  const figure = (item, cls = '') => `<figure class="shot ${cls}"><button type="button" data-zoom="${item.src}" data-caption="${item.caption || ''}" aria-label="${item.caption || project.title} 크게 보기"><img src="${item.src}" alt="${item.caption || project.title + ' 화면'}" loading="lazy" /></button>${item.caption ? `<figcaption>${item.caption}</figcaption>` : ''}</figure>`;
  const coverMedia = () => {
    if (project.cover?.type === 'video' || project.mediaType === 'video') {
      const src = project.cover?.src || project.image;
      return `<div class="showcase-video"><video src="${src}" autoplay muted loop playsinline aria-label="${project.title} 시연 영상"></video></div>`;
    }
    return '';
  };
  const showcase = `
    ${coverMedia()}
    ${wides.length ? `<div class="shots-wide count-${Math.min(wides.length, 4)}">${wides.map((item) => figure(item)).join('')}</div>` : ''}
    ${phones.length ? `<div class="shots-phone${project.uniformPhones ? ' uniform' : ''}">${phones.map((item) => figure(item, 'is-phone')).join('')}</div>` : ''}`;
  const diagrams = [project.architecture && { ...project.architecture, label: 'System Architecture' }, project.erd && { ...project.erd, label: 'ERD' }].filter(Boolean);

  /* ---------- sections ---------- */
  const features = (project.sections || []).map((section, i) => {
    const t = splitTitle(section.title);
    return `<article class="feature" id="feature-${i + 1}">
      <header><span class="feature-no">${t.no || String(i + 1).padStart(2, '0')}</span><div><h3>${t.head}</h3>${t.sub ? `<p class="feature-sub">${t.sub}</p>` : ''}</div></header>
      <div class="feature-body">${paras(section.paragraphs || section.description)}${bullets(section.bullets)}${arr(section.subsections).map(subsection).join('')}${section.closing ? `<p class="takeaway">${section.closing}</p>` : ''}</div>
    </article>`;
  }).join('');

  const troubles = (project.troubleshooting?.items || []).map((item, i) => {
    const t = splitTitle(item.title);
    return `<article class="trouble" id="trouble-${i + 1}">
      <header><span class="trouble-tag">Issue ${t.no || String(i + 1).padStart(2, '0')}</span><h3>${t.head}${t.sub ? ` — ${t.sub}` : ''}</h3></header>
      ${item.paragraphs?.length ? `<div class="sub sub-problem"><p class="sub-label">문제</p>${paras(item.paragraphs)}</div>` : ''}
      ${arr(item.subsections).map(subsection).join('')}
      ${bullets(item.bullets)}${item.closing ? `<p class="takeaway">${item.closing}</p>` : ''}
    </article>`;
  }).join('');

  const toc = [
    ['overview', 'Overview'],
    ['screens', 'Screens'],
    ...(diagrams.length ? [['architecture', 'Architecture']] : []),
    ['features', '주요 기능 개발'],
    ...(troubles ? [['troubleshooting', '트러블 슈팅']] : [])
  ];

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  $('[data-pager]').innerHTML = `<a href="?id=${prev.id}" aria-label="이전 프로젝트: ${prev.title}">←</a><span>${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span><a href="?id=${next.id}" aria-label="다음 프로젝트: ${next.title}">→</a>`;

  root.innerHTML = `
    <section class="d-hero">
      <div class="container">
        <p class="d-kicker"><span>${project.type}</span>${project.domain ? `<span>${project.domain}</span>` : ''}<span>${project.period}</span></p>
        <h1 class="d-title">${project.title}</h1>
        ${project.tagline ? `<p class="d-tagline">${project.tagline}</p>` : ''}
        <div class="d-hero-grid">
          <p class="d-summary">${project.summary}</p>
          <dl class="d-facts">
            <div><dt>Role</dt><dd>${project.role}</dd></div>
            <div><dt>Team</dt><dd>${project.people || '-'}</dd></div>
            <div><dt>Period</dt><dd>${project.period}</dd></div>
            <div class="d-links"><dt>Links</dt><dd>
              ${project.links?.github ? `<a class="button button-ghost button-sm" href="${project.links.github}" target="_blank" rel="noreferrer">${githubIcon} GitHub</a>` : ''}
              ${project.links?.demo ? `<a class="button button-primary button-sm" href="${project.links.demo}" target="_blank" rel="noreferrer">Live Demo ↗</a>` : ''}
            </dd></div>
          </dl>
        </div>
        <ul class="tag-list d-stack">${project.tech.map((item) => `<li>${item}</li>`).join('')}</ul>
      </div>
    </section>

    <div class="container d-layout">
      <aside class="d-toc" aria-label="목차"><p class="mini-label">Contents</p><ol>${toc.map(([key, label]) => `<li><a href="#${key}">${label}</a></li>`).join('')}</ol></aside>
      <div class="d-content">
        <section class="d-section" id="overview">
          <p class="d-eyebrow">Overview</p>
          <h2>프로젝트 개요</h2>
          <div class="prose">${paras(project.functionIntro || project.detail)}</div>
          ${project.highlights?.length ? `<div class="built"><p class="mini-label">What I built</p><ol>${project.highlights.map((item) => `<li>${item}</li>`).join('')}</ol></div>` : ''}
        </section>

        <section class="d-section" id="screens">
          <p class="d-eyebrow">Screens</p>
          <h2>서비스 화면</h2>
          ${showcase}
        </section>

        ${diagrams.length ? `<section class="d-section" id="architecture">
          <p class="d-eyebrow">Architecture</p>
          <h2>시스템 구조</h2>
          ${diagrams.map((item) => `<figure class="diagram"><p class="mini-label">${item.label}</p><button type="button" data-zoom="${item.src}" data-caption="${item.caption}" aria-label="${item.label} 크게 보기"><img src="${item.src}" alt="${project.title} ${item.label}" loading="lazy" /></button><figcaption>${item.caption}</figcaption></figure>`).join('')}
        </section>` : ''}

        <section class="d-section" id="features">
          <p class="d-eyebrow">Implementation</p>
          <h2>주요 기능 개발</h2>
          <div class="feature-list">${features}</div>
        </section>

        ${troubles ? `<section class="d-section" id="troubleshooting">
          <p class="d-eyebrow">Troubleshooting</p>
          <h2>트러블 슈팅</h2>
          ${project.troubleshooting.description ? `<p class="d-lead">${project.troubleshooting.description}</p>` : ''}
          <div class="trouble-list">${troubles}</div>
        </section>` : ''}
      </div>
    </div>

    <nav class="next-project" aria-label="다음 프로젝트">
      <a class="container" href="?id=${next.id}">
        <span class="mini-label">Next Project</span>
        <strong>${next.title}</strong>
        <em>${next.tagline || ''}</em>
        <span class="next-arrow" aria-hidden="true">→</span>
      </a>
    </nav>
    <footer class="site-footer"><div class="container"><span>© ${new Date().getFullYear()} CHAERIN YEO</span><a href="./index.html#projects">All Projects ↑</a></div></footer>`;

  /* ---------- lightbox ---------- */
  const lightbox = $('[data-lightbox]');
  const lbImg = $('[data-lightbox-img]');
  const lbCap = $('[data-lightbox-caption]');
  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-zoom]');
    if (!trigger) return;
    lbImg.src = trigger.dataset.zoom;
    lbImg.alt = trigger.dataset.caption || project.title;
    lbCap.textContent = trigger.dataset.caption || '';
    lightbox.showModal();
  });
  $('[data-lightbox-close]').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });

  /* ---------- TOC active + progress ---------- */
  const tocLinks = $$('.d-toc a');
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) tocLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }), { rootMargin: '-30% 0px -60% 0px' });
  $$('.d-section').forEach((section) => observer.observe(section));
  const progress = $('.scroll-progress span');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 콘텐츠를 그린 뒤에 주소의 #앵커로 이동 */
  if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
})();
