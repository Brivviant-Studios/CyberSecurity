const zones = [
  {
    n: 1,
    name: 'Gate',
    x: 31.1,
    y: 83.6,
    img: 'assets/renders/final/01-gate-01.jpg',
    images: ['assets/renders/final/01-gate-01.jpg', 'assets/renders/final/01-gate-02.jpg'],
    thumbs: ['assets/renders/final/thumbs/01-gate-01.jpg', 'assets/renders/final/thumbs/01-gate-02.jpg'],
  },
  { n: 2, name: 'Flags', x: 34.7, y: 83.5, img: 'assets/renders/final/02-flags-01.jpg' },
  { n: 3, name: 'Reception', x: 38.3, y: 80.1, img: 'assets/renders/final/03-reception-01.jpg' },
  { n: 4, name: 'Sign', x: 43.8, y: 76.6, img: 'assets/renders/final/04-sign-01.jpg' },
  { n: 5, name: 'Interactive Screen', x: 50.6, y: 70.6, img: 'assets/renders/final/05-interactive-screen-01.jpg' },
  { n: 6, name: 'Hospitality', x: 48.4, y: 60.5, img: 'assets/renders/final/06-hospitality-01.jpg' },
  { n: 7, name: 'Wide Interactive', x: 51.0, y: 55.5, img: 'assets/renders/final/07-wide-interactive-01.jpg' },
  { n: 8, name: 'Photobooth', x: 44.7, y: 53.2, img: 'assets/renders/final/08-photobooth-01.jpg' },
  { n: 9, name: 'Seating area', x: 43.8, y: 42.8, img: 'assets/renders/final/09-seating-area-01.jpg' },
  { n: 10, name: 'Music Corner', x: 34.0, y: 43.2, img: 'assets/renders/final/10-music-corner-01.jpg' },
  {
    n: 11,
    name: 'Craft Zone',
    x: 31.1,
    y: 48.5,
    img: 'assets/renders/final/11-craft-zone-01.jpg',
    images: [
      'assets/renders/final/11-craft-zone-01.jpg',
      'assets/renders/final/11-craft-zone-02.jpg',
      'assets/renders/final/11-craft-zone-03.jpg',
      'assets/renders/final/11-craft-zone-04.jpg',
      'assets/renders/final/11-craft-zone-05.jpg',
      'assets/renders/final/11-craft-zone-06.jpg',
      'assets/renders/final/11-craft-zone-07.jpg',
      'assets/renders/final/11-craft-zone-08.jpg',
    ],
    thumbs: [
      'assets/renders/final/thumbs/11-craft-zone-01.jpg',
      'assets/renders/final/thumbs/11-craft-zone-02.jpg',
      'assets/renders/final/thumbs/11-craft-zone-03.jpg',
      'assets/renders/final/thumbs/11-craft-zone-04.jpg',
      'assets/renders/final/thumbs/11-craft-zone-05.jpg',
      'assets/renders/final/thumbs/11-craft-zone-06.jpg',
      'assets/renders/final/thumbs/11-craft-zone-07.jpg',
      'assets/renders/final/thumbs/11-craft-zone-08.jpg',
    ],
  },
  { n: 12, name: 'Beit Shaar Tent', x: 74.4, y: 60.6, img: 'assets/renders/final/12-beit-shaar-tent-01.jpg' },
  { n: 13, name: 'Stage', x: 60.1, y: 22.1, img: 'assets/renders/final/13-stage-01.jpg' },
  {
    n: 14,
    name: 'Gala Dinner',
    x: 57.4,
    y: 42.8,
    img: 'assets/renders/final/14-gala-dinner-01.jpg',
    images: ['assets/renders/final/14-gala-dinner-01.jpg', 'assets/renders/final/14-gala-dinner-02.jpg'],
    thumbs: ['assets/renders/final/thumbs/14-gala-dinner-01.jpg', 'assets/renders/final/thumbs/14-gala-dinner-02.jpg'],
  },
];

const hotspots = document.getElementById('hotspots');
const zoneList = document.getElementById('zoneList');
const modal = document.getElementById('modal');
const modalNumber = document.getElementById('modalNumber');
const modalTitle = document.getElementById('modalTitle');
const modalPath = document.getElementById('modalPath');
const modalImage = document.getElementById('modalImage');
const modalCard = modal.querySelector('.modal-card');
const modalGallery = document.getElementById('modalGallery');
const galleryCounter = document.getElementById('galleryCounter');
const galleryThumbs = document.getElementById('galleryThumbs');
const previousImage = document.getElementById('previousImage');
const nextImage = document.getElementById('nextImage');
const mapScroll = document.getElementById('mapScroll');
const mapViewButtons = document.querySelectorAll('[data-map-view]');
let lastTrigger = null;
let activeZone = null;
let activeImages = [];
let activeImageIndex = 0;

