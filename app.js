/**
 * Controlador de la Línea de Tiempo Interactiva — Grupo 4 (2000 – Actualidad)
 * Tema claro Gruvbox predeterminado + cambio opcional a tema oscuro.
 */

(() => {
  const events = window.TIMELINE_EVENTS;
  let currentIndex = 0;
  let currentPillar = "sociedad";
  let currentTheme = "light";

  const rail = document.getElementById("timelineRail");
  const railProgress = document.getElementById("railProgress");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnTheme = document.getElementById("btnTheme");
  const themeIcon = document.getElementById("themeIcon");
  const themeText = document.getElementById("themeText");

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
      btn.addEventListener("click", () => selectEvent(index));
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

  function selectEvent(index) {
    currentIndex = Math.max(0, Math.min(events.length - 1, index));
    currentPillar = "sociedad";
    const evt = events[currentIndex];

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
  }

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
    if (e.key === "ArrowRight") {
      selectEvent(currentIndex + 1);
    } else if (e.key === "ArrowLeft") {
      selectEvent(currentIndex - 1);
    }
  });

  window.MilestoneVisuals.init(document.getElementById("milestoneCanvas"));
  buildRail();
  applyTheme("light");
  selectEvent(0);
})();
