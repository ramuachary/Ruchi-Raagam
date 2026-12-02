(() => {
  const reviews = document.querySelector('#reviews');
  if (!reviews || document.querySelector('#kitchenStory')) return;

  const section = document.createElement('section');
  section.className = 'kitchen-story';
  section.id = 'kitchenStory';
  section.setAttribute('aria-labelledby', 'kitchenStoryTitle');
  section.innerHTML = `
    <div class="wrap kitchen-story-grid">
      <div class="kitchen-story-art">
        <img src="./chef-cartoon.png" alt="Cartoon chef presenting a bowl of Andhra biryani in a warm kitchen" loading="lazy">
      </div>
      <div class="kitchen-story-copy">
        <div class="eyebrow" data-en="Our story" data-te="మా కథ">Our story</div>
        <h2 id="kitchenStoryTitle" data-en="Five years of Andhra warmth." data-te="ఐదేళ్లుగా ఆంధ్రా ఆత్మీయత.">Five years of Andhra warmth.</h2>
        <p data-en="Five years ago, Ruchi Raagam began with a love for Andhra flavours and a wish to share comforting, freshly prepared meals. Today, we continue that journey with aromatic spices, fresh ingredients and the warmth of food made with care." data-te="ఐదేళ్ల క్రితం ఆంధ్రా రుచులపై ప్రేమతో, తాజాగా తయారైన ఆప్యాయమైన భోజనాన్ని మీతో పంచుకోవాలనే ఆశయంతో Ruchi Raagam ప్రయాణం మొదలైంది. ఈ రోజూ సువాసనగల మసాలాలు, తాజా పదార్థాలు, శ్రద్ధతో చేసిన వంటకాలతో ఆ ప్రయాణాన్ని కొనసాగిస్తున్నాం.">Five years ago, Ruchi Raagam began with a love for Andhra flavours and a wish to share comforting, freshly prepared meals. Today, we continue that journey with aromatic spices, fresh ingredients and the warmth of food made with care.</p>
        <div class="kitchen-story-points">
          <span data-en="Five years of flavour" data-te="ఐదేళ్ల రుచుల ప్రయాణం">Five years of flavour</span>
          <span data-en="Andhra spices" data-te="ఆంధ్రా మసాలాలు">Andhra spices</span>
          <span data-en="Made with care" data-te="శ్రద్ధతో తయారీ">Made with care</span>
        </div>
      </div>
    </div>`;
  reviews.before(section);

  const chefImage = section.querySelector('.kitchen-story-art img');
  chefImage.addEventListener('error', () => {
    if (chefImage.dataset.fallbackTried) return;
    chefImage.dataset.fallbackTried = 'true';
    chefImage.src = './assets/chef-cartoon.png';
  });

  const updateCopy = () => {
    const telugu = document.documentElement.lang === 'te';
    section.querySelectorAll('[data-en][data-te]').forEach((node) => {
      node.textContent = node.dataset[telugu ? 'te' : 'en'];
    });
  };
  updateCopy();
  new MutationObserver(updateCopy).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
