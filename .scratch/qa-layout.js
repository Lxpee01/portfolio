(() => {
  const q = (s) => document.querySelector(s);
  const qa = (s) => Array.from(document.querySelectorAll(s));
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  };
  const cols = (selector) => {
    const el = q(selector);
    if (!el) return null;
    return getComputedStyle(el).gridTemplateColumns;
  };
  return {
    viewport: { w: innerWidth, h: innerHeight, scrollW: document.documentElement.scrollWidth },
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    bodyFont: getComputedStyle(document.body).fontFamily,
    heroTitleFont: getComputedStyle(q('.section__title')).fontFamily,
    navFont: getComputedStyle(q('.nav__link')).fontFamily,
    hero: rect(q('.hero')),
    heroContent: rect(q('.hero__content')),
    heroTerminal: rect(q('.hero__terminal')),
    topbar: rect(q('.topbar')),
    nav: rect(q('.nav')),
    sections: qa('section').map((s) => ({ id: s.id, cls: s.className, ...rect(s) })),
    statsCols: cols('.stats__grid'),
    expCols: cols('.exp-grid'),
    projectCols: cols('.project-grid'),
    certCols: cols('.cert-grid'),
    skillsCols: cols('.skills'),
    contactCols: cols('.contact'),
    cards: qa('.exp-card, .project-card, .cert-card, .skill-cat').map((c) => ({ cls: c.className, ...rect(c) })),
    tinyText: qa('*').filter((el) => {
      const t = el.textContent && el.textContent.trim();
      if (!t || el.children.length) return false;
      return parseFloat(getComputedStyle(el).fontSize) < 11;
    }).slice(0, 15).map((el) => ({ tag: el.tagName, cls: el.className, size: getComputedStyle(el).fontSize, text: el.textContent.trim().slice(0, 40) })),
  };
})()
