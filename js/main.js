{
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- The pile: drag, tap the button or use the arrow keys ---------- */
  const pile = $('pile'), burst = document.querySelector('.burst');
  const photos = [...document.querySelectorAll('#frames img')].slice(0, 6);
  const tilt = [-3, 5, -8, 9, -5, 3];

  pile.replaceChildren(...photos.map(img => {
    const fig = document.createElement('figure');
    const copy = img.cloneNode(), cap = document.createElement('figcaption');
    fig.className = 'print';
    copy.loading = 'eager';
    copy.draggable = false;
    cap.textContent = img.dataset.caption;
    fig.append(copy, cap);
    return fig;
  }));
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

  const flick = (dx = 1, dy = -.25) => {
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
      burst.classList.remove('pop');
      burst.getBoundingClientRect();
      burst.classList.add('pop');
    }
    $('said').textContent = prints[0].querySelector('img').alt;
  };

  let drag = null;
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

  /* ---------- Contact sheet and the message that writes itself ---------- */
  const form = $('form');
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const write = () => {
    const pack = form.elements.pack.value, what = $('what').value.trim(), when = $('when').value.trim();
    const loved = [...document.querySelectorAll('.frame[aria-pressed=true]')].map(b => b.dataset.n);
    const out = ['Hi Dhruv! ' + (pack ? `I’d love to book ${pack}.` : 'I’d love to book a shoot. Can you help me choose a package?')];
    const extras = [...form.querySelectorAll('[name=extra]:checked')].map(x => x.value);
    if (extras.length) out.push(`Please add: ${list(extras)}.`);
    $('says').hidden = !$('extra-poster').checked;
    const poster = $('poster').value.trim();
    if (poster && $('extra-poster').checked) out.push(`For the poster: ${poster}.`);
    if (what) out.push(`The occasion: ${what}.`);
    if (when) out.push(`When: ${when}.`);
    if (loved.length) out.push(`I circled ${loved.length > 1 ? 'photos' : 'photo'} ${list(loved)} on your site.`);
    const text = out.join(' ');
    $('msg').textContent = text;
    $('mail').href = 'mailto:' + $('mail').textContent + '?subject=' + encodeURIComponent('Booking a shoot') + '&body=' + encodeURIComponent(text);
  };
  $('frames').addEventListener('click', e => {
    const b = e.target.closest('.frame');
    if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    write();
  });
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
