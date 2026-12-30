const streetcar = document.querySelector(".streetcar");

streetcar?.addEventListener("click", () => {
  if (!window.AudioContext) {
    return;
  }

  const audio = new AudioContext();
  const volume = audio.createGain();
  const filter = audio.createBiquadFilter();
  const now = audio.currentTime;

  filter.type = "lowpass";
  filter.frequency.value = 1100;
  volume.gain.setValueAtTime(0.001, now);
  volume.gain.exponentialRampToValueAtTime(0.18, now + 0.04);
  volume.gain.setValueAtTime(0.18, now + 0.28);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  filter.connect(volume);
  volume.connect(audio.destination);

  [330, 392].forEach((frequency) => {
    const horn = audio.createOscillator();
    horn.type = "sawtooth";
    horn.frequency.value = frequency;
    horn.connect(filter);
    horn.start(now);
    horn.stop(now + 0.66);
  });

  window.setTimeout(() => audio.close(), 800);
});
