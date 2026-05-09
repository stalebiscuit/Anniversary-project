/* If DevTools → Sources → script.js line 1 is NOT this comment, you’re viewing a cached or wrong file. */
console.info("[Jewels Journey] script loaded: jewels-20260509");
//Add a golden heart at the end with a cute video of our day tomorrow?
//If turned into a game, add a gamified aspect where on the map thieves try to take your hearts and you have to protect them
//and earn points to unlock new cosmetic upgrades and skins for the maps and hearts and effects? 
const memories = [
  {
    id: "m0",
    title: "Our humble beginnings",
    date: "Oct 14 2022",
    location: "Suzuki Swift, Carlingford",
    whisper: "From coworkers to lovers?",
    note: "My nervous ahh took a while to get to this point but here we are, 3 years later wow we look so different",
    image:
      "./images/month0.jpeg"
  },
  {
    id: "m3",
    title: "3 Month Anniversary",
    date: "Aug 10 2023",
    location: "Don Moore Reserve, North Rocks",
    whisper: "Figuring it all out",
    note: "Figuring it all out was difficult but we made it through together",
    image:
      "./images/3month.MOV"
  },
  {
    id: "m6",
    title: "6 Month Anniversay",
    date: "Nov 10 2023",
    location: "North Curl Curl, Sydney",
    whisper: "Beach and mexican what could be better?",
    note: "Delicious breakfast in ryde at once upon a time, and finishing it off with mexican at the beach wow, you look like a model",
    image:
        "./images/6months.jpeg"
  },
  {
    id: "m9",
    title: "9 Month Celebration",
    date: "Feb 10 2024",
    location: "Exile Bay (cool ahh name)",
    whisper: "A bit of this bit of that ahh",
    note: "Joe Gatto the night before, home cooked fried rice then guac by the water and taco street mmmm, damn you look cute",
    image:
      "./images/9months.jpeg"
  },
  {
    id: "vday",
    title: "Valentine's Day",
    date: "Feb 14 2024",
    location: "18 Elm Place",
    whisper: "Humble little home event",
    note: "Lego flowers and the most annoyingly small lego bricks ive seen but at least kuromi was very cute, and you were adorable",
    image:
      "./images/vday1.jpg"
  },
  {
    id: "y1",
    title: "1 Year Anniversary",
    date: "May 10 2024",
    location: "Darling Harbour",
    whisper: "Our first year together!",
    note: "My first proper time trying to do cute flowers, first time spending over $100 on a 2 person dinner, such a cheeky monkey",
    image:
      "./images/1year.jpeg"
  },
  {
    id: "vday2",
    title: "Valentine's Day 2",
    date: "Feb 14 2025",
    location: "18 Elm Place",
    whisper: "Humble little home event",
    note: "The adoption of lola, letting our anger our at the rage room, skewers, photo booth and arcade, hair was fire",
    image:
      "./images/vday2.jpg"
  },
  {
    id: "y2",
    title: "2 Year Anniversary",
    date: "May 10 2025",
    location: "All around the city",
    whisper: "Jam packed day of adventure",
    note: "Love heart pizza at home, da aquarium before a lovely italian dinner, yoghurberry, arcade and photo booth, damn you look beautiful",
    image:
      "./images/2year.jpeg"
  },
  {
    id: "y3",
    title: "3 Year Anniversary",
    date: "May 10 2026",
    location: "???",
    whisper: "To be continued...",
    note: "To be continued...",
    image:
      "./images/question.JPEG"
  },
  {
    id: "golden",
    title: "One More Surprise",
    date: "Tomorrow morning",
    location: "For us",
    whisper: "One last heart, just for you.",
    note: "Replace this with your new video path tomorrow morning.",
    image:
      "./images/final-message.MOV",
    fullscreen: true
  }
];

const dom = {
  homeView: null,
  gameView: null,
  galleryView: null,
  creamiView: null,
  openGameBtn: null,
  openGalleryBtn: null,
  openCreamiBtn: null,
  gameBackBtn: null,
  galleryBackBtn: null,
  creamiBackBtn: null,
  gameResetBtn: null,
  modal: null,
  modalCard: null,
  closeModalBtn: null,
  memoryWhisper: null,
  memoryTitle: null,
  memoryDate: null,
  memoryLocation: null,
  memoryFrame: null,
  memoryImage: null,
  memoryVideo: null,
  memoryNote: null,
  canvas: null,
  ctx: null,
  progressEl: null,
  gameMood: null
};

let audioCtx = null;
let moodHideTimer = null;
let celebrationShown = false;
/** Element to restore keyboard focus when the memory modal closes (a11y). */
let modalFocusBeforeOpen = null;
/** Guards async image/video callbacks so a fast double-open cannot reveal the wrong media. */
let memoryModalLoadToken = 0;
let stars = [];
const particles = [];
const blossoms = [];
const companion = { x: 24, y: 200, w: 26, h: 18 };
let companionFacing = 1;
let cameraX = 0;

