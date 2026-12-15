// === CANVAS ===
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// === STATE ===
let gameState = 'menu';
let isPaused = false;
const nonPausableStates = new Set(['menu', 'death', 'end_no', 'jail', 'got_sick', 'ego_death', 'eaten']);

// === ASSETS ===
const assets = {
  menuBg: new Image(),
  startBtn: new Image(),
  introBg: new Image(),
  proceedBtn: new Image(),
  tryAgainBtn: new Image(),
  menuBtn: new Image(),
  tjunctionBg: new Image(),
  playerTJunction: new Image(),
  doobieTJunction: new Image(),
  alleyBg: new Image(),
  paradiseBg: new Image(),
  playerParadiseSheet: new Image(),
  cloud: new Image(),
  endNoBg: new Image(),
  deathBg: new Image(),
  yesBtn: new Image(),
  noBtn: new Image(),
  candyTJunction: new Image(),
  candyStopBg: new Image(),
  candyExitBtn: new Image(),
  comeDownBtn: new Image(),
  comedownBg: new Image(),
  okayBtn: new Image(),
  itemBg: new Image(),
  mazeBg: new Image(),
  policeDog: new Image(),
  jailBg: new Image(),
  snackBg: new Image(),
  itemScreen2Bg: new Image(),
  bone: new Image(),
  speechBubble: new Image(),
  scrapsBg: new Image(),
  thanksBtn: new Image(),
  mushroomCounter: new Image(),
  pauseMenuBg: new Image(),
  continueBtn: new Image(),
  refuseBtn: new Image(),
  speech: new Image(),
  itemSpot: new Image(),
  // --- Final Level & Ending Assets ---
  injectionBg: new Image(),
  bossfightBg: new Image(),
  ufoSprite: new Image(),
  bossSprite: new Image(),
  bossLaser: new Image(),
  bossBullet: new Image(),
  miniLaser: new Image(),
  gotSickBg: new Image(),
  egoDeathBg: new Image(),
  eatenBg: new Image(),
};

assets.menuBg.src = 'assets/backgrounds/Menu.png';
assets.startBtn.src = 'assets/ui/Start.png';
assets.introBg.src = 'assets/backgrounds/Room.png';
assets.proceedBtn.src = 'assets/ui/Yes.png';
assets.refuseBtn.src = 'assets/ui/No.png';
assets.tryAgainBtn.src = 'assets/ui/Try_Again.png';
assets.menuBtn.src = 'assets/ui/Menu2.png';
assets.tjunctionBg.src = 'assets/backgrounds/Dank_Alley.png';
assets.playerTJunction.src = 'assets/sprites/Just_High.png';
assets.doobieTJunction.src = 'assets/sprites/Doobie.png';
assets.alleyBg.src = 'assets/backgrounds/Alley.png';
assets.paradiseBg.src = 'assets/backgrounds/Paradise.png';
assets.playerParadiseSheet.src = 'assets/sprites/spritesheet.png';
assets.cloud.src = 'assets/sprites/Evil_Cloud.png';
assets.deathBg.src = 'assets/backgrounds/Greened_Out.png';
assets.endNoBg.src = 'assets/backgrounds/No_Ending.png';
assets.yesBtn.src = 'assets/ui/Sure.png';
assets.noBtn.src = 'assets/ui/No_Way.png';
assets.candyTJunction.src = 'assets/sprites/Candy.png';
assets.candyStopBg.src = 'assets/backgrounds/CandyStop.png';
assets.candyExitBtn.src = 'assets/ui/Exit.png';
assets.comeDownBtn.src = 'assets/ui/Come_Down.png';
assets.comedownBg.src = 'assets/backgrounds/druglap.png';
assets.okayBtn.src = 'assets/ui/Okay.png';
assets.itemBg.src = 'assets/backgrounds/items.png';
assets.mazeBg.src = 'assets/backgrounds/maze.png';
assets.policeDog.src = 'assets/sprites/police.png';
assets.jailBg.src = 'assets/backgrounds/jailed.png';
assets.snackBg.src = 'assets/backgrounds/Snack.png';
assets.itemScreen2Bg.src = 'assets/backgrounds/Item_Screen_2.png';
assets.bone.src = 'assets/items/Bone.png';
assets.speechBubble.src = 'assets/ui/Speech_Bubble.png';
assets.scrapsBg.src = 'assets/backgrounds/Scraps.png';
assets.thanksBtn.src = 'assets/ui/Thanks.png';
assets.mushroomCounter.src = 'assets/ui/Shroom_Counter.png';
assets.pauseMenuBg.src = 'assets/ui/Pause.png';
assets.continueBtn.src = 'assets/ui/Continue.png';
assets.eatenBg.src = 'assets/backgrounds/Eaten.png';
assets.speech.src = 'assets/ui/Speech.png';
assets.itemSpot.src = 'assets/ui/Item_Spot.png';
// Final Level & Ending Asset Paths
assets.injectionBg.src = 'assets/backgrounds/Injection.png';
assets.bossfightBg.src = 'assets/backgrounds/Bossfight.png';
assets.ufoSprite.src = 'assets/sprites/UFO.png';
assets.bossSprite.src = 'assets/sprites/Boss.png';
assets.bossLaser.src = 'assets/items/bossLaser.png';
assets.bossBullet.src = 'assets/items/Big_Bullet.png';
assets.miniLaser.src = 'assets/items/miniLaser.png';
assets.gotSickBg.src = 'assets/backgrounds/Got_Sick.png';
assets.egoDeathBg.src = 'assets/backgrounds/Ego_Death.png';

// === LOADING CHECK ===
let loadedCount = 0;
const totalImages = Object.keys(assets).length;
for (const key in assets) {
  assets[key].onload = () => {
    loadedCount++;
    console.log(`Loaded: ${key} (${loadedCount}/${totalImages})`);
  };
  assets[key].onerror = () => {
    console.error(`FAILED: ${key} → ${assets[key].src}`);
  };
}

// --- Sprite animation state ---
let frameIndex = 0;
let frameTimer = 0;
const FRAME_SPEED = 3;
const SPRITE_W = 210;
const SPRITE_H = 210;
const COLS = 3;
const ROWS = 3;

// --- Start Button Pulse State ---
const startBtnBase = { x: 710, y: 450, w: 600, h: 250 };
let startBtnPulseTime = 0;

function getStartButtonRect() {
  const scale = 1 + Math.sin(startBtnPulseTime) * 0.05;
  const w = startBtnBase.w * scale;
  const h = startBtnBase.h * scale;
  const x = startBtnBase.x + (startBtnBase.w - w) / 2;
  const y = startBtnBase.y + (startBtnBase.h - h) / 2;
  return { x, y, w, h };
}

const EGO_COLS = 2;
const EGO_ROWS = 2;
const EGO_TOTAL_FRAMES = 4;
const EGO_FRAME_SPEED = 4; // Frames between animation steps

let egoFrameIndex = 0;
let egoFrameTimer = 0;

