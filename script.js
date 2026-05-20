const champions = [
  {
    name: "Lux",
    role: "Light mage in a navy academy robe",
    sheet: { col: 0, row: 0 },
    art: "lux.png",
    hp: 112,
    energy: 60,
    attack: 18,
    defense: 9,
    moves: [
      { name: "Spark Bolt", cost: 12, power: 22, text: "Reliable light damage.", effect: "damage" },
      { name: "Prism Guard", cost: 14, power: 0, text: "Gain a shield for the next hit.", effect: "shield" },
      { name: "Radiant Quiz", cost: 18, power: 18, text: "Damage and restore energy.", effect: "drain" },
      { name: "Final Flashcard", cost: 30, power: 38, text: "Big beam with a study theme.", effect: "damage" }
    ]
  },
  {
    name: "Garen",
    role: "Training knight in full practice armor",
    sheet: { col: 1, row: 0 },
    art: "garen.png",
    hp: 136,
    energy: 48,
    attack: 21,
    defense: 14,
    moves: [
      { name: "Practice Strike", cost: 10, power: 20, text: "Steady sword damage.", effect: "damage" },
      { name: "Courage Drill", cost: 12, power: 0, text: "Raise defense for one round.", effect: "guard" },
      { name: "Spin Exercise", cost: 20, power: 30, text: "Strong attack, no sharp details.", effect: "damage" },
      { name: "Demacia Bell", cost: 26, power: 32, text: "Finishing hit if target is low.", effect: "execute" }
    ]
  },
  {
    name: "Ahri",
    role: "Charm scholar in a long coat and scarf",
    sheet: { col: 2, row: 0 },
    art: "ahri.png",
    hp: 104,
    energy: 68,
    attack: 17,
    defense: 8,
    moves: [
      { name: "Orb Toss", cost: 12, power: 21, text: "Magical skill shot.", effect: "damage" },
      { name: "Focus Charm", cost: 16, power: 12, text: "Damage and lower attack.", effect: "weaken" },
      { name: "Spirit Step", cost: 18, power: 0, text: "Dodge the next attack.", effect: "dodge" },
      { name: "Nine Notes", cost: 28, power: 34, text: "A graceful combo attack.", effect: "damage" }
    ]
  },
  {
    name: "Ekko",
    role: "Inventor in a hoodie, gloves, and goggles",
    sheet: { col: 3, row: 0 },
    art: "ekko.png",
    hp: 116,
    energy: 58,
    attack: 19,
    defense: 10,
    moves: [
      { name: "Time Toss", cost: 11, power: 20, text: "Quick tech damage.", effect: "damage" },
      { name: "Rewind Plan", cost: 20, power: 0, text: "Heal a little and gain energy.", effect: "heal" },
      { name: "Clock Shield", cost: 15, power: 0, text: "Shield the next hit.", effect: "shield" },
      { name: "Second Chance", cost: 30, power: 32, text: "Damage and heal if behind.", effect: "comeback" }
    ]
  },
  {
    name: "Yasuo",
    role: "Wind swordsman in layered travel robes",
    sheet: { col: 4, row: 0 },
    art: "yasuo.png",
    hp: 118,
    energy: 56,
    attack: 22,
    defense: 9,
    moves: [
      { name: "Steel Breeze", cost: 11, power: 23, text: "Fast blade-and-wind strike.", effect: "damage" },
      { name: "Wind Wall", cost: 16, power: 0, text: "Shield the next hit.", effect: "shield" },
      { name: "Sweeping Step", cost: 17, power: 16, text: "Damage and prepare to dodge.", effect: "dash" },
      { name: "Last Gust", cost: 30, power: 38, text: "A high-risk wind combo.", effect: "damage" }
    ]
  },
  {
    name: "Jinx",
    role: "Gadget expert in a full jacket and boots",
    sheet: { col: 0, row: 1 },
    art: "jinx.png",
    hp: 106,
    energy: 64,
    attack: 23,
    defense: 7,
    moves: [
      { name: "Zap Pop", cost: 12, power: 24, text: "Quick gadget blast.", effect: "damage" },
      { name: "Rocket Recess", cost: 22, power: 33, text: "Big playful projectile.", effect: "damage" },
      { name: "Trap Lesson", cost: 16, power: 14, text: "Damage and lower attack.", effect: "weaken" },
      { name: "Get Excited", cost: 18, power: 0, text: "Restore energy and dodge.", effect: "focus" }
    ]
  },
  {
    name: "Annie",
    role: "Fire student in a modest dress and leggings",
    sheet: { col: 1, row: 1 },
    art: "annie.png",
    hp: 102,
    energy: 70,
    attack: 18,
    defense: 8,
    moves: [
      { name: "Fire Lesson", cost: 12, power: 22, text: "Small controlled flame.", effect: "damage" },
      { name: "Teddy Guard", cost: 16, power: 0, text: "Gain a sturdy shield.", effect: "shield" },
      { name: "Warm Cocoa", cost: 18, power: 0, text: "Heal a little.", effect: "heal" },
      { name: "Tibbers Tumble", cost: 30, power: 36, text: "A big friendly bear charge.", effect: "damage" }
    ]
  },
  {
    name: "Ezreal",
    role: "Adventurer in a jacket, scarf, and gloves",
    sheet: { col: 2, row: 1 },
    art: "ezreal.png",
    hp: 110,
    energy: 66,
    attack: 20,
    defense: 8,
    moves: [
      { name: "Mystic Note", cost: 10, power: 20, text: "Low-cost arcane shot.", effect: "drain" },
      { name: "Arcane Shift", cost: 16, power: 0, text: "Dodge the next hit.", effect: "dodge" },
      { name: "Explorer Beam", cost: 18, power: 27, text: "Focused magic damage.", effect: "damage" },
      { name: "Trueshot Project", cost: 30, power: 37, text: "A sweeping skill shot.", effect: "damage" }
    ]
  },
  {
    name: "Leona",
    role: "Sun guardian in full golden armor",
    sheet: { col: 3, row: 1 },
    art: "leona.png",
    hp: 132,
    energy: 52,
    attack: 18,
    defense: 16,
    moves: [
      { name: "Shield Bash", cost: 11, power: 21, text: "Armored strike.", effect: "damage" },
      { name: "Solar Guard", cost: 14, power: 0, text: "Raise defense.", effect: "guard" },
      { name: "Sun Spark", cost: 18, power: 19, text: "Damage and weaken.", effect: "weaken" },
      { name: "Zenith Bell", cost: 28, power: 34, text: "Bright finishing attack.", effect: "execute" }
    ]
  },
  {
    name: "Teemo",
    role: "Scout in cap, goggles, and field gear",
    sheet: { col: 4, row: 1 },
    art: "teemo.png",
    hp: 100,
    energy: 72,
    attack: 17,
    defense: 10,
    moves: [
      { name: "Scout Shot", cost: 10, power: 19, text: "Quick ranged poke.", effect: "damage" },
      { name: "Camouflage", cost: 14, power: 0, text: "Dodge the next attack.", effect: "dodge" },
      { name: "Mushroom Marker", cost: 18, power: 18, text: "Damage and weaken.", effect: "weaken" },
      { name: "Swift Scout", cost: 18, power: 0, text: "Restore energy and shield.", effect: "focus" }
    ]
  }
];

