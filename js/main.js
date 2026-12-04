(() => {
  const data = window.portfolioData;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const GITHUB_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.27 9.27 0 0 1 12 6.94c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>';
  const list = (key, html) => { const node = $(`[data-list="${key}"]`); if (node) node.innerHTML = html; };

  /* ---------- 텍스트 바인딩 ---------- */
  data.email = data.contacts.email;
  $$('[data-bind]').forEach((node) => { const value = data[node.dataset.bind]; if (value !== undefined) node.textContent = value; });
  $$('[data-social]').forEach((node) => { node.href = data.contacts[node.dataset.social] || '#'; });

  /* ---------- HERO ---------- */
  list('focus', data.focus.map((item) => `<li>${item}</li>`).join(''));
  list('solved', data.solved.map((item) => `<a class="solved-card" href="./project-detail.html?id=${encodeURIComponent(item.id)}#troubleshooting"><span class="solved-project">${item.project}</span><span class="solved-problem">${item.problem}</span><span class="solved-fix"><i aria-hidden="true">→</i>${item.fix}</span></a>`).join(''));
  const marqueeItems = [...new Set(data.skills.flatMap((group) => group.items).concat(['pgvector', 'FastAPI', 'eGovFrame', 'GIS']))];
  const marqueeRow = marqueeItems.map((item) => `<span>${item}</span><i>✦</i>`).join('');
  list('marquee', marqueeRow + marqueeRow);

  /* ---------- ABOUT ---------- */
  list('profile', data.profile.map(([label, value]) => {
    const content = label === 'GITHUB' ? `<a href="${data.contacts.github}" target="_blank" rel="noopener noreferrer">${value} ↗</a>` : value;
    return `<div><dt>${label}</dt><dd>${content}</dd></div>`;
  }).join(''));
  list('skillGroups', data.skills.map((group) => `<section class="skill-group"><h3>${group.title}</h3><ul>${group.items.map((item) => `<li>${item}</li>`).join('')}</ul></section>`).join(''));
  list('strengths', data.strengths.map((item) => `<article class="strength reveal"><span class="strength-no">${item.no}</span><h3>${item.title}<small>${item.ko}</small></h3><p>${item.text}</p><ul>${item.refs.map((ref) => `<li>${ref}</li>`).join('')}</ul></article>`).join(''));

  /* ---------- EXPERIENCE ---------- */
  list('experiences', data.experiences.map((item, index) => `
    <li class="timeline-item reveal${index === 0 ? ' is-current' : ''}">
      <div class="timeline-meta"><time>${item.period}</time>${index === 0 ? '<span class="now-badge">NOW</span>' : ''}</div>
      <article class="timeline-card">
        <h3>${item.title}</h3>
        <p class="timeline-company">${item.company}</p>
        <p class="timeline-desc">${item.description}</p>
        ${item.highlights?.length ? `<ul class="timeline-highlights">${item.highlights.map((highlight) => `<li>${highlight}</li>`).join('')}</ul>` : ''}
        ${item.skills?.length ? `<ul class="tag-list">${item.skills.map((skill) => `<li>${skill}</li>`).join('')}</ul>` : ''}
      </article>
    </li>`).join(''));

  /* ---------- PROJECTS ---------- */
  const order = data.projectOrder || [];
  const projects = [...data.projects].sort((a, b) => {
    const ai = order.indexOf(a.id); const bi = order.indexOf(b.id);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
  const detailUrl = (project) => `./project-detail.html?id=${encodeURIComponent(project.id)}`;
  const pad = (n) => String(n + 1).padStart(2, '0');
  const yearOf = (period) => (period.match(/\d{4}/) || [''])[0];

  list('projectIndex', `<div class="pi-row pi-head" role="row"><span role="columnheader">No.</span><span role="columnheader">Project</span><span role="columnheader">Domain</span><span role="columnheader">Role</span><span role="columnheader">Year</span></div>` +
    projects.map((project, index) => `<a class="pi-row" role="row" href="#project-${project.id}"><span role="cell">${pad(index)}</span><span role="cell"><strong>${project.title}</strong><em>${project.tagline || ''}</em></span><span role="cell">${project.domain || project.type}</span><span role="cell">${project.role}</span><span role="cell">${yearOf(project.period)}<i aria-hidden="true">↘</i></span></a>`).join(''));

  const coverMarkup = (project) => {
    const cover = project.cover || { type: project.mediaType === 'video' ? 'video' : 'image', src: project.image, fit: 'contain' };
    return cover.type === 'video'
      ? `<video class="fit-${cover.fit || 'contain'}" src="${cover.src}#t=0.1" muted loop playsinline preload="metadata" aria-label="${project.title} 시연 영상"></video>`
      : `<img class="fit-${cover.fit || 'contain'}" src="${cover.src}" alt="${project.title} 화면" loading="lazy" />`;
  };

  list('projects', projects.map((project, index) => `
    <article class="project-card reveal" id="project-${project.id}">
      <a class="project-visual" href="${detailUrl(project)}" aria-label="${project.title} 상세 보기">
        <span class="project-type">${project.type}</span>
        ${coverMarkup(project)}
        <span class="project-visual-cta">Case Study ↗</span>
      </a>
      <div class="project-content">
        <p class="project-no">${pad(index)} <span>/ ${pad(projects.length - 1)}</span></p>
        <h3>${project.title}</h3>
        <p class="project-tagline">${project.tagline || ''}</p>
        <p class="project-summary">${project.summary}</p>
        ${project.highlights?.length ? `<div class="project-highlights"><p class="mini-label">What I built</p><ul>${project.highlights.map((item) => `<li>${item}</li>`).join('')}</ul></div>` : ''}
        <ul class="tag-list">${project.tech.map((item) => `<li>${item}</li>`).join('')}</ul>
        <dl class="project-meta">
          <div><dt>Period</dt><dd>${project.period}</dd></div>
          <div><dt>Role</dt><dd>${project.role}</dd></div>
          <div><dt>Team</dt><dd>${project.people || '-'}</dd></div>
        </dl>
        <div class="project-actions">
          <a class="button button-primary button-sm" href="${detailUrl(project)}">Case Study <span aria-hidden="true">→</span></a>
          <a class="button button-ghost button-sm" href="${project.links?.github || data.contacts.github}" target="_blank" rel="noreferrer">${GITHUB_ICON} GitHub</a>
          ${project.links?.demo ? `<a class="button button-ghost button-sm" href="${project.links.demo}" target="_blank" rel="noreferrer">Live Demo ↗</a>` : ''}
        </div>
      </div>
    </article>`).join(''));

  /* 화면에 보일 때만 영상 재생 */
  const videoObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    const video = entry.target;
    if (entry.isIntersecting) video.play().catch(() => {}); else video.pause();
  }), { threshold: .25 });
  $$('.project-visual video').forEach((video) => videoObserver.observe(video));

  /* ---------- 스크롤 인터랙션 ---------- */
  const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((element) => revealObserver.observe(element));

  const navLinks = $$('.primary-navigation a');
  const navObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((section) => navObserver.observe(section));

  const header = $('.site-header');
  const progress = $('.scroll-progress span');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menu = $('.primary-navigation');
  const toggle = $('.menu-toggle');
  toggle.addEventListener('click', () => { const open = menu.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', open); });
  navLinks.forEach((link) => link.addEventListener('click', () => { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }));

  /* ---------- 이메일 복사 ---------- */
  const toast = $('[data-toast]');
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };
  $$('[data-copy-email]').forEach((button) => button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(data.contacts.email);
      showToast(`${data.contacts.email} 복사됨`);
    } catch {
      window.location.href = `mailto:${data.contacts.email}`;
    }
  }));

  /* ---------- 문의 폼 (FormSubmit) ---------- */
  const contactForm = $('#contact-form');
  contactForm.insertAdjacentHTML('beforeend', '<input type="hidden" name="_subject" value="[Portfolio] 새 문의가 도착했습니다."><input type="hidden" name="_template" value="table">');
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = $('button[type="submit"]', contactForm);
    const note = $('#form-note');
    const endpoint = data.contacts.formEndpoint.replace('formsubmit.co/', 'formsubmit.co/ajax/');
    submitButton.disabled = true;
    note.textContent = '문의 내용을 전송하고 있습니다.';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      contactForm.reset();
      note.textContent = '문의가 제출되었습니다. 감사합니다!';
    } catch {
      note.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
    } finally {
      submitButton.disabled = false;
    }
  });

  $('#year').textContent = new Date().getFullYear();
})();