// --- Intro Fade State ---
let introFadeAlpha = 0;
let isFadingIntoIntro = false;

function startIntroFade() {
  isPaused = false;
  gameState = 'intro';
  introFadeAlpha = 1;
  isFadingIntoIntro = true;
}

// --- Injection Fade-Out State ---
let injectionFadeOutAlpha = 0;

function startInjectionScene() {
  isPaused = false;
  injectionFadeOutAlpha = 0;
  gameState = 'injection';
}

// --- Bossfight & Ego Death State (2x2 = 4 frames on 885x945px sheet) ---
const BOSS_COLS = 2;
const BOSS_ROWS = 2;
const BOSS_TOTAL_FRAMES = 4;
const BOSS_FRAME_SPEED = 2;
const BOSSFIGHT_SCROLL_SPEED = 24;
const UFO_MIN_Y = 150;

let bossFrameIndex = 0;
let bossFrameTimer = 0;
let bossfightBgScroll = 0;

const ufo = { x: 140, y: 160, w: 400, h: 230, speed: 24 };
const boss = {
  x: 1400,
  y: 140,
  w: 800,
  h: 650,
  patrolX: 1250,
  centerX: 780,
  centerY: 310,
  minY: 0,
  maxY: 400,
  speed: 10,
  dir: 1,
};
const UFO_MAX_LIVES = 9;
const UFO_INVULN_FRAMES = 120;  // 2s invulnerability after taking a hit
const UFO_FLASH_FRAMES = 60;    // 1s red hit flash
const BOSS_MAX_HP = 90;
const MINI_LASER_INTERVAL = 10; // Cooldown frames between player shots
const BOSS_PATROL_DURATION_FRAMES = 240; // 4s patrol + bullet shooting before moving to center
const BOSS_BULLET_INTERVAL = 36; // Frames between boss bullets during patrol
const BOSS_LASER_DURATION_FRAMES = 90; // ~1.5s vibrating laser burst at 60 FPS
const EGO_MENU_DELAY_FRAMES = 180; // 3s at 60 FPS

let ufoLives = UFO_MAX_LIVES;
let ufoInvulnTimer = 0;
let ufoHitFlashTimer = 0;
let ufoDefeated = false;
let gotSickFadeAlpha = 0;

let bossHp = BOSS_MAX_HP;
let bossDefeated = false;
let egoFadeAlpha = 0;
let miniLaserTimer = 0;
let miniLasers = [];

let bossPhase = 'patrol'; // 'patrol' | 'move_center' | 'laser_burst'
let bossPhaseTimer = 0;
let bossBulletTimer = 0;
let bossBullets = [];
let bossLaserActive = false;
let bossShakeX = 0;
let bossShakeY = 0;
let laserShakeX = 0;
let laserShakeY = 0;

let egoTimer = 0;
let egoMenuAlpha = 0;

function isImageReady(img) {
  return img && img.complete && img.naturalWidth > 0;
}

function getUfoHitbox() {
  const hitW = ufo.w * 0.6;
  const hitH = ufo.h * 0.55;
  return {
    x: ufo.x + (ufo.w - hitW) / 2,
    y: ufo.y + (ufo.h - hitH) / 2,
    w: hitW,
    h: hitH,
  };
}

function getBossLaserRect() {
  const laserW = 1000;
  const laserH = 350;
  const drawBossX = boss.x + bossShakeX;
  const drawBossY = boss.y + bossShakeY;
  return {
    x: drawBossX - laserW + laserShakeX,
    y: drawBossY + boss.h / 2 - laserH / 2 + laserShakeY,
    w: laserW,
    h: laserH,
  };
}

function getBossHitbox() {
  const hitW = boss.w * 0.45;
  const hitH = boss.h * 0.65;
  return {
    x: boss.x + (boss.w - hitW) / 2,
    y: boss.y + (boss.h - hitH) / 2,
    w: hitW,
    h: hitH,
  };
}

function getBossLaserHitbox() {
  const visual = getBossLaserRect();
  const hitH = visual.h * 0.45;
  return {
    x: visual.x,
    y: visual.y + (visual.h - hitH) / 2,
    w: visual.w,
    h: hitH,
  };
}

function spawnBossBullet() {
  const bulletW = 150;
  const bulletH = 100;
  const startX = boss.x + boss.w * 0.18;
  const startY = boss.y + boss.h * 0.52 - bulletH / 2;
  const targetX = ufo.x + ufo.w * 0.5;
  const targetY = ufo.y + ufo.h * 0.5;
  const dx = targetX - startX;
  const dy = targetY - startY;
  const dist = Math.hypot(dx, dy) || 1;
  const speed = 13;

  bossBullets.push({
    x: startX,
    y: startY,
    w: bulletW,
    h: bulletH,
    vx: (dx / dist) * speed,
    vy: (dy / dist) * speed,
  });
}

function resetBossfight() {
  bossfightBgScroll = 0;
  ufo.x = 240;
  ufo.y = UFO_MIN_Y;
  ufoLives = UFO_MAX_LIVES;
  ufoInvulnTimer = 0;
  ufoHitFlashTimer = 0;
  ufoDefeated = false;
  gotSickFadeAlpha = 0;

  boss.x = boss.patrolX;
  boss.y = 140;
  boss.dir = 1;
  bossFrameIndex = 0;
  bossFrameTimer = 0;
  bossHp = BOSS_MAX_HP;
  bossDefeated = false;
  egoFadeAlpha = 0;
  miniLaserTimer = 0;
  miniLasers = [];

  bossPhase = 'patrol';
  bossPhaseTimer = 0;
  bossBulletTimer = 0;
  bossBullets = [];
  bossLaserActive = false;
  bossShakeX = 0;
  bossShakeY = 0;
  laserShakeX = 0;
  laserShakeY = 0;

  egoTimer = 0;
  egoMenuAlpha = 0;
}

function startBossfight() {
  isPaused = false;
  resetBossfight();
  gameState = 'bossfight';
}

function startEgoDeath() {
  isPaused = false;
  egoTimer = 0;
  egoMenuAlpha = 0;
  gameState = 'ego_death';
}

// --- Item Screen Fade Timer ---
let itemTimer = 0;
let fadeAlpha = 0;

// === MAZE MUSHROOM COUNTER STATE ===
const counterBox = { x: 1700, y: 30, w: 200, h: 200 };
let mushroomCount = 10;
let mushroomTimer = 0;
const MUSHROOM_INTERVAL_FRAMES = 300; // 5 seconds at 60 FPS

// === SPEECH BUBBLE OBJECT ON MAZE ===
const speechBubbleObj = { x: 1600, y: 410, w: 120, h: 100 };

function isNearSpeechBubble() {
  const dx = (mazePlayer.x + mazePlayer.w / 2) - (speechBubbleObj.x + speechBubbleObj.w / 2);
  const dy = (mazePlayer.y + mazePlayer.h / 2) - (speechBubbleObj.y + speechBubbleObj.h / 2);
  return Math.sqrt(dx * dx + dy * dy) < 130;
}

