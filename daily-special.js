(() => {
  const table = 'daily_specials';
  const dayFormat = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit'});
  const today = () => dayFormat.format(new Date());
  async function client() {
    const db = await window.rrSupabaseReady;
    if (!db) throw new Error('Supabase is unavailable.');
    return db;
  }
  async function read(day) {
    const db = await client();
    const {data,error} = await db.from(table).select('service_day,sku,note').eq('service_day',day).maybeSingle();
    if (error) throw error;
    return data;
  }

  const editor = document.getElementById('specialEditor');
  if (editor) {
    const sku = editor.elements.sku, note = editor.elements.note;
    const publish = editor.querySelector('[type=submit]'), remove = editor.querySelector('[data-remove]');
    const status = editor.querySelector('[role=status]');
    let busy = false;
    async function edit(action) {
      if (busy) return;
      busy = true;
      publish.disabled = remove.disabled = true;
      try {
        const db = await client();
        const day = today();
        if (action === 'load') {
          const {data,error} = await db.from('menu_item_availability').select('sku,item_name,is_available').order('sku');
          if (error) throw error;
          sku.replaceChildren(...data.map(item => new Option(item.item_name + (item.is_available ? '' : ' · Out of stock'), item.sku)));
          const saved = await read(day);
          if (saved) sku.value = saved.sku;
          note.value = saved?.note || '';
          remove.hidden = !saved;
          status.textContent = saved ? 'Published for today.' : 'No special posted today.';
        } else if (action === 'publish') {
          const {error} = await db.from(table).upsert({service_day:day,sku:Number(sku.value),note:note.value.trim()},{onConflict:'service_day'});
          if (error) throw error;
          remove.hidden = false;
          status.textContent = 'Published until midnight, Hyderabad time.';
        } else {
          const {error} = await db.from(table).delete().eq('service_day',day);
          if (error) throw error;
          remove.hidden = true;
          note.value = '';
          status.textContent = 'Post removed.';
        }
      } catch (error) {
        status.textContent = 'Could not ' + action + ' the special. ' + error.message;
      } finally {
        busy = false;
        publish.disabled = !sku.value;
        remove.disabled = false;
      }
    }
    editor.addEventListener('special-open', () => edit('load'));
    editor.addEventListener('submit', event => { event.preventDefault(); edit('publish'); });
    remove.addEventListener('click', () => edit('remove'));
  }

  const box = document.getElementById('dailySpecial');
  if (!box) return;
  const select = box.querySelector('select'), add = box.querySelector('button');
  let post = null, card = null, fetching = false;
  const te = () => document.documentElement.lang === 'te';
  function render() {
    const prior = card;
    card = post?.service_day === today() ? document.querySelectorAll('#menu .menu-grid .dish')[post.sku - 1] : null;
    if (!card) { box.hidden = true; return; }
    box.hidden = false;
    const photo = card.querySelector('.dish-img img');
    box.querySelector('img').src = photo.src;
    box.querySelector('h3').textContent = card.querySelector('h3').textContent;
    box.querySelector('[data-label]').textContent = te() ? 'నేటి స్పెషల్' : 'Today’s special';
    box.querySelector('p').textContent = post.note;
    const original = card.querySelector('.portion-select');
    const selected = prior === card ? select.selectedIndex : -1;
    select.replaceChildren(...Array.from(original?.options || [], option => new Option(option.text,option.value)));
    select.hidden = !original;
    if (original) select.selectedIndex = selected >= 0 ? selected : original.selectedIndex;
    select.setAttribute('aria-label',te() ? 'పోర్షన్ ఎంచుకోండి' : 'Choose portion');
    box.querySelector('[data-price]').textContent = original ? '' : card.querySelector('.price').textContent;
    const stock = window.rrMenuAvailability?.get(post.sku);
    add.disabled = !stock?.available;
    select.disabled = add.disabled;
    add.textContent = !stock ? (te() ? 'స్టాక్ వివరాలు అందుబాటులో లేవు' : 'Stock unavailable') : stock.available ? (te() ? 'ఆర్డర్‌కు జోడించండి' : 'Add to order') : (te() ? 'స్టాక్ లేదు' : 'Out of stock');
    if (card !== prior) box.querySelector('[role=status]').textContent = '';
  }
  async function refresh() {
    render();
    if (fetching) return;
    fetching = true;
    try { post = await read(today()); render(); } catch { /* Keep the last current-day post while offline. */ }
    finally { fetching = false; }
  }
  add.addEventListener('click', () => {
    if (!card || post?.service_day !== today() || !window.rrMenuAvailability?.get(post.sku)?.available) { render(); return; }
    const original = card.querySelector('.portion-select');
    if (original && original.selectedIndex !== select.selectedIndex) {
      original.selectedIndex = select.selectedIndex;
      original.dispatchEvent(new Event('change',{bubbles:true}));
    }
    card.querySelector('[data-step="1"]').click();
    box.querySelector('[role=status]').textContent = (te() ? 'ఆర్డర్‌లో పరిమాణం: ' : 'Quantity in order: ') + card.querySelector('.qty-value').textContent;
  });
  window.rrMenuAvailability?.subscribe(render);
  document.getElementById('languageToggle')?.addEventListener('click', () => setTimeout(render,0));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  setInterval(() => { if (!document.hidden) refresh(); },30000);
  refresh();
})();
