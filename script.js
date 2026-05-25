const zones = [
  { n: 1, name: 'Gate', x: 31.1, y: 83.6, img: 'assets/renders/01-gate.jpg' },
  { n: 2, name: 'Flags', x: 34.7, y: 83.5, img: 'assets/renders/02-flags.jpg' },
  { n: 3, name: 'Reception', x: 38.3, y: 80.1, img: 'assets/renders/03-reception.jpg' },
  { n: 4, name: 'Sign', x: 43.8, y: 76.6, img: 'assets/renders/04-sign.jpg' },
  { n: 5, name: 'Interactive Screen', x: 50.6, y: 70.6, img: 'assets/renders/05-interactive-screen.jpg' },
  { n: 6, name: 'Hospitality', x: 48.4, y: 60.5, img: 'assets/renders/06-hospitality.jpg' },
  { n: 7, name: 'Wide Interactive', x: 51.0, y: 55.5, img: 'assets/renders/07-wide-interactive.jpg' },
  { n: 8, name: 'Photobooth', x: 44.7, y: 53.2, img: 'assets/renders/08-photobooth.jpg' },
  { n: 9, name: 'Seating area', x: 43.8, y: 42.8, img: 'assets/renders/09-seating-area.jpg' },
  { n: 10, name: 'Music Corner', x: 34.0, y: 43.2, img: 'assets/renders/10-music-corner.jpg' },
  { n: 11, name: 'Craft Zone', x: 31.1, y: 48.5, img: 'assets/renders/11-craft-zone.jpg' },
  { n: 12, name: 'Beit Shaar Tent', x: 74.4, y: 60.6, img: 'assets/renders/12-beit-shaar-tent.jpg' },
  { n: 13, name: 'Stage', x: 60.1, y: 22.1, img: 'assets/renders/13-stage.jpg' },
  { n: 14, name: 'Gala Dinner', x: 57.4, y: 42.8, img: 'assets/renders/14-gala-dinner.jpg' },
];

const hotspots = document.getElementById('hotspots');
const zoneList = document.getElementById('zoneList');
const modal = document.getElementById('modal');
const modalNumber = document.getElementById('modalNumber');
const modalTitle = document.getElementById('modalTitle');
const modalPath = document.getElementById('modalPath');
const modalImage = document.getElementById('modalImage');
const modalCard = modal.querySelector('.modal-card');
const mapScroll = document.getElementById('mapScroll');
let lastTrigger = null;

function mapStartPosition() {
  if (!window.matchMedia('(max-width: 960px)').matches) return 0;
  return Math.min(128, mapScroll.scrollWidth - mapScroll.clientWidth);
}

function resetMapPosition(behavior) {
  mapScroll.scrollTo({ left: mapStartPosition(), top: 0, behavior });
}

function setActiveZone(zoneNumber) {
  document.querySelectorAll('[data-zone]').forEach((button) => {
    const active = Number(button.dataset.zone) === zoneNumber;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function openZone(zone, trigger) {
  lastTrigger = trigger;
  modalNumber.textContent = zone.n;
  modalTitle.textContent = zone.name;
  modalPath.textContent = 'Destination ' + zone.n + ' of ' + zones.length;
  modalImage.src = zone.img;
  modalImage.alt = zone.name + ' render';
  setActiveZone(zone.n);
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalCard.focus();
}

function closeModal() {
  if (!modal.classList.contains('show')) return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalImage.src = '';
  if (lastTrigger) lastTrigger.focus();
}

zones.forEach((zone) => {
  const btn = document.createElement('button');
  btn.className = 'hotspot';
  btn.style.setProperty('--x', `${zone.x}%`);
  btn.style.setProperty('--y', `${zone.y}%`);
  btn.type = 'button';
  btn.textContent = zone.n;
  btn.dataset.zone = zone.n;
  btn.setAttribute('aria-label', zone.n + '. ' + zone.name);
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => openZone(zone, btn));
  hotspots.appendChild(btn);

  const listBtn = document.createElement('button');
  listBtn.className = 'zone-item';
  listBtn.type = 'button';
  listBtn.dataset.zone = zone.n;
  listBtn.setAttribute('aria-pressed', 'false');
  listBtn.innerHTML = `<span class="zone-num">${zone.n}</span><span class="zone-name">${zone.name}</span>`;
  listBtn.addEventListener('click', () => openZone(zone, listBtn));
  zoneList.appendChild(listBtn);
});

document.querySelectorAll('[data-close]').forEach((element) => {
  element.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

document.getElementById('resetView').addEventListener('click', () => {
  resetMapPosition('smooth');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

resetMapPosition('auto');
