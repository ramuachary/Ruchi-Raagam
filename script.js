const languageCopy=[
      ['.links a',['Menu Card','Reviews'],['మెనూ కార్డ్','రివ్యూలు']],
      ['.menu-hint',['Tap a dish photo or name to see serving size and sides.'],['సర్వింగ్ వివరాలు, సైడ్స్ చూడటానికి వంటకం ఫోటో లేదా పేరుపై నొక్కండి.']],
      ['.nav-cta',['Order Now'],['ఇప్పుడే ఆర్డర్ చేయండి']],
      ['.hero-welcome',['Hello Hyderabad! Ruchi Raagam welcomes you.'],['నమస్తే హైదరాబాద్! రుచి రాగంకు స్వాగతం.']],
      ['.hero-content .eyebrow',['OUR MENU'],['మా మెనూ']],
      ['.hero-content h1',['Made to be remembered.'],['మరచిపోలేని రుచి.']],
      ['.hero-content p',['Andhra’s bold flavours, crafted with tradition,<br>served with love.'],['సంప్రదాయ ఆంధ్ర రుచులు,<br>ప్రేమతో వడ్డిస్తాం.']],
      ['.hero-note',['<i class="note-dot"></i> Andhra warmth, in every bite.'],['<i class="note-dot"></i> ప్రతి ముద్దలో ఆంధ్రా ఆప్యాయత.']],
      ['.ticker-inner span',['Big flavour, from Andhra <b>✦</b>','Cooked fresh every day <b>✦</b>','Come hungry, leave happy <b>✦</b>'],['ఆంధ్రా ఘాటు రుచి <b>✦</b>','ప్రతిరోజూ తాజాగా వంట <b>✦</b>','ఆకలితో రండి, ఆనందంగా వెళ్లండి <b>✦</b>']],
      ['#menu .section-head .eyebrow',['OUR MENU'],['మా మెనూ']],
      ['#menu h2',['Andhra Biryani'],['ఆంధ్రా బిర్యానీ']],
      ['.section-intro',['Bold spices, fragrant rice, and unforgettable Andhra flavour.'],['ఆంధ్రా ఘాటు మసాలాలు, సువాసనగల అన్నం, మరచిపోలేని రుచి.']],
      ['.dish-tag',['House favourite','A little heat','Boneless favourite','Family favourite','Crispy & spicy','Slow dum-cooked','Crispy favourite','Pepper & spice','House special','Smoky & spicy','Crispy favourite','Grilled fresh','Street favourite','Juicy & spicy','Veg favourite','Fresh from tandoor','Crispy snack','Toasted fresh','House burger','Seafood favourite','Vegetarian favourite'],['మా ప్రత్యేకం','కాస్త ఘాటు','బోన్‌లెస్ ప్రత్యేకం','కుటుంబ ప్రత్యేకం','కరకరలాడే ఘాటు రుచి','నెమ్మదిగా దమ్‌లో వండినది','కరకరలాడే ప్రత్యేకం','మిరియాల ఘాటు','హౌస్ స్పెషల్','స్మోకీ ఘాటు రుచి','కరకరలాడే ప్రత్యేకం','తాజాగా గ్రిల్ చేసినది','స్ట్రీట్ ఫేవరెట్','జ్యూసీ & ఘాటు','వెజ్ ఫేవరెట్','తందూరీ నుంచి తాజాగా','క్రిస్పీ స్నాక్','తాజాగా టోస్ట్ చేసినది','హౌస్ బర్గర్','సీఫుడ్ ప్రత్యేకం','శాకాహార ప్రత్యేకం']],
      ['.dish-title h3',['Andhra Dum Pulav','Spicy Chicken Biryani','Boneless Chicken Biryani','Full Joint Biryani','Fried Piece Biryani','Chicken Dum Biryani','Chicken 65 Biryani','Pepper Chicken Biryani','Chicken Fry Biryani','Tandoori Chicken','Chicken Lollipop','Grilled Chicken','Egg Roll','Chicken Roll','Paneer Roll','Butter Naan','French Fries','Sandwich','Burger','Prawns Biryani','Mushroom Biryani'],['ఆంధ్రా దమ్ పులావ్','స్పైసీ చికెన్ బిర్యానీ','బోన్‌లెస్ చికెన్ బిర్యానీ','ఫుల్ జాయింట్ బిర్యానీ','ఫ్రైడ్ పీస్ బిర్యానీ','చికెన్ దమ్ బిర్యానీ','చికెన్ 65 బిర్యానీ','పెప్పర్ చికెన్ బిర్యానీ','చికెన్ ఫ్రై బిర్యానీ','తందూరి చికెన్','చికెన్ లాలిపాప్','గ్రిల్డ్ చికెన్','ఎగ్ రోల్','చికెన్ రోల్','పనీర్ రోల్','బటర్ నాన్','ఫ్రెంచ్ ఫ్రైస్','సాండ్‌విచ్','బర్గర్','ప్రాన్స్ బిర్యానీ','మష్రూమ్ బిర్యానీ']],
      ['.quantity-label',Array.from({length:21},()=> 'Quantity'),Array.from({length:21},()=> 'పరిమాణం')],
      ['.summary-label',['Items subtotal'],['వంటకాల మొత్తం']],
      ['.portion-label',Array.from({length:21},()=> 'Portion'),Array.from({length:21},()=> 'పోర్షన్')],
      ['.portion-select option',[...Array.from({length:10},()=>['Half portion · ₹149','Full portion · ₹300']).flat(),'Half portion · ₹100','Full portion · ₹180','Half portion · ₹149','Full portion · ₹300','Half portion · ₹150','Full portion · ₹280','Half portion · ₹120','Full portion · ₹250'],[...Array.from({length:10},()=>['హాఫ్ పోర్షన్ · ₹149','ఫుల్ పోర్షన్ · ₹300']).flat(),'హాఫ్ పోర్షన్ · ₹100','ఫుల్ పోర్షన్ · ₹180','హాఫ్ పోర్షన్ · ₹149','ఫుల్ పోర్షన్ · ₹300','హాఫ్ పోర్షన్ · ₹150','ఫుల్ పోర్షన్ · ₹280','హాఫ్ పోర్షన్ · ₹120','ఫుల్ పోర్షన్ · ₹250']],
      ['#checkoutOpen',['Proceed to order'],['ఆర్డర్ కొనసాగించండి']],
      ['.checkout-copy .eyebrow',['Delivery details'],['డెలివరీ వివరాలు']],
      ['.checkout-copy h3',['Get your order delivered.'],['మీ ఆర్డర్‌కు డెలివరీ వివరాలు.']],
      ['.checkout-copy p',['Add your delivery address and contact number to prepare the order.'],['ఆర్డర్ సిద్ధం చేయడానికి మీ డెలివరీ చిరునామా, ఫోన్ నంబర్ నమోదు చేయండి.']],
      ['.checkout-form > label .field-label',['Full name','Phone number','Delivery address','Landmark','Delivery pincode'],['పూర్తి పేరు','ఫోన్ నంబర్','డెలివరీ చిరునామా','దగ్గరలోని గుర్తు','డెలివరీ పిన్‌కోడ్']],
      ['.payment-method-label',['Payment method'],['చెల్లింపు విధానం']],
      ['.payment-option-copy',['Cash on delivery','UPI','PhonePe','Internet Banking'],['డెలివరీ సమయంలో నగదు','UPI','PhonePe','ఇంటర్నెట్ బ్యాంకింగ్']],
      ['#paymentNote',['Pay cash when your order arrives.'],['ఆర్డర్ వచ్చినప్పుడు నగదు చెల్లించండి.']],
      ['.optional',['(optional)','(optional)'],['(ఐచ్ఛికం)','(ఐచ్ఛికం)']],
      ['#confirmOrderButton',['Confirm order'],['ఆర్డర్‌ను నిర్ధారించండి']],
      ['.order-confirmation h3',['Order confirmed!'],['ఆర్డర్ నిర్ధారించబడింది!']],
      ['.order-confirmation p',['Your order request is ready. Send it to the restaurant using one of the options below.'],['మీ ఆర్డర్ అభ్యర్థన సిద్ధంగా ఉంది. కింద ఉన్న మార్గాల్లో ఒకదాని ద్వారా రెస్టారెంట్‌కు పంపండి.']],
      ['#sendEmailOrder',['Send order by email'],['Email ద్వారా ఆర్డర్ పంపండి']],
      ['#sendWhatsApp',['Send order on WhatsApp'],['WhatsApp ద్వారా ఆర్డర్ పంపండి']],
      ['#copyOrder',['Copy order details'],['ఆర్డర్ వివరాలు కాపీ చేయండి']],
      ['#help .eyebrow',['Customer help'],['కస్టమర్ సహాయం']],
      ['#helpTitle',['How can we help?'],['మేమెలా సహాయపడగలం?']],
      ['#trackOrderTitle',['Track your order'],['మీ ఆర్డర్‌ను ట్రాక్ చేయండి']],
      ['#trackOrderIntro',['Enter the order reference and the phone number used at checkout to see the latest status.'],['తాజా స్థితి చూడటానికి ఆర్డర్ రిఫరెన్స్, చెక్‌అవుట్‌లో ఇచ్చిన ఫోన్ నంబర్ నమోదు చేయండి.']],
      ['#trackOrderIdLabel',['Order reference'],['ఆర్డర్ రిఫరెన్స్']],
      ['#trackPhoneLabel',['Phone number'],['ఫోన్ నంబర్']],
      ['#trackOrderSubmit',['Find my order'],['నా ఆర్డర్‌ను చూపించు']],

      ['.dish-copy p',['Long grain rice, slow dum, warm whole spices and our signature house masala.','Juicy chicken and fragrant basmati rice, layered with chilli and toasted spices.','Tender boneless chicken, dum-cooked with aromatic rice and our house masala.','Whole chicken joint layered into aromatic basmati rice and slow-cooked dum style.','Spiced basmati rice topped with juicy, crispy fried chicken pieces.','Classic chicken biryani sealed and slow-cooked with fragrant spices.','Spicy chicken 65 pieces tossed with fragrant basmati rice and Andhra masala.','Chicken and basmati rice with bold black pepper, curry leaves and warm spices.','Golden fried chicken served over spicy rice with onions and fresh herbs.','Charcoal-roasted chicken marinated in yogurt, chilli and tandoori spices.','Crispy chicken lollipops tossed in a bold Andhra chilli-garlic glaze.','Juicy grilled chicken with house herbs, pepper and a squeeze of lemon.','Spiced egg and fresh onions wrapped in a flaky paratha.','Spiced chicken wrapped in a freshly toasted paratha.','Grilled paneer, peppers and onion rolled in a flaky paratha.','Soft tandoor-baked naan brushed with melted butter.','Golden crispy fries served hot with a dip.','Toasted sandwich filled with chicken, cheese and fresh vegetables.','Crispy chicken patty with lettuce in a toasted bun.','Juicy prawns layered with fragrant basmati rice and Andhra spices.','Golden mushrooms and basmati rice cooked with warm Andhra spices.'],['సువాసనగల బాస్మతి బియ్యం, మసాలాలతో నెమ్మదిగా దమ్‌లో వండిన మా ప్రత్యేక పులావ్.','మెత్తని చికెన్, బాస్మతి బియ్యం, మిర్చి మరియు ఘాటైన మసాలాల పొరలతో.','బోన్‌లెస్ చికెన్‌ను సువాసనగల బియ్యం, మా ప్రత్యేక మసాలాతో దమ్‌లో వండిన బిర్యానీ.','మొత్తం చికెన్ జాయింట్‌ను సువాసనగల బాస్మతి బియ్యంతో కలిపి నెమ్మదిగా దమ్‌లో వండిన బిర్యానీ.','మసాలా బాస్మతి బియ్యంపై కరకరలాడే, జ్యూసీ ఫ్రైడ్ చికెన్ ముక్కలు.','సువాసనగల మసాలాలతో సీల్ చేసి నెమ్మదిగా దమ్‌లో వండిన క్లాసిక్ చికెన్ బిర్యానీ.','ఆంధ్రా మసాలా, సువాసనగల బాస్మతి బియ్యంతో కలిపిన ఘాటైన చికెన్ 65 ముక్కలు.','మిరియాలు, కరివేపాకు, ఘాటైన మసాలాలతో చికెన్ మరియు బాస్మతి బియ్యం.','ఉల్లిపాయలు, తాజా ఆకుకూరలతో స్పైసీ రైస్‌పై గోల్డెన్ ఫ్రైడ్ చికెన్.','పెరుగు, మిర్చి మరియు తందూరి మసాలాతో చార్కోల్‌పై కాల్చిన చికెన్.','ఆంధ్రా మిర్చి-వెల్లుల్లి సాస్‌లో కలిపిన కరకరలాడే చికెన్ లాలిపాప్స్.','ఇంటి హెర్బ్స్, మిరియాలు, నిమ్మరసంతో జ్యూసీ గ్రిల్డ్ చికెన్.','మసాలా గుడ్డు, తాజా ఉల్లిపాయలు మరియు పెనం మీద కాల్చిన పరాటాతో చేసిన ఎగ్ రోల్.','తాజాగా కాల్చిన పరాటాలో మసాలా చికెన్‌తో చేసిన రోల్.','గ్రిల్ చేసిన పనీర్, క్యాప్సికం మరియు ఉల్లిపాయలతో పరాటాలో చుట్టిన రోల్.','తందూరీలో కాల్చి వెన్న రాసిన మెత్తని నాన్.','వేడి వేడిగా డిప్‌తో అందించే గోల్డెన్ క్రిస్పీ ఫ్రైస్.','చికెన్, చీజ్ మరియు తాజా కూరగాయలతో టోస్ట్ చేసిన సాండ్‌విచ్.','టోస్ట్ చేసిన బన్‌లో లెట్యూస్‌తో క్రిస్పీ చికెన్ ప్యాటీ.','సువాసనగల బాస్మతి బియ్యం, ఆంధ్రా మసాలాలతో కలిపిన జ్యూసీ రొయ్యలు.','ఘాటైన ఆంధ్రా మసాలాలతో వండిన బాస్మతి బియ్యం, గోల్డెన్ మష్రూమ్స్.']],
      ['.menu-action .text-link',['See the full menu <span>↗</span>'],['పూర్తి మెనూ చూడండి <span>↗</span>']],
      ['.review-intro .eyebrow',['Your feedback matters'],['మీ అభిప్రాయం మాకు ముఖ్యం']],
      ['.review-intro h2',['Had a good meal?<br>Tell us about it.'],['భోజనం నచ్చిందా?<br>మీ అభిప్రాయం చెప్పండి.']],
      ['.review-intro > p',['Your review goes straight to our team and appears in the restaurant dashboard.'],['మీ సమీక్ష నేరుగా మా బృందానికి, రెస్టారెంట్ డాష్‌బోర్డ్‌కు చేరుతుంది.']],
      ['.review-note span:nth-child(2)',['Thank you for supporting local Andhra food.'],['స్థానిక ఆంధ్రా వంటకాలను ఆదరిస్తున్నందుకు ధన్యవాదాలు.']],
      ['.review-form .eyebrow',['Leave a review'],['రివ్యూ ఇవ్వండి']],
      ['.review-name-label',['Your name <span>(optional)</span>'],['మీ పేరు <span>(ఐచ్ఛికం)</span>']],
      ['#ratingLabel',['Your rating'],['మీ రేటింగ్']],
      ['.review-message-label',['Your review'],['మీ సమీక్ష']],
      ['#reviewSubmit',['Send review'],['సమీక్ష పంపండి']],
      ['#visit .visit-copy .eyebrow',['Your table is waiting'],['మీ కోసం బల్ల సిద్ధంగా ఉంది']],
      ['#visit .visit-copy h2',['Come hungry.<br>Leave happy.'],['ఆకలితో రండి.<br>ఆనందంగా వెళ్లండి.']],
      ['#visit .visit-copy > p',['Drop by for a quick lunch, bring the whole family, or make a night of it. There’s always room at our table.'],['త్వరగా లంచ్‌కు రండి, కుటుంబంతో రండి, లేదా సాయంత్రం భోజనానికి రండి. మా బల్ల దగ్గర మీకెప్పుడూ చోటుంది.']],
      ['.detail-label',['Find us','Hours','Call us','Email us'],['చిరునామా','వేళలు','ఫోన్','ఈమెయిల్']],
      ['.visit-details > div:nth-child(1) .detail',['SR Nagar<br>Near Venkateswara Temple<br>Hyderabad 500038'],['ఎస్.ఆర్. నగర్<br>వెంకటేశ్వర ఆలయం దగ్గర<br>హైదరాబాద్ 500038']],
      ['.visit-details > div:nth-child(2) .detail',['Mon – Sun<br>11:30 am – 10:00 pm'],['సోమ – ఆది<br>ఉదయం 11:30 – రాత్రి 10:00']],
      ['.visit-card .eyebrow',['A little note from us'],['మా నుంచి ఒక చిన్న మాట']],
      ['.visit-card h3',['Stay for seconds.'],['మరోసారి వడ్డించమంటారా?']],
      ['.visit-card > p',['Get the occasional menu update, a peek at what’s cooking, and a reason to start planning dinner.'],['కొత్త మెనూ వివరాలు, మా వంటింటి విశేషాలు, ఇంకా ఈరోజు డిన్నర్‌కి ఒక మంచి కారణం మీ ఇన్‌బాక్స్‌లో పొందండి.']],
      ['#email',['Your email address'],['మీ ఈమెయిల్ చిరునామా']],
      ['#signupForm .button',['Count me in'],['నన్నూ చేర్చండి']],
      ['.foot > div:nth-child(2)',['© '+new Date().getFullYear()+' Ruchi Raagam. Made with a little extra love.'],['© '+new Date().getFullYear()+' Ruchi Raagam. ప్రేమతో వడ్డిస్తున్నాం.']],
      ['.social a',['Instagram','Contact','Help','Staff dashboard'],['ఇన్‌స్టాగ్రామ్','సంప్రదించండి','సహాయం','స్టాఫ్ డాష్‌బోర్డ్']],
      ['.dish[data-category="drinks"] .dish-title h3',["Diet Coke","Monster Energy","Thums Up","Sprite","Fanta"],["డైట్ కోక్","మాన్‌స్టర్ ఎనర్జీ","థమ్స్ అప్","స్ప్రైట్","ఫాంటా"]],
      ['.dish[data-category="drinks"] .quantity-label',Array(5).fill('Quantity'),Array(5).fill('పరిమాణం')],
      ["[data-item=\"chicken-salad\"] .dish-title h3",["Chicken Salad"],["చికెన్ సలాడ్"]],
      ["[data-item=\"chicken-salad\"] .dish-copy p",["Chicken served with salad greens."],["ఆకుకూరలతో చికెన్ సలాడ్."]],
      ["[data-item=\"chicken-salad\"] .portion-select option",["Half · ₹160","Full · ₹300"],["హాఫ్ · ₹160","ఫుల్ · ₹300"]],
      ["[data-item=\"chicken-salad\"] .portion-label",["Portion"],["పోర్షన్"]],
      ["[data-item=\"chicken-salad\"] .quantity-label",["Quantity"],["పరిమాణం"]],
      ["[data-item=\"boiled-chicken\"] .dish-title h3",["Boiled Chicken"],["ఉడికించిన చికెన్"]],
      ["[data-item=\"boiled-chicken\"] .dish-copy p",["Boiled chicken in your choice of portion."],["మీకు నచ్చిన పోర్షన్‌లో ఉడికించిన చికెన్."]],
      ["[data-item=\"boiled-chicken\"] .portion-select option",["Half · ₹200","Full · ₹360"],["హాఫ్ · ₹200","ఫుల్ · ₹360"]],
      ["[data-item=\"boiled-chicken\"] .portion-label",["Portion"],["పోర్షన్"]],
      ["[data-item=\"boiled-chicken\"] .quantity-label",["Quantity"],["పరిమాణం"]],
      ['#menu .dish:nth-of-type(22) .dish-tag',['Warm & comforting'],['వేడిగా, హాయిగా']],
      ['#menu .dish:nth-of-type(22) .dish-title h3',['Chicken Soup'],['చికెన్ సూప్']],
      ['#menu .dish:nth-of-type(22) .dish-copy p',['Golden chicken broth with tender chicken pieces, vegetables and fresh herbs.'],['తాజా ఆకుకూరలు, కూరగాయలతో చికెన్ ముక్కలు కలిపిన వేడి చికెన్ సూప్.']],
      ['#menu .dish:nth-of-type(22) .quantity-label',['Quantity'],['పరిమాణం']],
      ['#menu .dish:nth-of-type(23) .dish-tag',['Pepper & spice'],['మిరియాల ఘాటు']],
      ['#menu .dish:nth-of-type(23) .dish-title h3',['Mutton Soup'],['మటన్ సూప్']],
      ['#menu .dish:nth-of-type(23) .dish-copy p',['Slow-simmered mutton broth with tender pieces, pepper and curry leaves.'],['మెత్తని మటన్ ముక్కలు, మిరియాలు, కరివేపాకుతో నెమ్మదిగా ఉడికించిన సూప్.']],
      ['#menu .dish:nth-of-type(23) .quantity-label',['Quantity'],['పరిమాణం']]
    ];
    let currentLanguage='en';
    const menuCards=[...document.querySelectorAll('.dish')];
    const menuCategoryButtons=[...document.querySelectorAll('.menu-category')];
    const categoryForCard=card=>{if(card.dataset.category)return card.dataset.category;const index=menuCards.indexOf(card);if(index===21||index===22)return'starters';if(index<=8||(index>=19&&index<=20))return'biryani';if(index<=11)return'starters';if(index<=14)return'rolls';return'snacks'};
    const setMenuCategory=category=>{menuCards.forEach(card=>{card.hidden=category!=='all'&&categoryForCard(card)!==category});menuCategoryButtons.forEach(button=>{const active=button.dataset.category===category;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});const heading=document.querySelector('#menu h2');if(heading){const labels={biryani:['Biryanis','బిర్యానీలు'],starters:['Starters','స్టార్టర్స్'],rolls:['Rolls','రోల్స్'],drinks:['Cool Drinks','కూల్ డ్రింక్స్'],snacks:['Snacks','స్నాక్స్'],all:['All dishes','అన్ని వంటకాలు']};heading.textContent=labels[category]?.[currentLanguage==='te'?1:0]||labels.biryani[0]}};
    menuCategoryButtons.forEach(button=>button.addEventListener('click',()=>setMenuCategory(button.dataset.category)));
    document.querySelector('.menu-see-all')?.addEventListener('click',()=>setMenuCategory('all'));
    setMenuCategory('biryani');
    document.querySelectorAll('.quantity-picker').forEach(picker=>picker.classList.toggle('is-empty',Number(picker.querySelector('.qty-value')?.textContent||0)===0));
    const confirmOrderButton=document.querySelector('#checkoutForm > button[type="submit"]');
    if(confirmOrderButton){confirmOrderButton.id='confirmOrderButton';confirmOrderButton.textContent='Confirm order'}
    const dishServingInfo=[
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single: 1 person · Full: 2 people<br>Comes with: raita & salan','సింగిల్: 1 వ్యక్తి · ఫుల్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Single 2 pieces: 1 person · Full 4 pieces: 2 people<br>Comes with: mint chutney, onion & lemon','సింగిల్ 2 ముక్కలు: 1 వ్యక్తి · ఫుల్ 4 ముక్కలు: 2 మంది<br>తోడు: పుదీనా చట్నీ, ఉల్లిపాయ, నిమ్మకాయ'],
      ['Half 4 pieces: 1–2 people · Full 8 pieces: 3–4 people<br>Comes with: mint dip & onion','హాఫ్ 4 ముక్కలు: 1–2 మంది · ఫుల్ 8 ముక్కలు: 3–4 మంది<br>తోడు: పుదీనా డిప్, ఉల్లిపాయ'],
      ['Single 250 g: 1 person · Full 500 g: 2 people<br>Comes with: mint chutney, onion & lemon','సింగిల్ 250 గ్రా: 1 వ్యక్తి · ఫుల్ 500 గ్రా: 2 మంది<br>తోడు: పుదీనా చట్నీ, ఉల్లిపాయ, నిమ్మకాయ'],
      ['One egg roll · Served hot with onion & chutney','ఒక ఎగ్ రోల్ · ఉల్లిపాయ, చట్నీతో వేడిగా అందిస్తాం'],
      ['One chicken roll · Served hot with onion & chutney','ఒక చికెన్ రోల్ · ఉల్లిపాయ, చట్నీతో వేడిగా అందిస్తాం'],
      ['One paneer roll · Served hot with mint chutney','ఒక పనీర్ రోల్ · పుదీనా చట్నీతో వేడిగా అందిస్తాం'],
      ['One butter naan · Pairs well with curry','ఒక బటర్ నాన్ · కర్రీతో బాగుంటుంది'],
      ['One serving · Served with a dip','ఒక సర్వింగ్ · డిప్‌తో అందిస్తాం'],
      ['One sandwich · Served toasted','ఒక సాండ్‌విచ్ · టోస్ట్ చేసి అందిస్తాం'],
      ['One chicken burger · Served with sauce','ఒక చికెన్ బర్గర్ · సాస్‌తో అందిస్తాం'],
      ['Half portion: 1 person · Full portion: 2 people<br>Comes with: raita & salan','హాఫ్ పోర్షన్: 1 వ్యక్తి · ఫుల్ పోర్షన్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['Half portion: 1 person · Full portion: 2 people<br>Comes with: raita & salan','హాఫ్ పోర్షన్: 1 వ్యక్తి · ఫుల్ పోర్షన్: 2 మంది<br>తోడు: రైతా, సాలన్'],
      ['One chicken soup · Served hot','ఒక చికెన్ సూప్ · వేడిగా అందిస్తాం'],
      ['One mutton soup · Served hot with pepper','ఒక మటన్ సూప్ · మిరియాల రుచితో వేడిగా అందిస్తాం'],
      ['500 ml per drink','ఒక డ్రింక్ 500 మి.లీ.'],
      ['500 ml per drink','ఒక డ్రింక్ 500 మి.లీ.'],
      ['Half ₹160 · Full ₹300','హాఫ్ ₹160 · ఫుల్ ₹300'],
      ['Half ₹200 · Full ₹360','హాఫ్ ₹200 · ఫుల్ ₹360'],
      ...Array.from({length:3}, () => ['250 ml per drink','ఒక డ్రింక్ 250 మి.లీ.']),
      ['One scoop serving · Vanilla','ఒక స్కూప్ · వెనిల్లా'],
      ['One scoop serving · Chocolate','ఒక స్కూప్ · చాక్లెట్'],
      ['One scoop serving · Strawberry','ఒక స్కూప్ · స్ట్రాబెర్రీ'],
      ['One scoop serving · Mango','ఒక స్కూప్ · మ్యాంగో'],
      ['One scoop serving · Butterscotch','ఒక స్కూప్ · బటర్‌స్కాచ్'],
      ['Fresh fruit salad · Served chilled','తాజా ఫ్రూట్ సలాడ్ · చల్లగా అందిస్తాం'],
      ['Regular pack ₹350 · Family pack ₹700','రెగ్యులర్ ప్యాక్ ₹350 · ఫ్యామిలీ ప్యాక్ ₹700']
    ];
    document.querySelectorAll('.dish').forEach((card,index)=>{const note=document.createElement('div');note.className='dish-serving';note.hidden=true;note.innerHTML=dishServingInfo[index][0];card.querySelector('.dish-copy p').after(note);const title=card.querySelector('.dish-title h3');title.setAttribute('role','button');title.setAttribute('tabindex','0');title.setAttribute('aria-expanded','false');title.setAttribute('aria-label',`Show serving details for ${title.textContent}`);const toggleDetails=()=>{note.hidden=!note.hidden;title.setAttribute('aria-expanded',String(!note.hidden));title.setAttribute('aria-label',`${note.hidden?'Show':'Hide'} serving details for ${title.textContent}`)};card.addEventListener('click',event=>{if(event.target.closest('button,select,input,textarea,a'))return;toggleDetails()});title.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleDetails()}})});
    const updateServingLanguage=()=>document.querySelectorAll('.dish-serving').forEach((note,index)=>note.innerHTML=dishServingInfo[index][currentLanguage==='te'?1:0]);

    const checkoutForm=document.getElementById('checkoutForm');
    const money=value=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
    const getCartSubtotal=()=>[...document.querySelectorAll('.dish')].reduce((sum,card)=>sum+Number(card.querySelector('.qty-value').textContent)*Number(card.querySelector('.price').textContent.replace(/[^0-9]/g,'')),0);
    const calculateCharges=()=>{const subtotal=getCartSubtotal();const distance=Number(checkoutForm.elements.namedItem("distanceKm").value||0);const delivery=Math.ceil(Math.max(0,distance-7-1e-9))*5;const packaging=subtotal?30:0;const platform=subtotal?5:0;const code=checkoutForm.elements.namedItem("couponCode").value;const coupons={RAGAM10:{minimum:150,discount:Math.round(subtotal*.10),label:"10% off"},WELCOME50:{minimum:350,discount:50,label:"₹50 off"},FEAST15:{minimum:500,discount:Math.round(subtotal*.15),label:"15% off"}};const coupon=coupons[code];const discount=coupon&&subtotal>=coupon.minimum?Math.min(subtotal,coupon.discount):0;const gst=Math.round(Math.max(0,subtotal-discount)*.05);const tip=Number(checkoutForm.elements.namedItem("tip")?.value||0);return{subtotal,distance,delivery,packaging,platform,gst,tip,code,discount,total:subtotal+delivery+packaging+platform+gst+tip-discount,coupon,couponEligible:!!coupon&&subtotal>=coupon.minimum}};
    const refreshCheckoutPrices=()=>{const telugu=currentLanguage==="te";document.getElementById("deliveryDistanceLabel").textContent=telugu?"రెస్టారెంట్ నుంచి దూరం (km)":"Distance from restaurant (km)";document.getElementById("couponLabel").textContent=telugu?"కూపన్ కోడ్":"Coupon code";document.getElementById("pincodeLabel").textContent=telugu?"డెలివరీ పిన్‌కోడ్":"Delivery pincode";document.getElementById("otherChargesToggle").textContent=telugu?"ఇతర ఛార్జీలు":"Other charges";document.getElementById("tipLabel").textContent=telugu?"డెలివరీ పార్ట్‌నర్‌కు టిప్ (ఐచ్ఛికం)":"Tip your delivery partner (optional)";const feeLabels=document.querySelectorAll("#priceBreakdown .price-row span");[telugu?"వంటకాల మొత్తం":"Items subtotal",telugu?"డెలివరీ ఛార్జీ":"Delivery charge",telugu?"ప్యాకేజింగ్ ఛార్జీ":"Packaging fee",telugu?"ప్లాట్‌ఫామ్ ఛార్జీ":"Platform fee",telugu?"రెస్టారెంట్ GST (5%)":"Restaurant GST (5%)",telugu?"కూపన్ తగ్గింపు":"Coupon discount",telugu?"చెల్లించాల్సిన మొత్తం":"Total to pay"].forEach((label,index)=>feeLabels[index].textContent=label);const options=checkoutForm.elements.namedItem("couponCode").options;options[0].textContent=telugu?"కూపన్ వద్దు":"No coupon";options[1].textContent=telugu?"RAGAM10 · 10% తగ్గింపు · ₹150+":"RAGAM10 · 10% off · ₹150+";options[2].textContent=telugu?"WELCOME50 · ₹50 తగ్గింపు · ₹350+":"WELCOME50 · ₹50 off · ₹350+";options[3].textContent=telugu?"FEAST15 · 15% తగ్గింపు · ₹500+":"FEAST15 · 15% off · ₹500+";const tipOptions=checkoutForm.elements.namedItem("tip").options;tipOptions[0].textContent=telugu?"టిప్ వద్దు":"No tip";const price=calculateCharges();document.getElementById("checkoutSubtotal").textContent=money(price.subtotal);document.getElementById("checkoutDeliveryCharge").textContent=money(price.delivery);document.getElementById("checkoutPackaging").textContent=money(price.packaging);document.getElementById("checkoutPlatform").textContent=money(price.platform);document.getElementById("checkoutGst").textContent=money(price.gst);document.getElementById("checkoutDiscount").textContent=`−${money(price.discount)}`;document.getElementById("checkoutGrandTotal").textContent=money(price.total);document.getElementById("orderTotal").textContent=money(price.total);const distanceText=price.distance?`${price.distance} km`:"";document.getElementById("deliveryHint").textContent=telugu?(price.distance>7?`7 km దాటి ${Math.ceil(price.distance-7)} అదనపు km × ₹5 = ${money(price.delivery)} డెలివరీ ఛార్జీ.`:"7 km వరకు డెలివరీ ఉచితం; ఆపై ప్రతి ప్రారంభమైన అదనపు kmకి ₹5."):(price.distance>7?`Beyond 7 km: ${Math.ceil(price.distance-7)} started extra km × ₹5 = ${money(price.delivery)} delivery charge.`:"Free delivery up to 7 km; ₹5 for each started extra kilometre after that.");const note=document.getElementById("couponNote");if(price.code&&!price.couponEligible){note.textContent=telugu?`${price.code} కూపన్‌కు కనీస ఆర్డర్ ${money(price.coupon.minimum)} కావాలి. ₹150 లోపు ఆర్డర్‌లకు తగ్గింపు లేదు.`:`${price.code} needs an item subtotal of ${money(price.coupon.minimum)}. No discount applies below ₹150.`}else{note.textContent=telugu?"₹150 లోపు ఆర్డర్‌లకు తగ్గింపు లేదు. ఒక ఆర్డర్‌కు ఒక కూపన్ మాత్రమే.":"No discount below ₹150. One coupon per order."}};checkoutForm.elements.namedItem("tip").addEventListener("change",refreshCheckoutPrices);
    const updateOrderSummary=()=>{const cards=[...document.querySelectorAll(".dish")];const selected=cards.map(card=>({name:card.querySelector(".dish-title h3").textContent,quantity:Number(card.querySelector(".qty-value").textContent)})).filter(item=>item.quantity>0);const itemCount=selected.reduce((sum,item)=>sum+item.quantity,0);const summary=document.getElementById("orderSummary");summary.hidden=itemCount===0;summary.classList.remove("checkout-opened");document.body.classList.toggle("has-cart",itemCount>0);const count=document.getElementById("orderCount");count.innerHTML=`${currentLanguage==="te"?itemCount+" వంటకాలు":itemCount+" items"}<small class="order-items-preview"></small>`;count.querySelector(".order-items-preview").textContent=selected.map(item=>`${item.name} × ${item.quantity}`).join(" · ");refreshCheckoutPrices()};
    document.querySelector('.menu-grid').addEventListener('change',event=>{if(!event.target.matches('.portion-select'))return;const card=event.target.closest('.dish');card.querySelector('.price').textContent=`₹${event.target.value}`;document.getElementById('orderConfirmation').hidden=true;checkoutForm.hidden=false;updateOrderSummary()});
    document.querySelector('.menu-grid').addEventListener('click',event=>{const button=event.target.closest('.qty-button');if(!button)return;event.rrQuantityHandled=true;const picker=button.closest('.quantity-picker');const value=button.closest('.dish').querySelector('.qty-value');value.textContent=Math.max(0,Math.min(99,Number(value.textContent)+Number(button.dataset.step)));picker.classList.toggle('is-empty',Number(value.textContent)===0);document.getElementById('orderConfirmation').hidden=true;checkoutForm.hidden=false;updateOrderSummary()});
    window.rrQuantityHandlerReady=true;
    window.rrUpdateOrderSummary=updateOrderSummary;

    const checkoutPanel=document.getElementById('checkoutPanel'),orderConfirmation=document.getElementById('orderConfirmation');
    document.getElementById('checkoutOpen').addEventListener('click',()=>{document.getElementById('orderSummary').classList.add('checkout-opened');checkoutPanel.hidden=false;checkoutPanel.scrollIntoView({behavior:'smooth',block:'start'})});
    window.rrCheckoutHandlerReady=true;
    checkoutForm.elements.namedItem('distanceKm').addEventListener('input',refreshCheckoutPrices);checkoutForm.elements.namedItem('couponCode').addEventListener('change',refreshCheckoutPrices);
    checkoutForm.addEventListener('submit',event=>{event.preventDefault();const customer=Object.fromEntries(new FormData(checkoutForm).entries());const selected=[...document.querySelectorAll('.dish')].map(card=>({name:card.querySelector('.dish-title h3').textContent,portion:card.querySelector('.portion-select')?.selectedOptions[0]?.textContent.split('·')[0].trim()||'Single',quantity:Number(card.querySelector('.qty-value').textContent),price:Number(card.querySelector('.price').textContent.replace(/[^0-9]/g,''))})).filter(item=>item.quantity>0);if(!selected.length)return;const price=calculateCharges();const items=selected.map(item=>`${item.quantity} × ${item.name} (${item.portion}) — ${money(item.price*item.quantity)}`);const paymentLabels={cod:['Cash on delivery','డెలివరీ సమయంలో నగదు'],upi:['UPI','UPI'],phonepe:['PhonePe','PhonePe'],internetbanking:['Internet Banking','ఇంటర్నెట్ బ్యాంకింగ్'],razorpay:['Razorpay','Razorpay'],paytm:['Paytm UPI','Paytm UPI'],gpay:['Google Pay','Google Pay'],icici:['ICICI Bank netbanking','ICICI బ్యాంక్ నెట్ బ్యాంకింగ్'],hdfc:['HDFC Bank netbanking','HDFC బ్యాంక్ నెట్ బ్యాంకింగ్']};const selectedPayment=paymentLabels[customer.payment]||paymentLabels.cod;const breakdown=currentLanguage==="te"?[`వంటకాల మొత్తం: ${money(price.subtotal)}`,`దూరం: ${price.distance} km`,`డెలివరీ ఛార్జీ: ${money(price.delivery)}`,`ప్యాకేజింగ్ ఛార్జీ: ${money(price.packaging)}`,`ప్లాట్‌ఫామ్ ఛార్జీ: ${money(price.platform)}`,`రెస్టారెంట్ GST (5%): ${money(price.gst)}`,`టిప్: ${money(price.tip)}`,`కూపన్: ${price.code||"లేదు"} · తగ్గింపు: ${money(price.discount)}`,`చెల్లించాల్సిన మొత్తం: ${money(price.total)}`]:[`Items subtotal: ${money(price.subtotal)}`,`Distance: ${price.distance} km`,`Delivery charge: ${money(price.delivery)}`,`Packaging fee: ${money(price.packaging)}`,`Platform fee: ${money(price.platform)}`,`Restaurant GST (5%): ${money(price.gst)}`,`Delivery tip: ${money(price.tip)}`,`Coupon: ${price.code||"None"} · Discount: ${money(price.discount)}`,`Total to pay: ${money(price.total)}`];const orderMessage=currentLanguage==='te'?['రుచి రాగం — కొత్త ఆర్డర్',`పేరు: ${customer.name}`,`ఫోన్: ${customer.phone}`,`చెల్లింపు: ${selectedPayment[1]}`,'వంటకాలు:',...items,...breakdown,`డెలివరీ చిరునామా: ${customer.address}`,customer.landmark?`దగ్గరలోని గుర్తు: ${customer.landmark}`:'',customer.pincode?`పిన్‌కోడ్: ${customer.pincode}`:''].filter(Boolean).join("\n"):['RUCHI RAAGAM — NEW ORDER',`Name: ${customer.name}`,`Phone: ${customer.phone}`,`Payment: ${selectedPayment[0]}`,'Items:',...items,...breakdown,`Delivery address: ${customer.address}`,customer.landmark?`Landmark: ${customer.landmark}`:'',customer.pincode?`Pincode: ${customer.pincode}`:''].filter(Boolean).join("\n");document.getElementById('orderReceipt').textContent=orderMessage;document.getElementById('emailOrderStatus').textContent='';document.getElementById('sendWhatsApp').href=`https://wa.me/919876543210?text=${encodeURIComponent(orderMessage)}`;document.getElementById('copyStatus').textContent='';orderConfirmation.hidden=false;const confirmationTitle=orderConfirmation.querySelector('h3');confirmationTitle.textContent=currentLanguage==='te'?'ఆర్డర్ నిర్ధారించబడింది!':'Order confirmed!';orderConfirmation.classList.remove('order-confirmed');void orderConfirmation.offsetWidth;orderConfirmation.classList.add('order-confirmed');orderConfirmation.scrollIntoView({behavior:'smooth',block:'center'})});
    document.getElementById('sendEmailOrder').addEventListener('click',async()=>{const button=document.getElementById('sendEmailOrder'),status=document.getElementById('emailOrderStatus');button.disabled=true;status.textContent=currentLanguage==='te'?'Email పంపుతోంది…':'Sending email…';try{const response=await fetch('https://formsubmit.co/ajax/ruchiragam@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'New Ruchi Raagam order',name:'Ruchi Raagam website order',message:document.getElementById('orderReceipt').textContent})});const result=await response.json();if(!response.ok||result.success===false)throw new Error('Submission failed');status.textContent=currentLanguage==='te'?'ఆర్డర్ email పంపబడింది.':'Order email sent.'}catch(error){status.textContent=currentLanguage==='te'?'Email పంపలేకపోయాం. ఇంటర్నెట్ చూసి మళ్లీ ప్రయత్నించండి.':'Could not send the email. Check your connection and try again.'}finally{button.disabled=false}});
    document.getElementById('copyOrder').addEventListener('click',async()=>{const message=document.getElementById('orderReceipt').textContent;try{await navigator.clipboard.writeText(message);document.getElementById('copyStatus').textContent=currentLanguage==='te'?'కాపీ అయ్యింది':'Copied'}catch{document.getElementById('copyStatus').textContent=currentLanguage==='te'?'వివరాలను ఎంపిక చేసి కాపీ చేయండి':'Select and copy the order details'}});
    const confirmationClose=document.createElement('button');confirmationClose.type='button';confirmationClose.id='closeOrderConfirmation';confirmationClose.className='confirmation-close';confirmationClose.hidden=true;
    const confirmationHeading=orderConfirmation.querySelector('h3');
    if(confirmationHeading){const confirmationHead=document.createElement('div');confirmationHead.className='order-confirmation-head';confirmationHeading.before(confirmationHead);confirmationHead.append(confirmationHeading,confirmationClose)}
    const updateConfirmationClose=()=>{const telugu=currentLanguage==='te';confirmationClose.textContent=telugu?'× మూసివేయి':'× Close';confirmationClose.setAttribute('aria-label',telugu?'ఆర్డర్ నిర్ధారణను మూసివేయండి':'Close order confirmation')};
    updateConfirmationClose();
    document.getElementById('languageToggle')?.addEventListener('click',updateConfirmationClose);
    const revealConfirmationClose=()=>{confirmationClose.hidden=false};
    window.addEventListener('rr:order-added',revealConfirmationClose);
    window.addEventListener('rr:order-cloud-saved',revealConfirmationClose);
    confirmationClose.addEventListener('click',()=>{orderConfirmation.hidden=true;checkoutForm.hidden=true;document.querySelector('.checkout-copy').hidden=true;const tracker=document.getElementById('track-order');if(tracker)tracker.scrollIntoView({behavior:'smooth',block:'start'});else document.getElementById('menu')?.scrollIntoView({behavior:'smooth',block:'start'})});
    const checkoutPlaceholders={name:['Your name','మీ పేరు'],phone:['10-digit mobile number','10 అంకెల మొబైల్ నంబర్'],address:['House / flat, street, area, Hyderabad','ఇంటి/ఫ్లాట్ నంబర్, వీధి, ప్రాంతం, హైదరాబాద్'],landmark:['Nearby landmark','దగ్గరలోని గుర్తు'],pincode:['6-digit pincode','6 అంకెల పిన్‌కోడ్']};
    const paymentNotes={cod:['Pay cash when your order arrives.','ఆర్డర్ వచ్చినప్పుడు నగదు చెల్లించండి.'],upi:['After you send the order on WhatsApp, the restaurant will share its UPI payment details.','WhatsApp‌లో ఆర్డర్ పంపిన తర్వాత రెస్టారెంట్ UPI చెల్లింపు వివరాలు పంపుతుంది.'],phonepe:['After you send the order on WhatsApp, the restaurant will share its PhonePe payment request.','WhatsApp‌లో ఆర్డర్ పంపిన తర్వాత రెస్టారెంట్ PhonePe payment request పంపుతుంది.'],internetbanking:['After you send the order on WhatsApp, the restaurant will share bank transfer details.','WhatsApp‌లో ఆర్డర్ పంపిన తర్వాత రెస్టారెంట్ బ్యాంక్ ట్రాన్స్‌ఫర్ వివరాలు పంపుతుంది.'],razorpay:['Pay securely in Razorpay Checkout. Your order is sent after payment is verified.','Razorpay Checkout‌లో సురక్షితంగా చెల్లించండి. చెల్లింపు నిర్ధారణ తర్వాత ఆర్డర్ పంపబడుతుంది.'],paytm:['Pay securely with Paytm through Razorpay Checkout.','Razorpay Checkout ద్వారా Paytm‌తో సురక్షితంగా చెల్లించండి.'],gpay:['Pay securely with Google Pay through Razorpay Checkout.','Razorpay Checkout ద్వారా Google Pay‌తో సురక్షితంగా చెల్లించండి.'],icici:['Pay securely through ICICI Bank netbanking in Razorpay Checkout.','Razorpay Checkout‌లో ICICI Bank నెట్ బ్యాంకింగ్‌తో సురక్షితంగా చెల్లించండి.'],hdfc:['Pay securely through HDFC Bank netbanking in Razorpay Checkout.','Razorpay Checkout‌లో HDFC Bank నెట్ బ్యాంకింగ్‌తో సురక్షితంగా చెల్లించండి.']};
    const updatePaymentNote=()=>{const method=checkoutForm.elements.namedItem('payment').value;document.getElementById('paymentNote').textContent=paymentNotes[method][currentLanguage==='te'?1:0]};
    const paymentOptions=document.getElementById('paymentOptions'),paymentMethodToggle=document.getElementById('paymentMethodToggle');
    paymentMethodToggle.addEventListener('click',()=>{const open=paymentOptions.hidden;paymentOptions.hidden=!open;paymentMethodToggle.setAttribute('aria-expanded',String(open))});
    document.querySelector('.payment-method').addEventListener('click',event=>{if(event.target.closest('#paymentMethodToggle, #paymentOptions, input, label'))return;paymentOptions.hidden=false;paymentMethodToggle.setAttribute('aria-expanded','true')});
    checkoutForm.querySelectorAll('input[name="payment"]').forEach(input=>input.addEventListener('change',()=>{updatePaymentNote();paymentOptions.hidden=false;paymentMethodToggle.setAttribute('aria-expanded','true')}));
    languageToggle.addEventListener('click',()=>{currentLanguage=currentLanguage==='en'?'te':'en';languageCopy.forEach(([selector,en,te])=>document.querySelectorAll(selector).forEach((el,i)=>{const value=currentLanguage==='te'?te[i]:en[i];if(value!==undefined)el.innerHTML=value}));document.querySelectorAll('#menuDrawer [data-en][data-te], #checkoutOpen[data-en][data-te]').forEach(el=>{el.textContent=el.dataset[currentLanguage==='te'?'te':'en']});const emailField=document.getElementById("email");emailField.placeholder=currentLanguage==="te"?"మీ ఈమెయిల్ చిరునామా":"Your email address";emailField.setAttribute("aria-label",emailField.placeholder);document.documentElement.lang=currentLanguage==='te'?'te':'en';languageToggle.textContent=currentLanguage==='te'?'English':'తెలుగు';languageToggle.setAttribute('aria-label',currentLanguage==='te'?'Switch to English':'తెలుగులోకి మార్చండి');document.title=currentLanguage==='te'?'రుచి రాగం — ఇంటి రుచి, కాస్త కారం':'Ruchi Raagam — A taste of home, with a little fire';document.querySelectorAll('.qty-button').forEach(button=>button.setAttribute('aria-label',currentLanguage==='te'?button.dataset.labelTe:button.dataset.labelEn));updateServingLanguage();setMenuCategory(document.querySelector('.menu-category.active')?.dataset.category||'biryani');updatePaymentNote();document.querySelectorAll('.payment-option-hint').forEach(hint=>hint.textContent=hint.dataset[currentLanguage==='te'?'te':'en']);document.querySelectorAll(".dish-title h3").forEach((title,index)=>title.setAttribute("aria-label",`${title.getAttribute("aria-expanded")==="true"?"Hide":"Show"} serving details for ${title.textContent}`));Object.entries(checkoutPlaceholders).forEach(([name,values])=>{const field=checkoutForm.elements.namedItem(name);field.placeholder=values[currentLanguage==='te'?1:0]});document.getElementById('reviewName').placeholder=currentLanguage==='te'?'మీ పేరు':'Your name';document.getElementById('reviewMessage').placeholder=currentLanguage==='te'?'మీకు నచ్చిన విషయాన్ని రాయండి...':'Tell us what you enjoyed...';if(document.getElementById('copyStatus').textContent)document.getElementById('copyStatus').textContent=currentLanguage==='te'?'కాపీ అయ్యింది':'Copied';updateOrderSummary()});
    languageToggle.addEventListener('click',()=>{menuCategoryButtons.forEach(button=>{button.textContent=button.dataset[currentLanguage==='te'?'te':'en']});const seeAll=document.querySelector('.menu-see-all');if(seeAll)seeAll.firstChild.textContent=seeAll.dataset[currentLanguage==='te'?'te':'en']+' '});
    const links=document.getElementById('navLinks');
    const menuDrawer=document.getElementById('menuDrawer'),menuDrawerBackdrop=document.getElementById('menuDrawerBackdrop'),menuCardLink=document.getElementById('menuCardLink');
    const closeMenuDrawer=()=>{menuDrawer.classList.remove('is-open');menuDrawer.setAttribute('aria-hidden','true');menuDrawer.inert=true;menuDrawerBackdrop.hidden=true;document.body.classList.remove('menu-drawer-open');menuCardLink.focus()};
    const openMenuDrawer=()=>{menuDrawer.classList.add('is-open');menuDrawer.setAttribute('aria-hidden','false');menuDrawer.inert=false;menuDrawerBackdrop.hidden=false;document.body.classList.add('menu-drawer-open');document.getElementById('menuDrawerClose').focus()};
    const openMenuFromLink=event=>{event.preventDefault();links.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';openMenuDrawer()};
    menuCardLink.addEventListener('click',openMenuFromLink);
    document.getElementById('mobileMenuCardLink')?.addEventListener('click',openMenuFromLink);
    document.getElementById('menuDrawerClose').addEventListener('click',closeMenuDrawer);
    menuDrawerBackdrop.addEventListener('click',closeMenuDrawer);
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuDrawer.classList.contains('is-open'))closeMenuDrawer()});
    menuDrawer.querySelectorAll('[data-dish]').forEach(button=>button.addEventListener('click',()=>{const card=document.querySelectorAll('.dish')[Number(button.dataset.dish)];setMenuCategory(categoryForCard(card));closeMenuDrawer();document.getElementById('menu').scrollIntoView({behavior:'smooth'});window.setTimeout(()=>{card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('dish-highlight');window.setTimeout(()=>card.classList.remove('dish-highlight'),1500)},350)}));
    document.getElementById('year').textContent=new Date().getFullYear();
    const reviewRatingInputs=[...document.querySelectorAll('#reviewForm input[name="rating"]')];
    reviewRatingInputs.forEach(input=>input.addEventListener('change',()=>[...reviewRatingInputs].sort((a,b)=>a.parentElement.getBoundingClientRect().left-b.parentElement.getBoundingClientRect().left).forEach((star,index)=>{star.value=String(index+1)})));
    document.getElementById('reviewForm').addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget,button=document.getElementById('reviewSubmit'),status=document.getElementById('reviewStatus'),values=Object.fromEntries(new FormData(form).entries());button.disabled=true;status.textContent=currentLanguage==='te'?'మీ సమీక్ష పంపుతోంది…':'Sending your review…';const localKey='ruchi-raagam-reviews-v1';const localSave=review=>{const reviews=JSON.parse(localStorage.getItem(localKey)||'[]');reviews.unshift(review);localStorage.setItem(localKey,JSON.stringify(reviews));window.dispatchEvent(new CustomEvent('rr:review-added',{detail:review}))};try{let review;const client=await window.rrSupabaseReady;if(client){const{data,error}=await client.rpc('submit_review',{review_data:{name:values.name.trim(),rating:Number(values.rating),message:values.message.trim()}});if(error)throw error;review={id:data,name:values.name.trim()||'Guest',rating:Number(values.rating),message:values.message.trim(),createdAt:new Date().toISOString(),backend:true};localSave(review);status.textContent=currentLanguage==='te'?'ధన్యవాదాలు! మీ సమీక్ష డాష్‌బోర్డ్‌కు చేరింది.':'Thank you! Your review is now in the dashboard.'}else{review={id:`local-${Date.now()}`,name:values.name.trim()||'Guest',rating:Number(values.rating),message:values.message.trim(),createdAt:new Date().toISOString(),backend:false};localSave(review);status.textContent=currentLanguage==='te'?'సమీక్ష ఈ పరికరంలో సేవ్ అయింది. డాష్‌బోర్డ్‌కు పంపడానికి backend setup అవసరం.':'Review saved on this device. Connect the backend to share it with the dashboard.'}form.reset()}catch(error){console.error('Could not sync customer review:',error);try{localSave({id:`local-${Date.now()}`,name:values.name.trim()||'Guest',rating:Number(values.rating),message:values.message.trim(),createdAt:new Date().toISOString(),backend:false});status.textContent=currentLanguage==='te'?'సమీక్ష ఈ పరికరంలో సేవ్ అయింది; dashboard sync కాలేదు.':'Review saved on this device, but dashboard sync failed.'}catch{status.textContent=currentLanguage==='te'?'సమీక్ష సేవ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.':'Could not save your review. Please try again.'}}finally{button.disabled=false}});
