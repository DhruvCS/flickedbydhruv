{
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- The pile: drag, tap the button or use the arrow keys ---------- */
  const pile = $('pile'), burst = document.querySelector('.burst');
  const tilt = [-3, 5, -6, 7, -4, 3, -7, 6];

  let prints = [...pile.children];   // prints[0] is on top

  const place = (el, x, y, r) => {
    el.style.setProperty('--x', x + 'px');
    el.style.setProperty('--y', y + 'px');
    el.style.setProperty('--r', r + 'deg');
  };
  const settle = () => prints.forEach((el, i) => {
    el.style.zIndex = prints.length - i;
    el.setAttribute('aria-hidden', i > 0);
    place(el, i * 5, i * 2, tilt[[...pile.children].indexOf(el) % tilt.length]);
  });
  settle();

  const flick = (dx = 1, dy = -.25, auto = false) => {
    const top = prints.shift();
    prints.push(top);
    const land = () => { top.classList.remove('gone'); settle(); };
    top.classList.add('gone');
    // The next print is ready at once, so quick flicks never have to wait.
    prints.slice(0, -1).forEach((el, i) => { el.style.zIndex = prints.length - i; el.setAttribute('aria-hidden', i > 0); });
    if (calm.matches) land();
    else {
      top.style.zIndex = 20;
      const far = pile.offsetWidth * 1.25;
      place(top, Math.sign(dx) * far, dy * far, Math.sign(dx) * 32);
      setTimeout(land, 380);
      if (!auto) {
        burst.classList.remove('pop');
        burst.getBoundingClientRect();
        burst.classList.add('pop');
      }
    }
    if (!auto) $('said').textContent = prints[0].querySelector('img').alt;
    wait();
  };

  /* Flicks by itself every 5 seconds. It holds still while someone is using the pile,
     when the pile is off screen, and for people who ask for reduced motion. */
  const stage = pile.parentElement;
  let timer, side = 1, seen = true, drag = null;
  const wait = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const busy = drag || !seen || document.hidden || calm.matches || stage.matches(':hover') || stage.querySelector(':focus-visible');
      if (busy) return wait();
      side = -side;
      flick(side, -.12, true);
    }, 5000);
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .4 }).observe(pile);
  wait();

  pile.addEventListener('pointerdown', e => {
    if (e.button) return;
    drag = { el: prints[0], x: e.clientX, y: e.clientY, t: e.timeStamp };
    pile.setPointerCapture(e.pointerId);
    drag.el.classList.add('held');
  });
  pile.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    place(drag.el, dx, (e.clientY - drag.y) * .6, dx / 14);
  });
  const drop = e => {
    if (!drag) return;
    const { el, x, y, t } = drag, dx = e.clientX - x, dy = e.clientY - y;
    const speed = Math.abs(dx) / Math.max(1, e.timeStamp - t);
    drag = null;
    el.classList.remove('held');
    const tapped = Math.hypot(dx, dy) < 6;
    if (e.type === 'pointerup' && (tapped || Math.abs(dx) > 80 || (speed > .4 && Math.abs(dx) > 20)))
      flick(dx || 1, Math.max(-.6, Math.min(.6, dy / (Math.abs(dx) || 1))));
    else settle();
  };
  pile.addEventListener('pointerup', drop);
  pile.addEventListener('pointercancel', drop);
  pile.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); flick(e.key === 'ArrowRight' ? 1 : -1); }
  });
  $('next').addEventListener('click', () => flick());

  /* ---------- The message that writes itself ---------- */
  const form = $('form');
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const write = () => {
    const pack = form.elements.pack.value, what = $('what').value.trim(), when = $('when').value.trim();
    const out = ['Hi Dhruv! ' + (pack ? `I’d love to book ${pack}.` : 'I’d love to book a shoot. Can you help me choose a package?')];
    const extras = [...form.querySelectorAll('[name=extra]:checked')].map(x => x.value);
    if (extras.length) out.push(`Please add: ${list(extras)}.`);
    $('says').hidden = !$('extra-poster').checked;
    const poster = $('poster').value.trim();
    if (poster && $('extra-poster').checked) out.push(`For the poster: ${poster}.`);
    if (what) out.push(`The occasion: ${what}.`);
    if (when) out.push(`When: ${when}.`);
    const text = out.join(' ');
    $('msg').textContent = text;
    $('mail').href = 'mailto:' + $('mail').textContent + '?subject=' + encodeURIComponent('Booking a shoot') + '&body=' + encodeURIComponent(text);
  };
  document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', () => {
    $('pack-' + a.dataset.pick).checked = true;
    write();
  }));
  form.addEventListener('input', write);
  form.addEventListener('submit', e => e.preventDefault());
  $('send').addEventListener('click', () => {
    const fail = () => { $('hint').textContent = 'Couldn’t copy it here. Select the message above and copy it by hand.'; };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText($('msg').textContent)
      .then(() => { $('hint').textContent = 'Copied! Paste it in a DM to @flickedbydhruv.'; }, fail);
  });
  write();
}
