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
  // --- Final Level & Ending Assets ---
  injectionBg: new Image(),
  bossfightBg: new Image(),
  ufoSprite: new Image(),
  bossSprite: new Image(),
  bossLaser: new Image(),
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
// Final Level & Ending Asset Paths
assets.injectionBg.src = 'assets/backgrounds/Injection.png';
assets.bossfightBg.src = 'assets/backgrounds/Bossfight.png';
assets.ufoSprite.src = 'assets/sprites/UFO.png';
assets.bossSprite.src = 'assets/sprites/Boss.png';
assets.bossLaser.src = 'assets/items/bossLaser.png';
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

let bossFrameIndex = 0;
let bossFrameTimer = 0;

const ufo = { x: 240, y: 200, w: 500, h: 300, speed: 24 };
const boss = { x: 1020, y: 140, w: 1000, h: 900, minY: 0, maxY: 480, speed: 12, dir: 1 };
const UFO_MAX_LIVES = 3;
const UFO_INVULN_FRAMES = 90;  // 1.5s invulnerability after taking a hit
const UFO_FLASH_FRAMES = 30;   // 0.5s red hit flash
const BOSS_MAX_HP = 90;
const MINI_LASER_INTERVAL = 10; // 6 lasers/sec at 60 FPS
const BOSS_CYCLE_FRAMES = 120; // 2s off / 2s laser active at 60 FPS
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
let bossLaserTimer = 0;
let bossLaserActive = false;
let miniLasers = [];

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
  return {
    x: boss.x - laserW,
    y: boss.y + boss.h / 2 - laserH / 2,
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

function resetBossfight() {
  ufo.x = 240;
  ufo.y = 200;
  ufoLives = UFO_MAX_LIVES;
  ufoInvulnTimer = 0;
  ufoHitFlashTimer = 0;
  ufoDefeated = false;
  gotSickFadeAlpha = 0;

  boss.x = 1020;
  boss.y = 140;
  boss.dir = 1;
  bossFrameIndex = 0;
  bossFrameTimer = 0;
  bossHp = BOSS_MAX_HP;
  bossDefeated = false;
  egoFadeAlpha = 0;
  miniLaserTimer = 0;
  bossLaserTimer = 0;
  bossLaserActive = false;
  miniLasers = [];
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
const counterBox = { x: 1700, y: 30, w: 120, h: 120 };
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

// === BONE ITEM STATE ===
let boneItem = {
  x: 1790, y: 180, w: 80, h: 80,
  isDragging: true,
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
const paradisePlayer = { x: 960, y: 700, speed: 8, w: 100, h: 100 };
let clouds = [];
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
const mazePlayer = { x: 1550, y: 950, speed: 5, w: 100, h: 100 };
const mazeExit = { x: 500, y: 330, w: 180, h: 150 };

let dogs = [
  { x: 200, y: 300, w: 100, h: 200, minY: 100, maxY: 600, speed: 3, dir: 1 },
  { x: 950, y: 500, w: 100, h: 200, minY: 0, maxY: 900, speed: 4, dir: -1 }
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
  boneItem.y = 180;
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

// === CLICK HANDLER ===
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (e.clientX - rect.left) * scaleX;
  const my = (e.clientY - rect.top) * scaleY;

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
    if (mx >= yesHit.x && mx <= yesHit.x + yesHit.w &&
        my >= yesHit.y && my <= yesHit.y + yesHit.h) {
      resetParadise();
      gameState = 'paradise';
    }
    if (mx >= noHit.x && mx <= noHit.x + noHit.w &&
        my >= noHit.y && my <= noHit.y + noHit.h) {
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
    injectionFadeOutAlpha += 0.016;
    if (injectionFadeOutAlpha >= 1) {
      injectionFadeOutAlpha = 0;
      startBossfight();
    }
  }

  if (gameState === 'bossfight') {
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

      if (keys['ArrowUp']) ufo.y -= ufo.speed;
      if (keys['ArrowDown']) ufo.y += ufo.speed;
      if (keys['ArrowLeft']) ufo.x -= ufo.speed;
      if (keys['ArrowRight']) ufo.x += ufo.speed;

      ufo.x = Math.max(0, Math.min(1920 - ufo.w, ufo.x));
      ufo.y = Math.max(0, Math.min(1080 - ufo.h, ufo.y));

      // Animate 2x2 (4-frame) boss sprite sheet
      bossFrameTimer++;
      if (bossFrameTimer >= BOSS_FRAME_SPEED) {
        bossFrameTimer = 0;
        bossFrameIndex = (bossFrameIndex + 1) % BOSS_TOTAL_FRAMES;
      }

      // Boss moves up and down on the right side
      boss.y += boss.speed * boss.dir;
      if (boss.y <= boss.minY) {
        boss.y = boss.minY;
        boss.dir = 1;
      } else if (boss.y >= boss.maxY) {
        boss.y = boss.maxY;
        boss.dir = -1;
      }

      // Player shoots mini lasers
      miniLaserTimer++;
      if (miniLaserTimer >= MINI_LASER_INTERVAL) {
        miniLaserTimer = 0;
        miniLasers.push({
          x: ufo.x + ufo.w,
          y: ufo.y + ufo.h / 2 - 14,
          w: 60,
          h: 28,
          speed: 24,
        });
      }

      // Boss shoots a 2-second laser every other 2 seconds
      bossLaserTimer++;
      const cyclePos = bossLaserTimer % (BOSS_CYCLE_FRAMES * 2);
      bossLaserActive = cyclePos >= BOSS_CYCLE_FRAMES;

      const bossHitbox = getBossHitbox();
      const remainingLasers = [];
      for (const laser of miniLasers) {
        laser.x += laser.speed;
        if (rectsOverlap(laser, bossHitbox)) {
          bossHp--;
          if (bossHp <= 0) {
            bossHp = 0;
            bossDefeated = true;
            bossLaserActive = false;
            miniLasers = [];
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

      const hitBossBody = rectsOverlap(ufoHitbox, bossHitbox);
      const hitBossLaser = bossLaserActive && rectsOverlap(ufoHitbox, bossLaserHitbox);
      if ((hitBossBody || hitBossLaser) && ufoInvulnTimer <= 0) {
        ufoLives--;
        ufoHitFlashTimer = UFO_FLASH_FRAMES;
        ufoInvulnTimer = UFO_INVULN_FRAMES;

        if (ufoLives <= 0) {
          ufoLives = 0;
          ufoDefeated = true;
          bossLaserActive = false;
          miniLasers = [];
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
  if (gameState === 'maze') {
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
      const candyBubble = getBubbleRect(candy);
      const doobieBubble = getBubbleRect(doobie);
      setButtons([
        { name: 'candyBubble', ...makeBtn(assets.speechBubble, candyBubble.x, candyBubble.y, candyBubble.w, candyBubble.h) },
        { name: 'doobieBubble', ...makeBtn(assets.speechBubble, doobieBubble.x, doobieBubble.y, doobieBubble.w, doobieBubble.h) },
      ]);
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
      ctx.drawImage(assets.yesBtn, yesBtn.x= 600, yesBtn.y= 900, yesBtn.w=300, yesBtn.h= 100);
      ctx.drawImage(assets.noBtn, noBtn.x= 1100, noBtn.y= 900, noBtn.w=300, noBtn.h= 100);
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
      setButtons([{ name: 'comeDown', ...makeBtn(assets.comeDownBtn, 860, 750) }]);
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
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 6;
      ctx.font = 'bold 36px Arial';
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
        setButtons([{ name: 'noSnack', ...makeBtn(assets.noBtn, 860, 750, 200, 80) }]);
      } else {
        setButtons([{ name: 'yesSnack', ...makeBtn(assets.yesBtn, 860, 750, 200, 80) }]);
      }
      drawButtons();
      break;

    case 'eaten':
      ctx.drawImage(assets.eatenBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1160, 450) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1160, 700) },
      ]);
      drawButtons();
      break;

    case 'itemScreen2':
      ctx.drawImage(assets.itemScreen2Bg, 0, 0, 1920, 1080);
      setButtons([{ name: 'toInjection', ...makeBtn(assets.proceedBtn, 860, 900, 200, 80) }]);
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
        ctx.drawImage(assets.bossfightBg, 0, 0, 1920, 1080);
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
          boss.x, boss.y, boss.w, boss.h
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
      ctx.fillStyle = '#43a047';
      ctx.fillRect(playerBarX, playerBarY, playerBarW * (ufoLives / UFO_MAX_LIVES), playerBarH);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.strokeRect(playerBarX, playerBarY, playerBarW, playerBarH);
      for (let i = 1; i < UFO_MAX_LIVES; i++) {
        const segX = playerBarX + (playerBarW / UFO_MAX_LIVES) * i;
        ctx.beginPath();
        ctx.moveTo(segX, playerBarY);
        ctx.lineTo(segX, playerBarY + playerBarH);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px Arial';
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
      ctx.fillStyle = '#e53935';
      ctx.fillRect(bossBarX, bossBarY, bossBarW * (bossHp / BOSS_MAX_HP), bossBarH);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.strokeRect(bossBarX, bossBarY, bossBarW, bossBarH);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px Arial';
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
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 1100, 300) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1100, 550) },
      ]);
      drawButtons();
      break;

    case 'ego_death':
      ctx.drawImage(assets.egoDeathBg, 0, 0, 1920, 1080);
      setButtons([{ name: 'menu', ...makeBtn(assets.menuBtn, 860, 880) }]);
      if (egoMenuAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = egoMenuAlpha;
        drawButtons();
        ctx.restore();
      } else {
        buttons = {};
      }
      break;

    case 'jail':
      ctx.drawImage(assets.jailBg, 0, 0, 1920, 1080);
      setButtons([
        { name: 'tryAgain', ...makeBtn(assets.tryAgainBtn, 400, 900) },
        { name: 'menu', ...makeBtn(assets.menuBtn, 1000, 900) },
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