const hero=document.querySelector('.hero');
if(hero){
  const slideRoot=hero.querySelector('.hero-slides');
  const pagination=hero.querySelector('.hero-pagination');
  const photos=['./andra-pulav-hero.png','./full-joint-biryani.jpg','./fried-piece-biryani.jpg','./chicken-dum-biryani.jpg'];
  const slides=photos.map((src,index)=>{const slide=document.createElement('div');slide.className='hero-slide';slide.setAttribute('aria-hidden',index===0?'false':'true');slideRoot.append(slide);const dot=document.createElement('button');dot.type='button';dot.className='hero-dot';dot.setAttribute('aria-label',`Show food photo ${index+1}`);dot.setAttribute('aria-current',index===0?'true':'false');pagination.append(dot);return{slide,dot,src}});
  let activeSlide=0;
  const loadSlide=index=>{const item=slides[index];if(item.slide.dataset.loaded)return;item.slide.style.backgroundImage=`url("${item.src}")`;item.slide.dataset.loaded='true'};
  const showSlide=index=>{activeSlide=index;slides.forEach((item,i)=>{const active=i===index;item.slide.classList.toggle('is-active',active);item.slide.setAttribute('aria-hidden',String(!active));item.dot.setAttribute('aria-current',String(active))});loadSlide(index);loadSlide((index+1)%slides.length)};
  slides.forEach((item,index)=>item.dot.addEventListener('click',()=>showSlide(index)));
  showSlide(0);
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden)showSlide((activeSlide+1)%slides.length)},2000);
}

