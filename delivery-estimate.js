(() => {
  const form = document.getElementById('checkoutForm');
  if (!form) return;

  const te = () => document.documentElement.lang === 'te';
  const paymentOptions = document.getElementById('paymentOptions');
  window.rrAddPaymentChoices = container => {
    if (!container || container.querySelector('[value="gpay"]')) return;
    const choices = [
      ['gpay', 'Google Pay', 'GPay', 'Pay with Google Pay in secure checkout', 'సురక్షిత checkout‌లో Google Pay‌తో చెల్లించండి'],
      ['paytm', 'Paytm', 'Paytm', 'Pay with Paytm in secure checkout', 'సురక్షిత checkout‌లో Paytm‌తో చెల్లించండి'],
    ];
    choices.forEach(([value, title, mark, hintEn, hintTe]) => {
      const label = document.createElement('label');
      label.className = `payment-option ${value}-option`;
      label.innerHTML = `<input type="radio" name="payment" value="${value}"><span class="payment-app-mark" aria-hidden="true">${mark}</span><span class="payment-option-copy">${title}<small class="payment-option-hint" data-en="${hintEn}" data-te="${hintTe}">${te() ? hintTe : hintEn}</small></span>`;
      container.append(label);
    });
  };

  const address = form.elements.namedItem('address');
  const area = form.elements.namedItem('landmark');
  const pincode = form.elements.namedItem('pincode');
  const distance = form.elements.namedItem('distanceKm');
  const pricing = form.querySelector('.pricing-inputs');
  if (!address || !area || !pincode || !distance || !pricing) return;

  const panel = document.createElement('div');
  panel.className = 'delivery-estimate';
  panel.id = 'deliveryEstimate';
  panel.setAttribute('aria-live', 'polite');
  panel.innerHTML = `<div><strong class="delivery-estimate-title"></strong><p class="delivery-estimate-status"></p><small class="delivery-estimate-note"></small></div><button class="delivery-estimate-button" type="button"></button>`;
  pricing.before(panel);
  const title = panel.querySelector('.delivery-estimate-title');
  const status = panel.querySelector('.delivery-estimate-status');
  const note = panel.querySelector('.delivery-estimate-note');
  const button = panel.querySelector('button');
  const restaurant = 'SR Nagar, Near Venkateswara Temple, Hyderabad 500038, India';
  const prepMinutes = 25;
  let mapsPromise;
  let previousDestination = '';
  let lastEstimate = null;
  let busy = false;

  const copy = () => {
    title.textContent = te() ? 'Google Maps డెలివరీ అంచనా' : 'Google Maps delivery estimate';
    button.textContent = te() ? 'దూరం లెక్కించు' : 'Calculate distance';
    note.textContent = te()
      ? `Maps route ఉన్నప్పుడు traffic time వాడతాం; లేకపోతే ${prepMinutes} నిమిషాల వంట సమయం + ప్రతి km‌కు సుమారు 3 నిమిషాలు.`
      : `Uses Maps traffic time when available; otherwise ${prepMinutes} min preparation + about 3 min per km.`;
    if (lastEstimate) {
      status.textContent = te()
        ? `రోడ్ దూరం ${lastEstimate.km.toFixed(1)} km · సుమారు ${lastEstimate.totalMinutes} నిమిషాల్లో చేరుతుంది${lastEstimate.source === 'distance' ? ' (km ఆధారిత అంచనా)' : ''}.`
        : `Road distance ${lastEstimate.km.toFixed(1)} km · estimated arrival in about ${lastEstimate.totalMinutes} minutes${lastEstimate.source === 'distance' ? ' (distance-based estimate)' : ''}.`;
    } else if (!status.textContent || status.dataset.kind === 'idle') {
      status.textContent = te() ? 'చిరునామా, ప్రాంతం, పిన్‌కోడ్ నమోదు చేయండి.' : 'Enter your address, area and pincode.';
      status.dataset.kind = 'idle';
    }
    const mapLink = document.querySelector('.restaurant-map-link');
    if (mapLink) mapLink.textContent = te() ? 'Google Maps‌లో దారి చూడండి ↗' : 'Open directions in Google Maps ↗';
  };
  copy();
  document.getElementById('languageToggle')?.addEventListener('click', () => setTimeout(copy, 0));

  const destinationText = () => [address.value, area.value, pincode.value, 'Hyderabad, India'].filter(Boolean).join(', ');
  const setStatus = (message, kind = 'idle') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };
  const estimateFromKm = mapsUnavailable => {
    const km = Number(distance.value);
    if (!Number.isFinite(km) || km <= 0) {
      if (mapsUnavailable) setStatus(te()
        ? 'Google Maps API key లేదు. ETA కోసం ముందుగా దూరాన్ని kmలో నమోదు చేయండి.'
        : 'Google Maps is not configured. Enter the distance in km to estimate delivery time.', 'error');
      return;
    }
    const totalMinutes = prepMinutes + Math.ceil(km * 3);
    lastEstimate = { km, totalMinutes, source: 'distance' };
    const fallback = mapsUnavailable ? (te() ? ' · Maps సెటప్ పెండింగ్' : ' · Maps setup pending') : '';
    setStatus(te()
      ? `${km.toFixed(1)} km ఆధారంగా అంచనా: సుమారు ${totalMinutes} నిమిషాలు (వంట ${prepMinutes} నిమిషాలు + ప్రతి km‌కు 3 నిమిషాలు)${fallback}.`
      : `${km.toFixed(1)} km estimate: about ${totalMinutes} minutes (${prepMinutes} min preparation + 3 min per km)${fallback}.`, mapsUnavailable ? 'error' : 'success');
  };
  const loadMaps = () => {
    if (window.google?.maps?.importLibrary) return Promise.resolve();
    if (mapsPromise) return mapsPromise;
    const key = window.RUCHI_RAAGAM_GOOGLE_MAPS_API_KEY;
    if (!key) return Promise.reject(new Error(te()
      ? 'Google Maps API key ఇంకా జోడించలేదు. తాత్కాలికంగా దూరాన్ని manual‌గా నమోదు చేయండి.'
      : 'Google Maps is not configured yet. Enter the distance manually for now.'));
    mapsPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async`;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error(te() ? 'Google Maps లోడ్ కాలేదు. API key సెట్టింగ్స్ చూడండి.' : 'Google Maps did not load. Check the API key settings.'));
      document.head.append(script);
    });
    return mapsPromise;
  };

  const calculate = async () => {
    const destination = destinationText();
    if (!address.value.trim() || !area.value.trim() || !/^\d{6}$/.test(pincode.value.trim())) {
      setStatus(te() ? 'ముందుగా పూర్తి చిరునామా, ప్రాంతం, 6 అంకెల పిన్‌కోడ్ ఇవ్వండి.' : 'Enter the full address, area and 6-digit pincode first.', 'error');
      return;
    }
    if (busy || destination === previousDestination) return;
    busy = true;
    button.disabled = true;
    setStatus(te() ? 'Google Maps రోడ్ దూరం లెక్కిస్తోంది…' : 'Calculating road distance with Google Maps…', 'loading');
    try {
      await loadMaps();
      const { Route } = await google.maps.importLibrary('routes');
      const { routes } = await Route.computeRoutes({
        origin: restaurant,
        destination,
        travelMode: 'DRIVING',
        routingPreference: 'TRAFFIC_AWARE',
        departureTime: new Date(),
        fields: ['distanceMeters', 'durationMillis'],
      });
      const route = routes?.[0];
      if (!route?.distanceMeters || !route?.durationMillis) throw new Error(te() ? 'ఈ చిరునామాకు రూట్ దొరకలేదు.' : 'No route found for this address.');
      const km = route.distanceMeters / 1000;
      const travelMinutes = Math.ceil(route.durationMillis / 60000);
      const totalMinutes = travelMinutes + prepMinutes;
      lastEstimate = { km, totalMinutes, source: 'maps' };
      distance.value = km.toFixed(1);
      distance.dispatchEvent(new Event('input', { bubbles: true }));
      previousDestination = destination;
      setStatus(te()
        ? `రోడ్ దూరం ${km.toFixed(1)} km · సుమారు ${totalMinutes} నిమిషాల్లో చేరుతుంది.`
        : `Road distance ${km.toFixed(1)} km · estimated arrival in about ${totalMinutes} minutes.`, 'success');
    } catch (error) {
      if (!window.RUCHI_RAAGAM_GOOGLE_MAPS_API_KEY) estimateFromKm(true);
      else setStatus(error.message || (te() ? 'దూరం లెక్కించలేకపోయాం.' : 'Could not calculate the route.'), 'error');
    } finally {
      busy = false;
      button.disabled = false;
    }
  };
  button.addEventListener('click', calculate);
  distance.addEventListener('input', () => { if (!busy) estimateFromKm(false); });
  [address, area, pincode].forEach(field => field.addEventListener('change', () => { previousDestination = ''; calculate(); }));
  [area, pincode].forEach(field => field.addEventListener('blur', () => { if (address.value.trim()) calculate(); }));

  const findUs = document.querySelector('#visit .visit-details .detail');
  if (findUs && !findUs.querySelector('.restaurant-map-link')) {
    const map = document.createElement('a');
    map.className = 'restaurant-map-link';
    map.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(restaurant)}`;
    map.target = '_blank';
    map.rel = 'noopener noreferrer';
    map.textContent = 'Open directions in Google Maps ↗';
    findUs.append(document.createElement('br'), map);
  }
})();
