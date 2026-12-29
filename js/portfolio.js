{
  const $ = id => document.getElementById(id);
  const items = [...document.querySelectorAll('#wall li')];
  const chips = [...document.querySelectorAll('[data-show]')];
  const viewer = $('viewer'), big = $('big');
  let shown = items, at = 0;

  for (const li of items) {
    const img = li.querySelector('img');
    li.style.setProperty('--a', img.getAttribute('width') / img.getAttribute('height'));
  }

  /* Filters. portfolio.html#cars opens straight on the cars. */
  const show = kind => {
    if (!chips.some(c => c.dataset.show === kind)) kind = 'all';
    chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.show === kind));
    items.forEach(li => { li.hidden = kind !== 'all' && !li.dataset.kind.split(' ').includes(kind); });
    shown = items.filter(li => !li.hidden);
  };
  const fromHash = () => { if (location.hash !== '#main') show(location.hash.slice(1)); };
  chips.forEach(c => c.addEventListener('click', () => {
    show(c.dataset.show);
    history.replaceState(null, '', '#' + c.dataset.show);
  }));
  addEventListener('hashchange', fromHash);
  fromHash();

  /* Full-size viewer */
  const go = (n, dir) => {
    at = (n + shown.length) % shown.length;
    const img = shown[at].querySelector('img');
    big.src = img.src;                 // the small copy shows at once
    const full = new Image();          // the big one takes over when it has loaded
    full.onload = () => { if (shown[at].querySelector('img') === img) big.src = full.src; };
    full.src = img.dataset.full;
    big.alt = img.alt;
    big.style.setProperty('--dir', dir);
    big.classList.remove('in');
    big.getBoundingClientRect();
    big.classList.add('in');
  };
  $('wall').addEventListener('click', e => {
    const li = e.target.closest('li');
    if (!li) return;
    viewer.showModal();
    go(shown.indexOf(li), 1);
  });
  $('prev').addEventListener('click', () => go(at - 1, -1));
  $('fwd').addEventListener('click', () => go(at + 1, 1));
  $('shut').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(at + 1, 1);
    if (e.key === 'ArrowLeft') go(at - 1, -1);
  });
  let x0 = null;
  big.draggable = false;
  big.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  big.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
}
