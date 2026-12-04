(() => {
  const q = (selector, root = document) => root.querySelector(selector);
  const isMember = () => q('.app-shell')?.dataset.mode === 'member';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const section = (title, intro, content) => `<section class="info-section"><h2>${title}</h2>${intro ? `<p class="info-section-intro">${intro}</p>` : ''}${content}</section>`;
  const cards = values => `<div class="info-cards">${values.map(([title, body, icon]) => `<article class="info-card"><span class="info-card-icon" aria-hidden="true">${icon || '✳'}</span><h3>${title}</h3><p>${body}</p></article>`).join('')}</div>`;
  const callout = (title, body) => `<aside class="info-callout"><strong>${title}</strong><p>${body}</p></aside>`;
  const list = values => `<ul class="info-list">${values.map(value => `<li>${value}</li>`).join('')}</ul>`;

  const pages = {
    about: {
      label:'Despre Alături', eyebrow:'Comunitate locală', title:'Un cartier în care e firesc să ceri și să oferi ajutor',
      lead:'Alături îi pune în legătură pe oamenii din apropiere pentru treburi de zi cu zi și obiecte folosite împreună. Ideea e simplă: ajutorul poate începe chiar pe strada ta.',
      body: section('De ce există Alături','Uneori ai nevoie de o scară pentru o oră, de ajutor la mutat o canapea sau de cineva care să plimbe câinele. În același timp, poate că ai uneltele potrivite ori puțin timp liber.',cards([
        ['Ajutor aproape','Găsești cereri și oferte din zona comunității tale, fără să publici adresa exactă.','⌖'],
        ['Lucruri împărțite','Împrumuți ce folosești rar și le dai vecinilor ocazia să facă la fel.','⚒'],
        ['Relații cu încredere','Conversațiile, istoricul și evaluările ajută oamenii să se cunoască treptat.','♡']
      ]))+section('Cum vrem să se simtă comunitatea','Cu respect, claritate și libertatea de a spune nu. Fiecare vecin alege ce oferă, când este disponibil și ce condiții are pentru un împrumut.',list(['Descrie cererile și obiectele cât mai concret.','Stabiliți în mesagerie ora, locul sigur de întâlnire și așteptările.','Încheiați tranzacția în aplicație și lăsați o evaluare sinceră.']))+callout('O notă despre această versiune','Alături este un prototip funcțional pentru explorare. Numărul de vecini, anunțurile și exemplele afișate pot fi demonstrative; verifică detaliile înainte de a lua o decizie.')
    },
    how: {
      label:'Cum funcționează', eyebrow:'Ghid de început', title:'De la un anunț la un gest dus la bun sfârșit',
      lead:'Poți porni de la o nevoie, de la un lucru pe care îl ai sau de la timpul pe care vrei să-l oferi. Aplicația te ajută să găsești vecini și să stabiliți detaliile.',
      body: section('Pentru o sarcină', '', `<ol class="info-steps"><li><b>Publică cererea.</b><span>Scrie ce ai nevoie, când, în ce zonă și câte credite oferi. Evită să incluzi numărul de telefon sau adresa exactă.</span></li><li><b>Compară aplicațiile.</b><span>Consultă profilul și reputația vecinilor, apoi discută în conversația asociată sarcinii.</span></li><li><b>Alege împreună cu vecinul.</b><span>Confirmați intervalul, ce presupune ajutorul și orice detaliu important înainte să vă întâlniți.</span></li><li><b>Încheie și evaluează.</b><span>Marchează sarcina ca finalizată în aplicație. După aceea, amândoi puteți împărtăși o evaluare.</span></li></ol>`)+section('Pentru un împrumut','Obiectele au o pagină cu detalii, disponibilitate, cost în credite și regulile proprietarului.',list(['Deschide anunțul și citește condițiile de folosire și returnare.','Trimite o cerere cu intervalul dorit; proprietarul o poate accepta sau refuza.','Stabiliți predarea și returnarea în mesagerie. Locația exactă se comunică privat, dacă amândoi sunteți de acord.','După returnare, confirmă în aplicație și lasă o evaluare.']))+section('Ce sunt creditele?','Creditele sunt unitatea comunitară folosită în anunțurile din Alături. Oferta unui anunț este vizibilă înainte să aplici; verifică soldul și orice detaliu afișat înainte de confirmare.',callout('Nu sunt bani în numerar','Nu presupune că un credit are o valoare fixă în lei. Orice pachet cumpărat sau abonament depinde de opțiunile configurate și afișate în aplicație.'))+section('Dacă planurile se schimbă','Folosește conversația asociată anunțului pentru a anunța vecinul cât mai curând. Regulile specifice anulării depind de starea cererii și de configurația produsului; citește pagina „Anulări și restituiri”.')
    },
    services: {
      label:'Categorii locale', eyebrow:'Ce poți găsi aici', title:'Ajutorul are multe forme',
      lead:'Categoriile te ajută să găsești repede cereri apropiate de timpul, abilitățile și lucrurile pe care le poți împărtăși.',
      body: section('Sarcini de zi cu zi','Câteva exemple de activități care se potrivesc într-o comunitate locală:',cards([
        ['Casă și reparații','Montat o poliță, reparat un robinet, mutat o piesă de mobilier sau dat o mână de ajutor la curățenie.','⌂'],
        ['Animale','Plimbare scurtă, vizită pentru hrană sau ajutor ocazional cu îngrijirea unui animal.','♡'],
        ['Mutări și drumuri','Cărat cutii, transportul unui obiect voluminos ori o cumpărătură făcută pentru un vecin.','↗'],
        ['Grădină','Udat plante, strâns frunze, îngrijit o mică grădină sau împrumutat o unealtă.','✿']
      ]))+section('Obiecte pe care le poți împărți','Un obiect util nu trebuie să stea nefolosit. Publică fotografii clare, starea lui și condițiile de împrumut.',cards([
        ['Unelte','Bormașină, chei, trusă de reparații sau scară.','⚒'],['Grădină','Mașină de tuns iarba, furtun sau unelte de grădină.','♧'],['Ieșiri și sport','Cort, pompă, echipament sportiv ori accesorii pentru excursii.','△'],['Casă','Aspirator cu injecție-extracție, aparat de curățat sau ustensile folosite rar.','⌂']
      ]))+callout('Păstrează anunțurile sigure','Nu publica obiecte interzise sau periculoase. Spune clar dacă un obiect are defecte, necesită instrucțiuni sau nu este potrivit pentru anumite utilizări.')
    },
    'borrow-info': {
      label:'Împrumut între vecini', eyebrow:'Folosește mai bine ce există deja', title:'Un obiect de care ai nevoie poate fi chiar aproape',
      lead:'Catalogul Alături ajută vecinii să împrumute obiecte folosite ocazional, în loc să cumpere lucruri pe care le-ar folosi o singură dată.',
      body: section('Cum alegi un obiect','Înainte să trimiți o cerere, verifică disponibilitatea, costul în credite, descrierea și regulile proprietarului.',list(['Întreabă despre dimensiuni, accesorii, instrucțiuni și starea actuală.','Stabiliți durata, momentul predării și condiția în care trebuie returnat.','Dacă un obiect este deteriorat sau incomplet, spune asta înainte de acceptarea cererii.','Folosește-l conform destinației și urmează instrucțiunile de siguranță ale producătorului.']))+section('Exemple din catalog', '',cards([
        ['Bormașină cu percuție','Potrivită pentru lucrări mici, dacă utilizatorul știe să o folosească. Confirmă burghiele și accesoriile incluse.','⚒'],['Scară telescopică','Verifică înălțimea, suprafața de sprijin și instrucțiunile înainte de utilizare.','⌑'],['Cort pentru 4 persoane','Stabiliți dacă sunt incluse cuiele, bețele și husa; verifică dacă a fost uscat înainte de returnare.','△'],['Mașină de tuns gazon','Întreabă despre alimentare, combustibil sau prelungitor și despre zona în care poate fi folosită.','♧']
      ]))+section('Reguli bune pentru ambele părți','Proprietarul descrie condițiile, iar solicitantul le citește și le confirmă înainte de acceptare. Aplicația afișează doar zona aproximativă până când cererea este acceptată.',callout('Fără surprize','Costul în credite și intervalul trebuie să fie vizibile înainte de confirmare. Dacă anunțul nu lămurește un aspect, întreabă în mesagerie înainte de a accepta.'))
    },
    help: {
      label:'Întrebări frecvente', eyebrow:'Centrul de ajutor', title:'Răspunsuri pentru primele tale întrebări',
      lead:'Mai jos găsești explicații practice despre anunțuri, mesaje, credite și siguranță. Pentru o problemă concretă, folosește pagina de feedback.',
      body: `<div class="info-faq"><details><summary>Trebuie să-mi fac un cont?</summary><p>Poți citi paginile publice fără cont. Pentru a vedea anunțurile comunității, a aplica, a cere un obiect sau a trimite mesaje, creează un cont și autentifică-te.</p></details><details><summary>Cum public o sarcină sau un obiect?</summary><p>După autentificare, apasă butonul central „+” din bara de jos și completează titlul, descrierea, categoria, zona, intervalul și creditele. Verifică textul înainte de publicare.</p></details><details><summary>De ce nu văd adresa exactă?</summary><p>În mod obișnuit, anunțurile afișează o zonă aproximativă. Împărtășește detalii despre întâlnire prin conversația asociată, după ce ai stabilit că te simți confortabil.</p></details><details><summary>Cum funcționează aplicațiile la o sarcină?</summary><p>Solicitanții își pot exprima interesul, iar autorul anunțului poate analiza profilurile și răspunde. Așteaptă confirmarea în aplicație înainte să presupui că sarcina este stabilită.</p></details><details><summary>Când se mută creditele?</summary><p>Aplicația afișează soldul și istoricul tranzacțiilor. Înainte de acceptare, verifică valoarea și starea cererii. Nu presupune că o tranzacție este finală dacă nu o vezi în istoric.</p></details><details><summary>Pot retrage un anunț?</summary><p>Da. Din zona de membru, deschide anunțul propriu și folosește opțiunea de retragere. Dacă există deja o cerere acceptată, discută schimbarea cu celălalt vecin.</p></details><details><summary>Ce fac dacă o întâlnire nu mai este posibilă?</summary><p>Scrie cât mai curând în conversația asociată și consultați pagina „Anulări și restituiri” pentru explicația stării tranzacției. Nu stabiliți o schimbare importantă doar printr-un mesaj public.</p></details><details><summary>Pot șterge contul?</summary><p>Setările de profil includ opțiunea de ștergere cu confirmare. Citește mesajul de confirmare pentru a înțelege efectul asupra profilului și activității.</p></details><details><summary>Unde trimit o sugestie?</summary><p>Pagina „Feedback” acceptă o categorie și un mesaj. Nu include date de contact, parole sau informații de plată în text.</p></details></div>`
    },
    cancellations: {
      label:'Anulări și restituiri', eyebrow:'Ajutor pentru o tranzacție', title:'Dacă planurile se schimbă, anunță din timp',
      lead:'O sarcină sau un împrumut poate trece prin mai multe stări. Verifică starea afișată în aplicație și discută orice modificare cu vecinul implicat.',
      body: section('Înainte de acceptare','Dacă nu mai poți continua, retrage cererea sau anunță autorul anunțului. Înainte să accepți o altă solicitare, verifică intervalul și condițiile.',list(['Folosește acțiunea disponibilă pe anunț sau pe cerere.','Scrie în conversația asociată ca să nu existe neînțelegeri.','Nu presupune că o schimbare este confirmată până când ambele părți sunt de acord.']))+section('După acceptare','Dacă întâlnirea, sarcina sau perioada de împrumut trebuie modificată, trimite un mesaj și așteaptă confirmarea vecinului. Pentru obiecte, stabiliți o nouă oră de returnare și păstrați comunicarea în aplicație.',callout('Creditele și restituirile depind de starea cererii','Nu publicăm aici un termen fix, o taxă sau o promisiune de restituire. Aplicația trebuie să afișeze efectul concret înainte de confirmarea unei acțiuni; consultă soldul și istoricul tranzacțiilor.'))+section('Dacă nu ajungeți la o înțelegere','Păstrează conversația și detaliile cererii. Trimite feedback din pagină cu descrierea situației, fără parole, date de card sau date personale ale altor persoane.')
    },
    payments: {
      label:'Plăți și credite', eyebrow:'Portofelul Alături', title:'Înțelege soldul înainte să confirmi o acțiune',
      lead:'Portofelul arată creditele disponibile și istoricul operațiunilor. Creditele promoționale și cele cumpărate sunt categorii separate.',
      body: section('Credite în comunitate','Anunțurile arată oferta sau costul în credite înainte să aplici ori să ceri un obiect. Verifică suma și descrierea completă înainte de confirmare.',cards([
        ['Credite câștigate','Pot proveni din activitatea comunitară, în funcție de fluxurile configurate. Istoricul portofelului explică schimbările de sold.','✳'],
        ['Credite promoționale','Bonusurile sunt afișate separat față de soldul cumpărat, acolo unde sunt disponibile.','＋'],
        ['Credite cumpărate','Pachetele și metodele de plată apar doar când sunt configurate. Nu există un preț fix presupus de această pagină.','◉']
      ]))+section('Plăți prin Stripe','Dacă plata online este activată, confirmarea și procesarea cardului au loc în fluxul securizat Stripe. Alături nu trebuie să stocheze numărul complet al cardului sau codul de securitate.',list(['Verifică suma și descrierea înainte să continui către checkout.','Chitanțele și starea plății depind de configurarea contului de plăți.','În modul demonstrativ, nu se aplică nicio plată reală.']))+section('Abonamente și costuri','Orice plan, beneficiu, preț sau taxă trebuie să fie configurat explicit și afișat înainte de înscriere. Vizitează pagina „Abonamente” pentru disponibilitatea actuală; dacă nu apare un preț configurat, nu presupune unul.')
    },
    safety: {
      label:'Încredere și siguranță', eyebrow:'Grijă unii față de alții', title:'Încrederea se construiește prin pași mici și clari',
      lead:'Profiluri, conversații asociate anunțurilor și locații aproximative pot ajuta, dar fiecare utilizator trebuie să-și folosească propria judecată și să se simtă în siguranță.',
      body: section('Înainte de întâlnire','Cunoaște persoana în mesagerie și stabiliți detaliile înainte de a pleca.',list(['Alege un loc public pentru prima întâlnire, când este potrivit.','Spune unei persoane de încredere unde mergi dacă te simți nesigur.','Nu transmite parole, date de card, acte sau coduri primite prin SMS.','Nu publica numărul de telefon, adresa completă sau programul când locuința este goală.']))+section('Pentru obiecte și sarcini','Descrie condițiile fără ambiguități și discută riscurile relevante. Nu accepta o activitate sau un obiect dacă nu ai competența ori echipamentul necesar.',cards([
        ['Claritate','Descrie starea obiectului, ce este inclus și cum trebuie folosit.','✓'],['Limite','Poți refuza o cerere sau opri o conversație care te face să te simți inconfortabil.','↗'],['Raportare','Păstrează mesajele relevante și trimite un feedback descriptiv administratorului comunității.','⚑']
      ]))+callout('Locație protejată','În liste și pe hartă se arată o zonă aproximativă până când o cerere este acceptată. Nu folosi locația afișată pentru a încerca să identifici adresa exactă a unui vecin.')
    },
    feedback: {
      label:'Feedback', eyebrow:'Ajută-ne să îmbunătățim Alături', title:'Spune-ne ce funcționează și ce ar putea fi mai clar',
      lead:'Mesajele tale ajută la găsirea problemelor și la prioritizarea îmbunătățirilor. Trimite o sugestie concretă, fără date de contact sau informații sensibile.',
      body: section('Trimite un mesaj','Alege o categorie și descrie situația. Formularul trimite textul către serverul aplicației; nu cere nume, e-mail sau număr de telefon.',`<form class="feedback-form" id="publicFeedbackForm"><label>Categoria<select name="category"><option>Sugestie</option><option>Problemă tehnică</option><option>Siguranță</option><option>Plăți și credite</option><option>Alt subiect</option></select></label><label>Mesajul tău<textarea name="message" minlength="12" maxlength="2000" rows="6" required placeholder="Descrie ce s-a întâmplat sau ce ai vrea să găsești…"></textarea><small>Minimum 12 caractere · maximum 2.000</small></label><button class="button" type="submit">Trimite feedback</button><p class="feedback-status" id="feedbackStatus" role="status" aria-live="polite"></p></form>`)+callout('Te rugăm să nu incluzi','Parole, date de card, adresa completă, numere de telefon sau informații private despre alte persoane. Feedbackul este păstrat ca mesaj pentru echipa aplicației.')
    },
    privacy: {
      label:'Confidențialitate', eyebrow:'Date și transparență', title:'Ce informații folosește Alături',
      lead:'Această pagină descrie pe scurt datele pe care prototipul le folosește pentru funcțiile sale. Nu este o politică de confidențialitate juridică finală.',
      body: section('Date pentru funcționarea contului','Pentru autentificare și participare, aplicația poate prelucra informațiile pe care utilizatorul le introduce și conținutul necesar funcției folosite.',list(['Date de profil precum numele afișat, descrierea, zona aproximativă și fotografia opțională.','Anunțuri, cereri, aplicații și conversații create în aplicație.','Solduri și înregistrări de tranzacții pentru funcțiile de credite.','Evaluări și activitate asociată comunității.']))+section('Locația și vizibilitatea','Solicitarea permisiunii pentru locația dispozitivului trebuie făcută doar când utilizatorul alege această funcție. Listele și harta folosesc o zonă aproximativă înainte de acceptarea unei cereri. Nu publica date de contact în anunț.',callout('Înainte de lansarea publică','Operatorul serviciului trebuie să completeze identitatea, scopurile și temeiurile prelucrării, destinatarii, perioadele de păstrare și drepturile persoanelor. Revizuiește documentul juridic final pentru situația reală a produsului.'))+section('Plăți, sesiuni și preferințe','Datele de card nu trebuie stocate în baza de date a aplicației. Procesarea plăților online se face prin furnizorul configurat. Sesiunea este folosită pentru a păstra autentificarea, iar preferința de temă se păstrează în browser.','')+section('Controlul contului','Poți edita profilul și poți cere ștergerea contului din setări, folosind confirmarea afișată. Efectul asupra tranzacțiilor sau a mesajelor istorice trebuie definit de operator și explicat înainte de lansare.','')
    },
    terms: {
      label:'Termeni de utilizare', eyebrow:'Reguli de participare', title:'Folosește comunitatea cu respect și atenție',
      lead:'Textul de mai jos este o schiță informativă a regulilor de produs, nu un acord juridic complet și nu înlocuiește termenii aprobați de operator.',
      body: section('Principii pentru membri','Prin participare, fiecare vecin este așteptat să ofere informații oneste, să comunice clar și să respecte regulile anunțurilor și ale comunității.',list(['Nu publica conținut ilegal, înșelător, abuziv sau care pune pe cineva în pericol.','Nu pretinde că reprezinți un alt utilizator și păstrează contul sub controlul tău.','Respectă regulile proprietarului pentru obiecte și condițiile discutate pentru sarcini.','Folosește mesageria pentru a clarifica schimbările și nu hărțui alți membri.']))+section('Credite, planuri și funcții','Creditele, abonamentele, beneficiile și taxele pot fi activate doar după configurarea lor. Verifică rezumatul afișat înainte de orice confirmare. Nicio sumă, taxă ori perioadă fixă nu este stabilită prin această pagină.',callout('De completat înainte de lansare','Operatorul trebuie să adauge entitatea responsabilă, datele de contact, jurisdicția, procedurile de reclamație, regulile de suspendare, răspunderea și versiunea finală a termenilor.'))+section('Întreruperea utilizării','Poți retrage anunțuri și poți solicita ștergerea contului din setări. Orice efect asupra cererilor în curs trebuie analizat și explicat înainte de confirmare.')
    },
    cookies: {
      label:'Setări cookie', eyebrow:'Preferințe pe dispozitiv', title:'Datele locale folosite de această versiune',
      lead:'Prototipul folosește stocare locală pentru tema aleasă și o sesiune pentru autentificare. Nu presupunem instrumente publicitare sau de analiză care nu au fost configurate.',
      body: section('Necesare pentru funcționare', '',cards([
        ['Sesiune de autentificare','Menține utilizatorul conectat și permite serverului să recunoască sesiunea.','◉'],
        ['Preferința de temă','Browserul păstrează alegerea între modul luminos și cel întunecat.','☾'],
        ['Fără reclame configurate','În această versiune nu adăugăm cookie-uri publicitare sau de analiză.','✓']
      ]))+section('Preferința de afișare','Poți schimba tema în orice moment din butonul din bara de sus. Pentru a elimina preferința salvată pe acest dispozitiv, folosește butonul de mai jos; pagina va reveni la tema luminoasă.',`<button class="button button-outline" id="clearThemePreference" type="button">Șterge preferința de temă</button><p class="info-small" id="cookieStatus" role="status"></p>`)+callout('Cookie-uri opționale','Dacă operatorul adaugă servicii de analiză sau publicitate, trebuie să actualizeze această pagină și să obțină orice consimțământ cerut înainte de activare.')
    },
    subscriptions: {
      label:'Abonamente', eyebrow:'Susține comunitatea', title:'Planuri și beneficii configurate',
      lead:'Afișăm doar planurile care au fost configurate pentru Alături. Nu presupunem prețuri, taxe sau beneficii fixe.',
      body: section('Ce poate include un plan','Beneficiile, prețul și periodicitatea trebuie configurate de operator și prezentate înainte să alegi un plan.',`<div id="infoSubscriptionPlans" class="info-plans" aria-live="polite"><p class="info-loading">Se verifică planurile disponibile…</p></div>`)+section('Plată și administrare','Dacă Stripe este activat, înscrierea continuă pe pagina securizată de checkout. Detaliile de card sunt gestionate de furnizorul de plăți, nu salvate în baza de date Alături. Dintr-un cont autentificat poți vedea planul activ și poți folosi opțiunile de administrare disponibile.')
    },
  };

  const navigation = Object.entries(pages).map(([key, page]) => `<a href="#${key}" data-info-nav="${key}">${page.label}</a>`).join('');
  window.AlaturiPublicPages = pages;
  window.renderPublicPage = function(name) {
    const page = pages[name];
    if (!page) return;
    q('#infoEyebrow').textContent = page.eyebrow;
    q('#infoTitle').textContent = page.title;
    q('#infoLead').textContent = page.lead;
    q('#infoContent').innerHTML = page.body;
    q('#infoNav').innerHTML = navigation.replace(`data-info-nav="${name}"`, `data-info-nav="${name}" aria-current="page"`);
    document.title = `${page.label} — Alături`;
    if (name === 'feedback') bindFeedback();
    if (name === 'subscriptions') loadPlans();
    if (name === 'cookies') bindCookieSettings();
  };

  async function loadPlans() {
    const host = q('#infoSubscriptionPlans');
    if (!host) return;
    try {
      const data = await api('/api/subscriptions');
      if (!data.plans?.length) {
        host.innerHTML = `<article class="info-plan-empty"><span class="info-card-icon">✳</span><h3>Nu sunt planuri active acum</h3><p>Planurile și prețurile vor apărea aici după ce sunt configurate. În această versiune nu se presupune și nu se afișează un preț.</p><small>${data.configured ? 'Nu există un plan cu preț configurat.' : 'Plata online este în modul demonstrație.'}</small></article>`;
        return;
      }
      host.innerHTML = data.plans.map(plan => `<article class="info-plan"><span class="eyebrow">Plan comunitar</span><h3>${esc(plan.name)}</h3><p>${esc(plan.description)}</p><p class="info-plan-price">Prețul configurat este prezentat de Stripe înainte de plată.</p><button class="button" data-info-plan="${esc(plan.id)}" ${data.configured ? '' : 'disabled'}>${data.configured ? 'Vezi opțiunea de abonare' : 'Plata nu este activată'}</button></article>`).join('') + `<p class="info-small">${data.configured ? 'Plata este procesată prin Stripe. Verifică toate detaliile afișate înainte de confirmare.' : 'Stripe nu este configurat pentru plăți reale.'}</p>`;
      host.querySelectorAll('[data-info-plan]').forEach(button => button.addEventListener('click', async () => {
        if (!isMember()) { authModal('signup'); return; }
        button.disabled = true;
        try {
          const result = await api('/api/subscriptions/checkout', {method:'POST', body:JSON.stringify({planId:button.dataset.infoPlan})});
          if (result.checkoutUrl) location.href = result.checkoutUrl;
        } catch (error) { showToast(error.message); button.disabled = false; }
      }));
    } catch (error) {
      host.innerHTML = `<article class="info-plan-empty"><h3>Planurile nu s-au putut încărca</h3><p>${esc(error.message || 'Încearcă din nou puțin mai târziu.')}</p></article>`;
    }
  }

  function bindFeedback() {
    const form = q('#publicFeedbackForm');
    if (!form) return;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const status = q('#feedbackStatus');
      const data = new FormData(form);
      button.disabled = true;
      status.textContent = 'Se trimite mesajul…';
      status.className = 'feedback-status is-loading';
      try {
        const result = await api('/api/feedback', {method:'POST', body:JSON.stringify({category:data.get('category'), message:data.get('message')})});
        status.textContent = result.message || 'Mulțumim pentru feedback.';
        status.className = 'feedback-status is-success';
        form.reset();
      } catch (error) {
        status.textContent = error.message || 'Mesajul nu a putut fi trimis. Încearcă din nou.';
        status.className = 'feedback-status is-error';
      } finally { button.disabled = false; }
    });
  }

  function bindCookieSettings() {
    const button = q('#clearThemePreference');
    if (!button) return;
    button.addEventListener('click', () => {
      try { localStorage.removeItem('alaturi-theme'); } catch {}
      document.documentElement.dataset.theme = 'light';
      if (typeof syncThemeControl === 'function') syncThemeControl();
      q('#cookieStatus').textContent = 'Preferința a fost eliminată. Tema luminoasă este activă.';
    });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-info-nav]');
    if (link) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.setPage(link.dataset.infoNav);
      return;
    }
    const footerInfo = event.target.closest('[data-footer-info]');
    if (footerInfo) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.setPage(footerInfo.dataset.footerInfo);
      return;
    }
    const subscriptions = event.target.closest('[data-footer-subscriptions]');
    if (subscriptions) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.setPage('subscriptions');
      return;
    }
    const city = event.target.closest('[data-footer-city]');
    if (city) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.setPage('bucuresti');
    }
  }, true);

  window.addEventListener('popstate', () => {
    const route = decodeURIComponent(location.hash.slice(1));
    if (pages[route]) window.setPage(route, false);
    else if (isMember() && ['tasks','borrow','messages','profile','wallet','map'].includes(route)) window.setPage(route, false);
    else window.setPage(isMember() ? 'tasks' : 'welcome', false);
  });

  setTimeout(() => {
    const route = decodeURIComponent(location.hash.slice(1));
    if (pages[route]) window.setPage(route, false);
  }, 0);
})();