const state = {
  player: null,
  enemy: null,
  round: 1,
  playerTurn: true,
  gameOver: false,
  selectedChampionIndex: 0,
  playerName: "Student",
  winner: null
};

const roster = document.querySelector("#roster");
const rosterScreen = document.querySelector("#rosterScreen");
const battleScreen = document.querySelector("#battleScreen");
const playerCard = document.querySelector("#playerCard");
const enemyCard = document.querySelector("#enemyCard");
const moveGrid = document.querySelector("#moveGrid");
const battleLog = document.querySelector("#battleLog");
const roundNumber = document.querySelector("#roundNumber");
const turnOwner = document.querySelector("#turnOwner");
const matchStatus = document.querySelector("#matchStatus");
const energyReadout = document.querySelector("#energyReadout");
const resultBadge = document.querySelector("#resultBadge");
const restartButton = document.querySelector("#restartButton");
const effectBurst = document.querySelector("#effectBurst");
const projectile = document.querySelector("#projectile");
const playerSetup = document.querySelector("#playerSetup");
const playerNameInput = document.querySelector("#playerName");
const selectedChampionName = document.querySelector("#selectedChampionName");
const gameOverMenu = document.querySelector("#gameOverMenu");
const gameOverTitle = document.querySelector("#gameOverTitle");
const gameOverSummary = document.querySelector("#gameOverSummary");
const rematchButton = document.querySelector("#rematchButton");
const changeChampionButton = document.querySelector("#changeChampionButton");