// === ITEM SPOT & BONE ITEM STATE ===
const itemSpotObj = { x: 1780, y: 250, w: 120, h: 120 };

let boneItem = {
  x: 1790, y: 260, w: 100, h: 100,
  isDragging: false,
  isDropped: false,
  timer: 0,
  activeDog: null
};

// === INPUT ===
const keys = {};

function togglePause() {
  if (nonPausableStates.has(gameState)) {
    isPaused = false;
    return;
  }
  isPaused = !isPaused;
  if (isPaused) {
    boneItem.isDragging = false;
  }
}

function handleEnterPress() {
  if (isPaused) {
    handleButton('continuePause');
    return;
  }
  switch (gameState) {
    case 'menu':
      handleButton('start');
      break;
    case 'intro':
      handleButton('proceedIntro');
      break;
    case 'candystop':
      handleButton('candyExit');
      break;
    case 'comeDownPrompt':
      handleButton('comeDown');
      break;
    case 'comedownTask':
      handleButton('okay');
      break;
    case 'scraps':
      handleButton('thanks');
      break;
    case 'snackScene':
      handleButton(mushroomCount <= 6 ? 'noSnack' : 'yesSnack');
      break;
    case 'itemScreen2':
      handleButton('toInjection');
      break;
    case 'ego_death':
      if (egoMenuAlpha > 0.2) {
        handleButton('menu');
      }
      break;
  }
}

document.addEventListener('keydown', e => {
  const isRepeat = keys[e.key];
  keys[e.key] = true;
  if (e.key === 'Escape' && !isRepeat) {
    togglePause();
    return;
  }
  if (e.key === 'Enter' && !isRepeat) {
    handleEnterPress();
  }
});
document.addEventListener('keyup', e => { keys[e.key] = false; });

// === MOUSE DRAG & DROP LISTENERS ===
canvas.addEventListener('mousedown', (e) => {
  if (isPaused || gameState !== 'maze') return;
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

  if (isNearSpeechBubble() && mx >= speechBubbleObj.x && mx <= speechBubbleObj.x + speechBubbleObj.w &&
      my >= speechBubbleObj.y && my <= speechBubbleObj.y + speechBubbleObj.h) {
    gameState = 'scraps';
    return;
  }

  if (!boneItem.isDropped && mx >= boneItem.x && mx <= boneItem.x + boneItem.w &&
      my >= boneItem.y && my <= boneItem.y + boneItem.h) {
    boneItem.isDragging = true;
  }
});

canvas.addEventListener('mousemove', (e) => {
  if (isPaused || !boneItem.isDragging || gameState !== 'maze') return;
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  boneItem.x = (e.clientX - rect.left) * scaleX - boneItem.w / 2;
  boneItem.y = (e.clientY - rect.top) * scaleY - boneItem.h / 2;
});

canvas.addEventListener('mouseup', () => {
  if (!boneItem.isDragging) return;
  boneItem.isDragging = false;
  if (isPaused) return;
  boneItem.isDropped = true;

  let hitDog = false;

  dogs.forEach(dog => {
    const dx = (boneItem.x + boneItem.w / 2) - (dog.x + dog.w / 2);
    const dy = (boneItem.y + boneItem.h / 2) - (dog.y + dog.h / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 300) {
      boneItem.activeDog = dog;
      hitDog = true;
    }
  });

  if (hitDog) {
    boneItem.timer = 180;
  } else {
    boneItem.timer = 60;
  }
});

// === BUTTONS ===
let buttons = {};

function setButtons(list) {
  buttons = {};
  list.forEach(b => { buttons[b.name] = b; });
}

function makeBtn(img, x, y, w, h) {
  return {
    img,
    x,
    y,
    w: w || img.width,
    h: h || img.height
  };
}

function drawButtons() {
  for (const key in buttons) {
    ctx.drawImage(buttons[key].img, buttons[key].x, buttons[key].y, buttons[key].w, buttons[key].h);
  }
}

function drawPauseOverlay() {
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(0, 0, 1920, 1080);

  ctx.drawImage(assets.pauseMenuBg, 0, 0, 1920, 1080);
  ctx.restore();

  setButtons([
    { name: 'tryAgainPause', ...makeBtn(assets.tryAgainBtn, 490, 615, 300, 130) },
    { name: 'continuePause', ...makeBtn(assets.continueBtn, 490, 445, 300, 130) },
    { name: 'menu', ...makeBtn(assets.menuBtn, 490, 775, 300, 130) },
  ]);
  drawButtons();
}

// === T-JUNCTION ===
const player = { x: 700, y: 900, speed: 7, w: 150, h: 150 };
const doobie = { x: 1500, y: 500, w: 150, h: 150 };
const candy = { x: 850, y: 350, w: 150, h: 150 };
const tJunctionBubbleSize = { w: 120, h: 100 };

function getBubbleRect(entity) {
  return {
    x: entity.x + (entity.w - tJunctionBubbleSize.w) / 2,
    y: entity.y - tJunctionBubbleSize.h - 10,
    w: tJunctionBubbleSize.w,
    h: tJunctionBubbleSize.h,
  };
}

function isNearEntity(entity, range = 220) {
  const px = player.x + player.w / 2;
  const py = player.y + player.h / 2;
  const ex = entity.x + entity.w / 2;
  const ey = entity.y + entity.h / 2;
  return Math.hypot(px - ex, py - ey) <= range;
}

const road = { x: 600, y: 400, w: 300, h: 1080 };
const alley = { x: 700, y: 440, w: 1220, h: 160 };

function isWalkable(x, y) {
  const cx = x + player.w / 2;
  const cy = y + player.h / 2;
  const inRoad = cx >= road.x && cx <= road.x + road.w &&
                 cy >= road.y && cy <= road.y + road.h;
  const inAlley = cx >= alley.x && cx <= alley.x + alley.w &&
                  cy >= alley.y && cy <= alley.y + alley.h;
  return inRoad || inAlley;
}

// === ALLEY (dialogue) ===
const yesBtn = { x: 700, y: 850, w: 200, h: 60 };
const noBtn = { x: 1020, y: 850, w: 200, h: 60 };
const yesHit = { x: yesBtn.x - 50, y: yesBtn.y - 100, w: yesBtn.w + 200, h: yesBtn.h + 200 };
const noHit = { x: noBtn.x - 50, y: noBtn.y - 100, w: noBtn.w + 200, h: noBtn.h + 200 };

// === PARADISE ===
const paradisePlayer = { x: 960, y: 700, speed: 16, w: 100, h: 100 };
let clouds = {speed: 24};
let paradiseScroll = 0;

function resetParadise() {
  paradisePlayer.x = 960;
  paradisePlayer.y = 700;
  clouds = [];
  paradiseScroll = 3928;
  frameIndex = 0;
  frameTimer = 0;
}

function resetTJunction() {
  player.x = 700;
  player.y = 900;
}

