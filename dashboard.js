(() => {
  const KEY = 'ruchi-raagam-orders-v1';
  const REVIEWS_KEY = 'ruchi-raagam-reviews-v1';
  const labels = { new: 'New', accepted: 'Accepted', preparing: 'Preparing', ready: 'Ready', out_for_delivery: 'Out for delivery', picked_up: 'Picked up', delivered: 'Delivered', cancelled: 'Cancelled' };
  const paymentStatusLabels = { unpaid: 'Payment pending', paid: 'Payment accepted', failed: 'Cancelled / failed', refunded: 'Refunded' };
  const terminal = new Set(['delivered', 'picked_up', 'cancelled']);
  const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value || 0));
  let orderSoundEnabled = true;
  try { orderSoundEnabled = localStorage.getItem('ruchi-raagam-order-sound') !== 'off'; } catch { /* Sound remains enabled for this session. */ }
  let notificationAudio;
  const unlockNotificationAudio = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      notificationAudio ||= new AudioContextClass();
      if (notificationAudio.state === 'suspended') notificationAudio.resume().catch(() => {});
    } catch { /* Browser audio is optional. */ }
  };
  document.addEventListener('pointerdown', unlockNotificationAudio, { once: true, passive: true });
  document.addEventListener('keydown', unlockNotificationAudio, { once: true });
  const playNewOrderSound = () => {
    if (!orderSoundEnabled) return;
    unlockNotificationAudio();
    if (!notificationAudio) return;
    const play = () => {
      const now = notificationAudio.currentTime;
      [659.25, 783.99, 1046.5].forEach((frequency, index) => {
        const start = now + index * 0.13;
        const oscillator = notificationAudio.createOscillator();
        const volume = notificationAudio.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, start);
        volume.gain.setValueAtTime(0.0001, start);
        volume.gain.exponentialRampToValueAtTime(0.09, start + 0.025);
        volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
        oscillator.connect(volume);
        volume.connect(notificationAudio.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.5);
      });
    };
    if (notificationAudio.state === 'running') play();
    else notificationAudio.resume().then(play).catch(() => {});
  };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const customerOrderAlias = name => {
    const slug = String(name || 'customer').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 32);
    return `${slug || 'customer'}@gmail.com`;
  };
  const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  let statementFrequency = 'daily';
  let statementDate = dateKey(new Date());
  let statementMonth = statementDate.slice(0, 7);
  let statementYear = String(new Date().getFullYear());
  const getStatementSelection = () => ({
    value: statementFrequency === 'daily' ? statementDate : statementFrequency === 'monthly' ? statementMonth : statementYear,
    title: statementFrequency === 'daily' ? new Date(`${statementDate}T00:00:00`).toLocaleDateString('en-IN', { dateStyle: 'long' }) : statementFrequency === 'monthly' ? new Date(`${statementMonth}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : statementYear
  });
  const getStatementOrders = () => load().filter(order => {
    const created = new Date(order.createdAt || order.created_at || '');
    if (Number.isNaN(created.getTime())) return false;
    return statementFrequency === 'daily' ? dateKey(created) === statementDate : statementFrequency === 'monthly' ? dateKey(created).slice(0, 7) === statementMonth : String(created.getFullYear()) === statementYear;
  });
  function statementOrderDetails(order) {
    const customer = order.customer || {};
    const timestamp = value => {
      const date = new Date(value || '');
      return Number.isNaN(date.getTime()) ? 'Not recorded' : date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    };
    const methods = { cod: 'Cash on delivery', upi: 'UPI', phonepe: 'PhonePe', internetbanking: 'Internet Banking', razorpay: 'Online payment' };
    const items = (order.items || []).map(item => {
      const portion = item.portion ? ` (${item.portion})` : '';
      return `${item.quantity} × ${item.name || 'Item'}${portion} · ${money(item.price)} each · ${money(item.price * item.quantity)}`;
    });
    const pickup = order.fulfillment === 'pickup';
    const deliveredAt = order.deliveredAt || order.delivered_at || (order.status === 'delivered' ? order.updatedAt || order.updated_at : '');
    const fields = [
      ['Order placed', timestamp(order.createdAt || order.created_at)],
      ['Customer', [customer.name, customer.phone].filter(Boolean).join(' · ') || 'Not recorded'],
      ['Area / address', [customer.area, customer.landmark, customer.address, customer.pincode].filter(Boolean).join(', ') || 'Not recorded'],
      ['Items', items.join('\n') || 'Not recorded'],
      ['Payment', [methods[order.payment] || order.payment || 'Not recorded', paymentStatusLabels[order.paymentStatus] || order.paymentStatus].filter(Boolean).join(' · ')],
      ['Status', [pickup ? 'Pickup' : 'Delivery', labels[order.status] || order.status].filter(Boolean).join(' · ')],
      ['Delivery partner', pickup ? 'Customer pickup' : order.deliveryPerson || 'Not recorded']
    ];
    if (!pickup && (order.status === 'delivered' || deliveredAt)) fields.push(['Delivered at', timestamp(deliveredAt)]);
    fields.push(['Order total', money(order.total)]);
    const reference = String(order.id || order.clientReference || 'Not recorded');
    const isUuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(reference);
    const displayReference = isUuid ? '#' + reference.slice(-5).toUpperCase() : reference;
    const customerLabel = String(customer.name || '').trim() || String(customer.email || '').trim();
    const heading = customerLabel ? customerLabel + ' · ' + displayReference : 'Order ' + displayReference;
    return { reference, heading, fields };
  }

  const makeStatementReport = orders => {
    const valid = orders.filter(order => order.status !== 'cancelled');
    const paymentLabels = { cod: 'Cash on delivery', phonepe: 'PhonePe', upi: 'UPI', internetbanking: 'Internet Banking', razorpay: 'Online payment' };
    const providerLabels = { paytm: 'Paytm UPI', gpay: 'Google Pay', icici: 'ICICI Netbanking', hdfc: 'HDFC Netbanking' };
    const paymentGroups = new Map(['cod', 'phonepe', 'upi', 'internetbanking'].map(key => [key, { name: paymentLabels[key], count: 0, value: 0, collected: 0, pending: 0 }]));
    const dishes = new Map();
    valid.forEach(order => {
      const method = String(order.payment || 'cod').toLowerCase();
      const provider = String(order.paymentProvider || '').toLowerCase();
      const key = method === 'razorpay' && provider ? `provider:${provider}` : method;
      const name = method === 'razorpay' ? providerLabels[provider] || paymentLabels.razorpay : paymentLabels[method] || method.replace(/[_-]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
      const group = paymentGroups.get(key) || { name, count: 0, value: 0, collected: 0, pending: 0 };
      const total = Number(order.total || 0);
      group.count += 1;
      group.value += total;
      if (order.paymentStatus === 'paid') group.collected += total;
      else if (!['failed', 'refunded'].includes(order.paymentStatus)) group.pending += total;
      paymentGroups.set(key, group);
      (order.items || []).forEach(item => {
        const itemName = item.name || 'Menu item';
        const row = dishes.get(itemName) || { name: itemName, quantity: 0, sales: 0 };
        row.quantity += Number(item.quantity || 0);
        row.sales += Number(item.price || 0) * Number(item.quantity || 0);
        dishes.set(itemName, row);
      });
    });
    return {
      details: [...orders].sort((a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at)).map(statementOrderDetails),
      totalOrders: orders.length,
      sales: valid.reduce((sum, order) => sum + Number(order.total || 0), 0),
      delivered: orders.filter(order => ['delivered', 'picked_up'].includes(order.status)).length,
      cancelled: orders.filter(order => order.status === 'cancelled').length,
      collected: valid.filter(order => order.paymentStatus === 'paid').reduce((sum, order) => sum + Number(order.total || 0), 0),
      payments: [...paymentGroups.values()].sort((a, b) => b.value - a.value || a.name.localeCompare(b.name)),
      dishes: [...dishes.values()].sort((a, b) => b.sales - a.sales).slice(0, 8)
    };
  };
  const buildStatementPdf = (selection, report) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1275;
    canvas.height = 1804;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(1.5, 1.5);
    const width = 850, height = 1202, margin = 52, right = width - margin;
    const line = '#e5ddd4', ink = '#2b241f', muted = '#786b61', green = '#175f35', orange = '#b9492c', pale = '#f6f2ec';
    context.fillStyle = '#fffdfa'; context.fillRect(0, 0, width, height);
    context.strokeStyle = '#ddc9b4'; context.lineWidth = 1.5; context.strokeRect(20, 20, width - 40, height - 40);
    context.fillStyle = orange; context.fillRect(32, 20, width - 64, 6);
    context.textAlign = 'center'; context.fillStyle = ink; context.font = 'bold 32px Georgia,serif'; context.fillText('Ruchi Raagam', width / 2, 68);
    context.fillStyle = muted; context.font = '12px Arial,sans-serif'; context.fillText('RESTAURANT SALES STATEMENT', width / 2, 92);
    const typeLabel = statementFrequency === 'daily' ? 'DAILY STATEMENT' : statementFrequency === 'monthly' ? 'MONTHLY STATEMENT' : 'YEARLY STATEMENT';
    context.fillStyle = orange; context.font = 'bold 14px Arial,sans-serif'; context.fillText(typeLabel, width / 2, 127);
    context.fillStyle = ink; context.font = 'bold 18px Arial,sans-serif'; context.fillText(selection.title, width / 2, 153);
    context.textAlign = 'left';
    context.strokeStyle = line; context.beginPath(); context.moveTo(margin, 173); context.lineTo(right, 173); context.stroke();
    const tiles = [['Total orders', String(report.totalOrders)], ['Sales (excl. cancelled)', money(report.sales)], ['Delivered / picked up', String(report.delivered)], ['Payment accepted', money(report.collected)]];
    const tileW = (width - margin * 2 - 16) / 2, tileH = 66;
    tiles.forEach(([label, value], index) => {
      const x = margin + (index % 2) * (tileW + 16), y = 190 + Math.floor(index / 2) * (tileH + 10);
      context.fillStyle = pale; context.fillRect(x, y, tileW, tileH);
      context.fillStyle = muted; context.font = '11px Arial,sans-serif'; context.fillText(label, x + 14, y + 22);
      context.fillStyle = index === 3 ? green : ink; context.font = 'bold 21px Arial,sans-serif'; context.fillText(value, x + 14, y + 50);
    });
    context.fillStyle = ink; context.font = 'bold 16px Georgia,serif'; context.fillText('Payments by method', margin, 362);
    let y = 382;
    context.fillStyle = '#eee7df'; context.fillRect(margin, y, width - margin * 2, 30);
    context.fillStyle = muted; context.font = 'bold 10px Arial,sans-serif';
    context.fillText('METHOD', margin + 10, y + 20); context.textAlign = 'right';
    context.fillText('ORDERS', 555, y + 20); context.fillText('ORDER VALUE', 680, y + 20); context.fillText('COLLECTED', right - 10, y + 20); context.textAlign = 'left';
    y += 30;
    for (const payment of report.payments) {
      context.strokeStyle = line; context.beginPath(); context.moveTo(margin, y + 29); context.lineTo(right, y + 29); context.stroke();
      context.fillStyle = ink; context.font = '12px Arial,sans-serif'; context.fillText(payment.name.slice(0, 36), margin + 10, y + 19);
      context.textAlign = 'right'; context.fillText(String(payment.count), 555, y + 19); context.fillText(money(payment.value), 680, y + 19); context.fillStyle = green; context.fillText(money(payment.collected), right - 10, y + 19); context.textAlign = 'left';
      y += 30;
    }
    y += 22;
    context.fillStyle = ink; context.font = 'bold 16px Georgia,serif'; context.fillText('Top selling dishes', margin, y);
    y += 18;
    context.fillStyle = '#eee7df'; context.fillRect(margin, y, width - margin * 2, 30);
    context.fillStyle = muted; context.font = 'bold 10px Arial,sans-serif'; context.fillText('DISH', margin + 10, y + 20); context.textAlign = 'right'; context.fillText('QUANTITY', 590, y + 20); context.fillText('ITEM SALES', right - 10, y + 20); context.textAlign = 'left';
    y += 30;
    for (const dish of report.dishes) {
      if (y > 1032) break;
      context.strokeStyle = line; context.beginPath(); context.moveTo(margin, y + 29); context.lineTo(right, y + 29); context.stroke();
      context.fillStyle = ink; context.font = '12px Arial,sans-serif'; context.fillText(dish.name.slice(0, 54), margin + 10, y + 19);
      context.textAlign = 'right'; context.fillText(String(dish.quantity), 590, y + 19); context.fillText(money(dish.sales), right - 10, y + 19); context.textAlign = 'left';
      y += 30;
    }
    context.fillStyle = muted; context.font = '10px Arial,sans-serif';
    context.fillText('Sales exclude cancelled orders. Payment accepted includes orders marked as paid in the dashboard.', margin, 1090);
    context.textAlign = 'center'; context.fillStyle = green; context.font = 'bold 12px Georgia,serif'; context.fillText('Ruchi Raagam · Andhra Cuisine', width / 2, 1138); context.textAlign = 'left';
    const pages = [];
    function capturePage() {
      const jpeg = atob(canvas.toDataURL('image/jpeg', 0.85).split(',')[1]);
      pages.push(Uint8Array.from(jpeg, char => char.charCodeAt(0)));
    }
    capturePage();

    let cursor = height;
    let detailPageStarted = false;
    function beginDetailPage() {
      if (detailPageStarted) capturePage();
      detailPageStarted = true;
      context.fillStyle = '#fffdfa';
      context.fillRect(0, 0, width, height);
      context.strokeStyle = '#ddc9b4';
      context.strokeRect(20, 20, width - 40, height - 40);
      context.fillStyle = green;
      context.font = 'bold 23px Georgia,serif';
      context.fillText('Ruchi Raagam · Order details', margin, 65);
      context.font = '13px Arial,sans-serif';
      context.fillText(selection.title, margin, 92);
      context.fillText('Page ' + (pages.length + 1), right - 68, 92);
      cursor = 135;
    }
    for (const order of report.details) {
      if (cursor > height - 155) beginDetailPage();
      function orderHeading(continued) {
        context.fillStyle = pale;
        context.fillRect(margin, cursor - 18, right - margin, 30);
        context.fillStyle = green;
        context.font = 'bold 14px Arial,sans-serif';
        context.fillText(order.heading + (continued ? ' (continued)' : ''), margin + 8, cursor + 2, right - margin - 16);
        cursor += 36;
      }
      orderHeading(false);
      for (const [label, value] of order.fields) {
        let first = true;
        function drawLine(lineText) {
          if (cursor > height - 65) { beginDetailPage(); orderHeading(true); first = true; }
          context.font = '13px Arial,sans-serif';
          context.fillStyle = muted;
          if (first) context.fillText(label, margin + 8, cursor);
          context.fillStyle = ink;
          context.fillText(lineText, margin + 156, cursor);
          cursor += 19;
          first = false;
        }
        context.font = '13px Arial,sans-serif';
        for (const paragraph of value.split('\n')) {
          let buffer = '';
          for (const char of paragraph) {
            if (context.measureText(buffer + char).width > right - margin - 170) {
              drawLine(buffer);
              buffer = '';
            }
            buffer += char;
          }
          drawLine(buffer);
        }
        cursor += 3;
      }
      cursor += 16;
    }
    if (report.details.length) capturePage();
    const encoder = new TextEncoder(), encode = value => encoder.encode(value);
    const join = chunks => { const output = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0)); let offset = 0; for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; } return output; };
    const content = encode('q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n');
    const pageIds = pages.map((_, index) => 3 + index * 3);
    const objects = [
      encode('<< /Type /Catalog /Pages 2 0 R >>'),
      encode(`<< /Type /Pages /Kids [${pageIds.map(id => id + ' 0 R').join(' ')}] /Count ${pages.length} >>`)
    ];
    pages.forEach((image, index) => {
      const id = pageIds[index];
      objects.push(
        encode(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${id + 1} 0 R >> >> /Contents ${id + 2} 0 R >>`),
        join([encode(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`), image, encode('\nendstream')]),
        join([encode(`<< /Length ${content.length} >>\nstream\n`), content, encode('endstream')])
      );
    });
    const chunks = [encode('%PDF-1.4\n%RR\n')], offsets = [0];
    let length = chunks[0].length;
    objects.forEach((object, index) => { offsets.push(length); const objectChunk = join([encode(`${index + 1} 0 obj\n`), object, encode('\nendobj\n')]); chunks.push(objectChunk); length += objectChunk.length; });
    const xrefOffset = length;
    chunks.push(encode(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`));
    return new Blob(chunks, { type: 'application/pdf' });
  };

  function openStatement(preview) {
    const selection = getStatementSelection();
    const blob = buildStatementPdf(selection, makeStatementReport(getStatementOrders()));
    if (!blob) { toast('Could not create the statement. Please try again.'); return; }
    const url = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = url;
    download.download = `ruchi-raagam-${statementFrequency}-statement-${selection.value}.pdf`;
    if (!preview) {
      download.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      return;
    }
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', 'Statement preview');
    dialog.style.cssText = 'width:min(900px,94vw);max-width:94vw;padding:16px;border:1px solid #becfc2;border-radius:12px';
    dialog.innerHTML = '<header style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px"><strong style="margin-right:auto">Statement preview</strong><button type="button" class="btn">Close</button></header>';
    download.textContent = 'Download PDF';
    dialog.querySelector('header').insertBefore(download, dialog.querySelector('button'));
    const frame = document.createElement('iframe');
    frame.title = 'Sales statement PDF';
    frame.src = url;
    frame.style.cssText = 'width:100%;height:70vh;border:0';
    dialog.append(frame);
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.addEventListener('close', () => {
      dialog.remove();
      URL.revokeObjectURL(url);
    }, { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
  const loadReviews = () => { try { return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]'); } catch { return []; } };
  const INVENTORY_KEY = 'ruchi-raagam-inventory-v1';
  const loadInventory = () => { try { const value = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
  const saveInventory = items => { try { localStorage.setItem(INVENTORY_KEY, JSON.stringify(items)); return true; } catch { toast('Could not save inventory in this browser.'); return false; } };
  const save = orders => { try { localStorage.setItem(KEY, JSON.stringify(orders)); window.dispatchEvent(new CustomEvent('rr:local-orders-changed', { detail: orders })); } catch { toast('Could not save orders in this browser.'); } };
  const acceptExpiredOrders = () => {
    const orders = load();
    const nowMs = Date.now();
    let changed = false;
    const updated = orders.map(order => {
      if (order.status !== 'new' || !order.createdAt || nowMs - new Date(order.createdAt).getTime() < 30_000) return order;
      changed = true;
      return { ...order, status: 'accepted', acceptedBy: order.acceptedBy || 'Auto-accepted', updatedAt: new Date(nowMs).toISOString() };
    });
    if (changed) save(updated);
    return changed;
  };
  const ordersEl = document.getElementById('orders');
  const toastEl = document.getElementById('toast');
  const dashboardView = document.getElementById('dashboardView');
  let filter = 'all';
  let period = 'today';
  let currentPage = 'dashboard';
  let toastTimer;
  const toast = message => { toastEl.classList.remove('order-received-toast'); toastEl.textContent = message; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600); };
  const orderReceivedToast = order => { toastEl.classList.add('order-received-toast'); toastEl.innerHTML = `<span class="order-toast-wheel" aria-hidden="true">🔔</span><span class="order-toast-copy"><strong>New Order Received</strong></span>`; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000); };
  const dashboardDate = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const buildAdminLayout = () => {
    const shell = document.querySelector('.shell');
    shell.classList.add('is-dashboard-home-shell');
    const main = document.createElement('div');
    main.className = 'admin-main';
    [...shell.children].forEach(child => main.append(child));
    const pageTitle = main.querySelector('.topbar .brand');
    if (pageTitle) { pageTitle.href = 'dashboard.html'; pageTitle.innerHTML = '<span class="admin-top-brand">Ruchi <b>Raagam</b></span><span class="admin-top-divider"></span><span class="admin-top-title">▥ &nbsp; Admin Dashboard</span>'; pageTitle.classList.add('dashboard-page-title'); }
    const actions = main.querySelector('.top-actions');
    const themeToggle = document.createElement('button');
    themeToggle.type = 'button';
    themeToggle.className = 'btn theme-toggle';
    themeToggle.id = 'dashboardThemeToggle';
    const applyTheme = theme => {
      const dark = theme === 'dark';
      document.body.dataset.adminTheme = dark ? 'dark' : 'light';
      themeToggle.textContent = dark ? '☀ Light mode' : '☾ Dark mode';
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('aria-pressed', String(dark));
      try { localStorage.setItem('ruchi-raagam-dashboard-theme', dark ? 'dark' : 'light'); } catch { /* Theme preference is optional. */ }
    };
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem('ruchi-raagam-dashboard-theme') === 'dark' ? 'dark' : 'light'; } catch { /* Use light mode if storage is unavailable. */ }
    applyTheme(savedTheme);
    themeToggle.addEventListener('click', () => applyTheme(document.body.dataset.adminTheme === 'dark' ? 'light' : 'dark'));
    if (actions) actions.insertBefore(themeToggle, actions.querySelector('#enableNotifications'));
    const sidebar = document.createElement('aside');
    sidebar.className = 'admin-sidebar';
    sidebar.innerHTML = `<a class="admin-side-brand" href="dashboard.html"><span class="admin-brand-mark">♨</span><span>Ruchi <b>Raagam</b><small>ANDHRA CUISINE RESTAURANT</small></span></a><nav class="admin-nav" aria-label="Dashboard navigation"><button type="button" data-page="site-home"><span>⌂</span>Home</button><button type="button" data-page="dashboard" class="active"><span>⌂</span>Dashboard</button><button type="button" data-page="orders"><span>🛒</span>Orders</button><button type="button" data-page="payments"><span>₹</span>Payments</button><button type="button" data-page="menus"><span>♨</span>Menu</button><button type="button" data-page="customers"><span>♟</span>Customers</button><button type="button" data-page="reviews"><span>★</span>Reviews</button><button type="button" data-page="analytics"><span>▥</span>Analytics</button><button type="button" data-page="reports"><span aria-hidden="true">▤</span>Reports</button></nav><div class="sidebar-note quick-actions"><span>QUICK ACTIONS</span><strong>Jump right in</strong><small>Open a view directly.</small><button type="button" data-page="orders">▤ &nbsp; View orders <b>↗</b></button><button type="button" data-page="menus">♨ &nbsp; Menu insights <b>↗</b></button><button type="button" data-page="customers">♟ &nbsp; Customers <b>↗</b></button><button type="button" data-page="reviews">★ &nbsp; Reviews <b>↗</b></button></div><div class="sidebar-footer"><span class="side-temple">✦</span><br>GOOD FOOD · GOOD MOOD</div>`;
    const module = document.createElement('section');
    module.id = 'adminModuleView';
    module.className = 'admin-module-view';
    module.hidden = true;
    main.querySelector('#orders').after(module);
    shell.replaceChildren(sidebar, main);
    const tabs = main.querySelector('.tabs');
    tabs.innerHTML = '<button class="tab active" data-filter="all" type="button">All status <span id="activeBadge">0</span></button><button class="tab" data-filter="out_for_delivery" type="button">On delivery</button><button class="tab" data-filter="delivered" type="button">Delivered</button><button class="tab" data-filter="cancelled" type="button">Cancelled</button>';
    return { shell, main, sidebar, module };
  };
  const adminLayout = buildAdminLayout();
  const inventoryNav = document.createElement('button');
  inventoryNav.type = 'button'; inventoryNav.dataset.page = 'inventory'; inventoryNav.innerHTML = '<span>▦</span>Inventory';
  adminLayout.sidebar.querySelector('.admin-nav').insertBefore(inventoryNav, adminLayout.sidebar.querySelector('[data-page="customers"]'));
  const moduleView = adminLayout.module;
  let menuStockSubscribed = false;
  function updateStockControls() {
    if (currentPage !== 'menus') return;
    moduleView.querySelectorAll('[data-stock-item]').forEach(row => {
      const sku = Number(row.dataset.stockItem);
      const info = window.rrMenuAvailability?.get(sku);
      if (!info) return;
      const available = info.available;
      row.querySelector('strong').textContent = info.name;
      const state = row.querySelector('.stock-item-state');
      state.textContent = available ? 'Available for orders' : 'Out of stock';
      state.classList.toggle('is-available', available);
      state.classList.toggle('is-sold-out', !available);
      const button = row.querySelector('.stock-toggle');
      button.dataset.available = String(available);
      button.setAttribute('aria-pressed', String(!available));
      button.textContent = available ? 'Mark out of stock' : 'Mark available';
      button.classList.toggle('is-available', available);
      button.classList.toggle('is-sold-out', !available);
      button.disabled = false;
    });
  }
  const setPage = page => {
    currentPage = page;
    adminLayout.shell.classList.toggle('is-dashboard-home-shell', page === 'dashboard');
    adminLayout.main.classList.toggle('is-dashboard-home', page === 'dashboard');
    adminLayout.sidebar.querySelectorAll('[data-page]').forEach(button => {
      const selected = button.dataset.page === page;
      button.classList.toggle('active', selected);
      if (selected) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    const metricLabels = page === 'dashboard'
      ? ['All-time orders', 'All-time sales', 'Pending orders', 'All-time customers']
      : ['Total orders', 'Total sales', 'Pending orders', 'Total customers'];
    adminLayout.main.querySelectorAll('.metric > span').forEach((label, index) => {
      label.textContent = metricLabels[index];
    });
    const heading = adminLayout.main.querySelector('.heading h1');
    heading.textContent = ({dashboard:'Welcome to Ruchi Raagam',orders:'Order list',payments:'Payments',menus:'Menu performance',inventory:'Inventory & stock',customers:'Customers',reviews:'Customer reviews',analytics:'Analytics',reports:'Reports'})[page];
    const welcomeSubtitle = adminLayout.main.querySelector('.welcome-subtitle');
    if (welcomeSubtitle) welcomeSubtitle.hidden = page !== 'dashboard';
    const showOrders = page === 'orders';
    const toolbar = adminLayout.main.querySelector('.toolbar');
    toolbar.hidden = page === 'reviews' || page === 'dashboard' || page === 'inventory' || page === 'reports' || page === 'payments';
    toolbar.classList.toggle('module-toolbar', !showOrders);
    toolbar.querySelector('.tabs').hidden = !showOrders;
    toolbar.querySelector('label').hidden = !showOrders;
    ordersEl.hidden = !showOrders;
    adminLayout.main.querySelector('.metrics').hidden = page === 'menus' || page === 'inventory' || page === 'customers' || page === 'reviews' || page === 'reports' || page === 'payments';
    moduleView.hidden = showOrders;
    render();
  };
  adminLayout.sidebar.addEventListener('click', event => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    if (button.dataset.page === 'site-home') { window.location.href = 'index.html#top'; return; }
    setPage(button.dataset.page);
  });
  moduleView.addEventListener('click', event => {
    const statementAction = event.target.closest('[data-preview-statement], [data-download-statement]');
    if (statementAction) {
      openStatement(statementAction.hasAttribute('data-preview-statement'));
      return;
    }
    const saveInventoryButton = event.target.closest('[data-save-inventory]');
    if (saveInventoryButton) {
      const row = saveInventoryButton.closest('[data-inventory-id]');
      const id = row?.dataset.inventoryId;
      const name = row?.querySelector('[name="name"]')?.value.trim();
      const quantity = Number(row?.querySelector('[name="quantity"]')?.value);
      const minimum = Number(row?.querySelector('[name="minimum"]')?.value);
      const unit = row?.querySelector('[name="unit"]')?.value;
      if (!row || !name || !Number.isFinite(quantity) || quantity < 0 || !Number.isFinite(minimum) || minimum < 0) return;
      const updated = loadInventory().map(item => item.id === id ? { ...item, name, quantity, minimum, unit, updatedAt: new Date().toISOString() } : item);
      if (saveInventory(updated)) { toast('Stock level saved.'); render(); }
      return;
    }
    const deleteInventoryButton = event.target.closest('[data-delete-inventory]');
    if (deleteInventoryButton) {
      const id = deleteInventoryButton.closest('[data-inventory-id]')?.dataset.inventoryId;
      if (id && window.confirm('Remove this ingredient from inventory?')) { saveInventory(loadInventory().filter(item => item.id !== id)); render(); }
      return;
    }
    const stockButton = event.target.closest('[data-stock-sku]');
    if (stockButton) {
      const feedback = moduleView.querySelector('.stock-feedback');
      const sku = Number(stockButton.dataset.stockSku);
      const makeAvailable = stockButton.dataset.available !== 'false';
      stockButton.disabled = true;
      if (feedback) feedback.textContent = 'Saving menu availability…';
      window.rrMenuAvailability?.set(sku, !makeAvailable).then(() => {
        if (feedback) feedback.textContent = `${window.rrMenuAvailability.get(sku)?.name || 'Menu item'} updated on the website.`;
        render();
      }).catch(error => {
        if (feedback) feedback.textContent = error.message || 'Could not update availability. Sign in and try again.';
        stockButton.disabled = false;
      });
      return;
    }
    const button = event.target.closest('[data-page]');
    if (!button) return;
    if (button.dataset.page === 'site-home') { window.location.href = 'index.html#top'; return; }
    if (currentPage === 'dashboard' && button.dataset.page === 'orders') {
      period = 'all';
      filter = 'all';
      document.getElementById('search').value = '';
      document.querySelectorAll('.period-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.period === period));
      document.querySelectorAll('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.filter === filter));
    }
    setPage(button.dataset.page);
  });
  moduleView.addEventListener('submit', event => {
    if (event.target.id !== 'inventoryAddForm') return;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target).entries());
    const name = String(values.name || '').trim();
    const quantity = Number(values.quantity);
    const minimum = Number(values.minimum);
    if (!name || !Number.isFinite(quantity) || quantity < 0 || !Number.isFinite(minimum) || minimum < 0) return;
    const items = loadInventory();
    items.push({ id: (window.crypto?.randomUUID?.() || `stock-${Date.now()}`), name, quantity, minimum, unit: values.unit, updatedAt: new Date().toISOString() });
    if (saveInventory(items)) render();
  });
  moduleView.addEventListener('change', event => {
    if (event.target.id === 'statementFrequency') statementFrequency = event.target.value;
    else if (event.target.id === 'statementDay') statementDate = event.target.value || statementDate;
    else if (event.target.id === 'statementMonth') statementMonth = event.target.value || statementMonth;
    else if (event.target.id === 'statementYear') statementYear = event.target.value || statementYear;
    else return;
    render();
  });

  const nextStatus = order => {
    if (order.status === 'new') return 'accepted';
    if (order.status === 'accepted') return 'preparing';
    if (order.status === 'preparing') return 'ready';
    if (order.status === 'ready') return order.fulfillment === 'pickup' ? 'picked_up' : 'out_for_delivery';
    if (order.status === 'out_for_delivery') return 'delivered';
    return '';
  };
  const actionLabel = status => ({ accepted: 'Accept order', preparing: 'Start preparing', ready: 'Mark ready', picked_up: 'Mark picked up', out_for_delivery: 'Out for delivery', delivered: 'Mark delivered' }[status] || 'Update');

  function render() {
    const now = new Date();
    document.getElementById('today').textContent = dashboardDate.format(now);
    const allOrders = load();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const inPeriod = order => {
      const date = new Date(order.createdAt);
      if (Number.isNaN(date.getTime())) return false;
      if (period === 'today') return date >= start && date < new Date(start.getTime() + 86400000);
      if (period === 'week') return date >= weekStart && date < new Date(weekStart.getTime() + 7 * 86400000);
      if (period === 'month') return date >= monthStart && date < new Date(now.getFullYear(), now.getMonth() + 1, 1);
      return true;
    };
    const orders = currentPage === 'dashboard' || currentPage === 'payments' ? allOrders : allOrders.filter(inPeriod);
    const active = orders.filter(order => !terminal.has(order.status));
    document.getElementById('newCount').textContent = orders.length;
    document.getElementById('activeCount').textContent = money(orders.filter(order => order.status !== 'cancelled').reduce((sum, order) => sum + Number(order.total || 0), 0));
    document.getElementById('pickupCount').textContent = active.length;
    document.getElementById('deliveredCount').textContent = new Set(orders.map(order => order.customer?.phone || order.customer?.name || 'Customer')).size;
    document.getElementById('activeBadge').textContent = orders.length;
    if (!moduleView.hidden) {
      renderModule(orders, now);
      return;
    }
    const query = document.getElementById('search').value.trim().toLowerCase();
    const shown = orders.filter(order => {
      if (filter !== 'all' && order.status !== filter) return false;
      const searchable = `${order.customer?.name || ''} ${order.customer?.phone || ''} ${order.id || ''}`.toLowerCase();
      return searchable.includes(query);
    });
    if (!shown.length) {
      ordersEl.innerHTML = `<div class="empty"><strong>${query ? 'No matching orders' : filter === 'all' ? 'No orders yet' : `No ${labels[filter]?.toLowerCase() || ''} orders`}</strong>${query ? 'Try another name or phone number.' : 'New customer orders will appear here after they send their order.'}</div>`;
      return;
    }
    const rows = shown.map(order => {
      const status = labels[order.status] || 'New';
      const items = (order.items || []).map(item => `<div class="item"><span>${escapeHtml(item.quantity)} × ${escapeHtml(item.name)} <span class="item-portion">${escapeHtml(item.portion || '')}</span></span><strong>${money(Number(item.price || 0) * Number(item.quantity || 0))}</strong></div>`).join('');
      const address = order.fulfillment === 'pickup' ? 'Customer pickup' : [order.customer?.address, order.customer?.landmark && `Near ${order.customer.landmark}`, order.customer?.pincode && `PIN ${order.customer.pincode}`].filter(Boolean).join(' · ');
      const paymentProviders = { razorpay: 'Razorpay', paytm: 'Paytm UPI', gpay: 'Google Pay', icici: 'ICICI Netbanking', hdfc: 'HDFC Netbanking' };
      const basePaymentName = order.payment === 'razorpay' ? (paymentProviders[order.paymentProvider] || 'Razorpay') : ({ cod: 'Cash on delivery', upi: 'UPI', phonepe: 'PhonePe', internetbanking: 'Internet Banking' })[order.payment] || order.payment || 'Cash on delivery';
      const paymentStatus = order.paymentStatus || 'unpaid';
      const paymentMethodClass = ({ cod: 'method-cod', upi: 'method-upi', phonepe: 'method-phonepe', internetbanking: 'method-bank', razorpay: 'method-razorpay' })[order.payment] || 'method-other';
      const paymentName = `${basePaymentName} · ${paymentStatusLabels[paymentStatus] || paymentStatusLabels.unpaid}${order.paymentId ? ` · ID: ${order.paymentId}` : ''}`;
      const next = nextStatus(order);
      const itemCount = (order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
      return `<tr data-id="${escapeHtml(order.id)}"><td data-label="Order ID"><strong class="table-order-id">${escapeHtml(order.id)}</strong><small>${escapeHtml(order.sentVia || 'Website')}</small></td><td data-label="Date"><span>${new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span></td><td data-label="Customer"><strong class="table-customer-name">${escapeHtml(order.customer?.name || 'Customer')}</strong><a class="table-phone" href="tel:${escapeHtml(order.customer?.phone || '')}">${escapeHtml(order.customer?.phone || '')}</a><span class="table-payment-method ${paymentMethodClass}">Payment: ${escapeHtml(basePaymentName)}</span><details class="order-details"><summary>${itemCount} item${itemCount === 1 ? '' : 's'} · Details</summary><div class="details-address"><strong>Delivery area / address</strong><br>${escapeHtml(address || 'No address supplied')}</div><div class="details-items">${items || '<div class="item">Order items unavailable</div>'}</div><div class="details-payment">${escapeHtml(paymentName)}${order.customer?.note ? ` · Note: ${escapeHtml(order.customer.note)}` : ''}</div><div class=\"order-pricing\"><div><span>Items subtotal</span><strong>${money(Number(order.subtotal || 0))}</strong></div><div><span>Delivery</span><strong>${money(Number(order.deliveryCharge || 0))}</strong></div><div><span>Packaging</span><strong>${money(Number(order.packagingCharge || 0))}</strong></div><div><span>Platform</span><strong>${money(Number(order.platformFee || 0))}</strong></div><div><span>Restaurant GST</span><strong>${money(Number(order.gstCharge || 0))}</strong></div><div><span>Delivery tip</span><strong>${money(Number(order.tip || 0))}</strong></div><div><span>Coupon discount</span><strong>−${money(Number(order.discount || 0))}</strong></div></div><label class=\"assignment-field\"><span>Accepted by</span><input class="assignment-input" data-assignment="acceptedBy" maxlength="120" value="${escapeHtml(order.acceptedBy || '')}" placeholder="Staff name"></label>${order.fulfillment !== 'pickup' ? `<label class="assignment-field"><span>Delivery person</span><input class="assignment-input" data-assignment="deliveryPerson" maxlength="120" value="${escapeHtml(order.deliveryPerson || '')}" placeholder="Assign delivery person"></label>` : ''}</details></td><td data-label="Location"><span class="table-location">${escapeHtml(address || 'No address supplied')}</span></td><td data-label="Amount"><strong class="table-amount">${money(order.total)}</strong></td><td data-label="Status"><span class="badge ${escapeHtml(order.status)}">${status}</span></td><td data-label="Action"><div class="table-actions"><label class="sr-only" for="status-${escapeHtml(order.id)}">Update status</label><select class="status status-${escapeHtml(order.status)}" id="status-${escapeHtml(order.id)}" aria-label="Order status">${Object.entries(labels).map(([value, text]) => `<option value="${value}" ${order.status === value ? 'selected' : ''}>${text}</option>`).join('')}</select>${next ? `<button class="btn btn-primary advance" type="button">${actionLabel(next)}</button>` : ''}<label class="sr-only" for="fulfillment-${escapeHtml(order.id)}">Fulfilment type</label><select class="fulfillment fulfillment-${order.fulfillment === 'pickup' ? 'pickup' : 'delivery'}" id="fulfillment-${escapeHtml(order.id)}" aria-label="Fulfilment type"><option value="delivery" ${order.fulfillment !== 'pickup' ? 'selected' : ''}>Delivery</option><option value="pickup" ${order.fulfillment === 'pickup' ? 'selected' : ''}>Pickup</option></select><label class="sr-only" for="payment-${escapeHtml(order.id)}">Payment status</label><select class="payment-status payment-${escapeHtml(paymentStatus)}" id="payment-${escapeHtml(order.id)}" aria-label="Payment status">${Object.entries(paymentStatusLabels).map(([value, text]) => `<option value="${value}" ${paymentStatus === value ? 'selected' : ''}>${text}</option>`).join('')}</select></div></td></tr>`;
    }).join('');
    ordersEl.innerHTML = `<div class="orders-table-wrap"><table class="orders-table"><thead><tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Location</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    const orderHeader = ordersEl.querySelector('.orders-table thead th');
    if (orderHeader) orderHeader.textContent = 'Order label';
    ordersEl.querySelectorAll('.orders-table tbody tr[data-id]').forEach(row => {
      const id = row.dataset.id;
      const name = row.querySelector('.table-customer-name')?.textContent || 'Customer';
      const label = row.querySelector('.table-order-id');
      if (!label) return;
      label.textContent = customerOrderAlias(name);
      label.title = `Display-only label · Actual order reference: ${id}`;
      const orderCell = label.closest('td');
      orderCell?.setAttribute('data-label', 'Order label');
      const details = row.querySelector('.order-details');
      if (details && !details.querySelector('.details-order-reference')) {
        const reference = document.createElement('div');
        reference.className = 'details-order-reference';
        reference.textContent = `Actual order reference: ${id}`;
        details.prepend(reference);
      }
    });
  }

  function renderSalesStatement() {
    const statementSelection = getStatementSelection();
    const statementReport = makeStatementReport(getStatementOrders());
    const statementPaymentRows = statementReport.payments.map(payment => `<tr><td>${escapeHtml(payment.name)}</td><td>${payment.count}</td><td>${money(payment.value)}</td><td>${money(payment.collected)}</td></tr>`).join('');
    const statementDishRows = statementReport.dishes.map(dish => `<tr><td>${escapeHtml(dish.name)}</td><td>${dish.quantity}</td><td>${money(dish.sales)}</td></tr>`).join('');
    return `<section class="statement-panel"><div class="statement-heading"><div><span class="eyebrow">REPORTS</span><h3>Sales statements</h3><p>Review a daily, monthly or yearly statement and save it as a PDF.</p></div><span class="statement-date-label">${escapeHtml(statementSelection.title)}</span></div><div class="statement-controls"><label>Statement period<select id="statementFrequency"><option value="daily" ${statementFrequency === 'daily' ? 'selected' : ''}>Daily</option><option value="monthly" ${statementFrequency === 'monthly' ? 'selected' : ''}>Monthly</option><option value="yearly" ${statementFrequency === 'yearly' ? 'selected' : ''}>Yearly</option></select></label><label ${statementFrequency !== 'daily' ? 'hidden' : ''}>Choose day<input id="statementDay" type="date" value="${escapeHtml(statementDate)}"></label><label ${statementFrequency !== 'monthly' ? 'hidden' : ''}>Choose month<input id="statementMonth" type="month" value="${escapeHtml(statementMonth)}"></label><label ${statementFrequency !== 'yearly' ? 'hidden' : ''}>Choose year<input id="statementYear" type="number" min="2020" max="${new Date().getFullYear()}" value="${escapeHtml(statementYear)}"></label><button type="button" class="btn" data-preview-statement>Preview statement</button><button type="button" class="statement-download" data-download-statement>Download PDF</button></div><div class="statement-summary-grid"><article><span>Total orders</span><strong>${statementReport.totalOrders}</strong></article><article><span>Sales excluding cancelled</span><strong>${money(statementReport.sales)}</strong></article><article><span>Delivered / picked up</span><strong>${statementReport.delivered}</strong></article><article><span>Cancelled</span><strong>${statementReport.cancelled}</strong></article><article><span>Payment accepted</span><strong>${money(statementReport.collected)}</strong></article></div><div class="statement-tables"><div><h4>Payment methods</h4><div class="statement-table-wrap"><table><thead><tr><th>Method</th><th>Orders</th><th>Order value</th><th>Collected</th></tr></thead><tbody>${statementPaymentRows}</tbody></table></div></div><div><h4>Top dishes</h4><div class="statement-table-wrap"><table><thead><tr><th>Dish</th><th>Qty</th><th>Sales</th></tr></thead><tbody>${statementDishRows || '<tr><td colspan="3">No item sales in this period.</td></tr>'}</tbody></table></div></div></div><p class="statement-note">Collected amount includes only orders marked Payment accepted. Cancelled orders are excluded from sales.</p></section>`;
  }

  function renderModule(orders, now) {
    if (currentPage === 'reports') {
      moduleView.innerHTML = renderSalesStatement();
      return;
    }
    if (currentPage === 'payments') {
      const providers = { razorpay: 'Razorpay', paytm: 'Paytm UPI', gpay: 'Google Pay', icici: 'ICICI Netbanking', hdfc: 'HDFC Netbanking' };
      const methods = { cod: 'Cash on delivery', upi: 'UPI', phonepe: 'PhonePe', internetbanking: 'Internet Banking', razorpay: 'Online payment' };
      const methodName = order => order.payment === 'razorpay' ? (providers[order.paymentProvider] || methods.razorpay) : (methods[order.payment] || order.payment || 'Cash on delivery');
      const paidOrders = orders.filter(order => order.paymentStatus === 'paid');
      const pendingOrders = orders.filter(order => !['paid', 'refunded', 'failed'].includes(order.paymentStatus || 'unpaid'));
      const collected = paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
      const pendingAmount = pendingOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
      const rows = orders.slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(order => {
        const status = order.paymentStatus || 'unpaid';
        const itemSummary = (order.items || []).map(item => `${Number(item.quantity || 0)} × ${item.name || 'Item'}`).join(', ') || 'Items unavailable';
        const location = order.fulfillment === 'pickup' ? 'Customer pickup' : [order.customer?.address, order.customer?.landmark && `Near ${order.customer.landmark}`, order.customer?.pincode && `PIN ${order.customer.pincode}`].filter(Boolean).join(' · ');
        return `<tr><td><strong>${escapeHtml(order.customer?.name || 'Customer')}</strong><small>${escapeHtml(order.customer?.phone || 'Phone not provided')}</small></td><td>${new Date(order.createdAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</td><td class="payment-item-cell">${escapeHtml(itemSummary)}</td><td>${escapeHtml(location || 'Address not provided')}</td><td><span class="table-payment-method">${escapeHtml(methodName(order))}</span>${order.paymentId ? `<small>Ref: ${escapeHtml(order.paymentId)}</small>` : ''}</td><td><span class="payment-state payment-state-${escapeHtml(status)}">${escapeHtml(paymentStatusLabels[status] || status)}</span></td><td><strong class="table-amount">${money(order.total)}</strong></td></tr>`;
      }).join('');
      moduleView.innerHTML = `<div class="module-heading"><span class="eyebrow">PAYMENT RECORDS</span><h2>Order payments</h2><p>Review each customer order, its payment method, payment status and amount.</p></div><div class="payment-page-stats"><article><span>Orders</span><strong>${orders.length}</strong></article><article><span>Paid orders</span><strong>${paidOrders.length}</strong></article><article><span>Collected</span><strong>${money(collected)}</strong></article><article><span>Awaiting payment</span><strong>${money(pendingAmount)}</strong></article></div><div class="module-table-wrap payment-orders-wrap"><table class="module-table payment-orders-table"><thead><tr><th>Customer</th><th>Order time</th><th>Order items</th><th>Delivery area</th><th>Payment method</th><th>Payment status</th><th>Total</th></tr></thead><tbody>${rows || '<tr><td colspan="7" class="module-empty">Customer payment records will appear here when orders arrive.</td></tr>'}</tbody></table></div>`;
      return;
    }
    if (!moduleView || !['dashboard','menus','inventory','customers','reviews','analytics'].includes(currentPage)) return;
    const itemTotals = new Map();
    const customers = new Map();
    orders.forEach(order => {
      const key = `${order.customer?.phone || ''}` || order.customer?.name || 'Customer';
      const entry = customers.get(key) || { name: order.customer?.name || 'Customer', phone: order.customer?.phone || '', count: 0, spend: 0 };
      entry.count += 1; entry.spend += Number(order.total || 0); customers.set(key, entry);
      (order.status === 'cancelled' ? [] : (order.items || [])).forEach(item => {
        const name = item.name || 'Menu item';
        const sold = itemTotals.get(name) || { name, quantity: 0, sales: 0 };
        sold.quantity += Number(item.quantity || 0); sold.sales += Number(item.quantity || 0) * Number(item.price || 0); itemTotals.set(name, sold);
      });
    });
    const allMenuItems = [...itemTotals.values()].sort((a,b) => b.quantity-a.quantity);
    if (currentPage === 'reviews') {
      const reviews = loadReviews().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
      const average = reviews.length ? (reviews.reduce((sum,review)=>sum+Number(review.rating||0),0)/reviews.length).toFixed(1) : '—';
      const cards = reviews.map(review=>`<article class="dashboard-review-card"><div class="dashboard-review-top"><strong>${escapeHtml(review.name||'Guest')}</strong><time>${new Date(review.createdAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</time></div><div class="dashboard-review-stars" aria-label="${Number(review.rating)||0} out of 5 stars">${'★'.repeat(Math.max(0,Math.min(5,Number(review.rating)||0)))}<span>${'★'.repeat(5-Math.max(0,Math.min(5,Number(review.rating)||0)))}</span></div><p>${escapeHtml(review.message)}</p></article>`).join('');
      moduleView.innerHTML = `<div class="module-heading"><span class="eyebrow">GUEST FEEDBACK</span><h2>Customer reviews</h2><p>Reviews submitted on the website appear here as they arrive.</p></div><div class="review-overview"><article><span>Total reviews</span><strong>${reviews.length}</strong></article><article><span>Average rating</span><strong>${average}${reviews.length?' / 5':''}</strong></article></div><div class="dashboard-review-list">${cards||'<div class="empty"><strong>No reviews yet</strong>Customer feedback will show here after a review is submitted.</div>'}</div>`;
    } else if (currentPage === 'inventory') {
      const stock = loadInventory();
      const low = stock.filter(item => Number(item.quantity) <= Number(item.minimum)).length;
      const rows = stock.map(item => {
        const isLow = Number(item.quantity) <= Number(item.minimum);
        return `<tr data-inventory-id="${escapeHtml(item.id)}"><td><input class="inventory-name" name="name" aria-label="Ingredient name" value="${escapeHtml(item.name)}" required></td><td><input class="inventory-number" name="quantity" type="number" min="0" step="0.1" aria-label="Current stock" value="${Number(item.quantity)}" required></td><td><input class="inventory-number" name="minimum" type="number" min="0" step="0.1" aria-label="Low-stock alert below" value="${Number(item.minimum)}" required></td><td><select name="unit" aria-label="Stock unit">${[['kg','kg'],['g','g'],['L','L'],['ml','ml'],['pcs','pieces']].map(([value,label])=>`<option value="${value}" ${item.unit===value?'selected':''}>${label}</option>`).join('')}</select></td><td><span class="inventory-status ${isLow?'is-low':'is-ok'}">${isLow?'Low stock':'In stock'}</span></td><td><div class="inventory-row-actions"><button class="inventory-save" type="button" data-save-inventory>Save</button><button class="inventory-delete" type="button" data-delete-inventory aria-label="Remove ${escapeHtml(item.name)}">×</button></div></td></tr>`;
      }).join('');
      moduleView.innerHTML = `<div class="module-heading"><span class="eyebrow">KITCHEN STOCK</span><h2>Inventory</h2><p>Track ingredient quantities and set a low-stock alert level for each one.</p></div><div class="inventory-summary"><article><span>Ingredients tracked</span><strong>${stock.length}</strong></article><article class="inventory-low-card"><span>Low-stock items</span><strong>${low}</strong></article></div><form id="inventoryAddForm" class="inventory-add-form"><label><span>Ingredient</span><input name="name" required maxlength="80" placeholder="e.g. Basmati rice"></label><label><span>Current stock</span><input name="quantity" type="number" min="0" step="0.1" required placeholder="0"></label><label><span>Alert when below</span><input name="minimum" type="number" min="0" step="0.1" required placeholder="0"></label><label><span>Unit</span><select name="unit"><option value="kg">kg</option><option value="g">g</option><option value="L">L</option><option value="ml">ml</option><option value="pcs">pieces</option></select></label><button class="inventory-add-button" type="submit">+ Add ingredient</button></form><section class="inventory-table-panel"><div class="inventory-panel-heading"><div><h3>Stock levels</h3><p>Items at or below their alert level are marked low stock.</p></div><button class="text-action" data-page="menus">Manage dish availability →</button></div><div class="module-table-wrap inventory-table-wrap"><table class="module-table inventory-table"><thead><tr><th>Ingredient</th><th>Current</th><th>Alert below</th><th>Unit</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows||'<tr><td colspan="6" class="module-empty">No ingredients yet. Add your first stock item above.</td></tr>'}</tbody></table></div><p class="inventory-note">Inventory is saved in this browser. The existing Menu page still controls which dishes customers can order.</p></section>`;
    } else if (currentPage === 'customers') {
      const rows = [...customers.values()].sort((a,b)=>b.spend-a.spend).map(customer=>`<tr><td><strong>${escapeHtml(customer.name)}</strong><small>${escapeHtml(customer.phone)}</small></td><td>${customer.count}</td><td>${money(customer.spend)}</td></tr>`).join('');
      moduleView.innerHTML = `<div class="module-heading"><span class="eyebrow">CUSTOMER BOOK</span><h2>People who order from us</h2><p>Customer details are summarized from orders in the selected date range.</p></div><div class="module-table-wrap"><table class="module-table"><thead><tr><th>Customer</th><th>Orders</th><th>Total spent</th></tr></thead><tbody>${rows || '<tr><td colspan="3" class="module-empty">Customer details will appear after orders arrive.</td></tr>'}</tbody></table></div>`;
    } else if (currentPage === 'menus') {
      const rows = allMenuItems.map(item=>`<tr><td><strong>${escapeHtml(item.name)}</strong></td><td>${item.quantity}</td><td>${money(item.sales)}</td></tr>`).join('');
      const totalQuantity = allMenuItems.reduce((sum,item)=>sum+item.quantity,0);
      const totalSales = allMenuItems.reduce((sum,item)=>sum+item.sales,0);
      const totalsRow = allMenuItems.length ? `<tfoot><tr><td style="font-weight:700;background:#f1f7f2;border-top:2px solid #dce8dd;color:#174b2a">Total</td><td style="font-weight:700;background:#f1f7f2;border-top:2px solid #dce8dd;color:#174b2a">${totalQuantity}</td><td style="font-weight:700;background:#f1f7f2;border-top:2px solid #dce8dd;color:#174b2a">${money(totalSales)}</td></tr></tfoot>` : '';
      const stockNames = ['Andhra Dum Pulav','Spicy Chicken Biryani','Boneless Chicken Biryani','Full Joint Biryani','Fried Piece Biryani','Chicken Dum Biryani','Chicken 65 Biryani','Pepper Chicken Biryani','Chicken Fry Biryani','Tandoori Chicken','Chicken Lollipop','Grilled Chicken','Egg Roll','Chicken Roll','Paneer Roll','Butter Naan','French Fries','Sandwich','Burger','Prawns Biryani','Mushroom Biryani','Chicken Soup','Mutton Soup'];
      const stockRows = stockNames.map((name,index)=>{const sku=index+1;const available=window.rrMenuAvailability?.get(sku)?.available!==false;return `<article class="stock-item" data-stock-item="${sku}"><div><strong>${escapeHtml(window.rrMenuAvailability?.get(sku)?.name||name)}</strong><small class="stock-item-state ${available?'is-available':'is-sold-out'}">${available?'Available for orders':'Out of stock'}</small></div><button type="button" class="stock-toggle ${available?'is-available':'is-sold-out'}" data-stock-sku="${sku}" data-available="${available}" aria-pressed="${!available}">${available?'Mark out of stock':'Mark available'}</button></article>`}).join('');
      moduleView.innerHTML = `<div class="module-heading"><span class="eyebrow">MENU PERFORMANCE</span><h2>Popular dishes</h2><p>Items are ranked by quantity sold in the selected date range.</p></div><div class="module-table-wrap"><table class="module-table"><thead><tr><th>Menu item</th><th>Quantity sold</th><th>Item sales</th></tr></thead><tbody>${rows || '<tr><td colspan="3" class="module-empty">Popular items will appear after orders arrive.</td></tr>'}</tbody>${totalsRow}</table></div><section class="stock-manager"><div class="stock-manager-heading"><div><span class="eyebrow">MENU AVAILABILITY</span><h3>Manage dish availability</h3><p>Out-of-stock dishes cannot be ordered from the website.</p></div><span class="stock-live-indicator">● Live menu</span></div><div class="stock-list">${stockRows}</div><p class="stock-feedback" role="status" aria-live="polite"></p></section>`;
      window.rrMenuAvailability?.load().then(loaded=>{if(loaded&&currentPage==='menus'){if(!menuStockSubscribed){window.rrMenuAvailability.subscribe(updateStockControls);menuStockSubscribed=true;}updateStockControls();}});
    } else if (currentPage === 'dashboard') {
      const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
      const weekOrders = orders.filter(order => order.status !== 'cancelled' && new Date(order.createdAt) >= weekStart);
      const dailySales = Array.from({length:7}, (_, index) => {
        const date = new Date(weekStart); date.setDate(weekStart.getDate() + index);
        const key = date.toDateString();
        return { date, sales: weekOrders.filter(order => new Date(order.createdAt).toDateString() === key).reduce((sum, order) => sum + Number(order.total || 0), 0) };
      });
      const salesTick = Math.max(1, Math.ceil(Math.max(...dailySales.map(day => day.sales)) / 3));
      const chartPoints = dailySales.map((day, index) => ({...day, x: 34 + index * 84, y: 155 - day.sales * 40 / salesTick}));
      const linePath = chartPoints.map((point, index) => `${index ? 'L' : 'M'}${point.x},${point.y}`).join(' ');
      const areaPath = `${linePath} L${chartPoints.at(-1).x},155 L${chartPoints[0].x},155 Z`;
      const chart = `<svg class="sales-chart" viewBox="0 0 570 210" role="img" aria-label="Revenue over the last seven days"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#278446" stop-opacity=".24"/><stop offset="1" stop-color="#278446" stop-opacity="0"/></linearGradient></defs>${[35,75,115,155].map((y,i)=>`<line x1="34" y1="${y}" x2="538" y2="${y}" class="chart-grid"/><text x="0" y="${y+4}" class="chart-axis">₹${new Intl.NumberFormat('en-IN',{notation:'compact',maximumFractionDigits:0}).format(salesTick * (3 - i))}</text>`).join('')}<path d="${areaPath}" fill="url(#salesFill)"/><path d="${linePath}" class="chart-line"/>${chartPoints.map(point=>`<circle cx="${point.x}" cy="${point.y}" r="4.5" class="chart-dot"><title>${point.date.toLocaleDateString('en-IN',{weekday:'short'})}: ${money(point.sales)}</title></circle><text x="${point.x}" y="199" text-anchor="middle" class="chart-label">${point.date.toLocaleDateString('en-IN',{weekday:'short'})}</text>`).join('')}</svg>`;
      const hourlyCounts = Array(24).fill(0);
      const today = dateKey(now);
      for (const order of orders) {
        const created = new Date(order.createdAt);
        if (dateKey(created) === today) hourlyCounts[created.getHours()] += 1;
      }
      const tickStep = Math.max(1, Math.ceil(Math.max(...hourlyCounts) / 3));
      const hourlyGrid = [0, 1, 2, 3].map(tick => {
        const y = 154 - tick * 43;
        return `<line x1="42" y1="${y}" x2="590" y2="${y}" class="chart-grid"/><text x="5" y="${y + 4}" class="chart-axis">${tick * tickStep}</text>`;
      }).join('');
      const hourlyBars = hourlyCounts.map((count, hour) => {
        const x = 47 + hour * 22.5;
        const height = count * 43 / tickStep;
        const label = hour % 3 === 0 ? `<text x="${x + 8}" y="178" text-anchor="middle" class="chart-label">${hour}:00</text>` : '';
        return `<rect x="${x}" y="${154 - height}" width="16" height="${height}" rx="2" class="hourly-bar"><title>${hour}:00 · ${count} ${count === 1 ? 'order' : 'orders'}</title></rect>${label}`;
      }).join('');
      const hourlyChart = `<svg class="hourly-chart" viewBox="0 0 600 200" role="img" aria-label="Today’s orders by hour">${hourlyGrid}${hourlyBars}</svg>`;
      const recent = orders.slice().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
      const recentRows = recent.map(order => {
        const quantity = (order.items || []).reduce((sum,item)=>sum+Number(item.quantity||0),0);
        return `<tr><td><strong>#${escapeHtml(String(order.id||'').slice(-5).toUpperCase())}</strong></td><td>${escapeHtml(order.customer?.name||'Customer')}</td><td>${quantity} ${quantity===1?'item':'items'}</td><td>${money(order.total)}</td><td><span class="overview-status status-${escapeHtml(order.status||'new')}">${escapeHtml(labels[order.status]||'New')}</span></td><td>${new Date(order.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</td></tr>`;
      }).join('');
      const menuNames = ['Andhra Dum Pulav','Spicy Chicken Biryani','Boneless Chicken Biryani','Full Joint Biryani','Fried Piece Biryani','Chicken Dum Biryani','Chicken 65 Biryani','Pepper Chicken Biryani','Chicken Fry Biryani','Tandoori Chicken','Chicken Lollipop','Grilled Chicken','Egg Roll','Chicken Roll','Paneer Roll','Butter Naan','French Fries','Sandwich','Burger','Prawns Biryani','Mushroom Biryani','Chicken Soup','Mutton Soup'];
      const availabilityRows = menuNames.map((name,index) => { const item=window.rrMenuAvailability?.get(index+1); if (!item) return ''; const available=item.available!==false; return `<tr><td>${escapeHtml(item.name||name)}</td><td><span class="menu-stock-state ${available?'is-available':'is-sold-out'}">${available?'Available':'Out of stock'}</span></td></tr>`; }).filter(Boolean);
      const stockRows = availabilityRows.length ? availabilityRows.filter(row=>row.includes('is-sold-out')).slice(0,5).join('') || '<tr><td colspan="2" class="recent-empty">All listed dishes are available.</td></tr>' : '<tr><td colspan="2" class="recent-empty">Menu availability will appear after it loads. Manage it in Menu.</td></tr>';
      moduleView.innerHTML = `<div class="overview-grid"><section class="overview-panel chart-panel"><div class="panel-title"><h3><span class="panel-icon">▥</span> Today’s orders (hourly)</h3><span class="panel-range">Today · orders</span></div>${hourlyChart}</section><section class="overview-panel chart-panel"><div class="panel-title"><h3><span class="panel-icon">↗</span> Revenue (last 7 days)</h3><span class="panel-range">${money(dailySales.reduce((sum,day)=>sum+day.sales,0))}</span></div>${chart}</section><section class="overview-panel recent-panel"><div class="panel-title"><h3><span class="panel-icon">▤</span> Recent orders</h3><button class="text-action" data-page="orders">View all →</button></div><div class="recent-table-wrap"><table class="recent-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th>Placed</th></tr></thead><tbody>${recentRows||'<tr><td colspan="6" class="recent-empty">New orders appear here when customers place them.</td></tr>'}</tbody></table></div></section><section class="overview-panel stock-panel"><div class="panel-title"><h3><span class="panel-icon stock-icon">!</span> Out-of-stock dishes</h3><button class="text-action" data-page="menus">Manage menu →</button></div><div class="recent-table-wrap"><table class="recent-table stock-table"><thead><tr><th>Menu item</th><th>Status</th></tr></thead><tbody>${stockRows}</tbody></table></div></section></div>`;
      if (!window.rrDashboardMenuLoaded) { window.rrDashboardMenuLoaded = true; window.rrMenuAvailability?.load().then(() => { if (currentPage === 'dashboard') render(); }); }
    } else {
      const validOrders = orders.filter(order=>order.status!=='cancelled');
      const validRevenue = validOrders.reduce((sum,order)=>sum+Number(order.total||0),0);
      const averageOrder = validOrders.length ? validRevenue/validOrders.length : 0;
      const itemSales = new Map();
      validOrders.forEach(order=>(order.items||[]).forEach(item=>{
        const name=item.name||'Menu item', entry=itemSales.get(name)||{name,quantity:0,sales:0};
        entry.quantity+=Number(item.quantity||0); entry.sales+=Number(item.quantity||0)*Number(item.price||0); itemSales.set(name,entry);
      }));
      const analyticsItems=[...itemSales.values()].sort((a,b)=>b.sales-a.sales).slice(0,6);
      const totalItemSales=[...itemSales.values()].reduce((sum,item)=>sum+item.sales,0)||1;
      let buckets=[];
      if(period==='today'){
        const firstHour=Math.max(0,now.getHours()-5);
        buckets=Array.from({length:now.getHours()-firstHour+1},(_,i)=>{const hour=firstHour+i;return {label:new Date(2000,0,1,hour).toLocaleTimeString('en-IN',{hour:'numeric'}),sales:validOrders.filter(order=>{const date=new Date(order.createdAt);return date.toDateString()===now.toDateString()&&date.getHours()===hour}).reduce((s,order)=>s+Number(order.total||0),0)}});
      }else if(period==='week'){
        const first=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7));
        buckets=Array.from({length:7},(_,i)=>{const date=new Date(first);date.setDate(first.getDate()+i);return {label:date.toLocaleDateString('en-IN',{weekday:'short'}),sales:validOrders.filter(order=>new Date(order.createdAt).toDateString()===date.toDateString()).reduce((s,order)=>s+Number(order.total||0),0)}});
      }else if(period==='month'){
        const weekCount=Math.ceil(now.getDate()/7);
        buckets=Array.from({length:weekCount},(_,i)=>({label:`Week ${i+1}`,sales:validOrders.filter(order=>Math.floor((new Date(order.createdAt).getDate()-1)/7)===i).reduce((s,order)=>s+Number(order.total||0),0)}));
      }else{
        buckets=Array.from({length:6},(_,i)=>{const date=new Date(now.getFullYear(),now.getMonth()-5+i,1);return {year:date.getFullYear(),month:date.getMonth(),label:date.toLocaleDateString('en-IN',{month:'short'}),sales:validOrders.filter(order=>{const d=new Date(order.createdAt);return d.getFullYear()===date.getFullYear()&&d.getMonth()===date.getMonth()}).reduce((s,order)=>s+Number(order.total||0),0)}});
      }
      if(!buckets.length)buckets=[{label:'Now',sales:0}];
      const trendMax=Math.max(...buckets.map(b=>b.sales),1), chartWidth=690, chartXs=buckets.map((_,i)=>buckets.length===1?345:48+i*594/(buckets.length-1));
      const trendPoints=buckets.map((bucket,i)=>({x:chartXs[i],y:170-Math.round(bucket.sales/trendMax*122),...bucket}));
      const trendLine=trendPoints.map((point,i)=>`${i?'L':'M'}${point.x},${point.y}`).join(' ');
      const trendArea=`${trendLine} L${trendPoints.at(-1).x},178 L${trendPoints[0].x},178 Z`;
      const trendSvg=`<svg class="analytics-trend-chart" viewBox="0 0 720 220" role="img" aria-label="Selected period sales trend">${[40,82,124,166].map((y,i)=>`<line x1="46" y1="${y}" x2="680" y2="${y}" class="chart-grid"/><text x="0" y="${y+4}" class="chart-axis">₹${new Intl.NumberFormat('en-IN',{notation:'compact',maximumFractionDigits:0}).format(Math.round(trendMax*(1-i/3)))}</text>`).join('')}<path d="${trendArea}" class="analytics-trend-area"/><path d="${trendLine}" class="analytics-trend-line"/>${trendPoints.map(point=>`<circle cx="${point.x}" cy="${point.y}" r="4.5" class="chart-dot"><title>${escapeHtml(point.label)} · ${money(point.sales)}</title></circle><text x="${point.x}" y="205" text-anchor="middle" class="chart-label">${escapeHtml(point.label)}</text>`).join('')}</svg>`;
      const statusCounts={active:orders.filter(order=>!terminal.has(order.status)).length,done:orders.filter(order=>['delivered','picked_up'].includes(order.status)).length,cancelled:orders.filter(order=>order.status==='cancelled').length};
      const denominator=Math.max(orders.length,1), activePct=Math.round(statusCounts.active/denominator*100), donePct=Math.round(statusCounts.done/denominator*100), cancelledPct=Math.max(0,100-activePct-donePct);
      const customersInPeriod=new Map();
      validOrders.forEach(order=>{const key=order.customer?.phone||order.customer?.name||'Customer';customersInPeriod.set(key,(customersInPeriod.get(key)||0)+1)});
      const repeatCustomers=[...customersInPeriod.values()].filter(count=>count>1).length;
      const itemQuantity=[...itemSales.values()].reduce((sum,item)=>sum+item.quantity,0);
      const itemRows=analyticsItems.map((item,index)=>`<tr><td><span class="analytics-rank">${index+1}</span><strong>${escapeHtml(item.name)}</strong></td><td>${item.quantity}</td><td>${money(item.sales)}</td><td><div class="analytics-share"><i style="width:${Math.max(5,Math.round(item.sales/totalItemSales*100))}%"></i></div><small>${Math.round(item.sales/totalItemSales*100)}%</small></td></tr>`).join('');
      const deliveryCount=validOrders.filter(order=>order.fulfillment!=='pickup').length, pickupCount=validOrders.filter(order=>order.fulfillment==='pickup').length;
      moduleView.innerHTML=`<div class="analytics-page"><div class="analytics-intro"><div><span class="eyebrow">PERFORMANCE</span><h2>Sales analytics</h2><p>Track order value, outcomes and the dishes customers choose.</p></div><span class="analytics-range-label">${({today:'Today',week:'This week',month:'This month',all:'All time'})[period]}</span></div><div class="analytics-kpis"><article><span>Average order value</span><strong>${money(averageOrder)}</strong><small>Across ${validOrders.length} non-cancelled orders</small></article><article><span>Cancelled orders</span><strong>${statusCounts.cancelled}</strong><small>${orders.length?Math.round(statusCounts.cancelled/orders.length*100):0}% of orders in this period</small></article><article><span>Returning customers</span><strong>${repeatCustomers}</strong><small>Ordered more than once in this period</small></article><article><span>Items sold</span><strong>${itemQuantity}</strong><small>Total item quantity in this period</small></article></div><div class="analytics-grid"><section class="analytics-panel trend-panel"><div class="analytics-panel-heading"><div><h3>Sales trend</h3><p>${period==='all'?'Order value · recent 6 months':'Order value · excluding cancelled orders'}</p></div><strong>${money(validRevenue)}</strong></div>${trendSvg}</section><section class="analytics-panel status-panel"><div class="analytics-panel-heading"><div><h3>Order status</h3><p>${orders.length} total orders in this period</p></div></div><div class="analytics-status-body"><div class="analytics-donut" style="${orders.length?`--active:${activePct}%;--done:${donePct}%;--cancelled:${cancelledPct}%`:'background:conic-gradient(#e8ece8 0 100%)'}"><strong>${orders.length}</strong><small>orders</small></div><ul><li><i class="analytics-active-key"></i>In progress <b>${orders.length?activePct:0}%</b><span>${statusCounts.active}</span></li><li><i class="analytics-done-key"></i>Completed <b>${orders.length?donePct:0}%</b><span>${statusCounts.done}</span></li><li><i class="analytics-cancel-key"></i>Cancelled <b>${orders.length?cancelledPct:0}%</b><span>${statusCounts.cancelled}</span></li></ul></div><div class="fulfilment-summary"><span>Delivery <b>${deliveryCount}</b></span><span>Pickup <b>${pickupCount}</b></span></div></section><section class="analytics-panel item-performance-panel"><div class="analytics-panel-heading"><div><h3>Best-selling dishes</h3><p>Sorted by item sales for the selected period</p></div><button class="text-action" data-page="menus">View menu report →</button></div><div class="analytics-table-wrap"><table class="analytics-table"><thead><tr><th>Dish</th><th>Qty sold</th><th>Sales</th><th>Share</th></tr></thead><tbody>${itemRows||'<tr><td colspan="4" class="analytics-empty">Menu sales will show here after orders arrive.</td></tr>'}</tbody></table></div></section></div></div>`;
    }
    if (currentPage === 'analytics' && !moduleView.hidden) {
      const paymentGroups = new Map();
      const providerLabels = { paytm: 'Paytm UPI', gpay: 'Google Pay', icici: 'ICICI Netbanking', hdfc: 'HDFC Netbanking' };
      const paymentLabels = { cod: 'Cash on delivery', phonepe: 'PhonePe', upi: 'UPI', internetbanking: 'Internet Banking', razorpay: 'Online payment' };
      ['cod', 'phonepe', 'upi', 'internetbanking'].forEach(method => paymentGroups.set(method, { label: paymentLabels[method], orders: [], orderValue: 0, collected: 0, pending: 0, refunded: 0 }));
      orders.filter(order => order.status !== 'cancelled').forEach(order => {
        const method = String(order.payment || 'cod').toLowerCase();
        const provider = String(order.paymentProvider || '').toLowerCase();
        const key = method === 'razorpay' && provider ? `provider:${provider}` : method;
        const label = method === 'razorpay' ? (providerLabels[provider] || paymentLabels.razorpay) : (paymentLabels[method] || method.replace(/[_-]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase()));
        const group = paymentGroups.get(key) || { label, orders: [], orderValue: 0, collected: 0, pending: 0, refunded: 0 };
        const amount = Number(order.total || 0);
        const paymentStatus = order.paymentStatus || 'unpaid';
        group.orders.push(order);
        group.orderValue += amount;
        if (paymentStatus === 'paid') group.collected += amount;
        else if (paymentStatus === 'refunded') group.refunded += amount;
        else if (paymentStatus === 'unpaid') group.pending += amount;
        paymentGroups.set(key, group);
      });
      const paymentOrderCount = [...paymentGroups.values()].reduce((sum, group) => sum + group.orders.length, 0);
      const paymentCollectedTotal = [...paymentGroups.values()].reduce((sum, group) => sum + group.collected, 0);
      const folders = [...paymentGroups.values()].sort((a, b) => b.orderValue - a.orderValue).map(group => {
        const orderRows = group.orders.map(order => {
          const status = order.paymentStatus || 'unpaid';
          return `<div class="payment-folder-order"><div><strong title="${escapeHtml(order.id || '')}">${escapeHtml(String(order.id || 'Order').slice(0, 18))}</strong><small>${escapeHtml(order.customer?.name || 'Customer')} · ${escapeHtml(paymentStatusLabels[status] || status)}</small></div><b>${money(order.total)}</b></div>`;
        }).join('');
        return `<details class="payment-folder"><summary><span class="payment-folder-icon" aria-hidden="true">₹</span><span class="payment-folder-main"><strong>${escapeHtml(group.label)}</strong><small>${group.orders.length} order${group.orders.length === 1 ? '' : 's'} · Collected ${money(group.collected)}</small></span><span class="payment-folder-total"><small>Order value</small><strong>${money(group.orderValue)}</strong></span></summary><div class="payment-folder-content"><div class="payment-folder-stats"><span>Collected <b>${money(group.collected)}</b></span><span>Pending <b>${money(group.pending)}</b></span>${group.refunded ? `<span>Refunded <b>${money(group.refunded)}</b></span>` : ''}</div>${orderRows}</div></details>`;
      }).join('');
      const paymentReport = `<section class="analytics-panel payment-report-panel"><div class="analytics-panel-heading"><div><h3>Payments by method</h3><p>Expand a payment folder to see its orders and collected totals.</p></div></div><div class="payment-report-totals"><article><span>Total payment orders</span><strong>${paymentOrderCount}</strong></article><article><span>Total collected</span><strong>${money(paymentCollectedTotal)}</strong></article></div><div class="payment-folder-list">${folders || '<div class="payment-report-empty">Payment reports will appear after orders arrive.</div>'}</div></section>`;
      moduleView.querySelector('.analytics-grid')?.insertAdjacentHTML('beforeend', paymentReport);
      moduleView.querySelector('.analytics-page')?.insertAdjacentHTML('beforeend', '<button type="button" class="text-action" data-page="reports">View sales statements →</button>');
    }
  }

  function updateOrder(id, changes) {
    const orders = load().map(order => {
      if (order.id !== id) return order;
      const acceptedBy = changes.status === 'accepted' && !order.acceptedBy ? 'Restaurant admin' : order.acceptedBy;
      const updatedAt = new Date().toISOString();
      return {
        ...order,
        ...changes,
        acceptedBy: changes.acceptedBy ?? acceptedBy ?? '',
        ...(changes.status === 'delivered' ? { deliveredAt: updatedAt } : {}),
        updatedAt
      };
    });
    save(orders); render();
  }
  function askAcceptor(order) {
    const previous = order.acceptedBy && order.acceptedBy !== 'Restaurant admin' ? order.acceptedBy : '';
    const name = window.prompt('Who is accepting this order? Enter their name:', previous);
    if (name === null) return null;
    const cleaned = name.trim();
    if (!cleaned) {
      window.alert('Please enter the staff member name to accept this order.');
      return null;
    }
    return cleaned.slice(0, 120);
  }
  ordersEl.addEventListener('click', event => {
    const button = event.target.closest('.advance');
    if (!button) return;
    const card = button.closest('[data-id]');
    const order = load().find(item => item.id === card.dataset.id);
    if (!order) return;
    const status = nextStatus(order);
    const acceptedBy = status === 'accepted' ? askAcceptor(order) : undefined;
    if (status === 'accepted' && !acceptedBy) return;
    updateOrder(order.id, { status, ...(acceptedBy ? { acceptedBy } : {}) });
    toast(`Order ${order.id}: ${labels[status]}`);
  });
  ordersEl.addEventListener('change', event => {
    const card = event.target.closest('[data-id]');
    if (!card) return;
    if (event.target.matches('.fulfillment')) updateOrder(card.dataset.id, { fulfillment: event.target.value });
    if (event.target.matches('.status')) {
      const order = load().find(item => item.id === card.dataset.id);
      const acceptedBy = event.target.value === 'accepted' && order ? askAcceptor(order) : undefined;
      if (event.target.value === 'accepted' && !acceptedBy) { render(); return; }
      updateOrder(card.dataset.id, { status: event.target.value, ...(acceptedBy ? { acceptedBy } : {}) });
      toast(`Order status: ${labels[event.target.value]}`);
    }
    if (event.target.matches('.payment-status')) {
      updateOrder(card.dataset.id, { paymentStatus: event.target.value });
      toast(`Payment status: ${paymentStatusLabels[event.target.value] || 'Updated'}`);
    }
    if (event.target.matches('.assignment-input')) {
      updateOrder(card.dataset.id, { [event.target.dataset.assignment]: event.target.value.trim() });
      toast('Order assignment saved.');
    }
  });
  document.querySelectorAll('.tab').forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('.tab').forEach(tab => tab.classList.toggle('active', tab === button));
    render();
  }));
  document.querySelectorAll('.period-tab').forEach(button => button.addEventListener('click', () => {
    period = button.dataset.period;
    document.querySelectorAll('.period-tab').forEach(tab => tab.classList.toggle('active', tab === button));
    render();
  }));
  document.getElementById('search').addEventListener('input', render);
  const openDashboard = document.getElementById('openDashboard');
  const closeDashboard = document.getElementById('closeDashboard');
  if (openDashboard && dashboardView) openDashboard.addEventListener('click', event => { event.preventDefault(); dashboardView.hidden = false; closeDashboard?.focus(); render(); });
  if (closeDashboard && dashboardView) closeDashboard.addEventListener('click', () => { dashboardView.hidden = true; openDashboard?.focus(); });
  if (dashboardView) {
    dashboardView.addEventListener('click', event => { if (event.target === dashboardView) { dashboardView.hidden = true; openDashboard?.focus(); } });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !dashboardView.hidden) { dashboardView.hidden = true; openDashboard?.focus(); } });
  }
  document.getElementById('clearCompleted').addEventListener('click', () => {
    const remaining = load().filter(order => !terminal.has(order.status));
    save(remaining); render(); toast('Completed orders cleared from this browser.');
  });
  const orderSoundToggle = document.getElementById('orderSoundToggle');
  const updateOrderSoundToggle = () => {
    if (!orderSoundToggle) return;
    orderSoundToggle.classList.toggle('is-on', orderSoundEnabled);
    orderSoundToggle.setAttribute('aria-pressed', String(orderSoundEnabled));
    orderSoundToggle.setAttribute('aria-label', `New order sound ${orderSoundEnabled ? 'on' : 'off'}`);
    orderSoundToggle.title = `Turn new order sound ${orderSoundEnabled ? 'off' : 'on'}`;
    const label = orderSoundToggle.querySelector('.sound-toggle-label');
    if (label) label.textContent = orderSoundEnabled ? 'Sound on' : 'Sound off';
    const icon = orderSoundToggle.querySelector('[aria-hidden="true"]');
    if (icon) icon.textContent = orderSoundEnabled ? '🔔' : '🔕';
  };
  updateOrderSoundToggle();
  orderSoundToggle?.addEventListener('click', () => {
    orderSoundEnabled = !orderSoundEnabled;
    try { localStorage.setItem('ruchi-raagam-order-sound', orderSoundEnabled ? 'on' : 'off'); } catch { /* Keep the selection for this session. */ }
    updateOrderSoundToggle();
  });
  document.getElementById('enableNotifications').addEventListener('click', async event => {
    if (!('Notification' in window)) { toast('Browser notifications are not supported here.'); return; }
    const permission = await Notification.requestPermission();
    if (permission === 'granted') { event.currentTarget.textContent = 'Notifications enabled'; toast('New order notifications are enabled.'); }
    else toast('Allow notifications in your browser settings.');
  });
  const notify = order => {
    playNewOrderSound();
    render(); orderReceivedToast(order);
    if ('Notification' in window && Notification.permission === 'granted') new Notification('Ruchi Raagam — New order', { body: `${order.customer?.name || 'Customer'} · ${money(order.total)} · ${order.items?.length || 0} items` });
  };
  window.addEventListener('storage', event => { if (event.key === KEY) render(); });
  window.addEventListener('rr:local-orders-changed', () => render());
  window.addEventListener('rr:order-added', event => notify(event.detail));
  window.addEventListener('storage', event => { if (event.key === REVIEWS_KEY) render(); });
  window.addEventListener('rr:review-added', event => { render(); toast(`New review from ${event.detail?.name || 'guest'}`); });
  let lastDay = dateKey(new Date());
  setInterval(() => {
    const changed = acceptExpiredOrders();
    const day = dateKey(new Date());
    if (day !== lastDay && !changed) render();
    lastDay = day;
  }, 1000);
  acceptExpiredOrders();
  setPage('dashboard');
})();