function cloneChampion(champion) {
  return {
    ...champion,
    maxHp: champion.hp,
    currentHp: champion.hp,
    maxEnergy: champion.energy,
    currentEnergy: Math.round(champion.energy * 0.75),
    shield: 0,
    dodge: false,
    guard: 0,
    weaken: 0
  };
}

function renderRoster() {
  roster.innerHTML = champions.map((champion, index) => `
    <article class="champion-tile ${index === state.selectedChampionIndex ? "selected" : ""}">
      <div class="roster-portrait">${characterArtMarkup(champion)}</div>
      <div>
        <h3>${champion.name}</h3>
        <p class="role">${champion.role}</p>
      </div>
      <div class="stats" aria-label="${champion.name} stats">
        <span class="stat"><strong>${champion.hp}</strong>HP</span>
        <span class="stat"><strong>${champion.attack}</strong>ATK</span>
        <span class="stat"><strong>${champion.defense}</strong>DEF</span>
      </div>
      <button class="select-button" type="button" data-index="${index}">${index === state.selectedChampionIndex ? "Selected" : `Choose ${champion.name}`}</button>
    </article>
  `).join("");

  roster.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => selectChampion(Number(button.dataset.index)));
  });
}

function selectChampion(index) {
  state.selectedChampionIndex = index;
  selectedChampionName.textContent = champions[index].name;
  renderRoster();
}

function characterArtMarkup(champion) {
  return `
    <img class="character-art" src="assets/champions/${champion.art}" alt="${champion.name} portrait" />
  `;
}

function startMatch(playerIndex = state.selectedChampionIndex) {
  const enemyPool = champions.filter((_, index) => index !== playerIndex);
  const enemy = enemyPool[Math.floor(Math.random() * enemyPool.length)];

  state.playerName = playerNameInput.value.trim() || "Student";
  state.player = cloneChampion(champions[playerIndex]);
  state.enemy = cloneChampion(enemy);
  state.round = 1;
  state.playerTurn = true;
  state.gameOver = false;
  state.winner = null;

  rosterScreen.classList.add("hidden");
  battleScreen.classList.remove("hidden");
  gameOverMenu.classList.add("hidden");
  log(`${state.playerName} enters the lane as ${state.player.name} against ${state.enemy.name}.`);
  renderBattle();
}

function renderBattle() {
  roundNumber.textContent = state.round;
  turnOwner.textContent = state.playerTurn ? "Player" : "Opponent";
  matchStatus.textContent = state.gameOver ? "Complete" : "In progress";
  energyReadout.textContent = `Energy ${state.player.currentEnergy}/${state.player.maxEnergy}`;
  resultBadge.textContent = state.gameOver ? "Match complete" : "In progress";

  playerCard.innerHTML = fighterMarkup(state.player, state.playerName);
  enemyCard.innerHTML = fighterMarkup(state.enemy, "Opponent");
  playerCard.classList.toggle("active", state.playerTurn && !state.gameOver);
  enemyCard.classList.toggle("active", !state.playerTurn && !state.gameOver);

  moveGrid.innerHTML = state.player.moves.map((move, index) => {
    const disabled = state.gameOver || !state.playerTurn || state.player.currentEnergy < move.cost;
    return `
      <button class="move-button" type="button" data-index="${index}" ${disabled ? "disabled" : ""}>
        <strong>${move.name}</strong>
        <span>${move.text}</span>
        <span>Cost ${move.cost} energy</span>
      </button>
    `;
  }).join("");

  moveGrid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => playerMove(Number(button.dataset.index)));
  });
}

