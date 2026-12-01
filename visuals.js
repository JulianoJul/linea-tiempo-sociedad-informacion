/**
 * Escenas multimedia interactivas por período (HTML5 Canvas 2D)
 * Paleta Gruvbox adaptativa (Tema Claro predeterminado + Tema Oscuro)
 * con alto contraste y etiquetas nítidas sobre cápsulas limpias.
 */

window.MilestoneVisuals = (() => {
  let canvas = null;
  let ctx = null;
  let currentEvent = null;
  let currentTheme = "light";
  let mouse = { x: 0.5, y: 0.5 };
  const startTime = performance.now();

  const PALETTES = {
    light: {
      canvasBg: "#f9f5d7",
      grid: "rgba(102, 92, 84, 0.11)",
      connector: "rgba(102, 92, 84, 0.34)",
      orbitMuted: "rgba(102, 92, 84, 0.24)",
      pillBg: "#fffdf4",
      pillText: "#282828",
      pillShadow: "rgba(60, 56, 54, 0.12)",
      nodeBg: "#fffdf4",
      nodeCoreDot: "#282828",
      hubText: "#fbf1c7",
      cardBg: "#fffdf4",
      cardActiveBg: "#fbf1c7",
      cardMutedBorder: "#bdae93",
      phoneBody: "#3c3836",
      phoneScreen: "#fbf1c7",
      swatches: ["#076678", "#8f3f71", "#427b58", "#af3a03", "#b57614", "#9d0006"]
    },
    dark: {
      canvasBg: "#1d2021",
      grid: "rgba(235, 219, 178, 0.065)",
      connector: "rgba(213, 196, 161, 0.32)",
      orbitMuted: "rgba(213, 196, 161, 0.22)",
      pillBg: "#282828",
      pillText: "#fbf1c7",
      pillShadow: "rgba(0, 0, 0, 0.35)",
      nodeBg: "#282828",
      nodeCoreDot: "#fbf1c7",
      hubText: "#1d2021",
      cardBg: "#282828",
      cardActiveBg: "#32302f",
      cardMutedBorder: "#665c54",
      phoneBody: "#3c3836",
      phoneScreen: "#1d2021",
      swatches: ["#83a598", "#d3869b", "#8ec07c", "#fe8019", "#fabd2f", "#fb4934"]
    }
  };

  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);

    canvas.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = (e.clientY - r.top) / r.height;
    });

    const loop = (now) => {
      render((now - startTime) * 0.001);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  function setEvent(evt) {
    currentEvent = evt;
  }

  function setTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
  }

  function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  }

  function getAccent() {
    if (!currentEvent) return currentTheme === "dark" ? "#83a598" : "#076678";
    return currentTheme === "dark" ? currentEvent.accentDark : currentEvent.accentLight;
  }

  function drawGridBg(w, h, accent, pal, t) {
    ctx.fillStyle = pal.canvasBg;
    ctx.fillRect(0, 0, w, h);

    // Suave viñeta cálida que nunca compite con las figuras
    const gx = w * (0.5 + (mouse.x - 0.5) * 0.14);
    const gy = h * (0.46 + (mouse.y - 0.5) * 0.14);
    const grad = ctx.createRadialGradient(gx, gy, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.65);
    grad.addColorStop(0, hexToRgba(accent, currentTheme === "light" ? 0.07 : 0.09));
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const step = 30;
    const shift = (t * 5) % step;
    for (let x = -step; x < w + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + shift * 0.2, 0);
      ctx.lineTo(x + shift * 0.2, h);
      ctx.stroke();
    }
    for (let y = -step; y < h + step; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  function drawLabel(text, x, y, color, size = 11) {
    ctx.font = `600 ${size}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function drawPill(text, x, y, borderColor, pal, size = 11.2) {
    ctx.font = `600 ${size}px "JetBrains Mono", monospace`;
    const metrics = ctx.measureText(text);
    const padX = 10;
    const bw = Math.ceil(metrics.width + padX * 2);
    const bh = size + 11;

    ctx.save();
    ctx.shadowColor = pal.pillShadow;
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = pal.pillBg;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 7);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawLabel(text, x, y + 0.5, pal.pillText, size);
  }

  function drawCaption(text, w, h, accent, pal) {
    drawPill(text, w * 0.5, h - 20, accent, pal, 10.6);
  }

  function drawHub(x, y, r, color, text, pal, fontSize = 13.5) {
    ctx.save();
    ctx.shadowColor = hexToRgba(color, 0.28);
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = pal.pillBg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r - 3, 0, Math.PI * 2);
    ctx.stroke();

    drawLabel(text, x, y + 0.5, pal.hubText, fontSize);
  }

  function drawNode(x, y, r, color, label, pal) {
    ctx.save();
    ctx.fillStyle = pal.nodeBg;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(2.5, r * 0.36), 0, Math.PI * 2);
    ctx.fill();

    if (label) {
      drawPill(label, x, y + r + 18, color, pal, 11);
    }
  }

  function render(t) {
    if (!canvas || !ctx || !currentEvent) return;
    resize();
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const pal = PALETTES[currentTheme];
    const accent = getAccent();

    drawGridBg(w, h, accent, pal, t);
    const mx = (mouse.x - 0.5) * 18;
    const my = (mouse.y - 0.5) * 12;

    switch (currentEvent.visualType) {
      case "knowledge": drawKnowledge(w, h, t, accent, pal, mx, my); break;
      case "social": drawSocial(w, h, t, accent, pal, mx, my); break;
      case "mobile": drawMobile(w, h, t, accent, pal, mx, my); break;
      case "cloud": drawCloud(w, h, t, accent, pal, mx, my); break;
      case "vr_iot": drawVrIot(w, h, t, accent, pal, mx, my); break;
      case "ai_algo": drawAiAlgo(w, h, t, accent, pal, mx, my); break;
      case "hyperdigital": drawHyperdigital(w, h, t, accent, pal, mx, my); break;
      case "genai": drawGenAi(w, h, t, accent, pal, mx, my); break;
      case "future":
      default: drawFuture(w, h, t, accent, pal, mx, my); break;
    }
  }

  function drawKnowledge(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.35;
    const cy = h * 0.45 + my * 0.28;

    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = i === 2 ? pal.orbitMuted : hexToRgba(accent, 0.36);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 42 * i, 20 * i, t * 0.16 * (i % 2 ? 1 : -1), 0, Math.PI * 2);
      ctx.stroke();
    }

    const tags = ["Banda Ancha", "Wikipedia", "HTTP / HTML", "Wi-Fi", "Google", "VoIP"];
    const rx = Math.min(w * 0.31, 145);
    const ry = Math.min(h * 0.26, 82);
    const pts = tags.map((tag, i) => {
      const ang = t * 0.3 + (i * Math.PI * 2) / tags.length;
      return { tag, col: pal.swatches[i % pal.swatches.length], x: cx + Math.cos(ang) * rx, y: cy + Math.sin(ang) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = pal.connector;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    drawHub(cx, cy, 32, accent, "WWW", pal, 14.5);
    pts.forEach((p) => drawPill(p.tag, p.x, p.y, p.col, pal, 11.2));
    drawCaption("CONOCIMIENTO ABIERTO · BANDA ANCHA", w, h, accent, pal);
  }

  function drawSocial(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.3;
    const cy = h * 0.45 + my * 0.25;
    const count = 12;
    const maxR = Math.min(w * 0.32, h * 0.3, 114);
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + t * 0.14;
      const rad = i % 2 === 0 ? maxR : maxR * 0.58;
      pts.push({
        x: cx + Math.cos(a) * rad * 1.15,
        y: cy + Math.sin(a) * rad * 0.84,
        col: pal.swatches[i % pal.swatches.length]
      });
    }

    ctx.strokeStyle = pal.connector;
    ctx.lineWidth = 1.3;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if ((i + j) % 4 === 0) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    pts.forEach((p, i) => {
      const pulse = 6.5 + Math.sin(t * 2.5 + i) * 1.5;
      drawNode(p.x, p.y, pulse, p.col, null, pal);
    });

    drawHub(cx, cy, 30, accent, "WEB 2.0", pal, 10.5);
    drawCaption("REDES SOCIALES · VIDEO · PROSUMIDORES", w, h, accent, pal);
  }

  function drawMobile(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.3;
    const cy = h * 0.45 + my * 0.24;

    for (let i = 1; i <= 4; i++) {
      const r = ((t * 40 + i * 38) % 150) + 46;
      const alpha = Math.max(0, 1 - r / 196) * 0.55;
      ctx.strokeStyle = hexToRgba(pal.swatches[i % pal.swatches.length], alpha);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const pw = 108, ph = 184;
    ctx.save();
    ctx.fillStyle = pal.phoneBody;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, 18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.phoneScreen;
    ctx.fillRect(cx - pw / 2 + 9, cy - ph / 2 + 20, pw - 18, ph - 42);

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const ax = cx - 32 + col * 24;
        const ay = cy - 56 + row * 28;
        const active = Math.floor(t * 2.4) % 12 === row * 3 + col;
        ctx.fillStyle = pal.swatches[(row * 3 + col) % pal.swatches.length];
        ctx.globalAlpha = active ? 1 : 0.78;
        ctx.beginPath();
        ctx.roundRect(ax, ay, 16, 16, 4);
        ctx.fill();
        if (active) {
          ctx.strokeStyle = pal.pillText;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    drawCaption("SMARTPHONES · APPS · CONECTIVIDAD MÓVIL", w, h, accent, pal);
  }

  function drawCloud(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.25;
    const cy = h * 0.32 + my * 0.18;

    const targets = [
      { x: w * 0.17, y: h * 0.73, label: "Data Center", col: pal.swatches[0] },
      { x: w * 0.39, y: h * 0.77, label: "4G LTE", col: pal.swatches[1] },
      { x: w * 0.61, y: h * 0.77, label: "SaaS Apps", col: pal.swatches[2] },
      { x: w * 0.83, y: h * 0.73, label: "Analítica", col: pal.swatches[4] }
    ];

    targets.forEach((tg, i) => {
      ctx.strokeStyle = pal.connector;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy + 30);
      ctx.lineTo(tg.x, tg.y - 11);
      ctx.stroke();
      ctx.setLineDash([]);

      const p = (t * 0.6 + i * 0.25) % 1;
      const px = cx + (tg.x - cx) * p;
      const py = cy + 30 + (tg.y - 11 - (cy + 30)) * p;
      ctx.fillStyle = tg.col;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();

      drawNode(tg.x, tg.y - 11, 8.5, tg.col, tg.label, pal);
    });

    ctx.save();
    ctx.fillStyle = accent;
    ctx.strokeStyle = pal.pillBg;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx - 48, cy + 8, 27, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(cx - 12, cy - 16, 35, Math.PI, Math.PI * 1.9);
    ctx.arc(cx + 38, cy - 4, 29, Math.PI * 1.2, Math.PI * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawLabel("CLOUD · BIG DATA", cx, cy + 9, pal.hubText, 11);
    drawCaption("NUBE GLOBAL Y REDES 4G LTE", w, h, accent, pal);
  }

  function drawVrIot(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.3;
    const cy = h * 0.44 + my * 0.25;
    const labels = ["Sensores IoT", "Smart Home", "Wearables", "VR / AR", "HTTPS", "E-Commerce"];
    const rx = Math.min(w * 0.31, 142);
    const ry = Math.min(h * 0.26, 82);

    const pts = labels.map((lbl, i) => {
      const a = t * 0.26 + (i * Math.PI * 2) / labels.length;
      return { lbl, col: pal.swatches[i % pal.swatches.length], x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = pal.connector;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    drawHub(cx, cy, 27, accent, "IoT", pal, 13);
    pts.forEach((p) => drawNode(p.x, p.y, 8, p.col, p.lbl, pal));
    drawCaption("OBJETOS CONECTADOS Y ECONOMÍA DIGITAL", w, h, accent, pal);
  }

  function drawAiAlgo(w, h, t, accent, pal, mx, my) {
    const layers = [3, 5, 5, 3];
    const xs = [w * 0.18, w * 0.4, w * 0.62, w * 0.82];
    const layerCols = [pal.swatches[0], accent, pal.swatches[1], pal.swatches[4]];

    const nodesByLayer = layers.map((count, li) => {
      const arr = [];
      for (let i = 0; i < count; i++) {
        const y = h * 0.18 + ((h * 0.56) / Math.max(1, count - 1)) * i;
        arr.push({ x: xs[li] + mx * (li - 1.5) * 0.16, y: y + my * 0.18 });
      }
      return arr;
    });

    for (let l = 0; l < nodesByLayer.length - 1; l++) {
      nodesByLayer[l].forEach((a, ia) => {
        nodesByLayer[l + 1].forEach((b, ib) => {
          const pulse = 0.16 + 0.25 * Math.abs(Math.sin(t * 2 + ia + ib + l));
          ctx.strokeStyle = hexToRgba(layerCols[l], pulse);
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        });
      });
    }

    nodesByLayer.forEach((layer, l) => {
      layer.forEach((n, i) => {
        const active = Math.sin(t * 2.6 - l * 0.9 + i) > 0.35;
        drawNode(n.x, n.y, active ? 10 : 7.5, layerCols[l], null, pal);
      });
    });

    drawCaption("DEEP LEARNING · TRANSFORMERS · REDES 5G", w, h, accent, pal);
  }

  function drawHyperdigital(w, h, t, accent, pal, mx, my) {
    const cols = 3, rows = 2;
    const pad = 11;
    const gridW = w * 0.82;
    const gridH = h * 0.62;
    const startX = (w - gridW) / 2 + mx * 0.2;
    const startY = (h - gridH) / 2 - 14 + my * 0.18;
    const cw = (gridW - pad * (cols - 1)) / cols;
    const ch = (gridH - pad * (rows - 1)) / rows;
    const roles = ["Aula Virtual", "Teletrabajo", "Telemedicina", "Nube Docs", "E-Commerce", "Campus Web"];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = startX + c * (cw + pad);
        const y = startY + r * (ch + pad);
        const speaking = Math.floor(t * 1.15) % 6 === idx;
        const cardCol = pal.swatches[idx % pal.swatches.length];

        ctx.fillStyle = speaking ? pal.cardActiveBg : pal.cardBg;
        ctx.strokeStyle = speaking ? cardCol : pal.cardMutedBorder;
        ctx.lineWidth = speaking ? 2.4 : 1.3;
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = hexToRgba(cardCol, speaking ? 0.22 : 0.12);
        ctx.strokeStyle = cardCol;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x + cw / 2, y + ch / 2 - 10, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (speaking) {
          for (let b = -2; b <= 2; b++) {
            const bh = 6 + Math.abs(Math.sin(t * 9 + b)) * 11;
            ctx.fillStyle = cardCol;
            ctx.fillRect(x + cw / 2 + b * 5.2 - 1.5, y + ch / 2 - 10 - bh / 2, 3, bh);
          }
        } else {
          ctx.fillStyle = cardCol;
          ctx.beginPath();
          ctx.arc(x + cw / 2, y + ch / 2 - 10, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        drawLabel(roles[idx], x + cw / 2, y + ch - 14, pal.pillText, 10.6);
      }
    }
    drawCaption("CONECTIVIDAD COMO INFRAESTRUCTURA VITAL", w, h, accent, pal);
  }

  function drawGenAi(w, h, t, accent, pal, mx, my) {
    const cy = h * 0.45 + my * 0.22;
    const waveCols = [pal.swatches[0], pal.swatches[1], pal.swatches[2]];

    waveCols.forEach((col, i) => {
      ctx.strokeStyle = hexToRgba(col, 0.48);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 24; x <= w - 24; x += 6) {
        const norm = (x - 24) / (w - 48);
        const env = Math.sin(norm * Math.PI);
        const y = cy + Math.sin(norm * 8.5 + t * (1.7 + i * 0.5) + i * 1.4) * 42 * env;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    const tokens = ["Texto / LLM", "Código", "Imagen", "Audio", "Razonar"];
    tokens.forEach((tk, i) => {
      const x = w * (0.14 + i * 0.18) + mx * 0.18;
      const y = cy + Math.sin(t * 2 + i * 1.15) * 48;
      drawPill(tk, x, y, pal.swatches[i % pal.swatches.length], pal, 11);
    });

    drawCaption("INTELIGENCIA ARTIFICIAL GENERATIVA Y CO-CREACIÓN", w, h, accent, pal);
  }

  function drawFuture(w, h, t, accent, pal, mx, my) {
    const cx = w * 0.5 + mx * 0.3;
    const cy = h * 0.45 + my * 0.22;

    for (let r = 1; r <= 4; r++) {
      ctx.strokeStyle = r % 2 === 0 ? pal.orbitMuted : hexToRgba(accent, 0.36);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 35, r * 15, t * 0.2 + r * 0.6, 0, Math.PI * 2);
      ctx.stroke();
    }

    const labels = ["Agentes IA", "Satelital", "HTTP/3", "Cuántica", "Espacial", "Ética"];
    const rx = Math.min(w * 0.31, 145);
    const ry = Math.min(h * 0.26, 82);

    const pts = labels.map((lbl, i) => {
      const a = t * 0.34 + (i * Math.PI * 2) / labels.length;
      return { lbl, col: pal.swatches[i % pal.swatches.length], x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = pal.connector;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    drawHub(cx, cy, 26, accent, "HOY", pal, 11.5);
    pts.forEach((p) => drawNode(p.x, p.y, 8, p.col, p.lbl, pal));
    drawCaption("SOCIEDAD DIGITAL INTELIGENTE Y SOSTENIBLE", w, h, accent, pal);
  }

  return { init, setEvent, setTheme };
})();