const HEART_SPACING = 180;
const WORLD_PADDING = 220;
const BLOSSOM_COUNT = 16;
const laneDecorations = [];
let tacoDecoration = null;
let bearDecoration = null;
let carDecoration = null;
let axolotlDecoration = null;
let cookieDecoration = null;
let tacosDecoration = null;
let earlyDecoration = null;
const JELLY_IMAGE_PATHS = [
  "./images/ChatGPT Image May 9, 2026, 05_17_40 PM (1) Background Removed.png",
  "./images/ChatGPT Image May 9, 2026, 05_17_40 PM (2) Background Removed.png",
  "./images/ChatGPT Image May 9, 2026, 05_17_40 PM (3) Background Removed.png",
  "./images/ChatGPT Image May 9, 2026, 05_17_40 PM (4) Background Removed.png",
  "./images/ChatGPT Image May 9, 2026, 05_17_40 PM (5) Background Removed.png"
];
const jellyImages = JELLY_IMAGE_PATHS.map((src) => {
  const img = new Image();
  img.src = src;
  return img;
});
const tacoImage = new Image();
tacoImage.src = "./images/Taco.png";
const bearImage = new Image();
bearImage.src = "./images/Polar Bear.png";
const carImage = new Image();
carImage.src = "./images/Car.png";
const axolotlImage = new Image();
axolotlImage.src = "./images/axolotl Background Removed.png";
const cookieImage = new Image();
cookieImage.src = "./images/cookies.png";
const tacosImage = new Image();
tacosImage.src = "./images/tacos.png";
const earlyImage = new Image();
earlyImage.src = "./images/target.png";
const blossomImage = new Image();
blossomImage.src = "./images/Cheery Blossom.png";
const cherryTreeImage = new Image();
cherryTreeImage.src = "./images/Tree.png";

function makeBlossom(width, height, fromTop = false) {
  return {
    x: Math.random() * width,
    y: fromTop ? -Math.random() * height * 0.35 : Math.random() * height,
    size: 18 + Math.random() * 10,
    vx: -0.16 + Math.random() * 0.32,
    vy: 0.22 + Math.random() * 0.32,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: -0.01 + Math.random() * 0.02
  };
}

function initBlossoms(width, height) {
  blossoms.length = 0;
  for (let i = 0; i < BLOSSOM_COUNT; i++) {
    blossoms.push(makeBlossom(width, height));
  }
}

function updateBlossoms(width, height) {
  if (!width || !height) return;
  for (let i = 0; i < blossoms.length; i++) {
    const b = blossoms[i];
    b.x += b.vx + Math.sin((performance.now() + i * 120) * 0.0018) * 0.12;
    b.y += b.vy;
    b.rot += b.rotSpeed;
    const outsideBottom = b.y - b.size > height;
    const outsideSide = b.x < -b.size * 1.8 || b.x > width + b.size * 1.8;
    if (outsideBottom || outsideSide) blossoms[i] = makeBlossom(width, height, true);
  }
}