function fighterMarkup(fighter, label) {
  const hpPercent = Math.max(0, Math.round((fighter.currentHp / fighter.maxHp) * 100));
  const energyPercent = Math.max(0, Math.round((fighter.currentEnergy / fighter.maxEnergy) * 100));
  const tags = [
    fighter.shield > 0 ? `Shield ${fighter.shield}` : "",
    fighter.guard > 0 ? "Guard" : "",
    fighter.dodge ? "Dodge" : "",
    fighter.weaken > 0 ? "Weakened" : ""
  ].filter(Boolean);

  return `
    <div class="sprite-platform">
      ${characterArtMarkup(fighter)}
    </div>
    <div class="fighter-hud">
      <div>
        <p class="eyebrow">${label}</p>
        <h3>${fighter.name}</h3>
        <p class="role">${fighter.role}</p>
      </div>
      <div class="bar-block">
        <div class="bar-row"><span>HP</span><span>${fighter.currentHp}/${fighter.maxHp}</span></div>
        <div class="bar" style="--value: ${hpPercent}%"><span></span></div>
      </div>
      <div class="bar-block">
        <div class="bar-row"><span>Energy</span><span>${fighter.currentEnergy}/${fighter.maxEnergy}</span></div>
        <div class="bar energy" style="--value: ${energyPercent}%"><span></span></div>
      </div>
      <div class="conditions">${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    </div>
  `;
}

function playerMove(moveIndex) {
  if (state.gameOver || !state.playerTurn) return;
  const move = state.player.moves[moveIndex];
  applyMove(state.player, state.enemy, move);
  if (checkWinner()) {
    renderBattle();
    animateMove("player", move.effect);
    window.setTimeout(showGameOverMenu, 900);
    return;
  }
  state.playerTurn = false;
  renderBattle();
  animateMove("player", move.effect);
  window.setTimeout(enemyMove, 650);
}

function enemyMove() {
  if (state.gameOver) return;
  const affordable = state.enemy.moves.filter((move) => move.cost <= state.enemy.currentEnergy);
  const move = affordable[Math.floor(Math.random() * affordable.length)] || state.enemy.moves[0];
  applyMove(state.enemy, state.player, move);
  if (checkWinner()) {
    renderBattle();
    animateMove("enemy", move.effect);
    window.setTimeout(showGameOverMenu, 900);
    return;
  }
  endRound();
  state.playerTurn = true;
  renderBattle();
  animateMove("enemy", move.effect);
}

function applyMove(user, target, move) {
  user.currentEnergy = Math.max(0, user.currentEnergy - move.cost);

  if (move.effect === "shield") {
    user.shield += 18;
    log(`${user.name} uses ${move.name} and gains a shield.`);
    return;
  }

  if (move.effect === "guard") {
    user.guard = 1;
    log(`${user.name} uses ${move.name} and braces for the next round.`);
    return;
  }

  if (move.effect === "dodge") {
    user.dodge = true;
    log(`${user.name} uses ${move.name} and prepares to dodge.`);
    return;
  }

  if (move.effect === "heal") {
    const healed = heal(user, 18);
    user.currentEnergy = Math.min(user.maxEnergy, user.currentEnergy + 12);
    log(`${user.name} uses ${move.name}, restoring ${healed} HP and energy.`);
    return;
  }

  if (move.effect === "focus") {
    user.currentEnergy = Math.min(user.maxEnergy, user.currentEnergy + 18);
    user.shield += 10;
    user.dodge = true;
    log(`${user.name} uses ${move.name}, gaining energy and momentum.`);
    return;
  }

  let power = move.power;
  if (move.effect === "execute" && target.currentHp <= target.maxHp * 0.35) power += 14;
  if (move.effect === "comeback" && user.currentHp < target.currentHp) power += 10;

  const damage = dealDamage(user, target, power);

  if (move.effect === "drain") user.currentEnergy = Math.min(user.maxEnergy, user.currentEnergy + 12);
  if (move.effect === "weaken") target.weaken = 1;
  if (move.effect === "dash") user.dodge = true;
  if (move.effect === "comeback" && user.currentHp < user.maxHp * 0.5) heal(user, 12);

  log(`${user.name} uses ${move.name} for ${damage} damage.`);
}

function dealDamage(user, target, power) {
  if (target.dodge) {
    target.dodge = false;
    log(`${target.name} dodges the attack.`);
    return 0;
  }

  const attack = Math.max(0, user.attack - (user.weaken > 0 ? 5 : 0));
  const defense = target.defense + (target.guard > 0 ? 7 : 0);
  let damage = Math.max(6, Math.round(power + attack - defense));

  if (target.shield > 0) {
    const blocked = Math.min(target.shield, damage);
    target.shield -= blocked;
    damage -= blocked;
  }

  target.currentHp = Math.max(0, target.currentHp - damage);
  return damage;
}

