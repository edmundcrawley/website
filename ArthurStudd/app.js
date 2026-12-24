{
const {works, lost, lines, chapters, length} = STUDD, $ = s => document.querySelector(s), v = $('#v');
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', byId = Object.fromEntries(works.map(w => [w.id, w]));

/* the film */
const seek = t => { v.currentTime = t + .05; v.play().catch(() => {}); };
const bars = chapters.map(([t, name], i) => { const end = chapters[i + 1]?.[0] ?? length, b = el('button', {type: 'button', textContent: name, title: clock(t), onclick: () => seek(t)}); b.style.setProperty('--d', Math.max(end - t, 52)); $('#chapters').append(b); return {b, t, end}; });
let said = [];
for (const [t, end, who, text, src, chap] of lines) {
  if (chap || !said.length) { const h = chapters.filter(c => c[0] <= t).pop(); if (h && h !== $('#read').last) { $('#read').append(el('h3', {textContent: h[1]})); $('#read').last = h; } }
  const b = el('button', {type: 'button', className: who ? 'said' : '', onclick: () => seek(t)}, text); if (who) b.append(' ', el('small', {textContent: `${who}${src ? ', ' + src : ''}`})); $('#read').append(b); said.push({b, t, end});
}
let shown;
const tick = () => {
  const t = v.currentTime; for (const c of bars) c.b.style.setProperty('--p', Math.min(1, Math.max(0, (t - c.t) / (c.end - c.t))));
  const now = said.findLast(s => s.t <= t + .1); if (now && !now.b.classList.contains('on')) { said.forEach(s => s.b.classList.toggle('on', s === now)); const r = $('#read'); if (!r.hidden) r.scrollTo({top: now.b.offsetTop - r.clientHeight / 2.6, behavior: calm}); }
  const w = works.find(w => w.film?.some(([a, b]) => t >= a && t < b)), id = v.currentTime ? w?.id ?? '' : null; if (id === null || id === shown) return; shown = id;
  $('#onscreen').replaceChildren(...(w ? ['On screen: ', el('button', {type: 'button', textContent: w.title, onclick: () => { v.pause(); open(w.id); }}), `, ${w.coll.split(',')[0]}`] : ['A film of thirteen minutes, with sound.']));
};
v.addEventListener('timeupdate', tick); v.addEventListener('seeked', tick);
v.addEventListener('play', () => { $('#play').hidden = true; document.body.classList.add('playing'); });
for (const e of ['pause', 'ended']) v.addEventListener(e, () => document.body.classList.remove('playing'));
$('#play').onclick = () => { v.play().catch(() => {}); v.focus({preventScroll: true}); };
const cc = v.textTracks[0], syncCc = () => $('#cc').setAttribute('aria-pressed', cc.mode === 'showing'); $('#cc').onclick = () => { cc.mode = cc.mode === 'showing' ? 'hidden' : 'showing'; syncCc(); }; v.textTracks.addEventListener('change', syncCc);
$('#readbtn').onclick = () => { const r = $('#read'); r.hidden = !r.hidden; $('#readbtn').setAttribute('aria-expanded', !r.hidden); const on = r.querySelector('.on'); if (on && !r.hidden) r.scrollTop = on.offsetTop - r.clientHeight / 2.6; };

/* the paintings */
const swatches = [['Lilac', '#b3a7c1', [70, 10, -12]], ['Mist blue', '#a9b5c1', [72, -2, -9]], ['Sea green', '#78897f', [55, -10, 0]], ['Leaf', '#7c8b47', [55, -14, 34]], ['Blossom', '#ddb1ac', [76, 15, 8]], ['Brick', '#a9624f', [50, 25, 20]], ['Gold', '#cdab72', [71, 4, 30]], ['Dusk', '#33303a', [20, 2, -2]]];
const likeness = (w, c) => w.grey ? 0 : w.pal.reduce((s, [, n, p]) => s + Math.sqrt(n) * Math.exp(-((.35 * (p[0] - c[0])) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2) / 110), 0);
const light = w => w.pal.reduce((s, p) => s + p[1] * p[2][0], 0) / w.pal.reduce((s, p) => s + p[1], 0);
const state = {place: '', kind: '', colour: '', size: false}; let list = works;
const text = new Map(works.map(w => [w, plain([w.title, w.place, w.kind, w.date, w.medium, w.coll, w.srcname, w.note, w.est ? 'our estimate' : ''].join(' '))]));
/* the hanging order mixes subjects, starting with the best-known picture */
const hung = (() => { const first = ['venetian-lyric', 'boulevard', 'red-brick-house', 'mauve-hat', 'dunes', 'almond-verge', 'courtyard', 'promenade', 'salute', 'cherry-trellis', 'carlton-house', 'washing-day', 'poppies', 'portrait-lady', 'mosque', 'san-giorgio', 'house-blossom', 'margate', 'gust-of-wind', 'boating-holland', 'ornamental-arch', 'venetian-twilight', 'trees-in-blossom', 'tahitian-girl']; return [...first.map(i => byId[i]), ...works.filter(w => !first.includes(w.id))]; })();
const cards = new Map(works.map(w => { const im = el('img', {src: `t/${w.id}.jpg`, alt: '', loading: 'lazy', width: w.w, height: w.h}), b = el('div', {className: 'work'}, el('button', {type: 'button', className: 'pic', onclick: () => open(w.id)}, el('span', {}, im), el('b', {textContent: w.title}), el('em', {textContent: [w.date === 'Undated' ? '' : w.date, w.coll.split(/[,;]/)[0]].filter(Boolean).join('. ')}))); if (w.est) b.append(el('button', {type: 'button', className: 'why', textContent: 'Why this date?', ariaLabel: `Why this date? ${w.title}`, onclick: () => { open(w.id); reasons(true); $('#why').scrollIntoView({block: 'nearest'}); }})); b.style.setProperty('--r', (w.w / w.h).toFixed(3)); if (w.cm) b.style.setProperty('--cw', w.cm[0]); return [w, b]; }));
const chips = (box, key, names) => { for (const n of ['', ...names]) { const c = n ? works.filter(w => w[key] === n).length : works.length, b = el('button', {type: 'button', onclick: () => { state[key] = n; draw(); }}, n || 'All', el('small', {textContent: c})); b.v = n; box.append(b); } };
chips($('#places'), 'place', ['Venice', 'England', 'France', 'Brittany', 'Germany', 'Holland', 'Spain', 'South Seas', 'Unplaced']); chips($('#kinds'), 'kind', ['Water', 'Blossom', 'People', 'Buildings', 'Parks', 'Country']);
for (const [n, c, l] of swatches) { const i = el('i'); i.style.setProperty('--c', c); const b = el('button', {type: 'button', onclick: () => { state.colour = state.colour === l ? '' : l; draw(); }}, i, n); b.v = l; $('#colours').append(b); }
const draw = () => {
  const words = plain($('#q').value).split(/\s+/).filter(Boolean), sort = $('#sort').value;
  list = hung.filter(w => (!state.place || w.place === state.place) && (!state.kind || w.kind === state.kind) && words.every(t => text.get(w).includes(t)) && (!state.size || w.cm));
  if (state.colour) { const s = new Map(list.map(w => [w, likeness(w, state.colour)])); list = [...list].sort((a, b) => s.get(b) - s.get(a)); const top = s.get(list[0]); list = list.filter((w, i) => i < 24 && s.get(w) > .02 && (i < 8 || s.get(w) > .3 * top)); }
  else if (sort !== 'hang') list = [...list].sort({date: (a, b) => (a.date === 'Undated') - (b.date === 'Undated') || a.year - b.year, title: (a, b) => a.title.localeCompare(b.title), light: (a, b) => light(b) - light(a)}[sort]);
  for (const [box, key] of [['#places', 'place'], ['#kinds', 'kind'], ['#colours', 'colour']]) for (const b of $(box).querySelectorAll('button')) b.setAttribute('aria-pressed', b.v === state[key]);
  const h = $('#hang'); h.classList.toggle('true', state.size); h.style.setProperty('--u', Math.min(innerWidth / 42, 13).toFixed(2) + 'px'); $('#size').setAttribute('aria-pressed', state.size); $('#sizenote').hidden = !state.size;
  h.replaceChildren(...(list.length ? list.map(w => cards.get(w)) : [el('p', {className: 'none', textContent: 'Nothing matches. Try another word, place or colour.'})]));
  if (state.size && list.length) h.append(el('div', {className: 'card'}, el('span'), 'A postcard, 14 × 9 cm'));
  $('#count').textContent = list.length === works.length ? `All ${works.length} pictures` : `${list.length} of ${works.length} pictures`;
  if (list.length < works.length) $('#count').append(' ', el('button', {type: 'button', textContent: 'Show all', onclick: () => { Object.assign(state, {place: '', kind: '', colour: '', size: false}); $('#q').value = ''; draw(); }}));
};
$('#total').textContent = works.length; $('#q').oninput = $('#sort').onchange = draw; $('#size').onclick = () => { state.size = !state.size; draw(); }; addEventListener('resize', () => state.size && draw()); draw();

/* the close view */
const look = $('#look'), stage = $('#stage'); let cur;
const zoom = (on, x = .5, y = .5) => { stage.classList.toggle('zoom', on); $('#lz').setAttribute('aria-pressed', on); if (on) { stage.style.setProperty('--zw', Math.max(stage.clientWidth * 1.9, stage.clientHeight * 1.7 * cur.w / cur.h) + 'px'); pan(x, y); } };
const pan = (x, y) => stage.scrollTo((stage.scrollWidth - stage.clientWidth) * x, (stage.scrollHeight - stage.clientHeight) * y);
const at = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
const show = w => {
  cur = w; zoom(false); const im = $('#li'); im.src = `p/${w.id}.jpg`; im.alt = w.title; im.width = w.w; im.height = w.h; im.style.setProperty('--mw', w.w < 300 ? '260px' : '0px');
  $('#lt').textContent = w.title; $('#ld').textContent = w.note; $('#ld').hidden = !w.note; $('#ln').textContent = w.w < 300 ? 'This is the largest photograph found.' : w.grey ? 'Known only from a black and white plate.' : ''; $('#ln').hidden = !$('#ln').textContent;
  $('#lf').replaceChildren(...[['Date', w.date], ['Made with', w.medium], ['Size', w.cm && `${w.cm[1]} × ${w.cm[0]} cm`], ['Place', w.place === 'Unplaced' ? 'Not identified' : w.place], ['Where', w.coll]].filter(r => r[1]).flatMap(([a, b]) => [el('dt', {textContent: a}), el('dd', {textContent: b})]));
  $('#why').hidden = !w.est; if (w.est) { $('#sure').textContent = `Our estimate. Confidence: ${w.est[0].toLowerCase()}.`; $('#reasons').replaceChildren(...w.est[1].map(t => el('li', {textContent: t}))); reasons(false); }
  $('#lp').replaceChildren(...w.pal.map(([c, n]) => { const i = el('i', {title: c}); i.style.cssText = `background:${c};--n:${Math.max(n, .06)}`; return i; }));
  $('#ls').replaceChildren('Photograph: ', el('a', {href: w.src, target: '_blank', rel: 'noopener', textContent: w.srcname}));
  $('#lw').hidden = !w.film; if (w.film) $('#lw').textContent = `See it in the film, at ${clock(w.film[0][0])}`;
  const set = list.includes(w) ? list : works, i = set.indexOf(w); $('#lc').textContent = `${i + 1} of ${set.length}`; for (const d of [1, -1]) new Image().src = `p/${set.at((i + d) % set.length).id}.jpg`;
  history.replaceState(null, '', '#picture=' + w.id);
};
const reasons = on => { $('#reasons').hidden = !on; $('#whybtn').setAttribute('aria-expanded', on); }; $('#whybtn').onclick = () => reasons($('#reasons').hidden);
const open = id => { show(byId[id]); if (!look.open) { look.showModal(); look.focus(); } };
const step = d => { const set = list.includes(cur) ? list : works; show(set.at((set.indexOf(cur) + d) % set.length)); };
$('#lprev').onclick = () => step(-1); $('#lnext').onclick = () => step(1); $('#lx').onclick = () => look.close(); $('#lz').onclick = () => zoom(!stage.classList.contains('zoom'));
$('#lw').onclick = () => { const t = cur.film[0][0]; look.close(); $('#film').scrollIntoView({behavior: calm}); seek(t); };
look.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search)); document.addEventListener('keydown', e => { if (!look.open) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
stage.onclick = e => { if (swiped) return; zoom(!stage.classList.contains('zoom'), ...at(e)); }; stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && stage.classList.contains('zoom')) pan(...at(e)); });
let x0 = null, y0 = 0, swiped = false; stage.addEventListener('touchstart', e => { swiped = false; x0 = e.touches.length === 1 && !stage.classList.contains('zoom') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, {passive: true});
stage.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(e.changedTouches[0].clientY - y0)) { swiped = true; step(dx < 0 ? 1 : -1); } });
document.addEventListener('click', e => { const b = e.target.closest('[data-work]'); if (b) open(b.dataset.work); });
const fromHash = () => { const m = location.hash.match(/^#picture=([\w-]+)$/); if (m && byId[m[1]]) open(m[1]); }; addEventListener('hashchange', fromHash); fromHash();

/* 1909 and now */
$('#wipe').oninput = e => $('#compare').style.setProperty('--x', e.target.value + '%');

/* his life */
const life = [
 [1863, 'Born into indigo', 'Born on 19 November at Hallaton Hall, Leicestershire. His father, Edward Studd, had made a fortune in India from indigo, and spent it on racehorses until the preacher Dwight Moody converted him.'],
 [1884, 'Eton, then King’s', 'Three of his brothers captained Cambridge at cricket. Arthur, the only one who never won his Blue, read history at King’s College.', 'eton-quad'],
 [1888, 'The Slade and Paris', 'He studied under Legros in London and then at the Académie Julian in Paris. There he took the seventeen-year-old William Rothenstein under his wing.'],
 [1890, 'Le Pouldu', 'He met Gauguin in this Breton village, took a house there, and went back for years to paint the villagers. In 1891 he bought one of Monet’s haystacks. It burned in San Francisco in 1906.', 'beside-a-river'],
 [1894, 'The Little White Girl', 'He bought two Whistlers for £1,400, more than a year’s income, and became Whistler’s friend. He settled at 97 Cheyne Walk, Chelsea.', 'front-window'],
 [1895, 'Lyme Regis', 'He and Whistler painted together through the autumn. When Studd left he lent Whistler his manservant, Auguste, to wash the brushes.', 'gust-of-wind'],
 [1897, 'The South Seas', 'He sailed early in the year and reached Tahiti in May. From there he planned to go on to Samoa with a brother.', 'tahitian-girl'],
 [1899, 'The Wye', 'In August he survived the boating accident near Tintern in which three of his friends drowned. The next April he told Whistler it had been “a very black year for us all”.'],
 [1903, 'Whistler dies', 'He walked behind the coffin with the family. For years afterwards he defended Whistler’s wishes, and in 1909 he protested in public against a monument by Rodin.'],
 [1907, 'Venice and Germany', 'A Paris critic praised his Venetian Lyrics. Several small panels seem to come from a journey in Germany about this time.', 'mosque'],
 [1909, 'The Alpine Club', 'His London exhibition, mostly of Venice, with some pictures of Seville, was to have concerts among the pictures.', 'great-white-dome'],
 [1919, 'The bequest', 'He died on 26 January in a nursing home in Dorset Square. He was a member of the United Arts Rifles. Three Whistlers, two pictures by Puvis and a Conder went to the nation.', 'venetian-lyric']];
const strip = $('#strip'), stops = life.map(([y, h, p, id]) => { const li = el('li', {}, el('h3', {textContent: y}), el('h4', {textContent: h}), el('p', {textContent: p})); if (id) { const b = el('button', {type: 'button', ariaLabel: `Look at ${byId[id].title}`}, el('img', {src: `t/${id}.jpg`, alt: '', loading: 'lazy'})); b.dataset.work = id; li.append(b); } strip.append(li); const b = el('button', {type: 'button', textContent: y, onclick: () => go(li)}); $('#years').append(b); return {li, b}; });
const go = li => strip.scrollTo({left: li.offsetLeft - stops[0].li.offsetLeft, behavior: calm}), where = () => { if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4) return stops.length - 1; const x = strip.scrollLeft + stops[0].li.offsetLeft + 60; return Math.max(0, stops.findLastIndex(s => s.li.offsetLeft <= x)); };
let year; const mark = () => { const i = where(); if (i === year) return; year = i; stops.forEach((s, k) => s.b.classList.toggle('on', k === i)); const y = $('#years'); y.scrollTo({left: stops[i].b.offsetLeft - y.offsetLeft - y.clientWidth / 2 + 30, behavior: calm}); }; strip.addEventListener('scroll', mark, {passive: true}); mark();
for (const [b, d] of [['#prev', -1], ['#next', 1]]) $(b).onclick = () => strip.scrollBy({left: d * Math.max(strip.clientWidth * .7, 300), behavior: calm});

/* letters */
const post = [
 ['Whistler', 'Studd', '21 January 1894', 'I wish you would promise me that, if ever you were to be persuaded to leave it away from your own family, you would never present it to any Gallery in England.', '02671', 'On hearing that Studd had bought The Little White Girl.'],
 ['Studd', 'Whistler', '27 January 1894', 'I don’t quite feel it possible to promise what you ask me, at least not before talking it over with you.', '05610', ''],
 ['Beatrix Whistler', 'Studd', 'July 1895', 'dont pick off the sugar on the way', '03177', 'He was asked to bring a wedding cake to Paris from London. She did not want “a cupid or a castle on it”.'],
 ['Whistler', 'his wife', '11 November 1895', 'He is a dear good Chap and I shall miss his kind looks.', '06636', 'As Studd left Lyme Regis.'],
 ['Whistler', 'Studd', '30 March 1896', 'I saw your show - and very well it looks! - Your Poster also is capital!', '03154', 'The poster has never been found.'],
 ['Whistler', 'Studd', '2 February 1897', 'I dont feel that I have properly said Goodbye to you - or wished you well and every luck on your journey!', '03157', ''],
 ['Studd', 'Whistler', '22 June 1897, Papeete', 'There are amazing things to paint… The day would be for you full of sea pieces, and the night of nocturnes.', '05612', 'From Tahiti.'],
 ['Whistler', 'Studd', '27 August 1899', 'We have had an awful shock!… You must have been terribly tried with all this, and you might rest here awhile, and we would take care of you.', '03159', 'Six days after the accident. No reply survives.'],
 ['Studd', 'Whistler', '4 April 1900', 'I determined to get it at all hasards seven years ago because of the joy & glory of it & I have never repented.', '05613', 'He had just refused £2,500 for The Little White Girl.'],
 ['Whistler', 'Studd', '17 April 1900', 'I do hope you wont be going out to the Cape - not that I don’t know that you would distinguish yourself anywhere for your pluck and willingness to be shot.', '03161', 'Studd had joined a volunteer corps during the Boer War.']];
for (const [a, b, d, q, n, note] of post) $('#post').append(el('article', {className: a === 'Studd' ? 's' : ''}, el('header', {}, el('span', {textContent: `${a} to ${b}`}), el('span', {textContent: d})), el('blockquote', {textContent: q}), el('footer', {}, note ? note + ' ' : '', el('a', {href: `https://www.whistler.arts.gla.ac.uk/correspondence/recno/display/?cid=${n}`, target: '_blank', rel: 'noopener', textContent: 'Read the letter'}))));

/* people */
const people = [
 ['James McNeill Whistler', 'Painter, hero and friend', 'Studd owned three of his best-known pictures. The two men dined, travelled and painted together, and in his last illness Studd called almost daily. Whistler drew him in charcoal. After the funeral the family gave Studd the drawing, and in his will he gave it back.'],
 ['Beatrix Whistler', 'Whistler’s wife', 'Her thirteen letters to “dear Peter” are full of errands and jokes. In 1895, already ill, she hoped to live next door to him in Chelsea. She died the next year.'],
 ['Paul Gauguin', 'At Le Pouldu, 1890', 'Studd met him in Brittany, where Gauguin was working with Meijer de Haan. Both men were in Tahiti in 1897. One library record says that Studd visited him there.'],
 ['William Rothenstein', 'Fellow student in Paris', 'He left the best description of Studd: “a delightfully child-like nature”. He thought Studd’s Breton pictures his best, and wished that Whistler had never led him away from them.'],
 ['Virginia Woolf and Stella Duckworth', 'The Stephens of Hyde Park Gate', 'He was a friend of the family, and Woolf’s girlhood journal records his farewell visit before the South Seas. She later wrote that he had been in love with her half-sister Stella, who married someone else that spring and died in July.'],
 ['The Crawleys', 'Old friends', 'Charles Crawley was a barrister who taught Greek at the Working Men’s College. His wife, Augusta, was one of four gifted Butcher sisters. Both died on the Wye, with his sister Eliza.'],
 ['C. T. Studd', 'Brother, cricketer and missionary', 'The most famous of the brothers played for England and then gave away his inheritance to preach in China. Arthur left him £1,000 in his will, held in trust so that he could draw only the income.'],
 ['Herbert Studd', 'Brother and soldier', 'He won the DSO in South Africa and became a brigadier-general. Arthur trusted him above anyone: if the National Gallery refused his condition, the Whistlers were to go to Herbert.'],
 ['Rudolf Zwintscher', 'Composer and pianist', 'He was billed to play among the pictures in 1909. Studd’s will speaks of “his genius”, and insists that he was really Polish.'],
 ['Edwin Austin Abbey', 'The painter who ran a cricket team', 'Studd kept wicket for the Artists at Abbey’s house in Gloucestershire. A missed catch was forgiven, he said, because “being artists, we felt that it was particularly human to err”.']];
for (const [n, s, t] of people) $('#people').append(el('details', {}, el('summary', {}, n, el('small', {textContent: s})), el('p', {textContent: t})));

/* missing pictures */
for (const [t, d, n, u] of lost) $('#frames').append(el('li', {}, el('h3', {textContent: t}), el('em', {textContent: d}), el('p', {}, n, ...(u ? [' ', el('a', {href: u, target: '_blank', rel: 'noopener', textContent: 'See the record'})] : []))));

/* links: mark the section in view */
const links = [...document.querySelectorAll('.jump a')], seen = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); if (on) a.parentNode.scrollTo({left: a.offsetLeft - a.parentNode.clientWidth / 2, behavior: calm}); }); }, {rootMargin: '-45% 0px -50% 0px'}); links.forEach(a => seen.observe($(a.hash)));
}