function rebuildLaneDecorations() {
  laneDecorations.length = 0;
  tacoDecoration = null;
  bearDecoration = null;
  carDecoration = null;
  axolotlDecoration = null;
  cookieDecoration = null;
  tacosDecoration = null;
  earlyDecoration = null;
  const start = checkpoints.find((cp) => cp.id === "vday2");
  const end = checkpoints.find((cp) => cp.id === "y2");
  if (!start || !end) return;

  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const laneAngle = Math.atan2(dy, dx);
  const nx = -Math.sin(laneAngle);
  const ny = Math.cos(laneAngle);

  jellyImages.forEach((img, i) => {
    const t = (i + 1) / (jellyImages.length + 1);
    const centerX = start.x + dx * t;
    const centerY = start.y + dy * t;
    const waveOffset = Math.sin(t * Math.PI * 2) * 26;
    const driftOffset = (i - (jellyImages.length - 1) / 2) * 5;
    laneDecorations.push({
      x: centerX + nx * (waveOffset + driftOffset),
      y: centerY + ny * (waveOffset + driftOffset),
      size: 42 + (i % 2 === 0 ? 4 : 1),
      rotation: laneAngle * 0.2 + Math.sin(t * Math.PI * 2) * 0.12,
      img
    });
  });

  const tacoStart = checkpoints.find((cp) => cp.id === "y1");
  const tacoEnd = checkpoints.find((cp) => cp.id === "vday2");
  if (!tacoStart || !tacoEnd) return;
  const dxY = tacoEnd.x - tacoStart.x;
  const dyY = tacoEnd.y - tacoStart.y;
  const segAngle = Math.atan2(dyY, dxY);
  const nxY = -Math.sin(segAngle);
  const nyY = Math.cos(segAngle);
  const t = 0.5;
  const midpointX = tacoStart.x + dxY * t;
  const midpointY = tacoStart.y + dyY * t;
  tacoDecoration = {
    x: midpointX + nxY * -22,
    y: midpointY + nyY * -22,
    size: 58,
    rotation: segAngle,
    img: tacoImage
  };

  const bearStart = checkpoints.find((cp) => cp.id === "y2");
  const bearEnd = checkpoints.find((cp) => cp.id === "y3");
  if (!bearStart || !bearEnd) return;
  const dxB = bearEnd.x - bearStart.x;
  const dyB = bearEnd.y - bearStart.y;
  const bearAngle = Math.atan2(dyB, dxB);
  const nxB = -Math.sin(bearAngle);
  const nyB = Math.cos(bearAngle);
  const bearT = 0.5;
  const bearX = bearStart.x + dxB * bearT;
  const bearY = bearStart.y + dyB * bearT;
  bearDecoration = {
    x: bearX + nxB * -20,
    y: bearY + nyB * -20,
    size: 56,
    rotation: bearAngle,
    img: bearImage
  };

  const carStart = checkpoints.find((cp) => cp.id === "vday");
  const carEnd = checkpoints.find((cp) => cp.id === "y1");
  if (!carStart || !carEnd) return;
  const dxC = carEnd.x - carStart.x;
  const dyC = carEnd.y - carStart.y;
  const carAngle = Math.atan2(dyC, dxC);
  const nxC = -Math.sin(carAngle);
  const nyC = Math.cos(carAngle);
  const carT = 0.5;
  const carX = carStart.x + dxC * carT;
  const carY = carStart.y + dyC * carT;
  carDecoration = {
    x: carX + nxC * -18,
    y: carY + nyC * -18,
    size: 92,
    rotation: carAngle,
    img: carImage
  };

  const axolotlStart = checkpoints.find((cp) => cp.id === "m9");
  const axolotlEnd = checkpoints.find((cp) => cp.id === "vday");
  if (!axolotlStart || !axolotlEnd) return;
  const dxA = axolotlEnd.x - axolotlStart.x;
  const dyA = axolotlEnd.y - axolotlStart.y;
  const axolotlAngle = Math.atan2(dyA, dxA);
  const nxA = -Math.sin(axolotlAngle);
  const nyA = Math.cos(axolotlAngle);
  const axolotlT = 0.5;
  const axolotlX = axolotlStart.x + dxA * axolotlT;
  const axolotlY = axolotlStart.y + dyA * axolotlT;
  axolotlDecoration = {
    x: axolotlX + nxA * -18,
    y: axolotlY + nyA * -18,
    size: 72,
    rotation: axolotlAngle,
    img: axolotlImage
  };

  const cookieStart = checkpoints.find((cp) => cp.id === "m6");
  const cookieEnd = checkpoints.find((cp) => cp.id === "m9");
  if (!cookieStart || !cookieEnd) return;
  const dxK = cookieEnd.x - cookieStart.x;
  const dyK = cookieEnd.y - cookieStart.y;
  const cookieAngle = Math.atan2(dyK, dxK);
  const nxK = -Math.sin(cookieAngle);
  const nyK = Math.cos(cookieAngle);
  const cookieT = 0.5;
  const cookieX = cookieStart.x + dxK * cookieT;
  const cookieY = cookieStart.y + dyK * cookieT;
  cookieDecoration = {
    x: cookieX + nxK * -18,
    y: cookieY + nyK * -18,
    size: 72,
    rotation: cookieAngle,
    img: cookieImage
  };

  const tacosStart = checkpoints.find((cp) => cp.id === "m3");
  const tacosEnd = checkpoints.find((cp) => cp.id === "m6");
  if (!tacosStart || !tacosEnd) return;
  const dxT = tacosEnd.x - tacosStart.x;
  const dyT = tacosEnd.y - tacosStart.y;
  const tacosAngle = Math.atan2(dyT, dxT);
  const nxT = -Math.sin(tacosAngle);
  const nyT = Math.cos(tacosAngle);
  const tacosT = 0.5;
  const tacosX = tacosStart.x + dxT * tacosT;
  const tacosY = tacosStart.y + dyT * tacosT;
  tacosDecoration = {
    x: tacosX + nxT * -18,
    y: tacosY + nyT * -18,
    size: 74,
    rotation: tacosAngle,
    img: tacosImage
  };

  const earlyStart = checkpoints.find((cp) => cp.id === "m0");
  const earlyEnd = checkpoints.find((cp) => cp.id === "m3");
  if (!earlyStart || !earlyEnd) return;
  const dxE = earlyEnd.x - earlyStart.x;
  const dyE = earlyEnd.y - earlyStart.y;
  const earlyAngle = Math.atan2(dyE, dxE);
  const nxE = -Math.sin(earlyAngle);
  const nyE = Math.cos(earlyAngle);
  const earlyT = 0.5;
  const earlyX = earlyStart.x + dxE * earlyT;
  const earlyY = earlyStart.y + dyE * earlyT;
  earlyDecoration = {
    x: earlyX + nxE * -18,
    y: earlyY + nyE * -18,
    size: 70,
    rotation: earlyAngle,
    img: earlyImage
  };
}

function setMediaFrameSizing(ratio) {
  if (!dom.memoryFrame) return;
  const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9;
  if (dom.modalCard?.classList.contains("modal-card--fullscreen")) {
    dom.memoryFrame.style.setProperty("--media-aspect", String(safeRatio));
    dom.memoryFrame.style.setProperty("--media-frame-width", "100%");
    return;
  }
  let widthPercent = 100;
  if (safeRatio < 0.9) widthPercent = 52;
  else if (safeRatio < 1.2) widthPercent = 70;
  else if (safeRatio < 1.6) widthPercent = 86;
  dom.memoryFrame.style.setProperty("--media-aspect", String(safeRatio));
  dom.memoryFrame.style.setProperty("--media-frame-width", `${widthPercent}%`);
}

function setModalPresentation(memory) {
  if (!dom.modalCard) return;
  const fullscreen = Boolean(memory?.fullscreen);
  dom.modalCard.classList.toggle("modal-card--fullscreen", fullscreen);
}

function ensureAudio() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playCollectChime(step) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77];
  const f = scale[Math.min(step, scale.length - 1)];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = f;
  const t = ctx.currentTime;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.09, t + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.45);
}

function playCompletionFanfare() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const notes = [659.25, 783.99, 987.77, 1046.5];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    const t = ctx.currentTime + i * 0.12;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.6);
  });
}

function setGameMood(text, hideAfterMs = 6000) {
  if (!dom.gameMood) return;
  dom.gameMood.textContent = text;
  clearTimeout(moodHideTimer);
  if (hideAfterMs > 0) {
    moodHideTimer = setTimeout(() => {
      dom.gameMood.textContent = "";
    }, hideAfterMs);
  }
}

