fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    const status = document.querySelector("#status");

    if (
      !Array.isArray(events) ||
      !events.every(
        (event) =>
          event &&
          typeof event.name === "string" &&
          typeof event.starred === "string",
      )
    ) {
      throw new TypeError("Starred repository data has an invalid format");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = events.length
      ? `Loaded ${events.length} starred repositories.`
      : "No starred repositories found.";
  })
  .catch((error) => {
    console.error("Could not load starred repositories:", error);
    document.querySelector("#status").textContent =
      "Unable to load starred repositories. Please try again later.";
  });

const musicButton = document.querySelector("#music-toggle");
const musicStatus = document.querySelector("#music-status");
const melody = [
  [369.99, 1], [369.99, 1], [392, 1], [440, 1],
  [440, 1], [392, 1], [369.99, 1], [329.63, 1],
  [293.66, 1], [293.66, 1], [329.63, 1], [369.99, 1],
  [369.99, 1.5], [329.63, 0.5], [329.63, 2],
  [369.99, 1], [369.99, 1], [392, 1], [440, 1],
  [440, 1], [392, 1], [369.99, 1], [329.63, 1],
  [293.66, 1], [293.66, 1], [329.63, 1], [369.99, 1],
  [329.63, 1.5], [293.66, 0.5], [293.66, 2],
];
const beatDuration = 0.48;
let audioContext;
let melodyTimeout;
let isPlaying = false;

function playMelodyPhrase() {
  if (!audioContext || !isPlaying) {
    return;
  }

  let offset = 0;
  melody.forEach(([frequency, beats]) => {
    const startTime = audioContext.currentTime + offset;
    const duration = beatDuration * beats;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.frequency.setValueAtTime(frequency, startTime);
    volume.gain.setValueAtTime(0, startTime);
    volume.gain.linearRampToValueAtTime(0.08, startTime + 0.02);
    volume.gain.setValueAtTime(0.08, startTime + duration - 0.04);
    volume.gain.linearRampToValueAtTime(0, startTime + duration);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);

    offset += duration;
  });

  melodyTimeout = window.setTimeout(
    playMelodyPhrase,
    (offset + beatDuration) * 1000,
  );
}

function stopMusic() {
  isPlaying = false;
  window.clearTimeout(melodyTimeout);
  musicButton.textContent = "播放《欢乐颂》";
  musicButton.setAttribute("aria-pressed", "false");
  musicStatus.textContent = "背景音乐已停止。";

  if (audioContext) {
    const contextToClose = audioContext;
    audioContext = undefined;
    contextToClose.close().catch((error) => {
      console.error("Could not close the audio context:", error);
    });
  }
}

musicButton.addEventListener("click", async () => {
  if (isPlaying) {
    stopMusic();
    return;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    musicStatus.textContent = "此浏览器不支持背景音乐播放。";
    return;
  }

  isPlaying = true;
  musicButton.textContent = "停止音乐";
  musicButton.setAttribute("aria-pressed", "true");
  musicStatus.textContent = "正在播放《欢乐颂》。";

  try {
    audioContext = new AudioContextClass();
    await audioContext.resume();
    playMelodyPhrase();
  } catch (error) {
    console.error("Could not play the background music:", error);
    stopMusic();
    musicStatus.textContent = "无法播放背景音乐，请检查浏览器设置。";
  }
});
