import './style.css';
import { brands } from './data.js';

(function app(brands) {
  const root = document.querySelector('#app');
  const route = location.pathname.split('/').filter(Boolean);
  const [slug, page, id] = route;
  const brand = Object.hasOwn(brands, slug) ? brands[slug] : null;
  const arrow = '<span aria-hidden="true">↗</span>';
  const safe = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const link = (text, href, className = '') => `<a class="${className}" href="${safe(href)}">${safe(text)} ${arrow}</a>`;
  const booking = (label = 'Request appointment', seed = '') => `<button class="button" data-book="${safe(seed)}">${safe(label)} ${arrow}</button>`;
  const address = centre => `<p>${safe(centre[3])}</p><p>${safe(centre[4])}</p>`;
  const centreById = id => brand.centres.find(centre => centre[0] === id);
  const sectionLink = section => `/${slug}/${section}/`;
  const cities = brand ? [...new Set(brand.centres.map(centre => centre[2]))] : [];
  const photoUrl = (b, file) => `${b.source}/backend/web/doctor-images/${encodeURIComponent(file)}`;
  function portrait(doc) {
    return doc[6] ? `<div class="portrait"><img loading="lazy" decoding="async" src="${photoUrl(brand, doc[6])}" alt="${safe(doc[1])}"></div>` : '';
  }
  function doctorCard(doc) {
    const centre = centreById(doc[5]);
    return `<article class="doctor" data-search="${safe([doc[1],doc[2],centre[1],centre[2]].join(' ').toLowerCase())}" data-city="${safe(centre[2])}">
      ${portrait(doc)}
      <div class="doctor-body"><p class="muted">${safe(doc[2])}</p>
      <h3>${link(doc[1],sectionLink('doctors')+doc[0]+'/')}</h3>
      <p>${safe(doc[3])}</p><p>${safe(doc[4])} of experience · ${safe(centre[1])}, ${safe(centre[2])}</p>
      ${booking('Request visit', 'doctor:'+doc[0])}</div></article>`;
  }
  function centreCard(centre) {
    return `<article class="centre" data-search="${safe(centre.slice(1,4).join(' ').toLowerCase())}" data-city="${safe(centre[2])}">
      <p class="muted">${safe(centre[2])}</p><h3>${link(centre[1],sectionLink('centres')+centre[0]+'/')}</h3>
      ${address(centre)}${booking('Request visit','centre:'+centre[0])}</article>`;
  }
  function treatmentRows() {
    return `<div class="treatment-list">${brand.treatments.map(t => `<a class="treatment" href="${sectionLink('treatments')+t[0]}/">
      <h3>${safe(t[1])}</h3><p>${safe(t[2])}</p>${arrow}</a>`).join('')}</div>`;
  }
  function faq() {
    return `<section class="wrap section faq" id="before-your-visit">
      <h2>Before your visit</h2><div>${brand.faq.map(([q,a])=>`<details><summary>${safe(q)}</summary><p>${safe(a)}</p></details>`).join('')}</div>
    </section>`;
  }
  function directory(kind) {
    const doctors = kind === 'doctors';
    const label = doctors ? (slug === 'dental' ? 'Dentists' : 'Fertility specialists') : 'Centres';
    return `<section class="wrap section directory">
      <h1>${label}</h1>
      <div class="filters"><label>Search ${label.toLowerCase()}<input id="search" type="search" placeholder="${doctors?'Name or specialty':'Centre or area'}"></label>
      <label>City<select id="city-filter"><option value="">All cities</option>${cities.map(city=>`<option>${city}</option>`).join('')}</select></label></div>
      <p id="result-count" role="status"></p>
      <div class="grid">${(doctors?brand.doctors:brand.centres).map(doctors?doctorCard:centreCard).join('')}</div>
    </section>`;
  }
  function detail(item, kind) {
    const ct = kind === 'centres', dr = kind === 'doctors';
    const center = ct ? item : dr ? centreById(item[5]) : null;
    const body = ct ? `${address(item)}${link('Get directions','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(brand.name+' '+item[3]))}` :
      dr ? `<p>${safe(item[2])}</p><p>${safe(item[3])}</p><p>${safe(item[4])} of experience</p>${link(center[1]+', '+center[2],sectionLink('centres')+center[0]+'/')}` :
      `<p>${safe(item[2])}</p><p>Ask your clinician about suitability, benefits, risks, alternatives and the full cost.</p>`;
    const source = ct ? item[5] : dr ? brand.source+'/'+item[7] : item[3];
    return `<section class="wrap section detail">
      <a class="back" href="${sectionLink(kind)}">← All ${kind}</a>
      <div class="detail-layout"><div><h1>${safe(item[1])}</h1>${body}
      <div class="actions">${booking(dr||ct?'Request visit':'Request a consultation', dr?'doctor:'+item[0]:ct?'centre:'+item[0]:'')}${link('Apollo source',source)}</div></div>${dr?portrait(item):''}</div>
      ${ct?`<h2>Specialists at this centre</h2><div class="grid">${brand.doctors.filter(doc=>doc[5]===item[0]).map(doctorCard).join('')}</div>`:''}
    </section>`;
  }
  function home() {
    return `<section class="hero">
      <div class="wrap hero-inner"><div>
      <h1>${safe(brand.hero)}</h1><p>${safe(brand.intro)}</p>
      <div class="actions">${booking()}<a class="call" href="tel:${brand.tel}">${brand.phone}</a></div>
      </div><img class="hero-photo" src="${safe(brand.photo)}" alt="" fetchpriority="high"></div></section>
      <section class="wrap section" id="treatments"><div class="section-head"><h2>Treatments</h2>${link(slug==='dental'?'Find a dentist':'Find a specialist',sectionLink('doctors'))}</div>${treatmentRows()}</section>
      <section class="model-section" aria-label="Your care options">
        <div class="wrap model-grid"><div class="model-sticky">
          <figure class="model" data-model="${slug}"><div class="fallback-art" aria-hidden="true"></div><div class="canvas-host" aria-hidden="true"></div>
          <figcaption>${safe(brand.figure)} · Conceptual illustration</figcaption></figure>
          <button class="motion" type="button" hidden aria-pressed="false">Pause animation</button>
        </div>
        <div class="model-steps">${brand.scenes.map(([title,copy])=>`<article class="model-step" data-reveal><h2>${safe(title)}</h2><p>${safe(copy)}</p></article>`).join('')}</div></div>
      </section>
      <section class="wrap section" id="doctors"><div class="section-head"><h2>${slug==='dental'?'Dentists':'Fertility specialists'}</h2>${link('Search by name or city',sectionLink('doctors'))}</div><div class="grid">${brand.doctors.slice(0,3).map(doctorCard).join('')}</div></section>
      <section class="wrap section" id="centres"><div class="section-head"><h2>Centres</h2>${link('Find a centre',sectionLink('centres'))}</div><div class="grid">${brand.centres.map(centreCard).join('')}</div></section>
      ${faq()}`;
  }
  function showcase() {
    return `<header class="wrap showcase-head"><a href="/">Apollo Care</a><span>Independent redesign concepts</span></header>
      <main class="wrap section"><h1>Two ways to find Apollo care.</h1><div class="showcase-grid">
      ${Object.entries(brands).map(([key,b])=>`<a class="showcase-card" href="/${key}/">
        <img src="${safe(b.photo)}" alt=""><div><h2>${safe(b.name)}</h2>${arrow}</div></a>`).join('')}</div>
      <p class="muted showcase-note">The appointment forms are for demonstration. Visit the official Apollo website to arrange care.</p></main>`;
  }
  function shell(content) {
    return `<a class="skip" href="#main">Skip to content</a><div class="concept"><div class="wrap">
      <a href="/">Independent redesign concept</a><a href="/${slug==='dental'?'fertility':'dental'}/">${slug==='dental'?'Apollo Fertility':'Apollo Dental'} ${arrow}</a></div></div>
      <header class="site-header"><div class="wrap header-row"><a class="brand" href="/${slug}/">${safe(brand.name)}</a>
        <nav aria-label="Main navigation"><a href="${sectionLink('treatments')}">Treatments</a><a href="${sectionLink('doctors')}">Doctors</a><a href="${sectionLink('centres')}">Centres</a>
        <a href="/${slug}/#before-your-visit">First visit</a></nav><div class="desktop-actions"><a class="call" href="tel:${brand.tel}">${brand.phone}</a>${booking()}</div></div></header>
      <main id="main">${content}</main>
      <footer><div class="wrap footer-row"><div><strong>${safe(brand.name)}</strong><p>Independent demo. For real appointments, contact Apollo.</p></div><div>
      ${link('Official website',brand.source)} <a class="call" href="tel:${brand.tel}">${brand.phone}</a></div></div></footer>
      <div class="mobile-actions"><a href="tel:${brand.tel}">Call Apollo</a>${booking()}</div>
      <dialog id="appointment" aria-labelledby="appointment-title"><div class="dialog-content"></div></dialog>`;
  }
  function selectOptions(items, current) {
    return items.map(([value,label]) => `<option value="${safe(value)}"${value===current?' selected':''}>${safe(label)}</option>`).join('');
  }
  function setupBooking() {
    const dialog = document.querySelector('#appointment');
    let state, trigger;
    const close = () => dialog.close();
    const indiaToday = () => {
      const calendar = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
      });
      const values = Object.fromEntries(calendar.formatToParts().map(part => [part.type, part.value]));
      return [values.year, values.month, values.day].join('-');
    };
    function render(focus = true) {
      const {step, city, centre, doctor, date, time, name, phone, agree} = state;
      const c = centreById(centre);
      const clinician = brand.doctors.find(d => d[0] === doctor);
      let fields = '';
      if (step === 0) fields = `<label>City<select name="city" required>${selectOptions([['','Choose a city'],...cities.map(c=>[c,c])],city)}</select></label>
        <label>Centre<select name="centre" required ${city?'':'disabled'}>${selectOptions([['','Choose a centre'],...brand.centres.filter(c=>c[2]===city).map(c=>[c[0],c[1]])],centre)}</select></label>
        <label>Doctor (optional)<select name="doctor" ${centre?'':'disabled'}>${selectOptions([['','Help me choose'],...brand.doctors.filter(d=>d[5]===centre).map(d=>[d[0],d[1]])],doctor)}</select></label>`;
      if (step === 1) fields = `<label>Preferred date<input type="date" name="date" min="${indiaToday()}" value="${safe(date)}" required></label>
        <label>Preferred time<select name="time" required>${selectOptions([['','Choose a time of day'],['Morning','Morning'],['Afternoon','Afternoon'],['Evening','Evening']],time)}</select></label>
        <p class="muted">These are preferences. A real clinic would confirm availability.</p>`;
      if (step === 2) fields = `<button class="plain" type="button" data-sample>Use sample details</button>
        <label>Name<input name="name" value="${safe(name)}" maxlength="70" minlength="2" autocomplete="off" required></label>
        <label>Indian mobile number<input name="phone" value="${safe(phone)}" maxlength="10" pattern="[6-9][0-9]{9}" inputmode="numeric" type="tel" autocomplete="off" required></label>
        <label class="checkbox"><input type="checkbox" name="agree" ${agree?'checked':''} required> I understand this demo does not send a request to Apollo.</label>`;
      const summary = c ? `<p class="visit-summary">${safe(c[1])}, ${safe(c[2])}${clinician?' · '+safe(clinician[1]):''}${step===3?' · '+safe(date)+' · '+safe(time):''}</p>` : '';
      dialog.querySelector('.dialog-content').innerHTML = `<button type="button" class="close" data-close aria-label="Close appointment form">×</button>
        <p class="muted">${step<3?'Demo · Step '+(step+1)+' of 3':'Appointment demo'}</p>
        <h2 id="appointment-title" tabindex="-1">${['Choose a centre','Choose a preferred time','Add sample contact details','Demo request complete'][step]}</h2>
        ${summary}${step<3?`<form>${fields}<div class="dialog-actions">${step?'<button class="plain" type="button" data-back>Back</button>':''}
        <button type="submit" class="button">${step===2?'Complete demo request':'Continue'}</button></div></form>`:
        '<p>No appointment was booked. The form did not send your details.</p><div class="dialog-actions"><button type="button" class="button" data-close>Done</button></div>'}`;
      if (focus) dialog.querySelector('h2').focus();
    }
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-book]');
      if (!button) return;
      trigger = button;
      const [kind, id] = button.dataset.book.split(':');
      const doc = kind === 'doctor' ? brand.doctors.find(d => d[0] === id) : null;
      const c = centreById(doc?.[5] || (kind === 'centre' ? id : ''));
      state = {step:0, city:c?.[2]||'', centre:c?.[0]||'', doctor:doc?.[0]||'', date:'', time:'', name:'', phone:'', agree:false};
      dialog.showModal();
      render();
    });
    dialog.addEventListener('close', () => {
      state = undefined;
      dialog.querySelector('.dialog-content').replaceChildren();
      trigger?.focus();
    });
    dialog.addEventListener('input', event => {
      const {name, value, checked, type} = event.target;
      if (name && Object.hasOwn(state, name)) state[name] = type==='checkbox'?checked:value;
    });
    dialog.addEventListener('change', event => {
      const {name, value} = event.target;
      if (name === 'city' || name === 'centre') {
        state[name] = value;
        if (name === 'city') state.centre = '';
        state.doctor = '';
        render(false);
        dialog.querySelector(`[name="${name}"]`).focus();
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog || event.target.closest('[data-close]')) close();
      if (event.target.closest('[data-back]')) { state.step--; render(); }
      if (event.target.closest('[data-sample]')) {
        state.name = 'Demo Patient';
        state.phone = '9999999999';
        dialog.querySelector('[name=name]').value = state.name;
        dialog.querySelector('[name=phone]').value = state.phone;
        dialog.querySelector('[name=agree]').focus();
      }
    });
    dialog.addEventListener('submit', event => {
      event.preventDefault();
      state.step++;
      render();
    });
  }
  function setupDirectory() {
    const search = document.querySelector('#search');
    if (!search) return;
    const city = document.querySelector('#city-filter');
    const entries = [...document.querySelectorAll('[data-search]')];
    const update = () => {
      let shown = 0;
      const term = search.value.trim().toLowerCase();
      for (const entry of entries) {
        entry.hidden = !(entry.dataset.search.includes(term) && (!city.value || entry.dataset.city===city.value));
        if (!entry.hidden) shown++;
      }
      document.querySelector('#result-count').textContent = shown ? `${shown} ${shown===1?'result':'results'}` : 'No results. Try a different name or city.';
    };
    search.addEventListener('input', update);
    city.addEventListener('change', update);
    update();
  }
  if (!brand) {
    root.innerHTML = showcase();
    return;
  }
  document.body.dataset.brand = slug;
  document.title = `${brand.name} · Website concept`;
  const supported = ['treatments','doctors','centres'];
  const details = supported.includes(page) && id ? brand[page].find(item=>item[0]===id) : undefined;
  const content = !page ? home() : details ? detail(details,page) : page==='treatments'&&!id ?
    `<section class="wrap section"><h1>Treatments</h1>${treatmentRows()}</section>${faq()}` :
    (page==='doctors'||page==='centres')&&!id ? directory(page) :
    `<section class="wrap section"><h1>Page not found</h1>${link('Back to '+brand.name, '/'+slug+'/')}</section>`;
  root.innerHTML = shell(content);
  setupBooking();
  setupDirectory();
  for (const img of document.querySelectorAll('.portrait img')) img.addEventListener('error',()=>img.closest('.portrait').remove());
  const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motionAllowed && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, {threshold:0.16});
    for (const element of document.querySelectorAll('[data-reveal], .doctor, .centre')) observer.observe(element);
  }
  const model = document.querySelector('[data-model]');
  if (model) import('./scene.js').then(({startScene})=>startScene(model)).catch(()=>{});
})(brands);