function heal(fighter, amount) {
  const before = fighter.currentHp;
  fighter.currentHp = Math.min(fighter.maxHp, fighter.currentHp + amount);
  return fighter.currentHp - before;
}

function endRound() {
  state.round += 1;
  [state.player, state.enemy].forEach((fighter) => {
    fighter.currentEnergy = Math.min(fighter.maxEnergy, fighter.currentEnergy + 16);
    fighter.guard = Math.max(0, fighter.guard - 1);
    fighter.weaken = Math.max(0, fighter.weaken - 1);
  });
}

function checkWinner() {
  const playerDown = state.player.currentHp <= 0;
  const enemyDown = state.enemy.currentHp <= 0;
  if (!playerDown && !enemyDown) {
    return false;
  }

  state.gameOver = true;
  state.playerTurn = false;
  state.winner = enemyDown ? "player" : "enemy";
  const winner = state.winner === "player" ? state.player.name : state.enemy.name;
  log(`${winner} wins the lane duel.`);
  return true;
}

function flashHit(card) {
  card.classList.remove("hit");
  window.requestAnimationFrame(() => {
    card.classList.add("hit");
  });
}

function animateMove(attacker, effect) {
  const offensive = !["shield", "guard", "dodge", "heal", "focus"].includes(effect);
  const attackerCard = attacker === "player" ? playerCard : enemyCard;
  const targetCard = attacker === "player" ? enemyCard : playerCard;
  const stage = document.querySelector(".rift-stage");

  attackerCard.classList.remove("attack", "cast", "support");
  targetCard.classList.remove("hit");
  stage.classList.remove("shake");

  window.requestAnimationFrame(() => {
    attackerCard.classList.add(offensive ? "attack" : "support");
    if (offensive) {
      stage.classList.add("shake");
      targetCard.classList.add("hit");
      fireProjectile(attacker, effect);
    }
    playEffect(effect, offensive ? targetCard : attackerCard);
  });
}

function fireProjectile(attacker, effect) {
  projectile.className = `projectile ${attacker} ${effect}`;
  window.requestAnimationFrame(() => {
    projectile.classList.add("play");
  });
}

function playEffect(effect, anchorCard) {
  const anchor = anchorCard.querySelector(".sprite-platform").getBoundingClientRect();
  const stage = document.querySelector(".rift-stage").getBoundingClientRect();
  const x = anchor.left + anchor.width / 2 - stage.left;
  const y = anchor.top + anchor.height * 0.42 - stage.top;

  effectBurst.className = `effect-burst ${effect}`;
  effectBurst.style.left = `${x}px`;
  effectBurst.style.top = `${y}px`;
  window.requestAnimationFrame(() => {
    effectBurst.classList.add("play");
  });
}

function log(message) {
  const item = document.createElement("li");
  item.textContent = message;
  battleLog.prepend(item);
}

function showGameOverMenu() {
  const playerWon = state.winner === "player";
  gameOverTitle.textContent = playerWon ? "Victory" : "Defeat";
  gameOverSummary.textContent = playerWon
    ? `${state.playerName}'s ${state.player.name} won the lane duel against ${state.enemy.name}.`
    : `${state.enemy.name} won the lane duel. Try a new strategy or choose another champion.`;
  gameOverMenu.classList.remove("hidden");
}

function hideGameOverMenu() {
  gameOverMenu.classList.add("hidden");
}

function restart() {
  state.player = null;
  state.enemy = null;
  state.gameOver = false;
  state.winner = null;
  battleLog.innerHTML = "";
  battleScreen.classList.add("hidden");
  rosterScreen.classList.remove("hidden");
  hideGameOverMenu();
  renderRoster();
}

restartButton.addEventListener("click", restart);
rematchButton.addEventListener("click", () => {
  hideGameOverMenu();
  battleLog.innerHTML = "";
  startMatch();
});
changeChampionButton.addEventListener("click", restart);
playerSetup.addEventListener("submit", (event) => {
  event.preventDefault();
  startMatch();
});
renderRoster();
selectChampion(0);
