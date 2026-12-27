// "Got a suggestion?": words, files or a photo, sent to the same private Cloudflare inbox as the family tree (GrandapasMemoir/site/worker/index.js), which emails Edmund.
(() => {
  const UPLOADS = location.hostname === '127.0.0.1' ? 'http://127.0.0.1:8124' : 'https://family-inbox.edmundcrawley.workers.dev'; // the preview on this computer never reaches the real inbox
  const $ = s => document.querySelector(s), box = $('#sugg'), form = $('#sform'), msg = $('#smsg'), list = $('#slist'), lens = $('#slens'), text = $('#stext'), send = $('#ssend');
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const keep = v => { try { v ? localStorage.setItem('studdDraft', v) : localStorage.removeItem('studdDraft'); } catch { /* private window */ } };
  try { text.value = localStorage.getItem('studdDraft') || ''; } catch { /* private window */ }
  const HINT = msg.textContent; let items = [], batch = null, count = 0, about = '', shots = 0, stream = null; // each item: { f, n, li, url, sent }
  const size = n => n < 1e6 ? `${Math.max(1, Math.round(n / 1e3))} KB` : `${(n / 1e6).toFixed(1)} MB`;

  const open = picture => { about = picture || ''; $('#sabout').textContent = about ? `About “${about}”.` : 'Corrections, memories, pictures and ideas are all welcome.'; if (!$('#sdone').hidden) { $('#sdone').hidden = true; form.hidden = false; } box.showModal(); text.focus(); };
  $('#suggbtn').onclick = () => open(); $('#lsugg').onclick = () => open($('#lt').textContent);
  $('#sx').onclick = $('#sok').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); };
  box.addEventListener('close', () => shut()); box.addEventListener('keydown', e => e.stopPropagation()); // arrow keys here must not turn the pictures behind
  text.oninput = () => keep(text.value);
  new IntersectionObserver(([e]) => document.body.classList.toggle('atfilm', e.intersectionRatio > .4), { threshold: [0, .4, .8] }).observe($('.screen')); // out of the way while the film is being watched

  const take = files => { for (const f of files) {
    const it = { f, n: ++count }, note = el('textarea', { rows: 2, maxLength: 2000, placeholder: 'What is it, and where is it from?', ariaLabel: `Note on ${f.name}` });
    if (/^image\/(?!hei)/.test(f.type)) it.url = URL.createObjectURL(f);
    const gone = el('button', { type: 'button', className: 'slink', textContent: 'Remove', ariaLabel: `Remove ${f.name}`, onclick: () => { items = items.filter(x => x !== it); it.li.remove(); if (it.url) URL.revokeObjectURL(it.url); $('#sfiles').focus(); } });
    it.li = el('li', {}, it.url ? el('img', { src: it.url, alt: '' }) : el('i', { textContent: (f.name.split('.').pop() || 'file').slice(0, 5).toUpperCase() }), el('div', {}, el('p', {}, el('b', { textContent: f.name }), ` ${size(f.size)}`), note, gone));
    items.push(it); list.append(it.li); } msg.textContent = HINT; };
  for (const i of ['#sfiles', '#ssnap']) $(i).onchange = e => { take(e.target.files); e.target.value = ''; };
  box.ondragover = e => e.preventDefault(); box.ondrop = e => { e.preventDefault(); if (!form.hidden && !send.disabled) take(e.dataTransfer.files); };

  // A phone opens its own camera. A computer shows its webcam here, switched off again as soon as it is closed.
  const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; }, shut = () => { stop(); lens.hidden = true; lens.replaceChildren(); };
  const phone = matchMedia('(pointer: coarse)').matches; $('#ssnaplabel').hidden = !phone; $('#ssnap').disabled = !phone; $('#scam').hidden = phone || !navigator.mediaDevices?.getUserMedia;
  $('#scam').onclick = async () => {
    if (!lens.hidden) return; lens.hidden = false; const say = el('p', { role: 'status', textContent: 'Your browser will ask if it may use the camera. Please choose Allow.' }), off = el('button', { type: 'button', textContent: 'Close the camera', onclick: () => { shut(); $('#scam').focus(); } }); lens.replaceChildren(say, off);
    try { const got = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 3840 }, height: { ideal: 2160 }, facingMode: 'environment' } }); if (lens.hidden || !box.open) { got.getTracks().forEach(t => t.stop()); return; } stream = got; }
    catch (e) { say.textContent = e.name === 'NotAllowedError' ? 'The camera is switched off for this site. You can allow it from the icon beside the web address, or choose a file instead.' : e.name === 'NotReadableError' ? 'Another program is using the camera. Please close it and try again.' : 'No camera was found. Please choose a file, or open this page on your phone.'; return; }
    const video = el('video', { autoplay: true, playsInline: true, muted: true, srcObject: stream }), snap = el('button', { type: 'button', className: 'go', textContent: 'Take the photo', disabled: true }); video.onloadeddata = () => { snap.disabled = false; snap.focus(); }; say.textContent = 'Hold it flat and close to the camera.';
    snap.onclick = async () => { snap.disabled = true; const c = el('canvas', { width: video.videoWidth, height: video.videoHeight }); c.getContext('2d').drawImage(video, 0, 0); const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)); take([new File([b], `Camera photo ${++shots}.jpg`, { type: 'image/jpeg' })]); say.textContent = 'Added. Take another, or close the camera.'; snap.disabled = false; };
    lens.replaceChildren(video, el('div', { className: 'srow' }, snap, off), say);
  };

  const post = async (u, data) => { const go = () => fetch(u, { method: 'POST', body: data }), r = await go().catch(() => new Promise(ok => setTimeout(ok, 1500)).then(go)); // one quiet second try if the connection drops
    if (!r.ok || !(await r.json()).ok) throw new Error(r.status === 507 ? 'full' : 'failed'); };
  form.onsubmit = async e => {
    e.preventDefault(); const suggestion = text.value.trim(), sending = [...items], name = x => `${x.n} ${x.f.name.slice(-100)}`;
    if (!suggestion && !sending.length) { msg.textContent = 'Please write a few words or add a file first.'; text.focus(); return; }
    const bad = sending.find(x => x.f.size > 95e6 || !x.f.size); if (bad) { msg.textContent = bad.f.size ? `${bad.f.name} is over 95 MB, which is too big to send here.` : `${bad.f.name} is empty. Please remove it and choose it again.`; return; }
    batch ??= `${new Date().toISOString().slice(0, 19).replace(/\D/g, '')}-${Math.random().toString(36).slice(2, 7)}`; send.disabled = true; shut();
    try {
      for (const [i, x] of sending.entries()) { if (x.sent) continue; msg.textContent = `Sending ${i + 1} of ${sending.length}…`; await post(`${UPLOADS}/api/add/${batch}/file?name=${encodeURIComponent(name(x))}`, x.f); x.sent = true; }
      msg.textContent = 'Sending…';
      await post(`${UPLOADS}/api/add/${batch}/note`, JSON.stringify({ from: $('#sfrom').value.trim(), about: ['Arthur Studd website', about].filter(Boolean).join(', '), suggestion, files: sending.map(x => ({ file: name(x), note: x.li.querySelector('textarea').value.trim() })) }));
      for (const x of items) if (x.url) URL.revokeObjectURL(x.url); items = []; batch = null; list.replaceChildren(); text.value = ''; keep(''); msg.textContent = HINT; form.hidden = true; $('#sdone').hidden = false; $('#sok').focus();
    } catch (err) { msg.textContent = err.message === 'full' ? 'The inbox is full. Please tell whoever gave you this site.' : 'That did not send. Everything is still here, so please try again in a minute.'; }
    send.disabled = false;
  };
})();
