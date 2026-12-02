(() => {
  const section = document.createElement('section');
  section.className = 'tracking-section support-section';
  section.id = 'help';
  section.hidden = true;
  section.innerHTML = '<div class="wrap"><div class="tracking-card support-card"><div class="eyebrow" data-en="Customer help" data-te="కస్టమర్ సహాయం">Customer help</div><h2 id="helpTitle" data-en="How can we help?" data-te="మేమెలా సహాయపడగలం?">How can we help?</h2><p id="helpIntro" data-en="Find quick answers about ordering, delivery, payments and tracking." data-te="ఆర్డర్, డెలివరీ, చెల్లింపులు, ట్రాకింగ్ గురించి సమాధానాలు ఇక్కడ చూడండి.">Find quick answers about ordering, delivery, payments and tracking.</p><div class="support-faqs"><details><summary data-en="How do I place an order?" data-te="ఆర్డర్ ఎలా చేయాలి?">How do I place an order?</summary><p data-en="Choose dishes and quantities, open View order, fill in delivery details, then confirm." data-te="వంటకాలు, పరిమాణాలు ఎంచుకుని View order నొక్కండి. డెలివరీ వివరాలు నింపి Confirm order చేయండి.">Choose dishes and quantities, open View order, fill in delivery details, then confirm.</p></details><details><summary data-en="What are the delivery charges?" data-te="డెలివరీ ఛార్జీలు ఎంత?">What are the delivery charges?</summary><p data-en="Delivery is free for orders of ₹199 or more. Below ₹199, it is ₹12 for each started kilometre." data-te="₹199 లేదా అంతకంటే ఎక్కువ subtotal‌కు డెలివరీ ఉచితం; ₹199 లోపు ప్రారంభమైన ప్రతి km‌కు ₹12.">Free delivery at ₹199+ subtotal; below ₹199, ₹12 per started km.</p></details><details><summary data-en="Need help with payment or cancellation?" data-te="చెల్లింపు లేదా రద్దుకు సహాయం కావాలా?">Need help with payment or cancellation?</summary><p data-en="Call us and share your order reference. Cancellation is available only while the cancel option is shown." data-te="మాకు కాల్ చేసి ఆర్డర్ రిఫరెన్స్ చెప్పండి. Cancel order ఎంపిక కనిపిస్తున్నప్పుడే రద్దు చేయవచ్చు.">Call us and share your order reference. Cancellation is available only while the cancel option is shown.</p></details></div><details class="support-track-details" id="trackOrderDetails"><summary data-en="Track your order" data-te="మీ ఆర్డర్‌ను ట్రాక్ చేయండి">Track your order</summary><p id="trackOrderIntro" data-en="Enter the order reference and the phone number used at checkout to see the latest status." data-te="తాజా స్థితి చూడటానికి ఆర్డర్ రిఫరెన్స్, చెక్‌అవుట్‌లో ఇచ్చిన ఫోన్ నంబర్ నమోదు చేయండి.">Enter the order reference and the phone number used at checkout to see the latest status.</p><form class="tracking-form" id="trackOrderForm"><label><span class="field-label" id="trackOrderIdLabel">Order reference</span><input id="trackOrderId" name="orderId" required autocomplete="off" placeholder="Order reference from your confirmation"></label><label><span class="field-label" id="trackPhoneLabel">Phone number</span><input id="trackOrderPhone" name="phone" type="tel" autocomplete="tel" required placeholder="Phone number used for the order"></label><button class="button" id="trackOrderSubmit" type="submit">Find my order</button></form><p id="trackOrderMessage" class="tracking-message" role="status" aria-live="polite"></p><div id="trackOrderResult" class="tracking-result" hidden aria-live="polite"></div></details><div class="help-contact-actions"><a href="tel:+919876543210" data-en="☎ Call restaurant" data-te="☎ రెస్టారెంట్‌కు కాల్">☎ Call restaurant</a><a href="mailto:ruchiragam@gmail.com" data-en="✉ Email us" data-te="✉ ఈమెయిల్ చేయండి">✉ Email us</a></div></div></div></section>';
  const trackDetails = section.querySelector('#trackOrderDetails');
  const supportCard = section.querySelector('.support-card');
  supportCard.setAttribute('role', 'dialog');
  supportCard.setAttribute('aria-modal', 'true');
  supportCard.setAttribute('aria-labelledby', 'helpTitle');
  const closeHelp = document.createElement('button');
  closeHelp.className = 'help-close';
  closeHelp.type = 'button';
  closeHelp.setAttribute('aria-label', 'Close help');
  closeHelp.textContent = '×';
  supportCard.prepend(closeHelp);
  const trackingSection = document.createElement('section');
  trackingSection.className = 'tracking-section checkout-tracking';
  trackingSection.id = 'track-order';
  trackingSection.innerHTML = '<div class="wrap"><div class="tracking-card"><div class="eyebrow">ORDER UPDATES</div><h2 id="trackOrderTitle">Track your order</h2></div></div>';
  const trackingCard = trackingSection.querySelector('.tracking-card');
  trackDetails.querySelector('summary')?.remove();
  while (trackDetails.firstChild) trackingCard.appendChild(trackDetails.firstChild);
  trackDetails.remove();
  const reviews = document.getElementById('reviews');
  const visit = document.getElementById('visit');
  const checkoutPanel = document.getElementById('checkoutPanel');
  const orderConfirmationPanel = document.getElementById('orderConfirmation');
  if (checkoutPanel && orderConfirmationPanel) orderConfirmationPanel.after(trackingSection);
  if (visit) visit.after(section);
  else if (reviews) reviews.after(section);
  const social = document.querySelector('.social');
  if (social && !social.querySelector('a[href="#help"]')) {
    const link = document.createElement('a');
    link.href = '#help';
    link.textContent = 'Help';
    social.insertBefore(link, document.getElementById('openDashboard'));
  }
  social?.querySelectorAll('a[href="#help"]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    section.hidden = false;
    document.body.classList.add('help-open');
    closeHelp.focus();
  }));
  const dismissHelp = () => { section.hidden = true; document.body.classList.remove('help-open'); };
  closeHelp.addEventListener('click', dismissHelp);
  section.addEventListener('click', event => { if (event.target === section) dismissHelp(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !section.hidden) dismissHelp(); });

  const form = document.getElementById('trackOrderForm');
  const idField = document.getElementById('trackOrderId');
  const phoneField = document.getElementById('trackOrderPhone');
  const message = document.getElementById('trackOrderMessage');
  const result = document.getElementById('trackOrderResult');
  const submit = document.getElementById('trackOrderSubmit');
  const confirmation = document.getElementById('orderConfirmation');
  const receipt = document.getElementById('orderReceipt');
  if (!form || !idField || !phoneField || !message || !result || !submit) return;
  const quickCancel = document.createElement('div');
  quickCancel.className = 'tracking-cancel-window tracking-quick-cancel';
  quickCancel.hidden = true;
  receipt?.after(quickCancel);

  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const localIdPattern = /^RR-[A-Z0-9-]{8,40}$/i;
  const digits = value => String(value || '').replace(/\D/g, '');
  const t = (en, te) => document.documentElement.lang === 'te' ? te : en;
  const labels = {
    new: ['Order received', 'ఆర్డర్ అందింది'],
    accepted: ['Accepted by restaurant', 'రెస్టారెంట్ ఆర్డర్ అంగీకరించింది'],
    preparing: ['Being prepared', 'తయారవుతోంది'],
    ready: ['Ready', 'సిద్ధంగా ఉంది'],
    out_for_delivery: ['Out for delivery', 'డెలివరీకి బయలుదేరింది'],
    picked_up: ['Picked up', 'పికప్ చేసుకున్నారు'],
    delivered: ['Delivered', 'డెలివరీ పూర్తయింది'],
    cancelled: ['Cancelled', 'రద్దు చేయబడింది'],
  };
  let activeLookup = null;
  let pollTimer = null;
  let lastOrder = null;
  let countdownTimer = null;
  let statusBusy = false;
  let dismissedOrderId = null;
  const CANCEL_WINDOW_MS = 30_000;

  const renderStatus = order => {
    lastOrder = order;
    clearInterval(countdownTimer);
    quickCancel.hidden = true;
    const steps = order.fulfillment === 'pickup'
      ? ['new', 'accepted', 'preparing', 'ready', 'picked_up']
      : ['new', 'accepted', 'preparing', 'ready', 'out_for_delivery', 'delivered'];
    if (order.status === 'cancelled') {
      result.innerHTML = `<div class="tracking-order-ref"><span>${t('Order reference', 'ఆర్డర్ రిఫరెన్స్')}</span><strong>${escapeHtml(order.id)}</strong></div><div class="tracking-current is-cancelled">${labels.cancelled[document.documentElement.lang === 'te' ? 1 : 0]}</div>`;
      result.hidden = false;
      quickCancel.hidden = true;
      return;
    }
    const currentIndex = steps.indexOf(order.status);
    const current = labels[order.status] || labels.new;
    const timeline = steps.map((step, index) => {
      const state = index < currentIndex ? 'is-done' : index === currentIndex ? 'is-current' : '';
      const label = labels[step][document.documentElement.lang === 'te' ? 1 : 0];
      return `<li class="tracking-step ${state}"><span class="tracking-step-dot" aria-hidden="true">${index < currentIndex ? '✓' : index + 1}</span><span>${label}</span></li>`;
    }).join('');
    const updated = order.updatedAt ? new Date(order.updatedAt).toLocaleString(document.documentElement.lang === 'te' ? 'te-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '';
    const trackingMarkup = `<div class="tracking-order-ref"><span>${t('Order reference', 'ఆర్డర్ రిఫరెన్స్')}</span><strong>${escapeHtml(order.id)}</strong></div><div class="tracking-current">${current[document.documentElement.lang === 'te' ? 1 : 0]}</div>${order.deliveryPerson && order.fulfillment !== 'pickup' ? `<div class="tracking-delivery-person"><span class="tracking-assignment-check" aria-hidden="true">✓</span><div><strong>${escapeHtml(order.deliveryPerson)} ${t('accepted your order', 'మీ ఆర్డర్‌ను స్వీకరించారు')}</strong><small>${t('Your delivery partner', 'మీ డెలివరీ భాగస్వామి')}</small></div></div>` : ''}<ol class="tracking-timeline">${timeline}</ol><small class="tracking-updated">${updated ? `${t('Last updated', 'చివరిగా అప్‌డేట్ అయిన సమయం')}: ${escapeHtml(updated)}` : ''}</small>`;
    result.innerHTML = trackingMarkup;
    if (order.status === 'delivered' && Array.isArray(order.items) && order.items.length) {
      const invoiceActions = document.createElement('div');
      invoiceActions.className = 'invoice-actions';
      const previewButton = document.createElement('button');
      previewButton.type = 'button';
      previewButton.className = 'button invoice-preview-toggle';
      previewButton.textContent = t('Preview invoice', 'ఇన్వాయిస్ ప్రివ్యూ');
      previewButton.setAttribute('aria-expanded', 'false');
      const downloadButton = document.createElement('button');
      downloadButton.type = 'button';
      downloadButton.className = 'button invoice-download';
      downloadButton.textContent = t('Download PDF', 'PDF డౌన్‌లోడ్');
      downloadButton.addEventListener('click', () => downloadInvoicePdf(order));
      const closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'button tracking-result-close';
      closeButton.textContent = t('Close', 'మూసివేయి');
      closeButton.addEventListener('click', () => {
        dismissedOrderId = order.id;
        result.hidden = true;
      });
      const previewPanel = document.createElement('div');
      previewPanel.className = 'invoice-preview-panel';
      previewPanel.hidden = true;
      const previewFrame = document.createElement('iframe');
      previewFrame.className = 'invoice-preview-frame';
      previewFrame.title = t('Invoice preview', 'ఇన్వాయిస్ ప్రివ్యూ');
      previewPanel.append(previewFrame);
      previewButton.addEventListener('click', () => {
        const open = previewPanel.hidden;
        previewPanel.hidden = !open;
        previewButton.setAttribute('aria-expanded', String(open));
        previewButton.textContent = t(open ? 'Hide preview' : 'Preview invoice', open ? 'ప్రివ్యూ మూసివేయి' : 'ఇన్వాయిస్ ప్రివ్యూ');
        if (open && !previewFrame.srcdoc) previewFrame.srcdoc = buildInvoiceMarkup(order);
      });
      invoiceActions.append(previewButton, downloadButton, closeButton);
      result.append(invoiceActions, previewPanel);
    }
    if (order.status !== 'delivered') {
      const eta = document.createElement('div');
      eta.className = 'tracking-eta';
      const created = new Date(order.createdAt || order.created_at || Date.now());
      const startMinutes = order.fulfillment === 'pickup' ? 20 : 35;
      const endMinutes = order.fulfillment === 'pickup' ? 30 : 50;
      const locale = document.documentElement.lang === 'te' ? 'te-IN' : 'en-IN';
      const startTime = new Date(created.getTime() + startMinutes * 60_000).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
      const endTime = new Date(created.getTime() + endMinutes * 60_000).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
      const hasDeliveryPartner = Boolean(order.deliveryPerson && order.fulfillment !== 'pickup');
      let etaText = `${startTime}–${endTime} (about ${startMinutes}–${endMinutes} min after order)`;
      let etaTextTe = `ఆర్డర్ తర్వాత సుమారు ${startMinutes}–${endMinutes} నిమిషాలు · ${startTime}–${endTime}`;
      if (hasDeliveryPartner) {
        const minute = 60_000;
        const remainingStart = Math.max(0, Math.ceil((created.getTime() + startMinutes * minute - Date.now()) / minute));
        const remainingEnd = Math.max(0, Math.ceil((created.getTime() + endMinutes * minute - Date.now()) / minute));
        if (remainingEnd === 0) {
          etaText = 'Your order should arrive any moment now.';
          etaTextTe = 'మీ ఆర్డర్ ఏ క్షణంలోనైనా చేరవచ్చు.';
        } else if (remainingStart === 0) {
          etaText = `Your order should arrive in about ${remainingEnd} min.`;
          etaTextTe = `మీ ఆర్డర్ సుమారు ${remainingEnd} నిమిషాల్లో చేరుతుంది.`;
        } else {
          etaText = `Your order should arrive in about ${remainingStart}–${remainingEnd} min.`;
          etaTextTe = `మీ ఆర్డర్ సుమారు ${remainingStart}–${remainingEnd} నిమిషాల్లో చేరుతుంది.`;
        }
      }
      eta.innerHTML = `<span>${t(order.fulfillment === 'pickup' ? 'Estimated pickup' : 'Estimated delivery', order.fulfillment === 'pickup' ? 'అంచనా పికప్ సమయం' : 'అంచనా డెలివరీ సమయం')}</span><strong>${t(etaText, etaTextTe)}</strong>`;
      (result.querySelector('.tracking-delivery-person') || result.querySelector('.tracking-current'))?.after(eta);
    }
    result.hidden = false;
    if (order.status === 'new') {
      quickCancel.innerHTML = `<strong class="tracking-countdown" aria-live="polite"></strong><button class="tracking-cancel-button" type="button">${t('Cancel order', 'ఆర్డర్ రద్దు చేయండి')}</button>`;
      if (confirmation && !confirmation.hidden) {
        receipt?.after(quickCancel);
        quickCancel.after(trackLink);
      } else result.append(quickCancel);
      const updateCountdown = async () => {
        const createdAt = new Date(order.createdAt || order.created_at).getTime();
        const remaining = Math.max(0, CANCEL_WINDOW_MS - (Date.now() - createdAt));
        const seconds = Math.ceil(remaining / 1000);
        quickCancel.hidden = remaining <= 0;
        const text = remaining > 0
          ? t(`Cancel available for 00:${String(seconds).padStart(2, '0')}`, `రద్దు చేయడానికి 00:${String(seconds).padStart(2, '0')} సమయం`)
          : t('Confirming your order…', 'మీ ఆర్డర్‌ను అంగీకరిస్తున్నాం…');
        document.querySelectorAll('.tracking-countdown').forEach(node => { node.textContent = text; });
        document.querySelectorAll('.tracking-cancel-button').forEach(button => { button.disabled = remaining <= 0 || statusBusy; });
        if (remaining <= 0) {
          clearInterval(countdownTimer);
          await updateCustomerStatus(order, 'accepted');
        }
      };
      updateCountdown();
      if (Date.now() - new Date(order.createdAt || order.created_at).getTime() < CANCEL_WINDOW_MS) {
        countdownTimer = setInterval(updateCountdown, 250);
      }
    }
    if (dismissedOrderId === order.id) result.hidden = true;
  };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const buildInvoiceMarkup = order => {
    const money = amount => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    const items = Array.isArray(order.items) ? order.items : [];
    const rows = items.map(item => {
      const quantity = Number(item.quantity || 0), price = Number(item.price || 0);
      return `<tr><td class="item-name">${escapeHtml(item.name || 'Menu item')}<small>${escapeHtml(item.portion || item.variant || '')}</small></td><td>${quantity}</td><td>${money(price)}</td><td class="amount">${money(price * quantity)}</td></tr>`;
    }).join('');
    const subtotal = Number(order.subtotal ?? items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0));
    const created = new Date(order.createdAt || order.created_at || Date.now());
    const date = created.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    const customerName = order.customerName || order.customer?.name || 'Customer';
    const customerPhone = order.customer?.phone || phoneField.value || '';
    const customerAddress = [order.address || order.customer?.address, order.pincode || order.customer?.pincode].filter(Boolean).join(', ');
    const restaurantAddress = 'SR Nagar, Near Venkateswara Temple, Hyderabad 500038';
    const discountRow = Number(order.discount || 0) ? `<div class="total-row"><span>Coupon discount</span><strong>−${money(order.discount)}</strong></div>` : '';
    const paymentStatus = String(order.paymentStatus || 'unpaid');
    const paymentText = paymentStatus === 'paid' ? 'Paid' : paymentStatus === 'unpaid' ? 'Due' : paymentStatus;
    return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Ruchi Raagam bill ${escapeHtml(order.id)}</title><style>*{box-sizing:border-box}body{margin:0;background:#f2f3f0;color:#242923;font:14px/1.45 Arial,Helvetica,sans-serif}.bill{width:min(790px,calc(100% - 32px));margin:22px auto;padding:34px 40px;border:1px solid #cfd7ce;background:#fff;box-shadow:0 5px 20px #17221912}.restaurant-head{text-align:center;padding:0 0 17px;border-bottom:2px solid #244d34}.restaurant-head h1{margin:0;color:#173b27;font:700 33px/1.1 Georgia,serif;letter-spacing:-.03em}.restaurant-head .tagline{margin-top:5px;color:#687269;font-size:11px;letter-spacing:.1em;text-transform:uppercase}.restaurant-head .contact{margin-top:8px;color:#4e5b51;font-size:11px}.invoice-title{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin:18px 0 14px;padding-bottom:12px;border-bottom:1px solid #dfe4de}.invoice-title h2{margin:0;color:#25362b;font-size:19px;letter-spacing:.08em}.invoice-meta{text-align:right;color:#4f5a51;font-size:11px}.invoice-meta strong{display:block;color:#242923;font-size:12px}.addresses{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0 20px}.address-box{min-width:0;padding:13px 15px;border:1px solid #e0e5df;background:#fafbf9}.address-box h3{margin:0 0 7px;color:#526257;font-size:10px;letter-spacing:.12em;text-transform:uppercase}.address-box strong{display:block;margin-bottom:4px;color:#222a24;font-size:13px}.address-box p{margin:2px 0;color:#58635a;font-size:11px;overflow-wrap:anywhere}.items{width:100%;border-collapse:collapse}.items th{padding:10px 8px;border-bottom:1px solid #9da99e;background:#f3f6f2;color:#455249;font-size:10px;letter-spacing:.07em;text-align:right;text-transform:uppercase}.items th:first-child,.items td:first-child{text-align:left}.items td{padding:11px 8px;border-bottom:1px solid #e7ebe6;color:#333b35;font-size:12px;text-align:right}.items .item-name{font-weight:700}.items small{display:block;margin-top:3px;color:#788178;font-size:10px;font-weight:400}.items .amount{font-weight:700}.totals{width:min(100%,340px);margin:18px 0 0 auto}.total-row{display:flex;justify-content:space-between;gap:16px;padding:5px 4px;color:#59635b;font-size:12px}.total-row strong{color:#2b342d;font-weight:600}.total-grand{margin-top:7px;padding:11px 4px;border-top:1px solid #9da99e;border-bottom:2px solid #244d34;color:#202820;font-size:14px;font-weight:700}.total-grand strong{color:#173b27;font-size:19px}.payment{display:flex;justify-content:space-between;gap:12px;margin-top:18px;padding:11px 13px;border:1px solid #e2e7e1;background:#fafbf9;color:#5c665e;font-size:11px}.payment strong{color:#29342c}.footer{margin-top:23px;padding-top:14px;border-top:1px solid #e0e5df;text-align:center;color:#4c5a50;font:600 13px Georgia,serif}.footer small{display:block;margin-top:5px;color:#879087;font:10px Arial,sans-serif}@page{size:A4;margin:12mm}@media print{body{background:#fff}.bill{width:auto;margin:0;padding:0;border:0;box-shadow:none}.addresses,.items,.totals,.payment,.footer{break-inside:avoid}}@media(max-width:560px){.bill{width:calc(100% - 18px);margin:9px auto;padding:22px 16px}.restaurant-head h1{font-size:29px}.addresses{grid-template-columns:1fr;gap:9px}.items th,.items td{padding:9px 5px;font-size:10px}.invoice-title h2{font-size:16px}} </style><body><main class="bill"><header class="restaurant-head"><h1>Ruchi Raagam</h1><div class="tagline">Andhra Cuisine Restaurant</div><div class="contact">${escapeHtml(restaurantAddress)}<br>+91 98765 43210&nbsp; · &nbsp;ruchiragam@gmail.com</div></header><section class="invoice-title"><h2>RESTAURANT BILL</h2><div class="invoice-meta"><strong>Order reference: ${escapeHtml(order.id)}</strong>${escapeHtml(date)}</div></section><section class="addresses"><div class="address-box"><h3>Customer</h3><strong>${escapeHtml(customerName)}</strong><p>${escapeHtml(customerAddress || 'Address not provided')}</p>${customerPhone ? `<p>Phone: ${escapeHtml(customerPhone)}</p>` : ''}${order.deliveryPerson ? `<p>Delivery partner: ${escapeHtml(order.deliveryPerson)}</p>` : ''}</div><div class="address-box"><h3>Restaurant</h3><strong>Ruchi Raagam</strong><p>${escapeHtml(restaurantAddress)}</p><p>+91 98765 43210</p><p>ruchiragam@gmail.com</p></div></section><table class="items"><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><section class="totals"><div class="total-row"><span>Items subtotal</span><strong>${money(subtotal)}</strong></div><div class="total-row"><span>Delivery</span><strong>${money(order.deliveryCharge)}</strong></div><div class="total-row"><span>GST (5%)</span><strong>${money(order.gstCharge)}</strong></div>${discountRow}<div class="total-row total-grand"><span>Total</span><strong>${money(order.total)}</strong></div></section><section class="payment"><span>Payment: <strong>${escapeHtml(order.payment || '—')}</strong></span><span>Status: <strong>${escapeHtml(paymentText)}</strong></span></section><footer class="footer">Thank you for ordering from Ruchi Raagam.<small>This is a computer-generated bill.</small></footer></main></body></html>`;
  };

  const downloadInvoicePdf = order => {
    const canvas = document.createElement('canvas');
    canvas.width = 1275;
    canvas.height = 1804;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(1.5, 1.5);
    const pageWidth = 850, pageHeight = 1202, margin = 52, right = pageWidth - margin;
    const restaurantAddress = 'SR Nagar, Near Venkateswara Temple, Hyderabad 500038';
    const address = [order.address || order.customer?.address, order.pincode || order.customer?.pincode].filter(Boolean).join(', ');
    const customerName = order.customerName || order.customer?.name || 'Customer';
    const customerPhone = order.customer?.phone || phoneField.value || '';
    const date = new Date(order.createdAt || order.created_at || Date.now()).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    const money = amount => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
    const color = { ink: '#252b26', muted: '#58645a', line: '#dce2dc', green: '#254d34', pale: '#f2f5f1', white: '#ffffff' };
    context.fillStyle = color.white; context.fillRect(0, 0, pageWidth, pageHeight);
    context.strokeStyle = '#cdd5ce'; context.lineWidth = 1.3; context.strokeRect(22, 22, pageWidth - 44, pageHeight - 44);
    context.fillStyle = color.green; context.fillRect(22, 22, pageWidth - 44, 5);
    const drawWrapped = (text, x, y, maxWidth, lineHeight = 18) => {
      let line = '';
      for (const word of String(text || '—').split(/\s+/)) {
        const candidate = line ? `${line} ${word}` : word;
        if (context.measureText(candidate).width > maxWidth && line) { context.fillText(line, x, y); y += lineHeight; line = word; }
        else line = candidate;
      }
      if (line) context.fillText(line, x, y);
      return y + lineHeight;
    };
    context.textAlign = 'center'; context.fillStyle = color.green; context.font = 'bold 32px Georgia, serif';
    context.fillText('Ruchi Raagam', pageWidth / 2, 75);
    context.font = '12px Arial, sans-serif'; context.fillStyle = color.muted;
    context.fillText('ANDHRA CUISINE RESTAURANT', pageWidth / 2, 98);
    context.font = '11px Arial, sans-serif';
    context.fillText(`${restaurantAddress} · +91 98765 43210 · ruchiragam@gmail.com`, pageWidth / 2, 120);
    context.strokeStyle = color.line; context.beginPath(); context.moveTo(margin, 139); context.lineTo(right, 139); context.stroke();
    context.font = 'bold 16px Arial, sans-serif'; context.fillStyle = color.green;
    context.fillText('RESTAURANT BILL', pageWidth / 2, 166);
    context.font = '12px Arial, sans-serif'; context.fillStyle = color.ink;
    context.fillText(`Order reference: ${String(order.id || '').slice(0, 46)}`, pageWidth / 2, 188);
    context.fillStyle = color.muted; context.fillText(date, pageWidth / 2, 208);
    const boxY = 230, boxH = 144, gutter = 18, boxW = (pageWidth - margin * 2 - gutter) / 2;
    context.fillStyle = color.pale; context.fillRect(margin, boxY, boxW, boxH); context.fillRect(margin + boxW + gutter, boxY, boxW, boxH);
    context.textAlign = 'left'; context.font = 'bold 11px Arial, sans-serif'; context.fillStyle = color.green;
    context.fillText('CUSTOMER', margin + 14, boxY + 22); context.fillText('RESTAURANT', margin + boxW + gutter + 14, boxY + 22);
    context.font = 'bold 15px Arial, sans-serif'; context.fillStyle = color.ink;
    context.fillText(String(customerName).slice(0, 38), margin + 14, boxY + 47); context.fillText('Ruchi Raagam', margin + boxW + gutter + 14, boxY + 47);
    context.font = '12px Arial, sans-serif'; context.fillStyle = color.muted;
    drawWrapped(address, margin + 14, boxY + 70, boxW - 28, 16);
    let leftInfoY = boxY + 105;
    if (customerPhone) { context.fillText(`Phone: ${customerPhone}`, margin + 14, leftInfoY); leftInfoY += 16; }
    if (order.deliveryPerson) context.fillText(`Delivery partner: ${String(order.deliveryPerson).slice(0, 38)}`, margin + 14, leftInfoY);
    const rx = margin + boxW + gutter + 14;
    drawWrapped(restaurantAddress, rx, boxY + 70, boxW - 28, 16);
    context.fillText('+91 98765 43210', rx, boxY + 111); context.fillText('ruchiragam@gmail.com', rx, boxY + 129);

    let y = boxY + boxH + 24;
    context.fillStyle = color.pale; context.fillRect(margin, y, pageWidth - margin * 2, 34);
    context.font = 'bold 10px Arial, sans-serif'; context.fillStyle = color.muted;
    context.fillText('ITEM', margin + 12, y + 22); context.textAlign = 'center';
    context.fillText('QTY', 574, y + 22); context.fillText('RATE', 681, y + 22);
    context.textAlign = 'right'; context.fillText('AMOUNT', right - 12, y + 22); y += 34;
    const rowHeight = 42;
    for (const item of (order.items || [])) {
      const quantity = Number(item.quantity || 0), price = Number(item.price || 0);
      context.textAlign = 'left'; context.font = 'bold 13px Arial, sans-serif'; context.fillStyle = color.ink;
      context.fillText(String(item.name || 'Menu item').slice(0, 54), margin + 12, y + 17);
      context.font = '10px Arial, sans-serif'; context.fillStyle = color.muted;
      context.fillText(String(item.portion || item.variant || '').slice(0, 38), margin + 12, y + 33);
      context.font = '12px Arial, sans-serif'; context.fillStyle = color.ink; context.textAlign = 'center';
      context.fillText(String(quantity), 574, y + 24); context.fillText(money(price), 681, y + 24);
      context.textAlign = 'right'; context.font = 'bold 12px Arial, sans-serif'; context.fillText(money(price * quantity), right - 12, y + 24);
      context.strokeStyle = color.line; context.beginPath(); context.moveTo(margin, y + rowHeight); context.lineTo(right, y + rowHeight); context.stroke(); y += rowHeight;
    }
    y += 20;
    const items = Array.isArray(order.items) ? order.items : [];
    const subtotal = Number(order.subtotal ?? items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0));
    const totals = [['Items subtotal', subtotal], ['Delivery', Number(order.deliveryCharge || 0)], ['GST (5%)', Number(order.gstCharge || 0)]];
    if (Number(order.discount || 0)) totals.push(['Coupon discount', -Number(order.discount)]);
    for (const [label, amount] of totals) {
      context.textAlign = 'left'; context.font = '12px Arial, sans-serif'; context.fillStyle = color.muted; context.fillText(label, right - 300, y);
      context.textAlign = 'right'; context.font = '12px Arial, sans-serif'; context.fillStyle = color.ink;
      context.fillText(`${Number(amount) < 0 ? '−' : ''}${money(Math.abs(Number(amount)))}`, right - 8, y); y += 25;
    }
    context.strokeStyle = color.green; context.lineWidth = 1.5; context.beginPath(); context.moveTo(right - 310, y - 9); context.lineTo(right, y - 9); context.stroke();
    context.textAlign = 'left'; context.font = 'bold 15px Arial, sans-serif'; context.fillStyle = color.ink; context.fillText('TOTAL', right - 300, y + 13);
    context.textAlign = 'right'; context.font = 'bold 22px Georgia, serif'; context.fillStyle = color.green; context.fillText(money(order.total), right - 8, y + 15);
    const paymentStatus = String(order.paymentStatus || 'unpaid');
    const paymentLabel = paymentStatus === 'paid' ? 'Paid' : paymentStatus === 'unpaid' ? 'Due' : paymentStatus;
    context.textAlign = 'left'; context.font = '11px Arial, sans-serif'; context.fillStyle = color.muted;
    context.fillText(`Payment: ${order.payment || '—'}  ·  Status: ${paymentLabel}`, margin, y + 52);
    context.strokeStyle = color.line; context.lineWidth = 1; context.beginPath(); context.moveTo(margin, pageHeight - 72); context.lineTo(right, pageHeight - 72); context.stroke();
    context.textAlign = 'center'; context.font = 'bold 14px Georgia, serif'; context.fillStyle = color.green;
    context.fillText('Thank you for ordering from Ruchi Raagam.', pageWidth / 2, pageHeight - 46);
    context.textAlign = 'left';

    const jpeg = atob(canvas.toDataURL('image/jpeg', 0.94).split(',')[1]);
    const imageBytes = Uint8Array.from(jpeg, char => char.charCodeAt(0));
    const encoder = new TextEncoder();
    const encode = text => encoder.encode(text);
    const join = chunks => {
      const output = new Uint8Array(chunks.reduce((size, chunk) => size + chunk.length, 0));
      let offset = 0;
      for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
      return output;
    };
    const pageContent = encode('q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n');
    const objects = [
      encode('<< /Type /Catalog /Pages 2 0 R >>'),
      encode('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'),
      encode('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>'),
      join([encode(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`), imageBytes, encode('\nendstream')]),
      join([encode(`<< /Length ${pageContent.length} >>\nstream\n`), pageContent, encode('endstream')])
    ];
    const chunks = [encode('%PDF-1.4\n%RR\n')];
    const offsets = [0];
    let byteLength = chunks[0].length;
    objects.forEach((object, index) => {
      offsets.push(byteLength);
      const block = join([encode(`${index + 1} 0 obj\n`), object, encode('\nendobj\n')]);
      chunks.push(block); byteLength += block.length;
    });
    const xrefOffset = byteLength;
    let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let index = 1; index < offsets.length; index++) xref += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`;
    chunks.push(encode(`${xref}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`));
    const blob = new Blob([join(chunks)], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ruchi-Raagam-Invoice-${String(order.id).replace(/[^a-z0-9-]/gi, '')}.pdf`;
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const updateCustomerStatus = async (order, status) => {
    if (statusBusy || order.status !== 'new') return;
    statusBusy = true;
    try {
      if (uuidPattern.test(order.id)) {
        const client = await window.rrSupabaseReady;
        if (!client) throw new Error('Shared order service is not connected.');
        const { data, error } = await client.rpc('update_customer_order_status', {
          p_order_id: order.id,
          p_phone: activeLookup?.phone || phoneField.value,
          p_status: status
        });
        if (error) throw error;
        if (!data) {
          if (activeLookup) await track(activeLookup.id, activeLookup.phone, true);
          return;
        }
      } else {
        const orders = JSON.parse(localStorage.getItem('ruchi-raagam-orders-v1') || '[]');
        const index = orders.findIndex(item => item.id === order.id && digits(item.customer?.phone) === digits(activeLookup?.phone || phoneField.value));
        if (index < 0) return;
        orders[index] = { ...orders[index], status, updatedAt: new Date().toISOString() };
        localStorage.setItem('ruchi-raagam-orders-v1', JSON.stringify(orders));
        window.dispatchEvent(new CustomEvent('rr:local-orders-changed', { detail: orders }));
      }
      const refreshed = await lookup(order.id, activeLookup?.phone || phoneField.value);
      if (refreshed) renderStatus(refreshed);
    } catch (error) {
      message.textContent = t(`Could not update order status: ${error.message || 'Try again.'}`, `ఆర్డర్ స్థితిని మార్చలేకపోయాం: ${error.message || 'మళ్లీ ప్రయత్నించండి.'}`);
    } finally { statusBusy = false; }
  };

  document.addEventListener('click', event => {
    const button = event.target.closest('.tracking-cancel-button');
    if (!button || !lastOrder || lastOrder.status !== 'new') return;
    const age = Date.now() - new Date(lastOrder.createdAt || lastOrder.created_at).getTime();
    if (age >= CANCEL_WINDOW_MS) return;
    if (!window.confirm(t('Cancel this order?', 'ఈ ఆర్డర్‌ను రద్దు చేయాలా?'))) return;
    updateCustomerStatus(lastOrder, 'cancelled');
  });

  const lookup = async (id, phone) => {
    const client = await window.rrSupabaseReady;
    if (client && uuidPattern.test(id)) {
      const { data, error } = await client.rpc('track_customer_order', { p_order_id: id, p_phone: phone });
      if (error) throw error;
      const order = Array.isArray(data) ? data[0] : data;
      if (!order) return null;
      return { id: order.id, status: order.status, fulfillment: order.fulfillment, createdAt: order.created_at, updatedAt: order.updated_at, deliveryPerson: order.delivery_person || '', customerName: order.customer_name || '', address: order.address || '', pincode: order.pincode || '', items: order.items || [], subtotal: order.subtotal, deliveryCharge: order.delivery_charge, packagingCharge: order.packaging_charge, platformFee: order.platform_fee, gstCharge: order.gst_charge, tip: order.tip, discount: order.discount, couponCode: order.coupon_code || '', total: order.total, payment: order.payment_method || '', paymentStatus: order.payment_status || '' };
    }
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem('ruchi-raagam-orders-v1') || '[]'); } catch { /* ignore invalid local storage */ }
    const local = orders.find(order => order.id === id && digits(order.customer?.phone) === digits(phone));
    return local || null;
  };

  const track = async (id, phone, quiet = false) => {
    if (!id || !phone) return;
    if (!uuidPattern.test(id) && !localIdPattern.test(id)) {
      message.textContent = t('Enter the order reference shown after you place the order.', 'ఆర్డర్ చేసిన తర్వాత కనిపించే రిఫరెన్స్‌ను నమోదు చేయండి.');
      result.hidden = true;
      return;
    }
    if (!quiet) {
      dismissedOrderId = null;
      message.textContent = t('Looking up your order…', 'మీ ఆర్డర్ వివరాలు చూస్తున్నాం…');
      result.hidden = true;
    }
    try {
      const order = await lookup(id, phone);
      if (!order) {
        if (!quiet) {
          message.textContent = t('No order matched that reference and phone number.', 'ఆ రిఫరెన్స్, ఫోన్ నంబర్‌తో ఆర్డర్ కనబడలేదు. వివరాలు సరిచూసి మళ్లీ ప్రయత్నించండి.');
        }
        return;
      }
      message.textContent = order.backend || uuidPattern.test(id)
        ? t('Status refreshes automatically while this page is open.', 'ఈ పేజీ తెరిచి ఉన్నప్పుడు స్థితి ఆటోమేటిక్‌గా అప్‌డేట్ అవుతుంది.')
        : t('Showing this browser’s saved status. Connect the shared backend to track on other devices.', 'ఈ బ్రౌజర్‌లో సేవ్ అయిన స్థితిని చూపిస్తున్నాం. ఇతర పరికరాల్లో ట్రాక్ చేయడానికి shared backend కనెక్ట్ చేయండి.');
      renderStatus(order);
    } catch (error) {
      if (!quiet) {
        message.textContent = t(`Could not check the order: ${error.message || 'Try again.'}`, `ఆర్డర్‌ను చూడలేకపోయాం: ${error.message || 'మళ్లీ ప్రయత్నించండి.'}`);
      }
    }
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const id = idField.value.trim();
    const phone = phoneField.value.trim();
    activeLookup = { id, phone };
    submit.disabled = true;
    clearInterval(pollTimer);
    try { await track(id, phone); }
    finally {
      submit.disabled = false;
      pollTimer = setInterval(() => {
        if (activeLookup && !document.hidden && !['delivered', 'picked_up', 'cancelled'].includes(lastOrder?.status)) track(activeLookup.id, activeLookup.phone, true);
      }, 20000);
    }
  });

  const trackLink = document.createElement('a');
  trackLink.className = 'text-link tracking-confirmation-link';
  trackLink.href = '#track-order';
  trackLink.hidden = true;
  trackLink.textContent = 'Track this order ↗';
  quickCancel.after(trackLink);

  const setOrderReference = async order => {
    const id = String(order?.id || '');
    if (!uuidPattern.test(id) && !localIdPattern.test(id)) return;
    idField.value = id;
    phoneField.value = order.customer?.phone || phoneField.value;
    trackLink.hidden = false;
    trackLink.textContent = t(`Track this order · ${id} ↗`, `ఈ ఆర్డర్‌ను ట్రాక్ చేయండి · ${id} ↗`);
    if (receipt) {
      const receiptLines = receipt.textContent.split('\n').filter(line => !/^(Tracking reference|ట్రాకింగ్ రిఫరెన్స్):/.test(line));
      receiptLines.push(`${t('Tracking reference', 'ట్రాకింగ్ రిఫరెన్స్')}: ${id}`);
      receipt.textContent = receiptLines.join('\n');
    }
    activeLookup = { id, phone: phoneField.value };
    await track(activeLookup.id, activeLookup.phone);
    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (activeLookup && !document.hidden && !['delivered', 'picked_up', 'cancelled'].includes(lastOrder?.status)) track(activeLookup.id, activeLookup.phone, true);
    }, 20000);
  };

  window.addEventListener('rr:order-added', event => setOrderReference(event.detail));
  window.addEventListener('rr:order-cloud-saved', event => setOrderReference(event.detail));
  window.addEventListener('rr:local-orders-changed', () => {
    if (activeLookup && !uuidPattern.test(activeLookup.id)) track(activeLookup.id, activeLookup.phone, true);
  });
  const syncTrackingLanguage = () => {
    if (!lastOrder) return;
    renderStatus(lastOrder);
    if (!trackLink.hidden) trackLink.textContent = t(`Track this order · ${idField.value} ↗`, `ఈ ఆర్డర్‌ను ట్రాక్ చేయండి · ${idField.value} ↗`);
  };
  const languageObserver = new MutationObserver(() => {
    const telugu = document.documentElement.lang === 'te';
    section.querySelectorAll('[data-en][data-te]').forEach(element => { element.textContent = element.dataset[telugu ? 'te' : 'en']; });
    idField.placeholder = telugu ? 'ఆర్డర్ రిఫరెన్స్ నమోదు చేయండి' : 'Order reference from your confirmation';
    phoneField.placeholder = telugu ? 'ఆర్డర్‌లో ఇచ్చిన ఫోన్ నంబర్' : 'Phone number used for the order';
    document.querySelectorAll('.tracking-cancel-button').forEach(button => { button.textContent = telugu ? 'ఆర్డర్ రద్దు చేయండి' : 'Cancel order'; });
    syncTrackingLanguage();
  });
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
