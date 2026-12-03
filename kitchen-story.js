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
        <div class="eyebrow" data-en="Chef’s pick" data-te="చెఫ్ ఎంపిక">Chef’s pick</div>
        <h2 id="kitchenStoryTitle" data-en="Andhra Dum Pulav." data-te="ఆంధ్రా దమ్ పులావ్.">Andhra Dum Pulav.</h2>
        <p data-en="A fragrant classic, slow-cooked with warm whole spices and our signature house masala. Your chef recommends it for your next meal." data-te="సువాసనగల మసాలాలు, మా ప్రత్యేక హౌస్ మసాలాతో నెమ్మదిగా దమ్‌లో వండిన ప్రత్యేక వంటకం. ఈసారి భోజనానికి మా చెఫ్ సిఫార్సు.">A fragrant classic, slow-cooked with warm whole spices and our signature house masala. Your chef recommends it for your next meal.</p>
        <div class="kitchen-story-points">
          <span data-en="Slow dum-cooked" data-te="నెమ్మదిగా దమ్‌లో వండినది">Slow dum-cooked</span>
          <span data-en="Andhra spices" data-te="ఆంధ్రా మసాలాలు">Andhra spices</span>
          <span data-en="Chef recommended" data-te="చెఫ్ సిఫార్సు">Chef recommended</span>
        </div>
        <button class="chef-pick-button" type="button" data-en="See it on the menu" data-te="మెనూలో చూడండి">See it on the menu</button>
      </div>
    </div>`;
  reviews.before(section);

  const chefImage = section.querySelector('.kitchen-story-art img');
  chefImage.addEventListener('error', () => {
    if (chefImage.dataset.fallbackTried) return;
    chefImage.dataset.fallbackTried = 'true';
    chefImage.src = './assets/chef-cartoon.png';
  });

  section.querySelector('.chef-pick-button').addEventListener('click', () => {
    document.querySelector('.menu-see-all')?.click();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
