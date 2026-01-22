const MUSIC_SRC = "https://cdn.pixabay.com/download/audio/2021/10/15/audio_d2f0f7a9b1.mp3?filename=ambient-cinematic-110216.mp3"; // replace with your track
const EMAIL_STORAGE_KEY = "sdw_email_one_shot";
const IMAGES = [
  "https://picsum.photos/seed/anime1/1920/1080",
  "https://picsum.photos/seed/anime2/1920/1080",
  "https://picsum.photos/seed/anime3/1920/1080",
  "https://picsum.photos/seed/anime4/1920/1080",
  "https://picsum.photos/seed/anime5/1920/1080",
  "https://picsum.photos/seed/nature1/1920/1080",
  "https://picsum.photos/seed/nature2/1920/1080",
  "https://picsum.photos/seed/nature3/1920/1080",
  "https://picsum.photos/seed/nature4/1920/1080",
  "https://picsum.photos/seed/nature5/1920/1080",
  "https://picsum.photos/seed/anime6/1920/1080",
  "https://picsum.photos/seed/anime7/1920/1080",
  "https://picsum.photos/seed/anime8/1920/1080",
  "https://picsum.photos/seed/nature6/1920/1080",
  "https://picsum.photos/seed/nature7/1920/1080",
  "https://picsum.photos/seed/nature8/1920/1080",
  "https://picsum.photos/seed/anime9/1920/1080",
  "https://picsum.photos/seed/anime10/1920/1080",
  "https://picsum.photos/seed/nature9/1920/1080",
  "https://picsum.photos/seed/nature10/1920/1080",
  "https://picsum.photos/seed/mix1/1920/1080",
  "https://picsum.photos/seed/mix2/1920/1080",
  "https://picsum.photos/seed/mix3/1920/1080",
  "https://picsum.photos/seed/mix4/1920/1080",
  "https://picsum.photos/seed/mix5/1920/1080"
];

/* Topics / playcards mapping (20 topics) */
const TOPICS = [
  { name: "Sakura Nights", desc: "Anime cherry blossoms & neon nights", indices: [0,1,10,16] },
  { name: "Moon & Sea", desc: "Calm waves under moonlight", indices: [5,6,7,8] },
  { name: "Neon City", desc: "Urban anime skylines", indices: [2,3,11,17] },
  { name: "Forest Spirits", desc: "Moss, fog & quiet paths", indices: [12,13,14] },
  { name: "Minimal Pastels", desc: "Soft gradient dreamscapes", indices: [4,19] },
  { name: "Space Blossoms", desc: "Cosmic floral vistas", indices: [15,20,21] },
  { name: "Rainy Drive", desc: "Wet roads & reflections", indices: [9,18] },
  { name: "Golden Dusk", desc: "Warm sunset palettes", indices: [14,19,24] },
  { name: "Prismatic", desc: "Color shards & prisms", indices: [20,21,22] },
  { name: "Paper Lanterns", desc: "Soft glowing lantern scenes", indices: [0,4,23] },
  { name: "Silk Roads", desc: "Satin textures & motion", indices: [2,5,13] },
  { name: "Aurora", desc: "Northern lights & skies", indices: [6,15,9] },
  { name: "Glass & Rain", desc: "Reflective surfaces", indices: [3,11,17] },
  { name: "Soft Bokeh", desc: "Blurred light & mood", indices: [8,12,24] },
  { name: "Motor Dreams", desc: "Vehicles in dreamscapes", indices: [9,10,16] },
  { name: "Night Orchids", desc: "Botanical night studies", indices: [1,14,22] },
  { name: "Sky Lines", desc: "Horizon compositions", indices: [19,20,23] },
  { name: "Echoes", desc: "Subtle textures & echoes", indices: [21,22,24] },
  { name: "Sumanth Picks", desc: "Curated highlights", indices: [0,6,11,14,20] },
  { name: "Dream Mix", desc: "An eclectic dreamy set", indices: [0,1,2,3,4] }
];

