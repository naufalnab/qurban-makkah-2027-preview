(() => {
 const el = id => document.getElementById(id);
 const screens = ['service','participant','wakalah','summary','history','tracking','evidence','certificate'];
 const selected = () => document.querySelector('input[name="service"]:checked').value;
 // Owner-confirmed display price; commercial checkout remains disabled.
 const prices = Object.freeze({ Qurbani: 43000 });
 const MAX_GOATS = 20;
 const money = cents => cents == null ? 'To be confirmed' : 'RM' + (cents / 100).toLocaleString('en-MY',{minimumFractionDigits:0,maximumFractionDigits:2});
 const quantities = () => [...el('participants').querySelectorAll('.participant-quantity')];
 const allocation = () => {
  const inputs = quantities(), values = inputs.map(i => i.valueAsNumber);
  const total = values.reduce((a,b) => a+b,0);
  return values.length && values.every(n => Number.isInteger(n) && n >= 1 && n <= MAX_GOATS) && total <= MAX_GOATS ? total : null;
 };
 function refreshPricing() {
  const count = allocation(), unit = prices[selected()] ?? null;
  const amount = count === null ? 'Check quantities' : money(unit === null ? null : count * unit);
  el('goat-count').textContent = count ?? '—';
  el('goat-minus').disabled = count === null || count <= quantities().length;
  el('goat-plus').disabled = count === null || count >= MAX_GOATS;
  el('goat-hint').hidden = count !== null && quantities().length === 1;
  el('goat-hint').textContent = count === null ? 'Correct participant quantities to continue.' : 'Each participant needs at least one goat. Edit participants to change the allocation.';
  el('unit-price').textContent = money(unit);
  el('service-total').textContent = amount;
  el('participant-total-qty').textContent = count ?? '—';
  el('participant-total-price').textContent = amount;
  el('allocation-error').hidden = count !== null;
  el('add-participant').disabled = count === null || count >= MAX_GOATS;
 }
 function adjustGoats(delta) {
  const count = allocation(), inputs = quantities();
  if (count === null || count + delta < inputs.length || count + delta > MAX_GOATS) return;
  // Preserve participant names and allocations; adjust one existing allocation.
  const target = delta > 0 ? inputs[0] : inputs.slice().reverse().find(i => i.valueAsNumber > 1);
  if (!target) return;
  target.value = target.valueAsNumber + delta;
  resetAcknowledgement(); refreshPricing();
 }
 let counter = 0;
 function resetAcknowledgement() { el('acknowledge').checked = false; el('next-wakalah').disabled = true; }
 function show(id) { refreshPricing(); screens.forEach(name => { el(name).hidden = name !== id; const progress = document.querySelector(`[data-progress="${name}"]`); if (progress) progress.classList.toggle('active', name === id); }); document.querySelector('nav').hidden = !['service','participant','wakalah','summary'].includes(id); el(`${id}-heading`).focus(); window.scrollTo(0,0); }
 function renumber() { [...el('participants').children].forEach((card,i) => { card.querySelector('h2').textContent = `Participant ${i+1}`; card.querySelector('.remove').hidden = el('participants').children.length === 1; }); }
 function addParticipant() {
  if (quantities().length && (allocation() === null || allocation() >= MAX_GOATS)) return;
  const id = ++counter, card = document.createElement('div'); card.className = 'card form participant-card';
  card.innerHTML = `<div class="participant-title"><h2></h2><button type="button" class="remove back">Remove</button></div><label for="name-${id}">Full name *</label><input id="name-${id}" class="participant-name" required maxlength="120" autocomplete="off" placeholder="Enter participant’s full name"><div class="gender-wrap"><label for="gender-${id}">Gender *</label><select id="gender-${id}" class="participant-gender"><option value="">Select gender</option><option>Female</option><option>Male</option></select></div><label for="qty-${id}">Quantity *</label><input id="qty-${id}" class="participant-quantity" type="number" min="1" max="20" value="1" required inputmode="numeric">`;
  card.querySelector('.remove').addEventListener('click',() => { card.remove(); renumber(); resetAcknowledgement(); refreshPricing(); });
  el('participants').appendChild(card); updateGender(); renumber(); resetAcknowledgement(); refreshPricing();
 }
 function updateGender() { const aq = selected() === 'Aqiqah'; document.querySelectorAll('.gender-wrap').forEach(w => { w.hidden = !aq; w.querySelector('select').required = aq; }); }
 document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click',() => show(b.dataset.back)));
 document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click',() => show(b.dataset.open)));
 document.querySelectorAll('input[name="service"]').forEach(r => r.addEventListener('change',() => { updateGender(); resetAcknowledgement(); refreshPricing(); }));
 el('show-history').addEventListener('click',() => show('history'));
 el('next-service').addEventListener('click',() => { updateGender(); show('participant'); });
 el('goat-minus').addEventListener('click',() => adjustGoats(-1));
 el('goat-plus').addEventListener('click',() => adjustGoats(1));
 el('add-participant').addEventListener('click',addParticipant);
 el('participants').addEventListener('input',() => { resetAcknowledgement(); refreshPricing(); }); el('participants').addEventListener('change',() => { resetAcknowledgement(); refreshPricing(); });
 el('participant-form').addEventListener('submit',e => { e.preventDefault(); if (allocation() === null) { refreshPricing(); return; } for (const input of document.querySelectorAll('.participant-name')) { input.setCustomValidity(input.value.trim() ? '' : 'Enter a name.'); if (!input.reportValidity()) return; } show('wakalah'); });
 el('participants').addEventListener('input',e => { if (e.target.classList.contains('participant-name')) e.target.setCustomValidity(''); });
 el('acknowledge').addEventListener('change',e => { el('next-wakalah').disabled = !e.target.checked; });
 el('next-wakalah').addEventListener('click',() => {
  if (!el('acknowledge').checked || allocation() === null || !el('participant-form').checkValidity()) return;
  el('summary-service').textContent = selected(); el('summary-participants').replaceChildren(); let total = 0;
  [...el('participants').children].forEach((card,i) => { const qty = Number(card.querySelector('.participant-quantity').value); total += qty; const row = document.createElement('div'); row.className = 'row'; const label = document.createElement('span'), value = document.createElement('strong'); label.textContent = `Participant ${i+1}`; value.textContent = `${card.querySelector('.participant-name').value.trim()}${selected() === 'Aqiqah' ? ' · '+card.querySelector('.participant-gender').value : ''} · ${qty}`; row.append(label,value); el('summary-participants').append(row); });
  el('summary-quantity').textContent = total; const unit = prices[selected()] ?? null; el('summary-unit').textContent = money(unit); el('summary-total').textContent = money(unit === null ? null : unit * total); show('summary');
 });
 addParticipant(); document.querySelector('[data-progress="service"]').classList.add('active');
})();