function showView(name) {
  const next =
    name === "game"
      ? dom.gameView
      : name === "home"
        ? dom.homeView
        : name === "gallery"
          ? dom.galleryView
          : name === "creami"
            ? dom.creamiView
          : null;
  if (!next) return;

  [dom.homeView, dom.gameView, dom.galleryView, dom.creamiView].forEach((el) => {
    if (el) el.classList.remove("active");
  });
  next.classList.add("active");
}

function openMemory(memory) {
  if (!dom.modal || !dom.memoryTitle) return;
  const loadToken = ++memoryModalLoadToken;
  setModalPresentation(memory);
  modalFocusBeforeOpen = document.activeElement;
  if (dom.memoryWhisper) dom.memoryWhisper.textContent = memory.whisper || "";
  dom.memoryTitle.textContent = memory.title;
  dom.memoryDate.textContent = `Date: ${memory.date}`;
  dom.memoryLocation.textContent = `Where: ${memory.location}`;
  if (dom.memoryFrame) {
    dom.memoryFrame.classList.add("memory-image-frame--loading");
  }
  const isVideo = /\.(mov|mp4|webm|ogg)$/i.test(memory.image || "");
  const finishMediaIfCurrent = (fn) => {
    if (loadToken !== memoryModalLoadToken) return;
    fn();
  };
  const clearLoading = () => {
    dom.memoryFrame?.classList.remove("memory-image-frame--loading");
  };
  if (isVideo && dom.memoryVideo && dom.memoryImage) {
    setMediaFrameSizing(16 / 9);
    dom.memoryImage.hidden = true;
    dom.memoryImage.src = "";
    dom.memoryImage.onload = null;
    dom.memoryImage.onerror = null;
    dom.memoryVideo.hidden = false;
    dom.memoryVideo.onloadedmetadata = () => {
      finishMediaIfCurrent(() => {
        if (!dom.memoryVideo) return;
        setMediaFrameSizing(
          dom.memoryVideo.videoWidth / Math.max(1, dom.memoryVideo.videoHeight)
        );
        clearLoading();
      });
    };
    dom.memoryVideo.onerror = () => {
      finishMediaIfCurrent(clearLoading);
    };
    dom.memoryVideo.src = memory.image;
    dom.memoryVideo.setAttribute("aria-label", memory.title);
    dom.memoryVideo.currentTime = 0;
    queueMicrotask(() => {
      if (
        loadToken !== memoryModalLoadToken ||
        !dom.memoryVideo ||
        dom.memoryVideo.readyState < 1
      ) {
        return;
      }
      finishMediaIfCurrent(() => {
        setMediaFrameSizing(
          dom.memoryVideo.videoWidth /
            Math.max(1, dom.memoryVideo.videoHeight)
        );
        clearLoading();
      });
    });
  } else if (dom.memoryImage) {
    if (dom.memoryVideo) {
      dom.memoryVideo.pause();
      dom.memoryVideo.removeAttribute("src");
      dom.memoryVideo.load();
      dom.memoryVideo.hidden = true;
      dom.memoryVideo.onloadedmetadata = null;
      dom.memoryVideo.onerror = null;
    }
    setMediaFrameSizing(16 / 9);
    dom.memoryImage.hidden = false;
    const revealImage = () => {
      finishMediaIfCurrent(() => {
        if (!dom.memoryImage) return;
        setMediaFrameSizing(
          dom.memoryImage.naturalWidth /
            Math.max(1, dom.memoryImage.naturalHeight)
        );
        clearLoading();
      });
    };
    dom.memoryImage.onload = revealImage;
    dom.memoryImage.onerror = () => {
      finishMediaIfCurrent(clearLoading);
    };
    dom.memoryImage.src = memory.image;
    dom.memoryImage.alt = memory.title;
    queueMicrotask(() => {
      if (
        loadToken === memoryModalLoadToken &&
        dom.memoryImage &&
        dom.memoryImage.complete &&
        dom.memoryImage.naturalWidth > 0
      ) {
        revealImage();
      }
    });
  }
  dom.memoryNote.textContent = memory.note;
  dom.modal.classList.remove("hidden");
  dom.modal.setAttribute("aria-hidden", "false");
  if (dom.closeModalBtn && typeof dom.closeModalBtn.focus === "function") {
    dom.closeModalBtn.focus();
  }
}

