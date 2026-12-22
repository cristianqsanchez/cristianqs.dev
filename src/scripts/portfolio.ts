const EMAIL = 'cristianquintero316@gmail.com';
const root = document.documentElement;

function splitWords(el: Element): void {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  let index = 0;
  for (const node of nodes) {
    const parts = (node.nodeValue ?? '').split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        continue;
      }
      const span = document.createElement('span');
      span.className = 'w';
      span.style.setProperty('--i', String(index++));
      span.textContent = part;
      fragment.appendChild(span);
    }
    node.parentNode?.replaceChild(fragment, node);
  }
}

function initReveals(): void {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  root.classList.add('js');

  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    splitWords(el);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll('.split, .fade').forEach((el) => observer.observe(el));
}

async function copyEmail(): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(EMAIL);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = EMAIL;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((button) => {
    let timer: number | undefined;
    button.addEventListener('click', async () => {
      const status = button.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
      const ok = await copyEmail();
      if (!status) return;
      status.textContent = ok ? (status.dataset.copied ?? '') : (status.dataset.copyFailed ?? '');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        status.textContent = '';
      }, 1800);
    });
  });
}

function initTopbar(): void {
  const topbar = document.getElementById('topbar');
  if (!topbar) return;
  const update = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

initReveals();
initCopyButtons();
initTopbar();