const brandIntro=document.getElementById('brandIntro');
if(brandIntro){
  let introTimer;
  let introTimerStarted=false;
  let dismissed=false;
  const dismissIntro=()=>{if(dismissed)return;dismissed=true;brandIntro.classList.add('is-dismissing');window.setTimeout(()=>brandIntro.remove(),700)};
  const startIntroTimer=()=>{if(introTimerStarted||dismissed)return;introTimerStarted=true;introTimer=window.setTimeout(dismissIntro,4500)};
  const introStill=brandIntro.querySelector('.intro-still');
  if(introStill&&!introStill.complete){introStill.addEventListener('load',startIntroTimer,{once:true});introStill.addEventListener('error',startIntroTimer,{once:true});window.setTimeout(startIntroTimer,8000)}
  else startIntroTimer();
  document.getElementById('skipIntro').addEventListener('click',()=>{window.clearTimeout(introTimer);dismissIntro()});
}

// Show a clear, approximate delivery window on the order confirmation.
(() => {
  const form = document.getElementById('checkoutForm');
  const confirmation = document.getElementById('orderConfirmation');
  const title = confirmation?.querySelector('h3');
  if (!form || !confirmation || !title) return;
  let eta = document.getElementById('orderEta');
  if (!eta) {
    eta = document.createElement('p');
    eta.id = 'orderEta';
    eta.className = 'order-eta';
    title.after(eta);
  }
  const updateEta = () => {
    eta.textContent = document.documentElement.lang === 'te'
      ? 'అంచనా డెలివరీ సమయం: ఆర్డర్ చేసిన తర్వాత సుమారు 35–50 నిమిషాలు.'
      : 'Estimated delivery: around 35–50 minutes after placing your order.';
  };
  form.addEventListener('submit', updateEta);
  document.getElementById('languageToggle')?.addEventListener('click', () => { if (!confirmation.hidden) updateEta(); });
})();

