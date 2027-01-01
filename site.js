function playHorn(frequencies, filterFrequency, duration, peakVolume, oscillatorType) {
  if (!window.AudioContext) {
    return 0;
  }

  const audio = new AudioContext();
  const volume = audio.createGain();
  const filter = audio.createBiquadFilter();
  const now = audio.currentTime;

  filter.type = "lowpass";
  filter.frequency.value = filterFrequency;
  volume.gain.setValueAtTime(0.001, now);
  volume.gain.exponentialRampToValueAtTime(peakVolume, now + 0.04);
  volume.gain.setValueAtTime(peakVolume, now + duration * 0.42);
  volume.gain.exponentialRampToValueAtTime(0.001, now + duration);
  filter.connect(volume);
  volume.connect(audio.destination);

  frequencies.forEach((frequency) => {
    const horn = audio.createOscillator();
    horn.type = oscillatorType;
    horn.frequency.value = frequency;
    horn.connect(filter);
    horn.start(now);
    horn.stop(now + duration);
  });

  window.setTimeout(() => audio.close(), (duration + 0.15) * 1000);
  return duration + 0.1;
}

const streetcar = document.querySelector(".streetcar");
const homePhotoButton = document.querySelector(".home-photo-button");
const actionHornSounds = {
  details: {
    frequencies: [294, 370],
    filterFrequency: 1000,
    duration: 0.42,
    peakVolume: 0.12,
    oscillatorType: "triangle",
  },
  rsvp: {
    frequencies: [523, 659],
    filterFrequency: 1800,
    duration: 0.5,
    peakVolume: 0.13,
    oscillatorType: "square",
  },
};
let actionNavigationPending = false;

streetcar?.addEventListener("click", () => {
  playHorn([330, 392], 1100, 0.66, 0.18, "sawtooth");
});

homePhotoButton?.addEventListener("click", () => {
  playHorn([440, 554], 1650, 0.48, 0.14, "triangle");
});

document.querySelectorAll("a[data-horn]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    if (actionNavigationPending) {
      return;
    }
    actionNavigationPending = true;

    const sound = actionHornSounds[link.dataset.horn];
    if (!sound) {
      window.location.assign(link.href);
      return;
    }

    const duration = playHorn(
      sound.frequencies,
      sound.filterFrequency,
      sound.duration,
      sound.peakVolume,
      sound.oscillatorType
    );
    window.setTimeout(() => window.location.assign(link.href), duration * 1000);
  });
});
