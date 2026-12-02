(() => {
  const banner = document.getElementById('festivalGreeting');
  if (!banner) return;

  const dateInIndia = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return `${values.year}-${values.month}-${values.day}`;
  };

  const today = dateInIndia();
  const year = Number(today.slice(0, 4));
  const campaigns = [];
  for (let calendarYear = year - 1; calendarYear <= year + 1; calendarYear += 1) {
    campaigns.push({
      start: `${calendarYear}-12-01`, end: `${calendarYear}-12-25`,
      en: ['Season’s greetings · Ruchi Raagam', 'Merry Christmas!', 'Wishing you a Christmas filled with warmth, good food and happy moments.'],
      te: ['పండుగ శుభాకాంక్షలు · రుచి రాగం', 'క్రిస్మస్ శుభాకాంక్షలు!', 'ఆప్యాయత, రుచికరమైన భోజనం, ఆనంద క్షణాలతో మీ క్రిస్మస్ సాగాలని కోరుకుంటున్నాం.']
    }, {
      start: `${calendarYear}-12-26`, end: `${calendarYear + 1}-01-02`,
      en: ['A fresh year, a fresh celebration', 'Happy New Year!', 'Wishing you a joyful year filled with good food and wonderful moments.'],
      te: ['కొత్త ఏడాది · కొత్త సంబరం', 'నూతన సంవత్సర శుభాకాంక్షలు!', 'మంచి భోజనం, మధురమైన క్షణాలతో మీ కొత్త ఏడాది ఆనందంగా సాగాలని కోరుకుంటున్నాం.']
    });
  }

  const campaign = campaigns.find(item => today >= item.start && today <= item.end);
  if (!campaign) return;

  const render = () => {
    const language = document.documentElement.lang === 'te' ? 'te' : 'en';
    const [kicker, title, message] = campaign[language];
    document.getElementById('festivalGreetingKicker').textContent = kicker;
    document.getElementById('festivalGreetingTitle').textContent = title;
    document.getElementById('festivalGreetingMessage').textContent = message;
    const link = document.getElementById('festivalGreetingLink');
    link.textContent = link.dataset[language];
    banner.hidden = false;
  };

  render();
  new MutationObserver(render).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });
})();
