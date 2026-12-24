/* Oshini Gunarathna portfolio — visual enhancements only.
   All project case-study information is loaded without edits from project-data.js. */
(function () {
  'use strict';

  document.documentElement.classList.add('has-js');

  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const year = document.getElementById('year');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (year) year.textContent = String(new Date().getFullYear());

  function closeMobileMenu() {
    navLinks?.classList.remove('open');
    menuToggle?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobileMenu();
    });
    document.addEventListener('click', e => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) closeMobileMenu();
    });
  }

  let scrollPending = false;
  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? `${Math.min(100, Math.max(0, window.scrollY / max * 100))}%` : '0%';
    header?.classList.toggle('scrolled', window.scrollY > 30);
    scrollPending = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      scrollPending = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  const revealElements = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -35px 0px' });
    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* Data-themed ambient point field. Abstract decoration, not a dataset. */
  const hero = document.getElementById('home');
  if (hero && HTMLCanvasElement.prototype.getContext) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, hero.firstChild);
    const ctx = canvas.getContext('2d', { alpha: true });
    if (ctx) {
      let width = 0, height = 0, particles = [], running = true, frameRequest = null;
      let lastFrame = 0;
      let pixelRatio = 1;
      let currentSeed = 41;
      const rand = () => {
        currentSeed = (currentSeed * 1664525 + 1013904223) >>> 0;
        return currentSeed / 4294967296;
      };
      function resizeCanvas() {
        const rect = hero.getBoundingClientRect();
        width = Math.max(320, rect.width);
        height = Math.max(400, rect.height);
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        currentSeed = 41;
        const count = Math.min(65, Math.max(23, Math.round(width / 21)));
        particles = Array.from({ length: count }, () => ({
          x: rand() * width,
          y: rand() * height,
          radius: rand() * 1.25 + 0.35,
          speedX: (rand() - .5) * .11,
          speedY: (rand() - .5) * .13,
          opacity: rand() * .43 + .16
        }));
        drawFrame(false);
      }
      function drawFrame(move) {
        ctx.clearRect(0, 0, width, height);
        const connected = width > 740 ? 110 : 74;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (move) {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
          }
          const mostlyRight = p.x > width * .42;
          ctx.beginPath();
          ctx.fillStyle = mostlyRight ? `rgba(162,183,255,${p.opacity})` : `rgba(124,223,220,${p.opacity * .42})`;
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          if (!mostlyRight) continue;
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            if (q.x < width * .42) continue;
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < connected * connected) {
              const a = .085 * (1 - Math.sqrt(dist2) / connected);
              ctx.strokeStyle = `rgba(154,191,244,${a})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            }
          }
        }
      }
      function frame(time) {
        if (!running) { frameRequest = null; return; }
        if (time - lastFrame > 32) {
          drawFrame(true);
          lastFrame = time;
        }
        frameRequest = requestAnimationFrame(frame);
      }
      function updateAnimation() {
        running = !prefersReducedMotion.matches && !document.hidden;
        if (!running) {
          if (frameRequest !== null) cancelAnimationFrame(frameRequest);
          frameRequest = null;
          drawFrame(false);
        } else if (frameRequest === null) {
          frameRequest = requestAnimationFrame(frame);
        }
      }
      const observer = 'ResizeObserver' in window ? new ResizeObserver(resizeCanvas) : null;
      observer?.observe(hero);
      if (!observer) window.addEventListener('resize', resizeCanvas, { passive: true });
      document.addEventListener('visibilitychange', updateAnimation);
      if (prefersReducedMotion.addEventListener) prefersReducedMotion.addEventListener('change', updateAnimation);
      resizeCanvas();
      updateAnimation();
    }
  }

  /* Projects retain exact content from the supplied script.js. */
  const dialog = document.getElementById('project-dialog');
  const dialogContent = document.getElementById('dialog-content');
  const dialogClose = document.getElementById('dialog-close');
  let lastOpener = null;
  const esc = input => String(input).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const projectNumbers = { retail: '01', nlp: '02', verse: '03', skill: '04' };

  function renderProject(p, key) {
    const sections = p.sections.map(([title, value]) => `
      <section class="dialog-section">
        <h3>${esc(title)}</h3>
        ${Array.isArray(value)
          ? `<ul>${value.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`
          : `<p>${esc(value)}</p>`}
      </section>
    `).join('');
    return `
      <p class="dialog-kicker">${esc(projectNumbers[key])} / ${esc(p.category)}</p>
      <h2>${esc(p.title)}</h2>
      <p class="dialog-lead">${esc(p.lead)}</p>
      <div class="dialog-img-wrap"><img class="dialog-img" src="${esc(p.image)}" alt="Project evidence screenshot" loading="eager"></div>
      <div class="dialog-stats">${p.stats.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${sections}
      ${p.extraImage ? `<div class="dialog-img-wrap"><img class="dialog-img" src="${esc(p.extraImage)}" alt="Second project evidence screenshot" loading="lazy"></div>` : ''}
      ${p.note ? `<p class="dialog-note">${esc(p.note)}</p>` : ''}
      ${p.link ? `<a class="dialog-link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${esc(p.linkLabel)}</a>` : ''}
    `;
  }

  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.project;
      if (typeof projectData === 'undefined' || !projectData[key] || !dialog || !dialogContent) return;
      lastOpener = button;
      dialogContent.innerHTML = renderProject(projectData[key], key);
      dialog.scrollTop = 0;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
        document.body.classList.add('dialog-open');
        dialogClose?.focus({ preventScroll: true });
      }
    });
  });
  function dismissDialog() { if (dialog?.open) dialog.close(); }
  dialogClose?.addEventListener('click', dismissDialog);
  dialog?.addEventListener('click', e => {
    if (e.target === dialog) dismissDialog();
  });
  dialog?.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    lastOpener?.focus({ preventScroll: true });
  });

  /* Highlight custom pointer position inside cards without changing layout. */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !prefersReducedMotion.matches) {
    document.querySelectorAll('.project-card,.skill-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--x', `${((e.clientX - r.left) / r.width * 100).toFixed(2)}%`);
        card.style.setProperty('--y', `${((e.clientY - r.top) / r.height * 100).toFixed(2)}%`);
      }, { passive: true });
    });
  }
})();