/* Global state */
let currentTopic = null;
let sequence = [];
let current = 0;
let autoTimer = null;
let autoPlay = true;
let isPaused = false;
let audioCtx = null;
let analyser = null;
let audioElement = null;

/* DOM refs */
const cardsContainer = document.getElementById('cardsContainer');
const overlay = document.getElementById('overlay');
const overlayStage = document.getElementById('overlayStage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const closeOverlayBtn = document.getElementById('closeOverlay');
const slideMeta = document.getElementById('slideMeta');
const slideCounter = document.getElementById('slideCounter');
const btnRandom = document.getElementById('btn-random');
const btnPlayMusic = document.getElementById('btn-play-music');
const downloadBtn = document.getElementById('downloadBtn');
const emailModal = document.getElementById('emailModal');
const emailInput = document.getElementById('emailInput');
const emailConfirm = document.getElementById('emailConfirm');
const emailCancel = document.getElementById('emailCancel');
const qualityPicker = document.getElementById('qualityPicker');

/* Utility: create card element */
function createCard(topic, idx){
  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.topic = idx;
  const thumb = document.createElement('div');
  thumb.className = 'thumb';
  // use first index's image as thumb
  const imgUrl = IMAGES[topic.indices[0] % IMAGES.length];
  thumb.style.backgroundImage = `url("${imgUrl}")`;
  const h = document.createElement('h3');
  h.textContent = topic.name;
  const p = document.createElement('p');
  p.textContent = topic.desc;
  div.appendChild(thumb);
  div.appendChild(h);
  div.appendChild(p);
  // subtle tilt on mouse move
  div.addEventListener('mousemove', (e)=> {
    const r = div.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width - 0.5;
    const cy = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(div, {duration:0.6, rotationY: cx * 8, rotationX: -cy * 6, transformOrigin: "center", ease:"power3.out"});
  });
  div.addEventListener('mouseleave', ()=> {
    gsap.to(div, {duration:0.6, rotationY:0, rotationX:0, ease:"power3.out"});
  });

  div.addEventListener('click', ()=> startTopic(idx));
  return div;
}

/* Build cards UI */
function buildCards(){
  cardsContainer.innerHTML = '';
  TOPICS.forEach((t,i) => {
    const card = createCard(t,i);
    cardsContainer.appendChild(card);
  });
}

/* Particles (tsParticles): flower petals and subtle stars */
function initParticles(){
  /* configuration chosen for anime + nature vibe: petals + soft glow */
  tsParticles.load("tsparticles", {
    fpsLimit: 60,
    background: { color: "transparent" },
    particles: {
      number: { value: 40, density: { enable: true, value_area: 800 } },
      color: { value: ["#ffd6de", "#ffeedd", "#ffb3c6"] },
      shape: {
        type: "image",
        image: [
          { src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><path fill='%23ffd6de' d='M15 0c4.1 0 6.2 3.2 7.2 5.8C24.6 10.6 28 12.8 28 15c0 5.2-7 11-13 15-6-4-13-9.8-13-15 0-2.2 3.4-4.4 5.8-9.2C8.8 3.2 10.9 0 15 0z'/></svg>", width:30, height:30 },
          { src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14'><circle fill='%23fff6e6' cx='7' cy='7' r='7'/></svg>", width:14, height:14 }
        ]
      },
      opacity: { value: 0.85, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.3, sync: false } },
      size: { value: 18, random: true, anim: { enable: true, speed: 6, size_min: 6, sync: false } },
      move: { direction: "bottom", out_mode: "out", speed: 1.6, random: true, straight: false }
    }
  });
}

/* Audio init + visualizer canvas overlay */
function initAudio(){
  audioElement = new Audio();
  audioElement.src = MUSIC_SRC;
  audioElement.loop = true;
  audioElement.crossOrigin = "anonymous";
  audioElement.volume = 0.26;

  // set up WebAudio analyzer
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaElementSource(audioElement);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
    createVisualizerCanvas();
  } catch(err){
    console.warn("WebAudio not available:", err);
  }
}

function tryPlayAudio(){
  if(!audioElement) initAudio();
  audioElement.play().then(()=> {
    btnPlayMusic.textContent = "🔊 Music On";
  }).catch(()=> {
    btnPlayMusic.textContent = "▶ Play Music";
  });
}

/* Visualizer canvas drawn into overlay stage */
let visCanvas, visCtx, visAnimationId;
function createVisualizerCanvas(){
  visCanvas = document.createElement('canvas');
  visCanvas.style.position = 'absolute';
  visCanvas.style.inset = '0';
  visCanvas.style.zIndex = 3;
  visCanvas.style.pointerEvents = 'none';
  overlayStage.appendChild(visCanvas);
  visCtx = visCanvas.getContext('2d');
  resizeVis();
  window.addEventListener('resize', resizeVis);
  animateVisualizer();
}

function resizeVis(){
  if(!visCanvas) return;
  const rect = overlayStage.getBoundingClientRect();
  visCanvas.width = rect.width;
  visCanvas.height = rect.height;
}

function animateVisualizer(){
  if(!analyser || !visCtx) return;
  const bufferLength = analyser.frequencyBinCount;
  const data = new Uint8Array(bufferLength);
  function draw(){
    analyser.getByteFrequencyData(data);
    const w = visCanvas.width;
    const h = visCanvas.height;
    visCtx.clearRect(0,0,w,h);
    // soft radial glow influenced by lower frequencies
    let bass = 0;
    for(let i=0;i<10;i++) bass += data[i];
    bass = bass / 10 / 255; // 0..1
    // draw subtle aurora shapes
    const grad = visCtx.createLinearGradient(0, h*0.2, 0, h);
    grad.addColorStop(0, `rgba(214,31,43,${0.08 + bass*0.25})`);
    grad.addColorStop(1, `rgba(255,107,107,${0.02 + bass*0.02})`);
    visCtx.fillStyle = grad;
    visCtx.fillRect(0, h*0.6, w, h*0.4);
    // soft waveform line
    visCtx.beginPath();
    visCtx.moveTo(0, h*0.5);
    for(let i=0;i<bufferLength;i++){
      const x = (i / bufferLength) * w;
      const v = data[i] / 255;
      const y = h*0.45 - v * 80;
      visCtx.lineTo(x, y);
    }
    visCtx.strokeStyle = `rgba(255,255,255,${0.06 + bass * 0.08})`;
    visCtx.lineWidth = 2;
    visCtx.stroke();
    visAnimationId = requestAnimationFrame(draw);
  }
  if(visAnimationId) cancelAnimationFrame(visAnimationId);
  draw();
}

/* Stop visualizer */
function stopVisualizer(){
  if(visAnimationId) cancelAnimationFrame(visAnimationId);
  if(visCanvas && visCanvas.parentNode) visCanvas.parentNode.removeChild(visCanvas);
  visCanvas = null;
}

/* Start a topic: build sequence, render slides, open overlay */
function startTopic(topicIndex){
  currentTopic = TOPICS[topicIndex];
  sequence = (currentTopic.indices && currentTopic.indices.length) ? currentTopic.indices.slice() : IMAGES.map((_,i)=>i);
  sequence = shuffle(sequence);
  current = 0;
  renderSlides(sequence);
  slideMeta.textContent = currentTopic.name;
  overlay.setAttribute('aria-hidden','false');
  // attempt audio play and visualizer
  tryPlayAudio();
  if(analyser && !visCanvas) createVisualizerCanvas();
  showSlide(current);
  startAuto();
}

/* Render slides into overlayStage */
function renderSlides(seq){
  overlayStage.innerHTML = ''; // remove old
  // place slides stacked
  seq.forEach((imgIndex, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.dataset.idx = imgIndex;
    slide.style.backgroundImage = `url("${IMAGES[imgIndex]}")`;
    // decorative subtle overlay for grain & film effect
    const film = document.createElement('div');
    film.style.position = 'absolute';
    film.style.inset = '0';
    film.style.background = 'radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.15) 100%)';
    slide.appendChild(film);
    overlayStage.appendChild(slide);
  });
}

/* show slide at index (with GSAP transitions and randomized creative effects) */
function showSlide(i){
  const slides = overlayStage.querySelectorAll('.slide');
  if(slides.length === 0) return;
  // clamp
  i = (i + slides.length) % slides.length;
  current = i;
  slideCounter.textContent = `${current+1} / ${slides.length}`;
  slides.forEach((s, idx)=> {
    s.classList.remove('is-current');
    gsap.set(s, {zIndex: 1});
  });
  const cur = slides[i];
  cur.classList.add('is-current');
  gsap.set(cur, {zIndex: 2});
  // apply a random creative entrance effect
  const effects = [kenBurnsZoom, driftSlide, glowSwipe, rippleFade, tiltFloat];
  const effect = effects[Math.floor(Math.random()*effects.length)];
  effect(cur);
}

/* Creative transitions (each accepts the element) */
function kenBurnsZoom(el){
  gsap.killTweensOf(el);
  // start slightly zoomed out and pan
  gsap.set(el, {scale: 1.06, transformOrigin: "center center", filter:"brightness(1) saturate(1.06)"});
  gsap.to(el, {duration: 2.8, scale: 1, ease: "power2.out"});
  // subtle color pop
  gsap.fromTo(el, {filter:"contrast(0.98)"}, {duration:2.8, filter:"contrast(1.02)", ease:"sine.out"});
}
function driftSlide(el){
  gsap.killTweensOf(el);
  gsap.fromTo(el, {x: -60, opacity:0}, {x:0, opacity:1, duration:0.9, ease:"expo.out"});
  // gentle drift
  gsap.to(el, {duration:6, x:20, y:-6, ease:"sine.inOut", yoyo:true, repeat:-1});
}
function glowSwipe(el){
  gsap.killTweensOf(el);
  // flash glow streak overlay
  gsap.fromTo(el, {opacity:0}, {opacity:1, duration:0.7, ease:"power2.out"});
  const streak = document.createElement('div');
  streak.style.position='absolute'; streak.style.inset='-20% -40%'; streak.style.background='linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.12), rgba(255,255,255,0.02))';
  streak.style.transform='skewX(-20deg) translateX(-200%)';
  el.appendChild(streak);
  gsap.to(streak, {x: '350%', duration:1.1, ease:'expo.out', onComplete: ()=> streak.remove()});
}
function rippleFade(el){
  gsap.killTweensOf(el);
  gsap.fromTo(el, {opacity:0, scale:1.02}, {opacity:1, scale:1, duration:0.9, ease:"power2.out"});
  // subtle ripple via radial gradient overlay
  const rip = document.createElement('div');
  rip.style.position='absolute'; rip.style.inset='0'; rip.style.background='radial-gradient(circle at 30% 30%, rgba(255,255,255,0.02), transparent 20%)';
  el.appendChild(rip);
  gsap.to(rip, {opacity:0, duration:1.1, onComplete: ()=> rip.remove()});
}
function tiltFloat(el){
  gsap.killTweensOf(el);
  gsap.fromTo(el, {rotation: -2, opacity:0}, {rotation:0, opacity:1, duration:0.9, ease:"back.out(1.2)"});
  gsap.to(el, {duration:5, rotation:2, y:-6, ease:"sine.inOut", yoyo:true, repeat:-1});
}

/* Auto play */
function startAuto(){
  stopAuto();
  autoPlay = true;
  autoTimer = setInterval(()=> {
    if(!isPaused) next();
  }, 3200);
}
function stopAuto(){
  if(autoTimer) { clearInterval(autoTimer); autoTimer = null; autoPlay = false; }
}

/* next / prev */
function next(){
  const slides = overlayStage.querySelectorAll('.slide');
  if(slides.length === 0) return;
  current = (current + 1) % slides.length;
  showSlide(current);
}
function prev(){
  const slides = overlayStage.querySelectorAll('.slide');
  if(slides.length === 0) return;
  current = (current -1 + slides.length) % slides.length;
  showSlide(current);
}

/* Shuffle helper */
function shuffle(arr){ const a = arr.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }

/* Download flow: open quality picker; if email not stored show modal */
function downloadCurrent(){
  const stored = localStorage.getItem(EMAIL_STORAGE_KEY);
  if(!stored){
    emailModal.setAttribute('aria-hidden','false');
    return;
  }
  showQualityPicker();
}

/* show quality picker near download button */
function showQualityPicker(){
  qualityPicker.classList.remove('hidden');
  setTimeout(()=> { qualityPicker.classList.add('visible'); }, 12);
}
/* hide quality picker */
function hideQualityPicker(){ qualityPicker.classList.add('hidden'); qualityPicker.classList.remove('visible'); }

/* perform actual download by drawing to canvas */
async function performDownload(quality, email){
  const slides = overlayStage.querySelectorAll('.slide');
  if(slides.length === 0) return alert("No image available.");
  const slide = slides[current];
  const idx = parseInt(slide.dataset.idx,10);
  const url = IMAGES[idx];
  const sizes = { low:{w:960,h:540}, medium:{w:1280,h:720}, high:{w:1920,h:1080} };
  const size = sizes[quality] || sizes.high;
  try {
    const img = await loadImage(url);
    const canvas = document.createElement('canvas');
    canvas.width = size.w; canvas.height = size.h;
    const ctx = canvas.getContext('2d');
    // center crop behaviour
    const iw = img.width, ih = img.height;
    const rSrc = iw/ih, rDst = size.w/size.h;
    let sx=0, sy=0, sw=iw, sh=ih;
    if(rSrc > rDst){ sw = Math.round(ih * rDst); sx = Math.round((iw - sw)/2); } else { sh = Math.round(iw / rDst); sy = Math.round((ih - sh)/2); }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size.w, size.h);
    canvas.toBlob((blob)=> {
      const fn = `sumanth-dream-${quality}-${idx+1}.jpg`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(a.href);
      console.log("Downloaded", fn, "email:", email);
    }, 'image/jpeg', 0.95);
  } catch(err){
    console.error("Download failed", err);
    alert("Download failed. Check console for details.");
  }
}