function closeMemory() {
  if (!dom.modal) return;
  memoryModalLoadToken += 1;
  setModalPresentation(null);
  dom.memoryFrame?.classList.remove("memory-image-frame--loading");
  if (dom.memoryVideo) dom.memoryVideo.pause();
  if (dom.modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  dom.modal.classList.add("hidden");
  dom.modal.setAttribute("aria-hidden", "true");
  const go = modalFocusBeforeOpen;
  modalFocusBeforeOpen = null;
  const tryFocus = (el) => {
    if (el && typeof el.focus === "function" && document.body.contains(el)) {
      el.focus({ preventScroll: true });
      return true;
    }
    return false;
  };
  if (!tryFocus(go)) {
    if (dom.gameView?.classList.contains("active")) tryFocus(dom.gameBackBtn);
    else tryFocus(dom.openGameBtn);
  }
}

const player = { x: 40, y: 150, w: 20, h: 20, speed: 2.85 };
const keys = new Set();
const unlocked = new Set();

const checkpoints = memories.map((m, index) => ({
  ...m,
  x: 120 + index * HEART_SPACING,
  y: index % 2 === 0 ? 98 : 220,
  r: 12
}));

function getWorldWidth() {
  if (!dom.canvas || !checkpoints.length) return 0;
  const farthestHeart = checkpoints[checkpoints.length - 1].x + WORLD_PADDING;
  return Math.max(dom.canvas.width, farthestHeart);
}

function updateProgress() {
  if (!dom.progressEl) return;
  dom.progressEl.textContent = `Hearts found: ${unlocked.size} / ${checkpoints.length}`;
}

function resetLoveGame() {
  if (dom.modal && !dom.modal.classList.contains("hidden")) {
    closeMemory();
  }

  unlocked.clear();
  celebrationShown = false;
  particles.length = 0;

  player.x = 40;
  player.y = 150;
  companion.x = player.x - 28;
  companion.y = player.y + 6;
  companionFacing = 1;
  cameraX = 0;

  clearTimeout(moodHideTimer);
  if (dom.gameMood) dom.gameMood.textContent = "";

  updateProgress();
  setGameMood("Run it back", 5000);

  if (dom.gameResetBtn && typeof dom.gameResetBtn.focus === "function") {
    dom.gameResetBtn.focus({ preventScroll: true });
  }
}

function rectCircleCollision(rect, circle) {
  const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));
  const dx = circle.x - closestX;
  const dy = circle.y - closestY;
  return dx * dx + dy * dy < circle.r * circle.r;
}

function spawnHeartBurst(cx, cy, tone, opts = {}) {
  const { skipChime = false } = opts;
  const hues = ["#ff5a86", "#ffa0c4", "#fff0f6", "#ffe066"];
  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const sp = 1.8 + Math.random() * 2.8;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.2,
      life: 1,
      color: hues[i % hues.length],
      size: 2 + Math.random() * 2,
      spin: Math.random() * 0.2
    });
  }
  if (!skipChime) playCollectChime(tone);
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.life -= 0.018;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function updateCompanion() {
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;
  const ccx = companion.x + companion.w / 2;
  const ccy = companion.y + companion.h / 2;
  const prevX = companion.x;
  companion.x += (cx - ccx) * 0.085;
  companion.y += (cy - ccy) * 0.085;
  const dx = companion.x - prevX;
  if (Math.abs(dx) > 0.02) companionFacing = dx >= 0 ? 1 : -1;
}

function updatePlayer() {
  if (!dom.gameView || !dom.gameView.classList.contains("active")) return;
  if (!dom.canvas) return;

  let moved = false;
  if (keys.has("ArrowUp") || keys.has("w")) {
    player.y -= player.speed;
    moved = true;
  }
  if (keys.has("ArrowDown") || keys.has("s")) {
    player.y += player.speed;
    moved = true;
  }
  if (keys.has("ArrowLeft") || keys.has("a")) {
    player.x -= player.speed;
    moved = true;
  }
  if (keys.has("ArrowRight") || keys.has("d")) {
    player.x += player.speed;
    moved = true;
  }
  if (moved) ensureAudio();

  const worldWidth = getWorldWidth();
  player.x = Math.max(0, Math.min(worldWidth - player.w, player.x));
  player.y = Math.max(0, Math.min(dom.canvas.height - player.h, player.y));

  const rightTrigger = dom.canvas.width * 0.62;
  const leftTrigger = dom.canvas.width * 0.35;
  const cameraMax = Math.max(0, worldWidth - dom.canvas.width);
  const playerScreenX = player.x - cameraX;

  if (playerScreenX > rightTrigger) {
    cameraX = Math.min(cameraMax, player.x - rightTrigger);
  } else if (playerScreenX < leftTrigger) {
    cameraX = Math.max(0, player.x - leftTrigger);
  }

  updateCompanion();

  checkpoints.forEach((cp) => {
    if (rectCircleCollision(player, cp) && !unlocked.has(cp.id)) {
      const finishingRun = unlocked.size === checkpoints.length - 1;
      unlocked.add(cp.id);
      updateProgress();
      spawnHeartBurst(cp.x, cp.y, unlocked.size - 1, { skipChime: finishingRun });
      setGameMood(cp.whisper || "", 7000);
      openMemory(cp);

      if (finishingRun && !celebrationShown) {
        celebrationShown = true;
        playCompletionFanfare();
        spawnHeartBurst(player.x + player.w / 2, player.y + player.h / 2, 6, {
          skipChime: true
        });
        setGameMood(
          "Every heart is home now. Thank you for walking this lane with me.",
          12000
        );
      }
    }
  });

  updateBlossoms(dom.canvas.width, dom.canvas.height);
  updateParticles();
}

function drawStars(t) {
  if (!dom.ctx || !stars.length || !dom.canvas) return;
  const { width } = dom.canvas;
  dom.ctx.save();
  stars.forEach((s) => {
    const tw = 0.35 + 0.35 * Math.sin(t * 0.002 + s.tw);
    dom.ctx.fillStyle = `rgba(255, 255, 255, ${tw})`;
    const parallaxX = ((s.x - cameraX * 0.2) % width + width) % width;
    dom.ctx.fillRect(parallaxX, s.y, s.r, s.r);
  });
  dom.ctx.restore();
}

