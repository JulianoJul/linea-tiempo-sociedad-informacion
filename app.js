/**
 * Controlador de la Línea de Tiempo Interactiva — Grupo 4 (2000 – Actualidad)
 * Tema claro Gruvbox predeterminado + cambio opcional a tema oscuro
 * + Reproductor de narración continua (Intro -> y2000 -> y2004 ... -> y2024).
 */

(() => {
  const events = window.TIMELINE_EVENTS;
  const introData = window.TIMELINE_INTRO || {
    id: "intro",
    title: "Introducción · Grupo 4",
    audio: "audio/intro.mp3"
  };

  let currentIndex = 0;
  let currentPillar = "sociedad";
  let currentTheme = "light";

  // Estado de narración continua
  let playingIntro = true;
  let narrationActive = false;
  let autoAdvance = false;
  let isSeeking = false;
  let clipEnded = false;
  const preloader = new Audio();
  preloader.preload = "auto";

  const rail = document.getElementById("timelineRail");
  const railProgress = document.getElementById("railProgress");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnTheme = document.getElementById("btnTheme");
  const themeIcon = document.getElementById("themeIcon");
  const themeText = document.getElementById("themeText");

  const audioBar = document.getElementById("audioBar");
  const audio = document.getElementById("narrationAudio");
  const btnPlayAudio = document.getElementById("btnPlayAudio");
  const playIcon = document.getElementById("playIcon");
  const playText = document.getElementById("playText");
  const btnIntroAudio = document.getElementById("btnIntroAudio");
  const audioTrackLabel = document.getElementById("audioTrackLabel");
  const audioNextBadge = document.getElementById("audioNextBadge");
  const audioTime = document.getElementById("audioTime");
  const audioSeek = document.getElementById("audioSeek");
  const btnAutoAdvance = document.getElementById("btnAutoAdvance");
  const btnMuteAudio = document.getElementById("btnMuteAudio");
  const muteIcon = document.getElementById("muteIcon");

  const eraBadge = document.getElementById("eraBadge");
  const yearChip = document.getElementById("yearChip");
  const metricValue = document.getElementById("metricValue");
  const metricLabel = document.getElementById("metricLabel");
  const eraName = document.getElementById("eraName");
  const stepCounter = document.getElementById("stepCounter");
  const eventTitle = document.getElementById("eventTitle");
  const eventSummary = document.getElementById("eventSummary");
  const pillarPanel = document.getElementById("pillarPanel");
  const alcancesList = document.getElementById("alcancesList");
  const beneficioText = document.getElementById("beneficioText");
  const pillarTabs = Array.from(document.querySelectorAll(".pillar-tab"));

  function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function getEventAccent(evt) {
    return currentTheme === "dark" ? evt.accentDark : evt.accentLight;
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeIcon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    themeText.textContent = currentTheme === "dark" ? "Claro" : "Oscuro";
    window.MilestoneVisuals.setTheme(currentTheme);

    const nodes = rail.querySelectorAll(".rail-node");
    nodes.forEach((node, i) => {
      node.style.setProperty("--node-color", getEventAccent(events[i]));
    });
    updateAccentVars(events[currentIndex]);
  }

  function updateAccentVars(evt) {
    const accent = getEventAccent(evt);
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty(
      "--accent-soft",
      hexToRgba(accent, currentTheme === "light" ? 0.11 : 0.16)
    );
    document.documentElement.style.setProperty(
      "--accent-border",
      hexToRgba(accent, currentTheme === "light" ? 0.34 : 0.45)
    );
  }

  function setSeekVisual(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    audioSeek.value = String(clamped);
    audioSeek.style.setProperty("--seek-pct", `${clamped}%`);
  }

  function updateAudioTimeUI() {
    const cur = audio.currentTime || 0;
    const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
    audioTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (!isSeeking && dur > 0) {
      setSeekVisual((cur / dur) * 100);
    }
  }

  function updateAudioUI() {
    const evt = events[currentIndex];
    const isPlaying = !audio.paused && !audio.ended;

    audioBar.classList.toggle("is-playing", isPlaying);
    playIcon.textContent = isPlaying ? "⏸" : "▶";
    playText.textContent = isPlaying ? "Pausar" : clipEnded ? "Repetir" : "Escuchar";
    btnPlayAudio.setAttribute("aria-label", isPlaying ? "Pausar narración" : "Reproducir narración");

    btnIntroAudio.classList.toggle("active", playingIntro);
    btnAutoAdvance.classList.toggle("active", autoAdvance);
    btnAutoAdvance.setAttribute("aria-pressed", String(autoAdvance));

    muteIcon.textContent = audio.muted ? "🔇" : "🔊";
    btnMuteAudio.setAttribute("aria-label", audio.muted ? "Activar sonido" : "Silenciar narración");

    if (playingIntro) {
      audioTrackLabel.textContent = introData.title;
      audioNextBadge.textContent = `→ sigue ${events[0].year}`;
    } else {
      audioTrackLabel.textContent = `${evt.year} · ${evt.title}`;
      if (clipEnded) {
        audioNextBadge.textContent =
          currentIndex < events.length - 1
            ? `✓ Listo · Pulsa › para ${events[currentIndex + 1].year}`
            : "✓ Fin de la narración";
      } else if (currentIndex < events.length - 1) {
        audioNextBadge.textContent = autoAdvance
          ? `→ auto: ${events[currentIndex + 1].year}`
          : `Siguiente: ${events[currentIndex + 1].year}`;
      } else {
        audioNextBadge.textContent = "Último hito";
      }
    }

    updateAudioTimeUI();
  }

  function preloadNextTrack() {
    let nextSrc = null;
    if (playingIntro && events[0]?.audio) {
      nextSrc = events[0].audio;
    } else if (currentIndex + 1 < events.length && events[currentIndex + 1]?.audio) {
      nextSrc = events[currentIndex + 1].audio;
    }
    if (nextSrc && preloader.getAttribute("src") !== nextSrc) {
      preloader.src = nextSrc;
      preloader.load();
    }
  }

  function playCurrentAudio() {
    const promise = audio.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch((err) => {
        if (err && err.name !== "AbortError") {
          narrationActive = false;
        }
        updateAudioUI();
      });
    }
  }

  function loadCurrentAudio(autoplay) {
    const evt = events[currentIndex];
    const targetSrc = playingIntro ? introData.audio : evt.audio;
    clipEnded = false;
    setSeekVisual(0);

    audio.pause();
    audio.src = targetSrc;
    audio.load();

    updateAudioUI();
    preloadNextTrack();

    if (autoplay) {
      playCurrentAudio();
    }
  }

  function togglePlayPause() {
    if (!audio.paused) {
      narrationActive = false;
      audio.pause();
      updateAudioUI();
      return;
    }

    narrationActive = true;
    if (clipEnded || (Number.isFinite(audio.duration) && audio.duration > 0 && audio.currentTime >= audio.duration - 0.1)) {
      audio.currentTime = 0;
      clipEnded = false;
    }
    playCurrentAudio();
    updateAudioUI();
  }

  function buildRail() {
    events.forEach((evt, index) => {
      const btn = document.createElement("button");
      btn.className = "rail-node";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `${evt.year}: ${evt.title}`);
      btn.style.setProperty("--node-color", getEventAccent(evt));
      btn.innerHTML = `
        <span class="rail-dot"></span>
        <span class="rail-year">${evt.shortYear}</span>
      `;
      btn.addEventListener("click", () => selectEvent(index, { fromRailClick: true }));
      rail.appendChild(btn);
    });
  }

  function updatePillar() {
    const evt = events[currentIndex];
    pillarPanel.textContent = evt.pillars[currentPillar] || "";
    pillarTabs.forEach((tab) => {
      const isActive = tab.dataset.pillar === currentPillar;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  }

  function selectEvent(index, options = {}) {
    const prevIndex = currentIndex;
    currentIndex = Math.max(0, Math.min(events.length - 1, index));
    currentPillar = "sociedad";
    const evt = events[currentIndex];

    if (options.keepIntro && currentIndex === 0) {
      playingIntro = true;
    } else if (options.fromRailClick && currentIndex === 0 && prevIndex === 0 && playingIntro) {
      // Al pulsar "2000" mientras suena la Intro, salta directo al audio de y2000
      playingIntro = false;
    } else if (!options.isInitialLoad) {
      playingIntro = false;
    }

    updateAccentVars(evt);

    const num = String(currentIndex + 1).padStart(2, "0");
    const total = String(events.length).padStart(2, "0");

    eraBadge.textContent = `Hito ${num}`;
    yearChip.textContent = evt.year;
    metricValue.textContent = evt.metric.value;
    metricLabel.textContent = evt.metric.label;

    eraName.textContent = evt.era;
    stepCounter.textContent = `${num} / ${total}`;
    eventTitle.textContent = evt.title;
    eventSummary.textContent = evt.summary;

    alcancesList.innerHTML = "";
    evt.alcances.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="alcance-label">${item.label}</span><span>${item.text}</span>`;
      alcancesList.appendChild(li);
    });

    beneficioText.textContent = evt.beneficio;
    updatePillar();

    const nodes = rail.querySelectorAll(".rail-node");
    nodes.forEach((node, i) => {
      node.classList.toggle("active", i === currentIndex);
      node.classList.toggle("visited", i < currentIndex);
      node.setAttribute("aria-selected", String(i === currentIndex));
    });

    const pct = events.length > 1 ? (currentIndex / (events.length - 1)) * 100 : 0;
    railProgress.style.width = `${pct}%`;

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === events.length - 1;

    window.MilestoneVisuals.setEvent(evt);
    loadCurrentAudio(narrationActive);
  }

  // Eventos del reproductor de audio
  btnPlayAudio.addEventListener("click", togglePlayPause);

  btnIntroAudio.addEventListener("click", () => {
    narrationActive = true;
    selectEvent(0, { keepIntro: true });
  });

  btnAutoAdvance.addEventListener("click", () => {
    autoAdvance = !autoAdvance;
    updateAudioUI();
  });

  btnMuteAudio.addEventListener("click", () => {
    audio.muted = !audio.muted;
    updateAudioUI();
  });

  audioSeek.addEventListener("input", () => {
    isSeeking = true;
    const pct = Number(audioSeek.value);
    setSeekVisual(pct);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audioTime.textContent = `${formatTime((pct / 100) * audio.duration)} / ${formatTime(audio.duration)}`;
    }
  });

  audioSeek.addEventListener("change", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(audioSeek.value) / 100) * audio.duration;
      clipEnded = false;
    }
    isSeeking = false;
    updateAudioUI();
  });

  audio.addEventListener("loadedmetadata", updateAudioTimeUI);
  audio.addEventListener("timeupdate", updateAudioTimeUI);
  audio.addEventListener("play", () => {
    clipEnded = false;
    updateAudioUI();
  });
  audio.addEventListener("pause", updateAudioUI);

  audio.addEventListener("ended", () => {
    // Si acaba la Intro, encadena automáticamente con y2000 (2000–2003) sin detenerse
    if (playingIntro) {
      playingIntro = false;
      narrationActive = true;
      loadCurrentAudio(true);
      return;
    }

    // Al terminar un hito: si Auto-avance está activo pasa al siguiente;
    // si no, queda listo para que al pulsar Siguiente el audio continúe automáticamente.
    if (autoAdvance && currentIndex < events.length - 1) {
      selectEvent(currentIndex + 1);
      return;
    }

    clipEnded = true;
    updateAudioUI();
  });

  btnPrev.addEventListener("click", () => selectEvent(currentIndex - 1));
  btnNext.addEventListener("click", () => selectEvent(currentIndex + 1));
  btnTheme.addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentPillar = tab.dataset.pillar;
      updatePillar();
    });
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === "ArrowRight") {
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      selectEvent(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      selectEvent(currentIndex - 1);
    } else if (e.code === "Space") {
      if (tag !== "BUTTON" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "A") {
        e.preventDefault();
        togglePlayPause();
      }
    }
  });

  window.MilestoneVisuals.init(document.getElementById("milestoneCanvas"));
  buildRail();
  applyTheme("light");
  selectEvent(0, { keepIntro: true, isInitialLoad: true });
})();
