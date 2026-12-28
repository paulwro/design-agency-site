/**
 * Path routing, no dependency.
 *
 * Real URLs (/studio, /work/swept) instead of hashes, so every page can be
 * crawled, linked and shared on its own. Internal links are plain <a href="/studio">
 * elements; installRouter() turns a normal click into a history push, and
 * modified clicks (new tab, etc.) behave like any link.
 */
export const ROUTE_EVENT = 'pw:route';

/** Current path without a trailing slash ('/' stays '/'). */
export function currentPath() {
  const p = window.location.pathname.replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

export function navigate(path, { replace = false } = {}) {
  const { pathname, search, hash } = window.location;
  if (path === pathname + search && !hash) return;
  // Pressing a link to the section you are already at scrolls back to it
  // without stacking a second history entry.
  if (path !== pathname + search + hash) {
    window.history[replace ? 'replaceState' : 'pushState'](null, '', path);
  }
  window.dispatchEvent(new Event(ROUTE_EVENT));
}

/**
 * Links to a section (/engagements#brand-team). Scrolls to the element named in
 * the address and moves keyboard focus there; `scroll-margin-top` on the section
 * keeps it clear of the navbar. Returns false when there is nothing to go to.
 */
export function scrollToHash({ smooth = false } = {}) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const el = id && !id.startsWith('/') ? document.getElementById(id) : null;
  if (!el) return false;
  // Measured from the layout, not the screen: a section that has not risen into
  // place yet is still drawn 28px low, and scrollIntoView would aim at that.
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  top -= parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  return true;
}

/** Old #/studio style links: rewrite to the real path before the app reads it. */
export function upgradeLegacyHash() {
  const { hash } = window.location;
  if (hash.startsWith('#/')) window.history.replaceState(null, '', hash.slice(1));
}

/** One document-level listener handles every internal link. Returns a cleanup. */
export function installRouter() {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!href.startsWith('/') || href.startsWith('//')) return;
    e.preventDefault();
    navigate(href);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