function mapStartPosition() {
  if (!window.matchMedia('(max-width: 960px)').matches || !mapScroll.classList.contains('detail-view')) return 0;
  return Math.min(128, mapScroll.scrollWidth - mapScroll.clientWidth);
}

function resetMapPosition(behavior) {
  mapScroll.scrollTo({ left: mapStartPosition(), top: 0, behavior });
}

function setMapView(view, behavior = 'smooth') {
  const detailView = view === 'detail';
  mapScroll.classList.toggle('detail-view', detailView);
  mapViewButtons.forEach((button) => {
    const active = button.dataset.mapView === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  resetMapPosition(behavior);
}

function setActiveZone(zoneNumber) {
  document.querySelectorAll('[data-zone]').forEach((button) => {
    const active = Number(button.dataset.zone) === zoneNumber;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function selectImage(index) {
  if (!activeZone || !activeImages.length) return;
  activeImageIndex = (index + activeImages.length) % activeImages.length;
  const imagePath = activeImages[activeImageIndex];
  modalImage.src = imagePath;
  modalImage.alt = activeZone.name + ' view ' + (activeImageIndex + 1);
  galleryCounter.textContent = (activeImageIndex + 1) + ' / ' + activeImages.length;

  galleryThumbs.querySelectorAll('.gallery-thumb').forEach((button, thumbIndex) => {
    const active = thumbIndex === activeImageIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'true' : 'false');
  });
}

function prepareGallery(zone) {
  activeZone = zone;
  activeImages = zone.images || [zone.img];
  const thumbnails = zone.thumbs || activeImages;
  activeImageIndex = 0;
  galleryThumbs.innerHTML = '';
  modalGallery.classList.toggle('single-image', activeImages.length === 1);
  galleryThumbs.classList.toggle('show', activeImages.length > 1);
  modalPath.textContent = activeImages.length > 1
    ? activeImages.length + ' render views available'
    : 'Destination ' + zone.n + ' of ' + zones.length;

  if (activeImages.length > 1) {
    activeImages.forEach((imagePath, index) => {
      const button = document.createElement('button');
      button.className = 'gallery-thumb';
      button.type = 'button';
      button.setAttribute('aria-label', 'View image ' + (index + 1));
      button.innerHTML = `<img src="${thumbnails[index]}" alt="" loading="lazy" decoding="async" />`;
      button.addEventListener('click', () => selectImage(index));
      galleryThumbs.appendChild(button);
    });
  }

  selectImage(0);
}

function openZone(zone, trigger) {
  lastTrigger = trigger;
  modalNumber.textContent = zone.n;
  modalTitle.textContent = zone.name;
  prepareGallery(zone);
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
  galleryThumbs.innerHTML = '';
  activeZone = null;
  activeImages = [];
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
  const imageCount = zone.images ? zone.images.length : 1;
  const galleryBadge = imageCount > 1 ? `<span class="zone-views">${imageCount} views</span>` : '';
  listBtn.innerHTML = `<span class="zone-num">${zone.n}</span><span class="zone-name">${zone.name}</span>${galleryBadge}`;
  listBtn.addEventListener('click', () => openZone(zone, listBtn));
  zoneList.appendChild(listBtn);
});

document.querySelectorAll('[data-close]').forEach((element) => {
  element.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
  if (!modal.classList.contains('show') || activeImages.length < 2) return;
  if (event.key === 'ArrowLeft') selectImage(activeImageIndex - 1);
  if (event.key === 'ArrowRight') selectImage(activeImageIndex + 1);
});

previousImage.addEventListener('click', () => selectImage(activeImageIndex - 1));
nextImage.addEventListener('click', () => selectImage(activeImageIndex + 1));

mapViewButtons.forEach((button) => {
  button.addEventListener('click', () => setMapView(button.dataset.mapView));
});

document.querySelectorAll('[data-reset-map]').forEach((button) => {
  button.addEventListener('click', () => {
    resetMapPosition('smooth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

setMapView('overview', 'auto');
