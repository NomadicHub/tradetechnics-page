// Trade Technics - small bits of interactivity, no dependencies.

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Gallery "Load More"
document.querySelectorAll('[data-load-more]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const gallery = document.getElementById(btn.dataset.loadMore);
    const next = [...gallery.querySelectorAll('.hidden')].slice(0, 10);
    next.forEach((el) => el.classList.remove('hidden'));
    if (!gallery.querySelector('.hidden')) btn.parentElement.remove();
  });
});

// Lightbox for gallery images
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  let items = [];
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const img = items[index].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
  };
  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery').forEach((gallery) => {
    gallery.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      items = [...gallery.querySelectorAll('button:not(.hidden)')];
      show(items.indexOf(btn));
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lb-close').focus();
    });
  });

  lightbox.querySelector('.lb-close').addEventListener('click', close);
  lightbox.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

// "Rate Our Service" form: a static site has no server, so this opens
// the visitor's email app with the review filled in.
const rateForm = document.getElementById('rate-form');
if (rateForm) {
  rateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(rateForm);
    const name = `${d.get('first') || ''} ${d.get('last') || ''}`.trim();
    const body = [
      `Name: ${name}`,
      `Email: ${d.get('email') || ''}`,
      `Phone: ${d.get('phone') || ''}`,
      '',
      `Review: ${d.get('review') || ''}`,
      '',
      `Would recommend us: ${d.get('recommend')}`,
      '',
      `Anything else: ${d.get('extra') || ''}`,
    ].join('\n');
    const subject = `Service review${name ? ' from ' + name : ''}`;
    window.location.href =
      `mailto:infinitepack@mweb.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    rateForm.querySelector('.thanks').classList.add('show');
  });
}
