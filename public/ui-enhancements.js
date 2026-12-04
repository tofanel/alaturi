(() => {
  const q = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function updateLocationDisplay() {
    if (!currentUser) return;
    const location = currentUser.location;
    const label = location?.label || '';
    const button = q('#locationBtn');
    const profileLocation = q('#profileLocation');
    if (button) button.textContent = label ? `${label.length > 25 ? `${label.slice(0, 23)}…` : label} · schimbă` : 'Setează locația';
    if (profileLocation) profileLocation.innerHTML = label
      ? `⌖ ${esc(label)} <span>·</span> vizibilă doar pentru tine`
      : 'Locația nu este setată <span>·</span> adaug-o pentru a vedea ajutorul din apropiere';
  }

  async function saveLocation(payload, method = 'PUT') {
    const result = await api('/api/profile/location', {method, body:JSON.stringify(payload)});
    currentUser = result.user;
    updateLocationDisplay();
    showToast(method === 'DELETE' ? 'Locația salvată a fost eliminată.' : 'Locația ta a fost salvată privat.');
    closeModal();
  }

  function openLocationModal() {
    if (!currentUser) { authModal('login'); return; }
    const saved = currentUser.location;
    showModal(`<span class="eyebrow dark-eyebrow">Zona ta privată</span><h2 id="modalTitle">Setează locația</h2><p class="modal-subtitle">Scrie adresa sau un reper exact, ori alege poziția dispozitivului. Locația exactă se păstrează doar în profilul tău și nu apare în anunțurile publice.</p><form id="locationForm"><div class="form-field"><label for="locationLabel">Adresă, stradă sau reper</label><input id="locationLabel" name="label" required minlength="3" maxlength="160" autocomplete="street-address" placeholder="De exemplu: strada și numărul" value="${esc(saved?.label || '')}" /></div><div class="location-modal-actions"><button class="button modal-submit" type="submit">Salvează locația</button><button class="button button-outline" type="button" id="useDeviceLocation">⌖ Folosește poziția dispozitivului</button></div><button class="text-action location-clear" type="button" id="clearLocation" ${saved ? '' : 'hidden'}>Elimină locația salvată</button><div class="modal-message" id="locationMessage" role="status" aria-live="polite"></div></form>`);
    const form = q('#locationForm');
    const message = q('#locationMessage');
    const submit = form.querySelector('[type="submit"]');
    form.onsubmit = async event => {
      event.preventDefault();
      submit.disabled = true;
      try { await saveLocation({label:new FormData(form).get('label')}); }
      catch (error) { message.textContent = error.message; submit.disabled = false; }
    };
    q('#useDeviceLocation').onclick = () => {
      if (!navigator.geolocation) { message.textContent = 'Acest browser nu oferă acces la locație.'; return; }
      const locationButton = q('#useDeviceLocation');
      locationButton.disabled = true;
      message.textContent = 'Așteptăm permisiunea și poziția dispozitivului…';
      navigator.geolocation.getCurrentPosition(async position => {
        const label = new FormData(form).get('label') || `Coordonate exacte: ${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`;
        try {
          await saveLocation({label,latitude:position.coords.latitude,longitude:position.coords.longitude});
        } catch (error) { message.textContent = error.message; locationButton.disabled = false; }
      }, error => {
        message.textContent = error.code === 1 ? 'Permisiunea pentru locație nu a fost acordată. Poți scrie adresa manual.' : 'Nu am putut citi poziția. Încearcă din nou sau scrie adresa manual.';
        locationButton.disabled = false;
      }, {enableHighAccuracy:true,timeout:15000,maximumAge:0});
    };
    q('#clearLocation').onclick = async () => {
      const clearButton = q('#clearLocation');
      clearButton.disabled = true;
      try { await saveLocation({},'DELETE'); }
      catch (error) { message.textContent = error.message; clearButton.disabled = false; }
    };
  }

  function openProfilePanel() {
    if (!currentUser) { authModal('login'); return; }
    if (typeof renderProfile === 'function') renderProfile();
    const name = currentUser.name || 'Vecin';
    const initial = name.trim().charAt(0).toUpperCase() || 'A';
    const location = currentUser.location?.label || 'Locația nu este setată';
    const level = Number(currentUser.level || 1);
    const xp = Number(currentUser.xp || 0);
    const achievements = Array.isArray(currentUser.achievements) ? currentUser.achievements.length : 0;
    showModal(`<div class="profile-panel"><div class="profile-panel-head"><div class="profile-panel-avatar">${esc(initial)}</div><div><span class="eyebrow dark-eyebrow">Profilul meu</span><h2 id="modalTitle">${esc(name)}</h2><p>Nivel ${level} <span>·</span> ${xp} XP</p></div></div><div class="profile-panel-stats"><div><strong>${Number(currentUser.credits || 0)}</strong><span>credite</span></div><div><strong>Lv. ${level}</strong><span>experiență</span></div><div><strong>${achievements}</strong><span>realizări</span></div></div><section class="profile-panel-location"><span>Locația exactă · privată</span><strong>${esc(location)}</strong><button class="text-action" id="profilePanelLocation">${currentUser.location ? 'Schimbă locația' : 'Adaugă locația'}</button></section><div class="profile-panel-actions"><button class="button button-outline" data-profile-settings>Setări profil</button><button class="button" id="profilePanelWallet">Deschide portofel</button></div><p class="profile-panel-note">Profilul se deschide aici; pagina ta rămâne în spate.</p></div>`);
    q('#profilePanelLocation').onclick = openLocationModal;
    q('#profilePanelWallet').onclick = () => { closeModal(); setPage('wallet'); };
  }

  function initSnow() {
    const button = q('#snowToggle');
    const layer = q('#snowLayer');
    if (!button || !layer) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!layer.childElementCount) {
      for (let index = 0; index < 34; index += 1) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = index % 4 === 0 ? '✳' : '❄';
        flake.style.setProperty('--left', `${Math.random() * 100}%`);
        flake.style.setProperty('--top', `${Math.random() * 100}vh`);
        flake.style.setProperty('--size', `${7 + Math.random() * 13}px`);
        flake.style.setProperty('--duration', `${11 + Math.random() * 17}s`);
        flake.style.setProperty('--delay', `${-Math.random() * 24}s`);
        flake.style.setProperty('--drift', `${-55 + Math.random() * 110}px`);
        flake.style.setProperty('--opacity', `${0.2 + Math.random() * 0.55}`);
        if (reducedMotion) flake.classList.add('still');
        layer.append(flake);
      }
    }
    const setSnow = (enabled, persist = false) => {
      layer.hidden = !enabled;
      button.classList.toggle('is-active', enabled);
      button.setAttribute('aria-pressed',String(enabled));
      button.setAttribute('aria-label',enabled?'Dezactivează ninsoarea':'Activează ninsoarea');
      button.title = enabled ? 'Dezactivează ninsoarea' : 'Activează ninsoarea';
      document.documentElement.dataset.snow = enabled ? 'on' : 'off';
      if (persist) { try { localStorage.setItem('alaturi-snow', enabled ? 'on' : 'off'); } catch {} }
    };
    let enabled = false;
    try { enabled = localStorage.getItem('alaturi-snow') === 'on'; } catch {}
    setSnow(enabled);
    button.addEventListener('click', () => setSnow(button.getAttribute('aria-pressed') !== 'true',true));
  }

  document.addEventListener('click', event => {
    const profile = event.target.closest('.nav-item[data-page="profile"],#accountBtn');
    if (profile) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openProfilePanel();
      return;
    }
    const locationButton = event.target.closest('#locationBtn,#mapLocation');
    if (locationButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openLocationModal();
    }
  },true);

  window.AlaturiUI = {openProfilePanel,openLocationModal,updateLocationDisplay};
  initSnow();
  updateLocationDisplay();
})();