function drawBlossoms() {
  if (!dom.ctx || !dom.canvas || !blossomImage.complete || !blossomImage.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  blossoms.forEach((b) => {
    dom.ctx.save();
    dom.ctx.translate(b.x, b.y);
    dom.ctx.rotate(b.rot);
    dom.ctx.globalAlpha = 0.78;
    dom.ctx.drawImage(blossomImage, -b.size / 2, -b.size / 2, b.size, b.size);
    dom.ctx.restore();
  });
  dom.ctx.restore();
}

function drawCherryTrees() {
  if (!dom.ctx || !dom.canvas || !cherryTreeImage.complete || !cherryTreeImage.naturalWidth) {
    return;
  }
  const { width } = dom.canvas;
  const spacing = 250;
  const startX = 90;
  const topY = 42;
  const bottomY = 286;

  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  for (let x = startX; x < width + spacing; x += spacing) {
    const topSize = 56 + ((x / spacing) % 2 === 0 ? 4 : 0);
    const bottomSize = 54 + ((x / spacing) % 2 === 0 ? 0 : 4);

    dom.ctx.drawImage(
      cherryTreeImage,
      x - topSize / 2,
      topY - topSize / 2,
      topSize,
      topSize
    );
    dom.ctx.drawImage(
      cherryTreeImage,
      x + spacing * 0.5 - bottomSize / 2,
      bottomY - bottomSize / 2,
      bottomSize,
      bottomSize
    );
  }
  dom.ctx.restore();
}

function drawStoryThread() {
  if (!dom.ctx) return;
  dom.ctx.save();
  dom.ctx.strokeStyle = "rgba(189, 37, 69, 0.22)";
  dom.ctx.lineWidth = 2;
  dom.ctx.setLineDash([5, 12]);
  dom.ctx.beginPath();
  checkpoints.forEach((cp, i) => {
    if (i === 0) dom.ctx.moveTo(cp.x, cp.y);
    else dom.ctx.lineTo(cp.x, cp.y);
  });
  dom.ctx.stroke();
  dom.ctx.restore();
}

function drawPixelHeart(cx, cy, size, color) {
  const unit = size / 6;
  const x = cx - size / 2;
  const y = cy - size / 2;
  const blocks = [
    [1, 0],
    [2, 0],
    [4, 0],
    [5, 0],
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 1],
    [5, 1],
    [6, 1],
    [0, 2],
    [1, 2],
    [2, 2],
    [3, 2],
    [4, 2],
    [5, 2],
    [6, 2],
    [1, 3],
    [2, 3],
    [3, 3],
    [4, 3],
    [5, 3],
    [2, 4],
    [3, 4],
    [4, 4],
    [3, 5]
  ];

  dom.ctx.fillStyle = color;
  blocks.forEach(([bx, by]) => {
    dom.ctx.fillRect(x + bx * unit, y + by * unit, unit, unit);
  });
}

function drawHeartSparkles(cx, cy, t) {
  if (!dom.ctx) return;
  const sparkleCount = 7;
  for (let i = 0; i < sparkleCount; i++) {
    const a = (Math.PI * 2 * i) / sparkleCount + t * 0.0018;
    const radius = 30 + Math.sin(t * 0.003 + i) * 4;
    const sx = cx + Math.cos(a) * radius;
    const sy = cy + Math.sin(a) * radius;
    const pulse = 1 + Math.sin(t * 0.008 + i) * 0.35;
    const half = 2.2 * pulse;
    dom.ctx.fillStyle = "rgba(255, 234, 165, 0.95)";
    dom.ctx.fillRect(sx - half, sy - 1, half * 2, 2);
    dom.ctx.fillRect(sx - 1, sy - half, 2, half * 2);
  }
}

function drawCompanionAxolotl() {
  if (!dom.ctx) return;
  const px = companion.x;
  const py = companion.y;
  const pw = companion.w;
  const ph = companion.h;

  // 12x8 sprite inspired by the provided axolotl reference.
  const sprite = [
    "....##...#..",
    "...#PP###P#.",
    ".##PFFFFFPP#",
    "#PFFFFFFFFFP",
    "#PFFFFFFFFFP",
    ".#PFFFFEFFFF",
    "..##PFFFFFP.",
    "....#####..."
  ];

  const palette = {
    "#": "#11111a", // outline
    P: "#ff5a9c", // bright pink accent
    F: "#f8c9d6", // main light pink body
    E: "#221833", // eye
    ".": null
  };

  const cols = sprite[0].length;
  const rows = sprite.length;
  const unit = Math.min(pw / cols, ph / rows);
  const drawW = cols * unit;
  const drawH = rows * unit;
  const centerX = px + pw / 2;
  const startX = -drawW / 2;
  const startY = py + (ph - drawH) / 2;

  dom.ctx.save();
  dom.ctx.translate(centerX, 0);
  dom.ctx.scale(companionFacing, 1);

  sprite.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = palette[row[x]];
      if (!color) continue;
      dom.ctx.fillStyle = color;
      dom.ctx.fillRect(startX + x * unit, startY + y * unit, unit, unit);
    }
  });
  dom.ctx.restore();
}

