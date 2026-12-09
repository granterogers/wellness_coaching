// Visitor stats (requirement 2.15): sent to Umami, which uses no cookies and stores no IP addresses.
// What's sent: which link or button was clicked (its label, never anything typed), which sections were seen and
// for how long. Umami adds the page, country and city, device, browser, language and where the visitor came from.
// Does nothing unless the Umami script is on the page (analyticsId in site.json).
type Data = Record<string, string | number>;
const send = (name: string, data?: Data) => {
  try { (window as unknown as { umami?: { track: (n: string, d?: Data) => void } }).umami?.track(name.slice(0, 50), data); } catch { /* stats never break the page */ }
};
const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim().slice(0, 40);
const sectionOf = (el: Element) => {
  const s = el.closest('section, header, footer');
  return clean(s?.id || s?.getAttribute('aria-labelledby')?.replace(/^h-/, '') || s?.tagName.toLowerCase() || 'page');
};

if (document.querySelector('script[data-website-id]')) {
  // Clicks on links, buttons and FAQ questions
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('a, button, summary');
    if (!el) return;
    const label = clean(el.dataset.track || el.textContent || el.getAttribute('aria-label'));
    const data: Data = { section: sectionOf(el) };
    if (el instanceof HTMLAnchorElement) {
      const u = new URL(el.href, location.href);
      data.to = u.host === location.host ? u.pathname + u.hash : u.host; // never the prefilled WhatsApp text
    }
    send(`click: ${label || 'unnamed'}`, data);
  }, { capture: true });

  // Sections: "seen" once a section has been on screen for 2 s, then the time spent on it when the visitor leaves
  const sections = [...document.querySelectorAll<HTMLElement>('main section')];
  const name = (s: HTMLElement, i: number) => clean(s.id || s.getAttribute('aria-labelledby')?.replace(/^h-/, '') || `section-${i + 1}`);
  const state = sections.map(() => ({ on: false, since: 0, ms: 0, sent: 0, seen: false }));
  const tick = (i: number, now = performance.now()) => {
    const st = state[i];
    if (st.on) { st.ms += now - st.since; st.since = now; }
    if (!st.seen && st.ms >= 2000) { st.seen = true; send(`seen: ${name(sections[i], i)}`); }
  };
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    const i = sections.indexOf(en.target as HTMLElement), st = state[i], now = performance.now();
    tick(i, now);
    // "On screen" = it fills at least half the screen, or at least half of it is visible
    const h = en.intersectionRect.height;
    st.on = en.isIntersecting && (h >= innerHeight * 0.5 || h >= en.boundingClientRect.height * 0.5) && !document.hidden;
    st.since = now;
  }), { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
  sections.forEach((s) => io.observe(s));
  setInterval(() => sections.forEach((_, i) => tick(i)), 1000);
  const flush = () => sections.forEach((s, i) => {
    tick(i);
    const st = state[i], secs = Math.round((st.ms - st.sent) / 1000);
    if (secs >= 2) { send(`time: ${name(s, i)}`, { seconds: secs }); st.sent = st.ms; }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { flush(); state.forEach((st) => { st.on = false; }); }
    else io.takeRecords(); // the observer re-reports as soon as it next runs
  });
  addEventListener('pagehide', flush);
}

export const track = send;