/* helper to load image into HTMLImageElement */
function loadImage(src){
  return new Promise((res, rej)=>{
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = ()=> res(img);
    img.onerror = (e)=> rej(e);
    img.src = src;
  });
}

/* UI Wiring */
function wireUI(){
  prevBtn.addEventListener('click', ()=> { prev(); resetAuto(); });
  nextBtn.addEventListener('click', ()=> { next(); resetAuto(); });
  closeOverlayBtn.addEventListener('click', ()=> closeOverlay());
  btnRandom.addEventListener('click', ()=> startTopic(Math.floor(Math.random()*TOPICS.length)));
  document.getElementById('btn-open-gallery').addEventListener('click', ()=> document.getElementById('gallery').scrollIntoView({behavior:'smooth'}));
  document.getElementById('btn-explore').addEventListener('click', ()=> document.getElementById('gallery').scrollIntoView({behavior:'smooth'}));
  document.getElementById('btn-about').addEventListener('click', ()=> alert("Sumanth's Dream World — anime + nature aesthetic gallery.\nReplace images with your assets for full effect."));
  // play music
  btnPlayMusic.addEventListener('click', ()=> {
    if(!audioElement) initAudio();
    if(audioElement.paused) { audioElement.play().then(()=> btnPlayMusic.textContent = "🔊 Music On").catch(()=> alert("Click anywhere or Play to allow audio.")); }
    else { audioElement.pause(); btnPlayMusic.textContent = "▶ Play Music"; }
  });

  // download button
  downloadBtn.addEventListener('click', (e)=> {
    e.stopPropagation();
    downloadCurrent();
  });

  // email modal confirm/cancel
  emailCancel.addEventListener('click', ()=> emailModal.setAttribute('aria-hidden','true'));
  emailConfirm.addEventListener('click', ()=> {
    const em = emailInput.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { alert("Please enter a valid email."); return; }
    localStorage.setItem(EMAIL_STORAGE_KEY, em);
    emailModal.setAttribute('aria-hidden','true');
    // if quality already selected, proceed; else open quality picker
    showQualityPicker();
  });

  // quality picker actions (delegation)
  qualityPicker.addEventListener('click', (ev)=> {
    const q = ev.target.dataset && ev.target.dataset.q;
    if(!q) return;
    const email = localStorage.getItem(EMAIL_STORAGE_KEY);
    hideQualityPicker();
    performDownload(q, email);
  });

  // close quality picker on outside click
  document.addEventListener('click', (e)=> {
    if(!qualityPicker.contains(e.target) && !e.target.closest('.round-btn')) hideQualityPicker();
  });

  // overlay keyboard nav
  document.addEventListener('keydown', (e)=> {
    if(overlay.getAttribute('aria-hidden') === 'false'){
      if(e.key === 'ArrowRight') { next(); resetAuto(); }
      if(e.key === 'ArrowLeft') { prev(); resetAuto(); }
      if(e.key === 'Escape') closeOverlay();
    }
  });

  // lazy attempt to start audio on first click
  document.addEventListener('click', function tryAudioOnce(){
    if(audioElement && audioElement.paused){
      audioElement.play().catch(()=>{});
    }
    document.removeEventListener('click', tryAudioOnce);
  });
}