function drawLaneDecorations() {
  if (!dom.ctx) return;
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  laneDecorations.forEach((deco) => {
    if (!deco.img || !deco.img.complete || !deco.img.naturalWidth) return;
    dom.ctx.save();
    dom.ctx.translate(deco.x, deco.y);
    dom.ctx.rotate(deco.rotation || 0);
    dom.ctx.drawImage(
      deco.img,
      -deco.size / 2,
      -deco.size / 2,
      deco.size,
      deco.size
    );
    dom.ctx.restore();
  });
  dom.ctx.restore();

  if (!tacoDecoration || !tacoDecoration.img.complete || !tacoDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(tacoDecoration.x, tacoDecoration.y);
  dom.ctx.rotate(tacoDecoration.rotation || 0);
  dom.ctx.drawImage(
    tacoDecoration.img,
    -tacoDecoration.size / 2,
    -tacoDecoration.size / 2,
    tacoDecoration.size,
    tacoDecoration.size
  );
  dom.ctx.restore();

  if (!bearDecoration || !bearDecoration.img.complete || !bearDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(bearDecoration.x, bearDecoration.y);
  dom.ctx.rotate(bearDecoration.rotation || 0);
  dom.ctx.drawImage(
    bearDecoration.img,
    -bearDecoration.size / 2,
    -bearDecoration.size / 2,
    bearDecoration.size,
    bearDecoration.size
  );
  dom.ctx.restore();

  if (!carDecoration || !carDecoration.img.complete || !carDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(carDecoration.x, carDecoration.y);
  dom.ctx.rotate(carDecoration.rotation || 0);
  dom.ctx.drawImage(
    carDecoration.img,
    -carDecoration.size / 2,
    -carDecoration.size / 2,
    carDecoration.size,
    carDecoration.size
  );
  dom.ctx.restore();

  if (
    !axolotlDecoration ||
    !axolotlDecoration.img.complete ||
    !axolotlDecoration.img.naturalWidth
  ) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(axolotlDecoration.x, axolotlDecoration.y);
  dom.ctx.rotate(axolotlDecoration.rotation || 0);
  dom.ctx.drawImage(
    axolotlDecoration.img,
    -axolotlDecoration.size / 2,
    -axolotlDecoration.size / 2,
    axolotlDecoration.size,
    axolotlDecoration.size
  );
  dom.ctx.restore();

  if (!cookieDecoration || !cookieDecoration.img.complete || !cookieDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(cookieDecoration.x, cookieDecoration.y);
  dom.ctx.rotate(cookieDecoration.rotation || 0);
  dom.ctx.drawImage(
    cookieDecoration.img,
    -cookieDecoration.size / 2,
    -cookieDecoration.size / 2,
    cookieDecoration.size,
    cookieDecoration.size
  );
  dom.ctx.restore();

  if (!tacosDecoration || !tacosDecoration.img.complete || !tacosDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(tacosDecoration.x, tacosDecoration.y);
  dom.ctx.rotate(tacosDecoration.rotation || 0);
  dom.ctx.drawImage(
    tacosDecoration.img,
    -tacosDecoration.size / 2,
    -tacosDecoration.size / 2,
    tacosDecoration.size,
    tacosDecoration.size
  );
  dom.ctx.restore();

  if (!earlyDecoration || !earlyDecoration.img.complete || !earlyDecoration.img.naturalWidth) {
    return;
  }
  dom.ctx.save();
  dom.ctx.imageSmoothingEnabled = true;
  dom.ctx.translate(earlyDecoration.x, earlyDecoration.y);
  dom.ctx.rotate(earlyDecoration.rotation || 0);
  dom.ctx.drawImage(
    earlyDecoration.img,
    -earlyDecoration.size / 2,
    -earlyDecoration.size / 2,
    earlyDecoration.size,
    earlyDecoration.size
  );
  dom.ctx.restore();
}

function drawGame() {
  if (!dom.ctx || !dom.canvas) return;

  const { width, height } = dom.canvas;
  const worldWidth = getWorldWidth();
  const t = performance.now();
  dom.ctx.clearRect(0, 0, width, height);

  const sky = dom.ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#ffe0ef");
  sky.addColorStop(0.45, "#ffd0e4");
  sky.addColorStop(1, "#ffc8df");
  dom.ctx.fillStyle = sky;
  dom.ctx.fillRect(0, 0, width, height);

  drawStars(t);
  drawBlossoms();
  drawCherryTrees();

  dom.ctx.save();
  dom.ctx.translate(-cameraX, 0);

  dom.ctx.fillStyle = "rgba(255, 194, 219, 0.65)";
  dom.ctx.fillRect(0, 78, worldWidth, 44);
  dom.ctx.fillRect(0, 196, worldWidth, 44);

  drawLaneDecorations();
  drawStoryThread();

  checkpoints.forEach((cp) => {
    const done = unlocked.has(cp.id);
    const pulse = done
      ? 1 + Math.sin(t * 0.004) * 0.04
      : 1 + Math.sin(t * 0.008) * 0.12;
    const isGolden = cp.id === "golden";
    const color = isGolden ? (done ? "#ffd13f" : "#d9a915") : done ? "#ff4f7a" : "#c14e72";
    dom.ctx.save();
    dom.ctx.translate(cp.x, cp.y);
    dom.ctx.scale(pulse, pulse);
    dom.ctx.translate(-cp.x, -cp.y);
    drawPixelHeart(cp.x, cp.y, 36, color);
    dom.ctx.restore();

    if (isGolden) {
      drawHeartSparkles(cp.x, cp.y, t);
    } else if (!done) {
      dom.ctx.strokeStyle = "rgba(255, 224, 130, 0.55)";
      dom.ctx.lineWidth = 2;
      dom.ctx.beginPath();
      dom.ctx.arc(cp.x, cp.y, 22 + Math.sin(t * 0.01) * 2, 0, Math.PI * 2);
      dom.ctx.stroke();
    }
  });

  drawCompanionAxolotl();

  dom.ctx.fillStyle = "#fff";
  dom.ctx.fillRect(player.x, player.y, player.w, player.h);
  dom.ctx.strokeStyle = "#bd2545";
  dom.ctx.lineWidth = 2;
  dom.ctx.strokeRect(player.x, player.y, player.w, player.h);

  dom.ctx.fillStyle = "#bd2545";
  dom.ctx.fillRect(player.x + 5, player.y + 7, 2, 2);
  dom.ctx.fillRect(player.x + 13, player.y + 7, 2, 2);
  dom.ctx.fillRect(player.x + 8, player.y + 13, 4, 2);

  particles.forEach((p) => {
    dom.ctx.save();
    dom.ctx.globalAlpha = Math.max(0, p.life);
    dom.ctx.translate(p.x, p.y);
    dom.ctx.rotate(p.life * p.spin * 4);
    dom.ctx.fillStyle = p.color;
    dom.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    dom.ctx.restore();
  });

  dom.ctx.restore();
}

function gameLoop() {
  updatePlayer();
  drawGame();
  requestAnimationFrame(gameLoop);
}

function bindOptional(el, event, handler) {
  if (el) el.addEventListener(event, handler);
}

function initStars(w, h) {
  stars = Array.from({ length: 48 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h * 0.62,
    r: Math.random() * 1.4 + 0.35,
    tw: Math.random() * Math.PI * 2
  }));
}

function init() {
  dom.homeView = document.getElementById("homeView");
  dom.gameView = document.getElementById("gameView");
  dom.galleryView = document.getElementById("galleryView");
  dom.creamiView = document.getElementById("creamiView");
  dom.openGameBtn = document.getElementById("openGameBtn");
  dom.openGalleryBtn = document.getElementById("openGalleryBtn");
  dom.openCreamiBtn = document.getElementById("openCreamiBtn");
  dom.gameBackBtn = document.getElementById("gameBackBtn");
  dom.galleryBackBtn = document.getElementById("galleryBackBtn");
  dom.creamiBackBtn = document.getElementById("creamiBackBtn");
  dom.gameResetBtn = document.getElementById("gameResetBtn");
  dom.modal = document.getElementById("memoryModal");
  dom.modalCard = document.querySelector(".modal-card");
  dom.closeModalBtn = document.getElementById("closeModalBtn");
  dom.memoryWhisper = document.getElementById("memoryWhisper");
  dom.memoryTitle = document.getElementById("memoryTitle");
  dom.memoryDate = document.getElementById("memoryDate");
  dom.memoryLocation = document.getElementById("memoryLocation");
  dom.memoryFrame = document.querySelector(".memory-image-frame");
  dom.memoryImage = document.getElementById("memoryImage");
  dom.memoryVideo = document.getElementById("memoryVideo");
  dom.memoryNote = document.getElementById("memoryNote");
  dom.canvas = document.getElementById("gameCanvas");
  dom.progressEl = document.getElementById("gameProgress");
  dom.gameMood = document.getElementById("gameMood");

  const required = [
    ["homeView", dom.homeView],
    ["gameView", dom.gameView],
    ["galleryView", dom.galleryView],
    ["creamiView", dom.creamiView],
    ["openGameBtn", dom.openGameBtn],
    ["openGalleryBtn", dom.openGalleryBtn],
    ["openCreamiBtn", dom.openCreamiBtn],
    ["gameBackBtn", dom.gameBackBtn],
    ["galleryBackBtn", dom.galleryBackBtn],
    ["creamiBackBtn", dom.creamiBackBtn],
    ["gameResetBtn", dom.gameResetBtn],
    ["memoryModal", dom.modal],
    ["modalCard", dom.modalCard],
    ["closeModalBtn", dom.closeModalBtn],
    ["memoryTitle", dom.memoryTitle],
    ["memoryDate", dom.memoryDate],
    ["memoryLocation", dom.memoryLocation],
    ["memoryFrame", dom.memoryFrame],
    ["memoryImage", dom.memoryImage],
    ["memoryVideo", dom.memoryVideo],
    ["memoryNote", dom.memoryNote],
    ["gameCanvas", dom.canvas],
    ["gameProgress", dom.progressEl],
    ["gameMood", dom.gameMood]
  ];

  const missing = required.filter(([, el]) => !el).map(([id]) => id);
  if (missing.length) {
    console.error(
      "[Jewels Journey] Missing HTML elements:",
      missing.join(", "),
      "— Are you opening index.html from this folder?"
    );
    return;
  }

  dom.ctx = dom.canvas.getContext("2d");
  if (!dom.ctx) {
    console.error("[Jewels Journey] Canvas 2D context unavailable.");
    return;
  }

  initStars(dom.canvas.width, dom.canvas.height);
  initBlossoms(dom.canvas.width, dom.canvas.height);
  rebuildLaneDecorations();
  companion.x = player.x - 28;
  companion.y = player.y + 6;
  companionFacing = 1;

  bindOptional(dom.openGameBtn, "click", () => {
    ensureAudio();
    showView("game");
  });
  bindOptional(dom.openGalleryBtn, "click", () => showView("gallery"));
  bindOptional(dom.openCreamiBtn, "click", () => showView("creami"));
  bindOptional(dom.gameBackBtn, "click", () => showView("home"));
  bindOptional(dom.galleryBackBtn, "click", () => showView("home"));
  bindOptional(dom.creamiBackBtn, "click", () => showView("home"));
  bindOptional(dom.gameResetBtn, "click", () => {
    ensureAudio();
    resetLoveGame();
  });
  bindOptional(dom.closeModalBtn, "click", closeMemory);
  dom.modal.addEventListener("click", (event) => {
    if (event.target === dom.modal) closeMemory();
  });

  document.addEventListener("keydown", (event) => {
    ensureAudio();
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.add(key);
  });

  document.addEventListener("keyup", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });

  document.addEventListener("pointerdown", ensureAudio, { once: true });

  updateProgress();
  gameLoop();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
