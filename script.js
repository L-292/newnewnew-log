fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((entries) => {
    const list = document.querySelector("#entries");
    const status = document.querySelector("#status");

    if (
      !Array.isArray(entries) ||
      !entries.every((entry) => typeof entry === "string")
    ) {
      throw new TypeError("Log entry data has an invalid format");
    }

    entries.forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      list.appendChild(item);
    });

    status.textContent = entries.length
      ? `Loaded ${entries.length} entries.`
      : "No entries found.";
  })
  .catch((error) => {
    console.error("Could not load log entries:", error);
    document.querySelector("#status").textContent =
      "Unable to load entries. Please try again later.";
  });

const hero = { health: 30, maxHealth: 30 };
const slime = { health: 24, maxHealth: 24 };
let potions = 2;
let gameOver = false;

const heroHealthText = document.querySelector("#hero-health");
const heroHealthBar = document.querySelector("#hero-health-bar");
const slimeHealthText = document.querySelector("#slime-health");
const slimeHealthBar = document.querySelector("#slime-health-bar");
const potionButton = document.querySelector("#potion-button");
const gameMessage = document.querySelector("#game-message");
const attackButton = document.querySelector("#attack-button");

function randomDamage(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderGame() {
  heroHealthText.textContent = `${hero.health} / ${hero.maxHealth}`;
  heroHealthBar.value = hero.health;
  slimeHealthText.textContent = `${slime.health} / ${slime.maxHealth}`;
  slimeHealthBar.value = slime.health;
  potionButton.textContent = `🧪 喝药水（${potions}）`;
  potionButton.disabled = gameOver || potions === 0 || hero.health === hero.maxHealth;
  attackButton.disabled = gameOver;
}

function enemyTurn(actionMessage) {
  const damage = randomDamage(3, 6);
  hero.health = Math.max(0, hero.health - damage);

  if (hero.health === 0) {
    gameOver = true;
    gameMessage.textContent = `${actionMessage} 史莱姆轻轻一撞，你累倒啦！点击“重新开始”再试一次。`;
  } else {
    gameMessage.textContent = `${actionMessage} 史莱姆回击了 ${damage} 点！`;
  }

  renderGame();
}

attackButton.addEventListener("click", () => {
  if (gameOver) {
    return;
  }

  const damage = randomDamage(5, 9);
  slime.health = Math.max(0, slime.health - damage);

  if (slime.health === 0) {
    gameOver = true;
    gameMessage.textContent = "史莱姆开心地蹦蹦跳跳，认输啦！你赢得了友谊徽章！";
    renderGame();
    return;
  }

  enemyTurn(`你造成了 ${damage} 点伤害！`);
});

potionButton.addEventListener("click", () => {
  if (gameOver || potions === 0 || hero.health === hero.maxHealth) {
    return;
  }

  const healing = Math.min(10, hero.maxHealth - hero.health);
  hero.health += healing;
  potions -= 1;
  enemyTurn(`你恢复了 ${healing} 点生命值！`);
});

document.querySelector("#restart-button").addEventListener("click", () => {
  hero.health = hero.maxHealth;
  slime.health = slime.maxHealth;
  potions = 2;
  gameOver = false;
  gameMessage.textContent = "冒险重新开始！选择一个行动吧。";
  renderGame();
});

renderGame();