// === LEVEL 2 (MAZE) SETUP ===
const mazePlayer = { x: 1550, y: 950, speed: 8, w: 100, h: 100 };
const mazeExit = { x: 500, y: 330, w: 180, h: 150 };

let dogs = [
  { x: 200, y: 300, w: 100, h: 200, minY: 100, maxY: 600, speed: 6, dir: 1 },
  { x: 950, y: 500, w: 100, h: 200, minY: 0, maxY: 900, speed: 6, dir: -1 }
];

const mazeWalls = [
  { x: 350, y: 180, w: 130, h: 300 },
  { x: 350, y: 460, w: 550, h: 290 },
  { x: 680, y: 0, w: 110, h: 480 },
  { x: 790, y: 0, w: 100, h: 300 },
  { x: 0, y: 0, w: 125, h: 1080 },
  { x: 0, y: 950, w: 900, h: 130 },
  { x: 1120, y: 0, w: 390, h: 200 },
  { x: 1120, y: 350, w: 390, h: 750 },
  { x: 1700, y: 0, w: 300, h: 1080 },
];

function isMazeWalkable(nx, ny) {
  if (nx < 0 || nx + mazePlayer.w > 1920 || ny < 0 || ny + mazePlayer.h > 1080) {
    return false;
  }
  for (const wall of mazeWalls) {
    if (nx < wall.x + wall.w && nx + mazePlayer.w > wall.x &&
        ny < wall.y + wall.h && ny + mazePlayer.h > wall.y) {
      return false;
    }
  }
  return true;
}

function hasReachedMazeExit() {
  return (
    mazePlayer.x < mazeExit.x + mazeExit.w &&
    mazePlayer.x + mazePlayer.w > mazeExit.x &&
    mazePlayer.y < mazeExit.y + mazeExit.h &&
    mazePlayer.y + mazePlayer.h > mazeExit.y
  );
}

function resetMaze() {
  mazePlayer.x = 1550;
  mazePlayer.y = 950;
  mushroomCount = 10;
  mushroomTimer = 0;
  dogs = [
    { x: 200, y: 300, w: 100, h: 200, minY: 100, maxY: 600, speed: 3, dir: 1 },
    { x: 950, y: 500, w: 100, h: 200, minY: 0, maxY: 900, speed: 4, dir: -1 }
  ];
  boneItem.x = 1790;
  boneItem.y = 260;
  boneItem.isDragging = false;
  boneItem.isDropped = false;
  boneItem.timer = 0;
  boneItem.activeDog = null;
}

function restartCurrentState() {
  isPaused = false;
  switch (gameState) {
    case 'tjunction':
    case 'candystop':
    case 'alley':
      resetTJunction();
      gameState = 'tjunction';
      break;
    case 'paradise':
    case 'comeDownPrompt':
      resetParadise();
      gameState = 'paradise';
      break;
    case 'comedownTask':
      gameState = 'comedownTask';
      break;
    case 'itemScreen':
      itemTimer = 0;
      fadeAlpha = 0;
      gameState = 'itemScreen';
      break;
    case 'maze':
    case 'scraps':
    case 'snackScene':
    case 'itemScreen2':
      resetMaze();
      gameState = 'maze';
      break;
    case 'injection':
      startInjectionScene();
      break;
    case 'bossfight':
      startBossfight();
      break;
    case 'intro':
      introFadeAlpha = 0;
      isFadingIntoIntro = false;
      gameState = 'intro';
      break;
  }
}

function getCanvasCoords(e, canvasEl) {
  const rect = canvasEl.getBoundingClientRect();
  const canvasRatio = canvasEl.width / canvasEl.height;
  const rectRatio = rect.width / rect.height;

  let drawW = rect.width;
  let drawH = rect.height;
  let offsetX = 0;
  let offsetY = 0;

  if (rectRatio > canvasRatio) {
    drawW = rect.height * canvasRatio;
    offsetX = (rect.width - drawW) / 2;
  } else if (rectRatio < canvasRatio) {
    drawH = rect.width / canvasRatio;
    offsetY = (rect.height - drawH) / 2;
  }

  const localX = e.clientX - rect.left - offsetX;
  const localY = e.clientY - rect.top - offsetY;

  return {
    mx: (localX / drawW) * canvasEl.width,
    my: (localY / drawH) * canvasEl.height,
  };
}

// === CLICK HANDLER ===
// Replace the old rect/scaleX/scaleY/mx/my lines at the top of this listener:
canvas.addEventListener('click', (e) => {
  const { mx, my } = getCanvasCoords(e, canvas);

  for (const key in buttons) {
    if (key === 'menu' && gameState === 'ego_death' && egoMenuAlpha < 0.2) {
      continue;
    }
    const b = buttons[key];
    if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) {
      handleButton(key);
      return;
    }
  }

  if (!isPaused && gameState === 'alley') {
    if (mx >= yesBtn.x && mx <= yesBtn.x + yesBtn.w &&
        my >= yesBtn.y && my <= yesBtn.y + yesBtn.h) {
      resetParadise();
      gameState = 'paradise';
    }
    if (mx >= noBtn.x && mx <= noBtn.x + noBtn.w &&
        my >= noBtn.y && my <= noBtn.y + noBtn.h) {
      gameState = 'end_no';
    }
  }
});

