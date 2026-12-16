(() => {
  const box = document.getElementById('chefSpecial');
  if (!box) return;
  const name = document.getElementById('chefSpecialName');
  const description = document.getElementById('chefSpecialDescription');
  const image = document.getElementById('chefSpecialImage');
  const price = document.getElementById('chefSpecialPrice');
  const add = document.getElementById('chefSpecialAdd');
  const dots = document.getElementById('chefSpecialDots');
  const status = document.getElementById('chefSpecialStatus');
  const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' });
  const day = () => dateFormat.format(new Date());
  const telugu = () => document.documentElement.lang === 'te';
  const cards = Array.from(document.querySelectorAll('#menu .menu-grid .dish')).filter(card => card.querySelector('.dish-img img'));
  let currentDay = '';
  let featured = [];
  let active = 0;

  function available(card) {
    const sku = cards.indexOf(card) + 1;
    return !card.classList.contains('is-out-of-stock') && window.rrMenuAvailability?.get(sku)?.available !== false;
  }

  function show(index) {
    if (!featured.length) { box.hidden = true; return; }
    active = (index + featured.length) % featured.length;
    const card = featured[active];
    const photo = card.querySelector('.dish-img img');
    name.textContent = card.querySelector('.dish-title h3').textContent;
    description.textContent = card.querySelector('.dish-copy p')?.textContent || '';
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt || name.textContent;
    price.textContent = card.querySelector('.price')?.textContent || '';
    add.textContent = telugu() ? 'ఆర్డర్‌కు జోడించండి +' : 'Add to order +';
    add.disabled = !available(card);
    dots.replaceChildren(...featured.map((dish, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', dish.querySelector('.dish-title h3').textContent);
      dot.setAttribute('aria-current', String(i === active));
      dot.addEventListener('click', () => show(i));
      return dot;
    }));
    status.textContent = '';
    box.hidden = false;
  }

  function refresh() {
    const date = day();
    const choices = cards.slice(0, 10);
    if (!choices.length) { box.hidden = true; return; }
    const dateNumber = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
    const next = [];
    for (let offset = 0; offset < choices.length && next.length < 3; offset += 1) {
      const card = choices[(dateNumber + offset) % choices.length];
      if (available(card)) next.push(card);
    }
    const changed = date !== currentDay || next.length !== featured.length || next.some((card, i) => card !== featured[i]);
    featured = next;
    currentDay = date;
    if (changed) active = 0;
    show(active);
  }

  add.addEventListener('click', () => {
    const card = featured[active];
    if (!card || !available(card)) { refresh(); return; }
    card.querySelector('.qty-button[data-step="1"]')?.click();
    status.textContent = telugu() ? 'ఆర్డర్‌కు జోడించాం' : 'Added to your order';
  });
  window.rrMenuAvailability?.subscribe(refresh);
  document.getElementById('languageToggle')?.addEventListener('click', () => setTimeout(refresh, 0));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  setInterval(() => {
    if (document.hidden) return;
    if (day() !== currentDay) refresh();
    else if (featured.length > 1) show(active + 1);
  }, 4000);
  refresh();
})();