/* close overlay (stop visualizer) */
function closeOverlay(){
  overlay.setAttribute('aria-hidden','true');
  stopAuto();
  if(audioElement && !audioElement.paused) {
    // keep music playing if user wants — we keep it playing by default
  }
  stopVisualizer();
}

/* reset auto timer */
function resetAuto(){
  if(autoTimer){ clearInterval(autoTimer); autoTimer = null; }
  if(autoPlay) startAuto();
}

/* render hero floating preview (small set of cards floating) */
function renderHeroPreview(){
  const root = document.getElementById('heroPreview');
  root.innerHTML = '';
  // create three floating card clones using top topics' thumbnails
  TOPICS.slice(0,5).forEach((t, i)=>{
    const el = document.createElement('div');
    el.className = 'floating-card';
    el.style.position = 'absolute';
    el.style.width = '160px';
    el.style.height = '100px';
    el.style.borderRadius = '10px';
    el.style.backgroundImage = `url("${IMAGES[t.indices[0] % IMAGES.length]}")`;
    el.style.backgroundSize = 'cover';
    el.style.left = `${10 + i*60}px`;
    el.style.top = `${20 + (i%2)*40}px`;
    el.style.boxShadow = '0 14px 40px rgba(0,0,0,0.6)';
    root.appendChild(el);
    // animate float with GSAP
    gsap.to(el, {y: (i%2? -6:6), rotation: (i%2? -2:2), duration: 4 + i*0.6, ease:'sine.inOut', yoyo:true, repeat:-1});
  });
}

/* initialize tsParticles + build UI */
function init(){
  buildCards();
  renderHeroPreview();
  initParticles();
  wireUI();
  initAudio(); // prepare audio but won't autoplay
}

/* render cards function reused earlier but separate for neatness */
function buildCards(){
  cardsContainer.innerHTML = '';
  TOPICS.forEach((t, i) => {
    const node = createCard(t, i);
    cardsContainer.appendChild(node);
  });
}

/* overlay interactions: open/close by clicking outside */
overlay.addEventListener('click', (e)=> {
  if(e.target === overlay) closeOverlay();
});

/* start app */
init();

/* Optional: prefetch images for smoother transitions */
(function prefetch(){
  IMAGES.slice(0, 12).forEach(u => { const i = new Image(); i.src = u; });
})();