function handleButton(name) {
  switch (name) {
    case 'candyBubble':
      isPaused = false;
      gameState = 'candystop';
      break;
    case 'doobieBubble':
      isPaused = false;
      gameState = 'alley';
      break;
    case 'continuePause':
      isPaused = false;
      break;
    case 'tryAgainPause':
      restartCurrentState();
      break;
    case 'start':
      startIntroFade();
      break;
    case 'proceedIntro':
      isPaused = false;
      isFadingIntoIntro = false;
      introFadeAlpha = 0;
      resetTJunction();
      gameState = 'tjunction';
      break;
    case 'tryAgain':
      isPaused = false;
      if (gameState === 'end_no') {
        gameState = 'alley';
      } else if (gameState === 'death') {
        resetParadise();
        gameState = 'paradise';
      } else if (gameState === 'jail' || gameState === 'eaten') {
        resetMaze();
        gameState = 'maze';
      } else if (gameState === 'got_sick') {
        startBossfight();
      }
      break;
    case 'menu':
      isPaused = false;
      isFadingIntoIntro = false;
      introFadeAlpha = 0;
      gameState = 'menu';
      break;
    case 'candyExit':
      isPaused = false;
      //   player.y += 200;
      gameState = 'tjunction';
      break;
    case 'comeDown':
      isPaused = false;
      gameState = 'comedownTask';
      break;
    case 'yes':
    case 'okay':
      isPaused = false;
      itemTimer = 0;
      fadeAlpha = 0;
      gameState = 'itemScreen';
      break;
    case 'thanks':
      isPaused = false;
      gameState = 'maze';
      break;
    case 'noSnack':
      isPaused = false;
      gameState = 'eaten';
      break;
    case 'yesSnack':
      isPaused = false;
      gameState = 'itemScreen2';
      break;
    case 'toInjection':
      startInjectionScene();
      break;
  }
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

// === UPDATE ===
function update() {
  if (isPaused) return;

  if (gameState === 'menu') {
    startBtnPulseTime += 0.08;
  }

  if (gameState === 'intro' && isFadingIntoIntro) {
    introFadeAlpha -= 0.025;
    if (introFadeAlpha <= 0) {
      introFadeAlpha = 0;
      isFadingIntoIntro = false;
    }
  }

  if (gameState === 'injection') {
    injectionFadeOutAlpha += 0.005;
    if (injectionFadeOutAlpha >= 1) {
      injectionFadeOutAlpha = 0;
      startBossfight();
    }
  }

  if (gameState === 'bossfight') {
    bossfightBgScroll = (bossfightBgScroll + BOSSFIGHT_SCROLL_SPEED) % 1920;

    if (ufoDefeated) {
      gotSickFadeAlpha += 0.015;
      if (gotSickFadeAlpha >= 1) {
        gotSickFadeAlpha = 1;
        gameState = 'got_sick';
      }
      return;
    }

    if (!bossDefeated) {
      if (ufoInvulnTimer > 0) ufoInvulnTimer--;
      if (ufoHitFlashTimer > 0) ufoHitFlashTimer--;
      if (miniLaserTimer > 0) miniLaserTimer--;

      if (keys['ArrowUp']) ufo.y -= ufo.speed;
      if (keys['ArrowDown']) ufo.y += ufo.speed;
      if (keys['ArrowLeft']) ufo.x -= ufo.speed;
      if (keys['ArrowRight']) ufo.x += ufo.speed;

      ufo.x = Math.max(0, Math.min(1920 - ufo.w, ufo.x));
      ufo.y = Math.max(UFO_MIN_Y, Math.min(1080 - ufo.h, ufo.y));

      // Animate 2x2 (4-frame) boss sprite sheet
      bossFrameTimer++;
      if (bossFrameTimer >= BOSS_FRAME_SPEED) {
        bossFrameTimer = 0;
        bossFrameIndex = (bossFrameIndex + 1) % BOSS_TOTAL_FRAMES;
      }

      // Boss loop: patrol up/down shooting bullets -> move to middle -> vibrate with laser for ~1.5s
      bossShakeX = 0;
      bossShakeY = 0;
      laserShakeX = 0;
      laserShakeY = 0;
      bossPhaseTimer++;

      if (bossPhase === 'patrol') {
        bossLaserActive = false;
        boss.x += (boss.patrolX - boss.x) * 0.15;
        boss.y += boss.speed * boss.dir;
        if (boss.y <= boss.minY) {
          boss.y = boss.minY;
          boss.dir = 1;
        } else if (boss.y >= boss.maxY) {
          boss.y = boss.maxY;
          boss.dir = -1;
        }

        bossBulletTimer++;
        if (bossBulletTimer >= BOSS_BULLET_INTERVAL) {
          bossBulletTimer = 0;
          spawnBossBullet();
        }

        if (bossPhaseTimer >= BOSS_PATROL_DURATION_FRAMES) {
          bossPhase = 'move_center';
          bossPhaseTimer = 0;
          bossBulletTimer = 0;
        }
      } else if (bossPhase === 'move_center') {
        bossLaserActive = false;
        const dx = boss.centerX - boss.x;
        const dy = boss.centerY - boss.y;
        boss.x += dx * 0.14;
        boss.y += dy * 0.14;

        if (Math.hypot(dx, dy) < 16 || bossPhaseTimer >= 45) {
          boss.x = boss.centerX;
          boss.y = boss.centerY;
          bossPhase = 'laser_burst';
          bossPhaseTimer = 0;
          bossLaserActive = true;
        }
      } else if (bossPhase === 'laser_burst') {
        bossLaserActive = true;
        bossShakeX = (Math.random() - 0.5) * 20;
        bossShakeY = (Math.random() - 0.5) * 20;
        laserShakeX = (Math.random() - 0.5) * 26;
        laserShakeY = (Math.random() - 0.5) * 26;

        if (bossPhaseTimer >= BOSS_LASER_DURATION_FRAMES) {
          bossLaserActive = false;
          bossShakeX = 0;
          bossShakeY = 0;
          laserShakeX = 0;
          laserShakeY = 0;
          bossPhase = 'patrol';
          bossPhaseTimer = 0;
          bossBulletTimer = 0;
        }
      }

      // Player shoots when pressing Space
      const wantsToShoot = Boolean(keys[' '] || keys['Spacebar']);
      if (wantsToShoot && miniLaserTimer <= 0) {
        miniLaserTimer = MINI_LASER_INTERVAL;
        miniLasers.push({
          x: ufo.x + ufo.w,
          y: ufo.y + ufo.h / 2 - 14,
          w: 60,
          h: 28,
          speed: 24,
        });
      }

   const bossHitbox = getBossHitbox();
const remainingLasers = [];
for (const laser of miniLasers) {
  laser.x += laser.speed;

  // Check collision against boss bullets first so shots destroy incoming bullets
  let hitBullet = false;
  for (let i = bossBullets.length - 1; i >= 0; i--) {
    if (rectsOverlap(laser, bossBullets[i])) {
      bossBullets.splice(i, 1);
      hitBullet = true;
      break;
    }
  }
  if (hitBullet) {
    continue;
  }

  if (rectsOverlap(laser, bossHitbox)) {
    bossHp--;
    if (bossHp <= 0) {
      bossHp = 0;
      bossDefeated = true;
      bossLaserActive = false;
      miniLasers = [];
      bossBullets = [];
      break;
    }
    continue;
  }
  if (laser.x <= 1920) {
    remainingLasers.push(laser);
  }
}
if (bossDefeated) return;
miniLasers = remainingLasers;

      const ufoHitbox = getUfoHitbox();
      const bossLaserHitbox = getBossLaserHitbox();

      const remainingBullets = [];
      let hitBossBullet = false;
      for (const bullet of bossBullets) {
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;
        if (rectsOverlap(bullet, ufoHitbox)) {
          hitBossBullet = true;
          continue;
        }
        if (bullet.x + bullet.w >= 0 && bullet.x <= 1920 &&
            bullet.y + bullet.h >= 0 && bullet.y <= 1080) {
          remainingBullets.push(bullet);
        }
      }
      bossBullets = remainingBullets;

      const hitBossBody = rectsOverlap(ufoHitbox, bossHitbox);
      const hitBossLaser = bossLaserActive && rectsOverlap(ufoHitbox, bossLaserHitbox);
      if ((hitBossBody || hitBossLaser || hitBossBullet) && ufoInvulnTimer <= 0) {
        ufoLives--;
        ufoHitFlashTimer = UFO_FLASH_FRAMES;
        ufoInvulnTimer = UFO_INVULN_FRAMES;

        if (ufoLives <= 0) {
          ufoLives = 0;
          ufoDefeated = true;
          bossLaserActive = false;
          miniLasers = [];
          bossBullets = [];
        }
      }
    } else {
      egoFadeAlpha += 0.015;
      if (egoFadeAlpha >= 1) {
        egoFadeAlpha = 1;
        startEgoDeath();
      }
    }
  }

  if (gameState === 'ego_death') {
  egoTimer++;
  if (egoTimer >= EGO_MENU_DELAY_FRAMES) {
    egoMenuAlpha = Math.min(1, egoMenuAlpha + 0.015);
  }

  egoFrameTimer++;
  if (egoFrameTimer >= EGO_FRAME_SPEED) {
    egoFrameTimer = 0;
    egoFrameIndex = (egoFrameIndex + 1) % EGO_TOTAL_FRAMES;
  }
}

  if (gameState === 'tjunction') {
    let newX = player.x;
    let newY = player.y;

    if (keys['ArrowUp']) newY -= player.speed;
    if (keys['ArrowDown']) newY += player.speed;
    if (keys['ArrowLeft']) newX -= player.speed;
    if (keys['ArrowRight']) newX += player.speed;

    if (isWalkable(newX, player.y)) {
      player.x = newX;
    }
    if (isWalkable(player.x, newY)) {
      player.y = newY;
    }
  }

  if (gameState === 'itemScreen') {
    itemTimer++;
    if (itemTimer > 120) {
      fadeAlpha += 0.02;
      if (fadeAlpha >= 1) {
        resetMaze();
        gameState = 'maze';
        fadeAlpha = 0;
      }
    }
  }

  // === LEVEL 2: MAZE UPDATE ===
  // Mushroom counter pauses automatically when gameState shifts to 'scraps'
  if (gameState === 'maze' && !isPaused) {
    if (mushroomCount > 0) {
      mushroomTimer++;
      if (mushroomTimer >= MUSHROOM_INTERVAL_FRAMES) {
        mushroomTimer = 0;
        mushroomCount--;
      }
    }

    let newX = mazePlayer.x;
    let newY = mazePlayer.y;

    if (keys['ArrowUp']) newY -= mazePlayer.speed;
    if (keys['ArrowDown']) newY += mazePlayer.speed;
    if (keys['ArrowLeft']) newX -= mazePlayer.speed;
    if (keys['ArrowRight']) newX += mazePlayer.speed;

    if (isMazeWalkable(newX, mazePlayer.y)) {
      mazePlayer.x = newX;
    }
    if (isMazeWalkable(mazePlayer.x, newY)) {
      mazePlayer.y = newY;
    }

    if (boneItem.isDropped) {
      if (boneItem.activeDog) {
        const targetX = boneItem.x;
        const targetY = boneItem.y;
        boneItem.activeDog.x += (targetX - boneItem.activeDog.x) * 0.05;
        boneItem.activeDog.y += (targetY - boneItem.activeDog.y) * 0.05;
      }

      boneItem.timer--;
      if (boneItem.timer <= 0) {
        boneItem.activeDog = null;
        boneItem.isDropped = false;
        boneItem.x = -1000;
        boneItem.y = -1000;
      }
    }

    dogs.forEach(dog => {
      if (dog !== boneItem.activeDog) {
        dog.y += dog.speed * dog.dir;
        if (dog.y <= dog.minY || dog.y >= dog.maxY) {
          dog.dir *= -1;
        }
      }

      if (dog !== boneItem.activeDog) {
        const dx = (mazePlayer.x + mazePlayer.w / 2) - (dog.x + dog.w / 2);
        const dy = (mazePlayer.y + mazePlayer.h / 2) - (dog.y + dog.h / 2);
        if (Math.sqrt(dx * dx + dy * dy) < 70) {
          gameState = 'jail';
        }
      }
    });

    if (hasReachedMazeExit()) {
      gameState = 'snackScene';
    }
  }

  if (gameState === 'paradise') {
    if (keys['ArrowUp']) paradisePlayer.y -= paradisePlayer.speed;
    if (keys['ArrowDown']) paradisePlayer.y += paradisePlayer.speed;
    if (keys['ArrowLeft']) paradisePlayer.x -= paradisePlayer.speed;
    if (keys['ArrowRight']) paradisePlayer.x += paradisePlayer.speed;

    frameTimer++;
    if (frameTimer >= FRAME_SPEED) {
      frameTimer = 0;
      frameIndex = (frameIndex + 1) % 9;
    }

    paradisePlayer.x = Math.max(0, Math.min(1920 - paradisePlayer.w, paradisePlayer.x));
    paradisePlayer.y = Math.max(0, Math.min(1080 - paradisePlayer.h, paradisePlayer.y));

    paradiseScroll -= 3;

    if (Math.random() < 0.02) {
      const fromLeft = Math.random() < 0.5;
      const cloudW = 300;
      const cloudH = 200;
      clouds.push({
        x: fromLeft ? -cloudW : 1920,
        y: Math.random() * 1000,
        w: cloudW,
        h: cloudH,
        hitW: cloudW * 0.7,
        hitH: cloudH * 0.7,
        dir: fromLeft ? 1 : -1,
        speed: 4 + Math.random() * 4
      });
    }

    clouds.forEach(c => c.x += c.dir * c.speed);
    clouds = clouds.filter(c => c.x > -c.w && c.x < 1920);

    for (const c of clouds) {
      const cx = c.x + (c.w - c.hitW) / 2;
      const cy = c.y + (c.h - c.hitH) / 2;

      if (paradisePlayer.x < cx + c.hitW &&
          paradisePlayer.x + paradisePlayer.w > cx &&
          paradisePlayer.y < cy + c.hitH &&
          paradisePlayer.y + paradisePlayer.h > cy) {
        gameState = 'death';
        break;
      }
    }

    if (paradiseScroll <= 0) {
      gameState = 'comeDownPrompt';
    }
  }
}

// === DRAW ===
function draw() {
  ctx.clearRect(0, 0, 1920, 1080);

  switch (gameState) {
    case 'menu': {
      ctx.drawImage(assets.menuBg, 0, 0, 1920, 1080);
      const startRect = getStartButtonRect();
      setButtons([{ name: 'start', ...makeBtn(assets.startBtn, startRect.x, startRect.y, startRect.w, startRect.h) }]);
      drawButtons();
      break;
    }

    case 'intro':
      ctx.drawImage(assets.introBg, 0, 0, 1920, 1080);
      setButtons([{ name: 'proceedIntro', ...makeBtn(assets.okayBtn, 1360, 850) }]);
      drawButtons();
      if (introFadeAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${introFadeAlpha})`;
        ctx.fillRect(0, 0, 1920, 1080);
      }
      break;

    case 'tjunction': {
      ctx.drawImage(assets.tjunctionBg, 0, 0, 1920, 1080);
      ctx.drawImage(assets.candyTJunction, candy.x, candy.y, candy.w, candy.h);
      ctx.drawImage(assets.doobieTJunction, doobie.x, doobie.y, doobie.w, doobie.h);
      ctx.drawImage(assets.playerTJunction, player.x, player.y, player.w, player.h);

      const tjunctionButtons = [];

      if (isNearEntity(candy)) {
        const candyBubble = getBubbleRect(candy);
        tjunctionButtons.push({
          name: 'candyBubble',
          ...makeBtn(assets.speech, candyBubble.x, candyBubble.y, candyBubble.w, candyBubble.h),
        });
      }

      if (isNearEntity(doobie)) {
        const doobieBubble = getBubbleRect(doobie);
        tjunctionButtons.push({
          name: 'doobieBubble',
          ...makeBtn(assets.speech, doobieBubble.x, doobieBubble.y, doobieBubble.w, doobieBubble.h),
        });
      }

      setButtons(tjunctionButtons);
      drawButtons();
      break;
    }

    case 'candystop':
      setButtons([{ name: 'candyExit', img: assets.candyExitBtn, x: 1400, y: 800, w: 400, h: 200 }]);
      ctx.drawImage(assets.candyStopBg, 0, 0, 1920, 1080);
      drawButtons();
      break;

    case 'alley':
      setButtons([]);
      ctx.drawImage(assets.alleyBg, 0, 0, 1920, 1080);
      ctx.drawImage(assets.yesBtn, yesBtn.x = 600, yesBtn.y = 900, yesBtn.w = 300, yesBtn.h = 100);
      ctx.drawImage(assets.noBtn, noBtn.x = 1100, noBtn.y = 900, noBtn.w = 300, noBtn.h = 100);
      break;

    case 'end_no':
      ctx.drawImage(assets.endNoBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1200, 250) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1200, 550) },
      ]);
      drawButtons();
      break;

    case 'paradise':
      ctx.drawImage(assets.paradiseBg, 0, -paradiseScroll);
      clouds.forEach(c => ctx.drawImage(assets.cloud, c.x, c.y, c.w, c.h));
      const col = frameIndex % COLS;
      const row = Math.floor(frameIndex / COLS);
      const displayW = 200;
      const displayH = 200;
      ctx.drawImage(
        assets.playerParadiseSheet,
        col * SPRITE_W, row * SPRITE_H, SPRITE_W, SPRITE_H,
        paradisePlayer.x, paradisePlayer.y, displayW, displayH
      );
      break;

    case 'comeDownPrompt':
      ctx.drawImage(assets.paradiseBg, 0, 0, 1920, 1080, 0, 0, 1920, 1080);
      const vCol = frameIndex % COLS;
      const vRow = Math.floor(frameIndex / COLS);
      ctx.drawImage(
        assets.playerParadiseSheet,
        vCol * SPRITE_W, vRow * SPRITE_H, SPRITE_W, SPRITE_H,
        paradisePlayer.x, paradisePlayer.y, SPRITE_W, SPRITE_H
      );
      setButtons([{ name: 'comeDown', ...makeBtn(assets.comeDownBtn, 100, 30) }]);
      drawButtons();
      break;

    case 'comedownTask':
      ctx.drawImage(assets.comedownBg, 0, 0, 1920, 1080);
      setButtons([{ name: 'yes', ...makeBtn(assets.yesBtn, 1200, 750) }]);
      drawButtons();
      break;

    case 'itemScreen':
      setButtons([]);
      ctx.drawImage(assets.itemBg, 0, 0, 1920, 1080);
      if (fadeAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha})`;
        ctx.fillRect(0, 0, 1920, 1080);
      }
      break;

    // === LEVEL 2: MAZE DRAW ===
    case 'maze':
      setButtons([]);
      ctx.drawImage(assets.mazeBg, 0, 0, 1920, 1080);

      // Draw Mushroom Counter in top-right with count at bottom-left of counter
      ctx.drawImage(assets.mushroomCounter, counterBox.x, counterBox.y, counterBox.w, counterBox.h);
      ctx.save();
      ctx.fillStyle = '#f2fa00';
      ctx.strokeStyle = '#fb00ff';
      ctx.lineWidth = 6;
      ctx.font = ctx.font = "bold 60px 'GameHudFont', Arial, sans-serif";
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      const numX = counterBox.x + 8;
      const numY = counterBox.y + counterBox.h - 6;
      ctx.strokeText(String(mushroomCount), numX, numY);
      ctx.fillText(String(mushroomCount), numX, numY);
      ctx.restore();

      if (isNearSpeechBubble()) {
        ctx.drawImage(assets.speechBubble, speechBubbleObj.x, speechBubbleObj.y, speechBubbleObj.w, speechBubbleObj.h);
      }

      dogs.forEach(dog => {
        ctx.save();
        if (dog.dir < 0) {
          ctx.translate(dog.x + dog.w, dog.y + dog.h);
          ctx.scale(-1, -1);
          ctx.drawImage(assets.policeDog, 0, 0, dog.w, dog.h);
        } else {
          ctx.drawImage(assets.policeDog, dog.x, dog.y, dog.w, dog.h);
        }
        ctx.restore();
      });

      ctx.drawImage(assets.playerTJunction, mazePlayer.x, mazePlayer.y, mazePlayer.w, mazePlayer.h);

      // Draw item spot behind the bone so the bone stands out before pickup
      if (isImageReady(assets.itemSpot)) {
        ctx.drawImage(assets.itemSpot, itemSpotObj.x, itemSpotObj.y, itemSpotObj.w, itemSpotObj.h);
      } else {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(
          itemSpotObj.x + itemSpotObj.w / 2,
          itemSpotObj.y + itemSpotObj.h / 2,
          itemSpotObj.w / 2,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (boneItem.timer > 0 || !boneItem.isDropped) {
        ctx.drawImage(assets.bone, boneItem.x, boneItem.y, boneItem.w, boneItem.h);
      }
      
      break;

    case 'scraps':
      ctx.drawImage(assets.scrapsBg, 0, 0, 1920, 1080);
      setButtons([{ name: 'thanks', ...makeBtn(assets.thanksBtn, 860, 900) }]);
      drawButtons();
      break;

    case 'snackScene':
      ctx.drawImage(assets.snackBg, 0, 0, 1920, 1080);
      if (mushroomCount <= 6) {
        setButtons([{ name: 'noSnack', ...makeBtn(assets.noBtn, 1500, 850, 320, 160) }]);
      } else {
        setButtons([{ name: 'yesSnack', ...makeBtn(assets.proceedBtn, 1500, 850, 320, 160) }]);
      }
      drawButtons();
      break;

    case 'eaten':
      ctx.drawImage(assets.eatenBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1180, 450) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1180, 700) },
      ]);
      drawButtons();
      break;

    case 'itemScreen2':
      ctx.drawImage(assets.itemScreen2Bg, 0, 0, 1920, 1080);
      setButtons([{ name: 'toInjection', ...makeBtn(assets.thanksBtn, 1410, 680, 350, 140) }]);
      drawButtons();
      break;

    case 'injection':
      setButtons([]);
      ctx.drawImage(assets.injectionBg, 0, 0, 1920, 1080);
      if (injectionFadeOutAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${injectionFadeOutAlpha})`;
        ctx.fillRect(0, 0, 1920, 1080);
      }
      break;

    case 'bossfight': {
      setButtons([]);
      if (isImageReady(assets.bossfightBg)) {
        const scrollX = ((bossfightBgScroll % 1920) + 1920) % 1920;
        ctx.drawImage(assets.bossfightBg, -scrollX, 0, 1920, 1080);
        ctx.drawImage(assets.bossfightBg, 1920 - scrollX, 0, 1920, 1080);
      } else {
        ctx.fillStyle = '#1b1630';
        ctx.fillRect(0, 0, 1920, 1080);
      }

      if (bossLaserActive && !bossDefeated && !ufoDefeated) {
        const bLaser = getBossLaserRect();
        if (isImageReady(assets.bossLaser)) {
          ctx.drawImage(assets.bossLaser, bLaser.x, bLaser.y, bLaser.w, bLaser.h);
        } else {
          ctx.fillStyle = 'rgba(255, 40, 40, 0.85)';
          ctx.fillRect(bLaser.x, bLaser.y, bLaser.w, bLaser.h);
        }
      }

      for (const bullet of bossBullets) {
        if (isImageReady(assets.bossBullet)) {
          ctx.drawImage(assets.bossBullet, bullet.x, bullet.y, bullet.w, bullet.h);
        } else {
          ctx.fillStyle = '#ff6d00';
          ctx.fillRect(bullet.x, bullet.y, bullet.w, bullet.h);
        }
      }

      for (const laser of miniLasers) {
        if (isImageReady(assets.miniLaser)) {
          ctx.drawImage(assets.miniLaser, laser.x, laser.y, laser.w, laser.h);
        } else {
          ctx.fillStyle = '#00e5ff';
          ctx.fillRect(laser.x, laser.y, laser.w, laser.h);
        }
      }

      if (isImageReady(assets.ufoSprite)) {
        const isFlashingRed = ufoHitFlashTimer > 0 && Math.floor(ufoHitFlashTimer / 4) % 2 === 0;
        ctx.save();
        if (ufoDefeated || isFlashingRed) {
          ctx.filter = 'sepia(1) saturate(8) hue-rotate(-50deg)';
        }
        ctx.drawImage(assets.ufoSprite, ufo.x, ufo.y, ufo.w, ufo.h);
        ctx.restore();
      }

      if (isImageReady(assets.bossSprite)) {
        const frameW = assets.bossSprite.naturalWidth / BOSS_COLS;
        const frameH = assets.bossSprite.naturalHeight / BOSS_ROWS;
        const bCol = bossFrameIndex % BOSS_COLS;
        const bRow = Math.floor(bossFrameIndex / BOSS_COLS);

        ctx.save();
        if (bossDefeated) {
          ctx.filter = 'sepia(1) saturate(8) hue-rotate(-50deg)';
        }
        ctx.drawImage(
          assets.bossSprite,
          bCol * frameW, bRow * frameH, frameW, frameH,
          boss.x + bossShakeX, boss.y + bossShakeY, boss.w, boss.h
        );
        ctx.restore();
      }

      // === TOP-LEFT PLAYER HEALTH BAR (3 LIVES) ===
      const playerBarW = 420;
      const playerBarH = 26;
      const playerBarX = 40;
      const playerBarY = 30;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.fillRect(playerBarX, playerBarY, playerBarW, playerBarH);
      ctx.fillStyle = '#fff700';
      ctx.fillRect(playerBarX, playerBarY, playerBarW * (ufoLives / UFO_MAX_LIVES), playerBarH);
      ctx.strokeStyle = '#ff03d1';
      ctx.lineWidth = 3;
      ctx.strokeRect(playerBarX, playerBarY, playerBarW, playerBarH);
      for (let i = 1; i < UFO_MAX_LIVES; i++) {
        const segX = playerBarX + (playerBarW / UFO_MAX_LIVES) * i;
        ctx.beginPath();
        ctx.moveTo(segX, playerBarY);
        ctx.lineTo(segX, playerBarY + playerBarH);
        ctx.stroke();
      }
      ctx.fillStyle = '#00ff04';
      ctx.font = ctx.font = "bold 40px 'GameHudFont', Arial, sans-serif";
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`PLAYER (${ufoLives}/${UFO_MAX_LIVES})`, playerBarX, playerBarY + playerBarH + 6);
      ctx.restore();

      // === TOP-RIGHT BOSS HEALTH BAR ===
      const bossBarW = 540;
      const bossBarH = 26;
      const bossBarX = 1920 - bossBarW - 40;
      const bossBarY = 30;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.fillRect(bossBarX, bossBarY, bossBarW, bossBarH);
      ctx.fillStyle = '#ff0400';
      ctx.fillRect(bossBarX, bossBarY, bossBarW * (bossHp / BOSS_MAX_HP), bossBarH);
      ctx.strokeStyle = '#2bff00';
      ctx.lineWidth = 3;
      ctx.strokeRect(bossBarX, bossBarY, bossBarW, bossBarH);
      ctx.fillStyle = '#ddff00';
      ctx.font = ctx.font = "bold 40px 'GameHudFont', Arial, sans-serif";
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('BOSS', bossBarX + bossBarW, bossBarY + bossBarH + 6);
      ctx.restore();

      if (egoFadeAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${egoFadeAlpha})`;
        ctx.fillRect(0, 0, 1920, 1080);
      }

      if (gotSickFadeAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${gotSickFadeAlpha})`;
        ctx.fillRect(0, 0, 1920, 1080);
      }
      break;
    }

    case 'got_sick':
      ctx.drawImage(assets.gotSickBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1150, 300) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1150, 550) },
      ]);
      drawButtons();
      break;

    case 'ego_death': {
  if (isImageReady(assets.egoDeathBg)) {
    const frameW = assets.egoDeathBg.naturalWidth / EGO_COLS;
    const frameH = assets.egoDeathBg.naturalHeight / EGO_ROWS;
    const eCol = egoFrameIndex % EGO_COLS;
    const eRow = Math.floor(egoFrameIndex / EGO_COLS);

    ctx.drawImage(
      assets.egoDeathBg,
      eCol * frameW, eRow * frameH, frameW, frameH,
      0, 0, 1920, 1080
    );
  }

  setButtons([{ name: 'menu', ...makeBtn(assets.menuBtn, 1480, 932.5, 330, 120) }]);
  if (egoMenuAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = egoMenuAlpha;
    drawButtons();
    ctx.restore();
  } else {
    buttons = {};
  }
  break;
}

    case 'jail':
      ctx.drawImage(assets.jailBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1100, 350) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1100, 600) },
      ]);
      drawButtons();
      break;

    case 'death':
      ctx.drawImage(assets.deathBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 400, 900) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1000, 900) },
      ]);
      drawButtons();
      break;
  }

  if (isPaused) {
    drawPauseOverlay();
  }
}

// === MAIN LOOP ===
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();