const container = document.getElementById('music-container');
const buttons = document.querySelectorAll('[data-provider]');
let current = 'apple';

function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function load(provider) {
  current = provider;
  buttons.forEach(b => b.classList.toggle('active', b.dataset.provider === provider));
  container.replaceChildren(el('p', 'loading-message', 'Chargement des musiques...'));
  try {
    const res = await fetch(`/api/charts/${provider}`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (provider !== current) return;
    document.querySelectorAll('[data-provider-name]').forEach(n => n.textContent = data.provider);
    container.replaceChildren(...data.tracks.map(t => {
      const row = el('a', 'music-row');
      row.href = t.url;
      row.target = '_blank';
      row.rel = 'noopener';
      const song = el('span', 'music-song');
      const img = el('img', 'music-cover');
      img.src = t.cover;
      img.alt = '';
      song.append(img, el('strong', '', t.title));
      row.append(el('span', 'music-rank', t.rank), song, el('span', 'music-artist', t.artist));
      return row;
    }));
  } catch {
    if (provider === current) container.replaceChildren(el('p', 'loading-message', 'Classement indisponible.'));
  }
}

buttons.forEach(b => b.addEventListener('click', () => load(b.dataset.provider)));
load(current);
