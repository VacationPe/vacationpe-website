// Shared navigation only. Existing application scripts remain independent.
(() => {
  const nav = document.querySelector('.vp-nav');
  if (!nav) return;
  const toggle = nav.querySelector('.vp-menu-toggle');
  const menu = nav.querySelector('.vp-menu');
  const blogToggle = nav.querySelector('.vp-blog-toggle');
  const blogMenu = nav.querySelector('.vp-blog-menu');
  const closeBlog = () => { blogToggle.setAttribute('aria-expanded', 'false'); blogMenu.hidden = true; };
  const closeNav = () => { menu.classList.remove('vp-open'); toggle.setAttribute('aria-expanded','false'); closeBlog(); };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('vp-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) closeBlog();
  });
  blogToggle.addEventListener('click', () => {
    const open = blogMenu.hidden;
    blogMenu.hidden = !open;
    blogToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) closeNav();
    else if (!e.target.closest('.vp-blog')) closeBlog();
  });
  nav.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!blogMenu.hidden) { closeBlog(); blogToggle.focus(); }
    else if (menu.classList.contains('vp-open')) { closeNav(); toggle.focus(); }
  });
  window.matchMedia('(max-width:1050px)').addEventListener('change', closeNav);
})();
