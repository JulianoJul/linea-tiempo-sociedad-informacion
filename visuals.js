/**
 * Escenas multimedia interactivas por período (HTML5 Canvas 2D)
 * Diseñadas con alto contraste: fondo oscuro limpio, iluminación ambiental sutil
 * y etiquetas sobre cápsulas oscuras para máxima legibilidad en todos los hitos.
 */

window.MilestoneVisuals = (() => {
  let canvas = null;
  let ctx = null;
  let currentEvent = null;
  let mouse = { x: 0.5, y: 0.5 };
  const startTime = performance.now();

  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width));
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

  function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  }

  function drawGridBg(w, h, color, t) {
    // Base oscura profunda para garantizar contraste alto con figuras y textos
    ctx.fillStyle = "#060b16";
    ctx.fillRect(0, 0, w, h);

    // Luz ambiental muy sutil (no lava las figuras ni las etiquetas)
    const gx = w * (0.5 + (mouse.x - 0.5) * 0.18);
    const gy = h * (0.48 + (mouse.y - 0.5) * 0.18);
    const grad = ctx.createRadialGradient(gx, gy, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
    grad.addColorStop(0, hexToRgba(color, 0.09));
    grad.addColorStop(0.55, hexToRgba(color, 0.03));
    grad.addColorStop(1, "rgba(4, 7, 15, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Retícula geométrica discreta
    ctx.strokeStyle = "rgba(148, 163, 184, 0.065)";
    ctx.lineWidth = 1;
    const step = 32;
    const shift = (t * 6) % step;
    for (let x = -step; x < w + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + shift * 0.25, 0);
      ctx.lineTo(x + shift * 0.25, h);
      ctx.stroke();
    }
    for (let y = -step; y < h + step; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  function drawLabel(text, x, y, color = "#f8fafc", align = "center", size = 11) {
    ctx.font = `600 ${size}px "JetBrains Mono", monospace`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function drawPill(text, x, y, borderColor = "rgba(226, 232, 240, 0.3)", textColor = "#f8fafc", size = 10) {
    ctx.font = `600 ${size}px "JetBrains Mono", monospace`;
    const metrics = ctx.measureText(text);
    const padX = 9;
    const bw = Math.ceil(metrics.width + padX * 2);
    const bh = size + 10;

    ctx.save();
    ctx.fillStyle = "rgba(6, 11, 22, 0.92)";
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawLabel(text, x, y + 0.5, textColor, "center", size);
  }

  function drawCaption(text, w, h, accent) {
    drawPill(text, w * 0.5, h - 19, hexToRgba(accent, 0.55), "#f1f5f9", 9.5);
  }

  function drawNode(x, y, r, color, label, innerFill = "#091124") {
    ctx.save();
    ctx.shadowColor = hexToRgba(color, 0.55);
    ctx.shadowBlur = 10;
    ctx.fillStyle = innerFill;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Punto interno de alto contraste para nodos pequeños
    if (r <= 11) {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(x, y, Math.max(2, r * 0.32), 0, Math.PI * 2);
      ctx.fill();
    }

    if (label) {
      drawPill(label, x, y + r + 16, hexToRgba(color, 0.6), "#f8fafc", 9.5);
    }
  }

  function render(t) {
    if (!canvas || !ctx || !currentEvent) return;
    resize();
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const accent = currentEvent.accent || "#38bdf8";

    drawGridBg(w, h, accent, t);
    const mx = (mouse.x - 0.5) * 20;
    const my = (mouse.y - 0.5) * 14;

    switch (currentEvent.visualType) {
      case "knowledge": drawKnowledge(w, h, t, accent, mx, my); break;
      case "social": drawSocial(w, h, t, accent, mx, my); break;
      case "mobile": drawMobile(w, h, t, accent, mx, my); break;
      case "cloud": drawCloud(w, h, t, accent, mx, my); break;
      case "vr_iot": drawVrIot(w, h, t, accent, mx, my); break;
      case "ai_algo": drawAiAlgo(w, h, t, accent, mx, my); break;
      case "hyperdigital": drawHyperdigital(w, h, t, accent, mx, my); break;
      case "genai": drawGenAi(w, h, t, accent, mx, my); break;
      case "future":
      default: drawFuture(w, h, t, accent, mx, my); break;
    }
  }

  function drawKnowledge(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.35;
    const cy = h * 0.45 + my * 0.3;

    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = i === 2 ? "rgba(226, 232, 240, 0.22)" : hexToRgba(accent, 0.32);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 44 * i, 21 * i, t * 0.18 * (i % 2 ? 1 : -1), 0, Math.PI * 2);
      ctx.stroke();
    }

    const tags = ["Banda Ancha", "Wikipedia 2001", "HTTP / HTML", "Wi-Fi", "Google", "VoIP"];
    const rx = Math.min(w * 0.31, 145);
    const ry = Math.min(h * 0.27, 84);
    const pts = tags.map((tag, i) => {
      const ang = t * 0.32 + (i * Math.PI * 2) / tags.length;
      return { tag, x: cx + Math.cos(ang) * rx, y: cy + Math.sin(ang) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    drawNode(cx, cy, 32, accent, null, "#0b162c");
    drawLabel("WWW", cx, cy + 1, "#ffffff", "center", 14);

    pts.forEach((p, i) => {
      const border = i % 2 === 0 ? accent : "#93c5fd";
      drawPill(p.tag, p.x, p.y, border, "#ffffff", 10);
    });

    drawCaption("CONOCIMIENTO ABIERTO · BANDA ANCHA · WEB", w, h, accent);
  }

  function drawSocial(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.3;
    const cy = h * 0.46 + my * 0.3;
    const count = 12;
    const maxR = Math.min(w * 0.33, h * 0.32, 118);
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + t * 0.15;
      const rad = i % 2 === 0 ? maxR : maxR * 0.58;
      pts.push({ x: cx + Math.cos(a) * rad * 1.18, y: cy + Math.sin(a) * rad * 0.85 });
    }

    ctx.strokeStyle = "rgba(165, 180, 252, 0.28)";
    ctx.lineWidth = 1.25;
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
      const pulse = 6 + Math.sin(t * 2.8 + i) * 1.5;
      const col = i % 3 === 0 ? "#f472b6" : (i % 3 === 1 ? "#38bdf8" : accent);
      drawNode(p.x, p.y, pulse, col);
    });

    drawNode(cx, cy, 29, "#f8fafc", null, "#101833");
    drawLabel("WEB 2.0", cx, cy + 1, "#ffffff", "center", 10.5);
    drawCaption("REDES SOCIALES · VIDEO · PROSUMIDORES", w, h, accent);
  }

  function drawMobile(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.35;
    const cy = h * 0.45 + my * 0.28;

    for (let i = 1; i <= 4; i++) {
      const r = ((t * 44 + i * 38) % 155) + 46;
      const alpha = Math.max(0, 1 - r / 200) * 0.5;
      ctx.strokeStyle = i % 2 === 0 ? `rgba(226, 232, 240, ${alpha * 0.7})` : hexToRgba(accent, alpha);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const pw = 108, ph = 186;
    ctx.save();
    ctx.fillStyle = "#0d1629";
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2.2;
    ctx.shadowColor = hexToRgba(accent, 0.45);
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, 18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Pantalla oscura de alto contraste
    ctx.fillStyle = "#040812";
    ctx.strokeStyle = hexToRgba(accent, 0.6);
    ctx.lineWidth = 1;
    ctx.fillRect(cx - pw / 2 + 9, cy - ph / 2 + 20, pw - 18, ph - 42);
    ctx.strokeRect(cx - pw / 2 + 9, cy - ph / 2 + 20, pw - 18, ph - 42);

    const colors = ["#38bdf8", "#a78bfa", "#2dd4bf", "#f472b6", "#facc15", "#34d399"];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const ax = cx - 32 + col * 24;
        const ay = cy - 58 + row * 28;
        const active = Math.floor(t * 2.4) % 12 === row * 3 + col;
        ctx.fillStyle = colors[(row * 3 + col) % colors.length];
        ctx.globalAlpha = active ? 1 : 0.72;
        ctx.beginPath();
        ctx.roundRect(ax, ay, 16, 16, 4);
        ctx.fill();
        if (active) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    drawCaption("SMARTPHONES · APPS · CONECTIVIDAD UBICUA", w, h, accent);
  }

  function drawCloud(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.25;
    const cy = h * 0.33 + my * 0.2;

    const targets = [
      { x: w * 0.17, y: h * 0.74, label: "Data Center", col: "#38bdf8" },
      { x: w * 0.39, y: h * 0.78, label: "4G LTE", col: "#a78bfa" },
      { x: w * 0.61, y: h * 0.78, label: "SaaS Apps", col: "#34d399" },
      { x: w * 0.83, y: h * 0.74, label: "Analítica", col: "#facc15" }
    ];

    targets.forEach((tg, i) => {
      ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy + 32);
      ctx.lineTo(tg.x, tg.y - 12);
      ctx.stroke();
      ctx.setLineDash([]);

      const p = (t * 0.65 + i * 0.25) % 1;
      const px = cx + (tg.x - cx) * p;
      const py = cy + 32 + (tg.y - 12 - (cy + 32)) * p;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();

      drawNode(tg.x, tg.y - 12, 9, tg.col, tg.label);
    });

    // Nube sólida oscura con borde brillante de alto contraste
    ctx.save();
    ctx.fillStyle = "#0b1529";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = hexToRgba(accent, 0.45);
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(cx - 48, cy + 8, 28, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(cx - 12, cy - 16, 36, Math.PI, Math.PI * 1.9);
    ctx.arc(cx + 38, cy - 4, 30, Math.PI * 1.2, Math.PI * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawLabel("CLOUD · BIG DATA", cx, cy + 10, "#ffffff", "center", 11);
    drawCaption("ALMACENAMIENTO GLOBAL Y TRANSFERENCIA 4G", w, h, accent);
  }

  function drawVrIot(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.35;
    const cy = h * 0.44 + my * 0.28;
    const nodes = [
      { lbl: "Sensores IoT", col: "#38bdf8" },
      { lbl: "Smart Home", col: "#c084fc" },
      { lbl: "Wearables", col: "#34d399" },
      { lbl: "VR / AR", col: "#f472b6" },
      { lbl: "HTTPS", col: "#facc15" },
      { lbl: "E-Commerce", col: "#60a5fa" }
    ];
    const rx = Math.min(w * 0.31, 145);
    const ry = Math.min(h * 0.26, 84);

    const pts = nodes.map((item, i) => {
      const a = t * 0.28 + (i * Math.PI * 2) / nodes.length;
      return { ...item, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = "rgba(203, 213, 225, 0.32)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    drawNode(cx, cy, 27, "#f8fafc", null, "#180f2c");
    drawLabel("IoT", cx, cy + 1, "#ffffff", "center", 13);

    pts.forEach((p) => drawNode(p.x, p.y, 8, p.col, p.lbl));
    drawCaption("OBJETOS CONECTADOS Y ECONOMÍA DIGITAL", w, h, accent);
  }

  function drawAiAlgo(w, h, t, accent, mx, my) {
    const layers = [3, 5, 5, 3];
    const xs = [w * 0.18, w * 0.4, w * 0.62, w * 0.82];
    const layerColors = ["#38bdf8", accent, "#c084fc", "#facc15"];

    const nodesByLayer = layers.map((count, li) => {
      const arr = [];
      for (let i = 0; i < count; i++) {
        const y = h * 0.18 + ((h * 0.56) / Math.max(1, count - 1)) * i;
        arr.push({ x: xs[li] + mx * (li - 1.5) * 0.18, y: y + my * 0.2 });
      }
      return arr;
    });

    for (let l = 0; l < nodesByLayer.length - 1; l++) {
      nodesByLayer[l].forEach((a, ia) => {
        nodesByLayer[l + 1].forEach((b, ib) => {
          const pulse = 0.16 + 0.24 * Math.abs(Math.sin(t * 2 + ia + ib + l));
          ctx.strokeStyle = `rgba(226, 232, 240, ${pulse})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        });
      });
    }

    nodesByLayer.forEach((layer, l) => {
      layer.forEach((n, i) => {
        const active = Math.sin(t * 2.8 - l * 0.9 + i) > 0.35;
        drawNode(n.x, n.y, active ? 10 : 8, active ? "#ffffff" : layerColors[l]);
      });
    });

    drawCaption("DEEP LEARNING · TRANSFORMERS (2017) · REDES 5G", w, h, accent);
  }

  function drawHyperdigital(w, h, t, accent, mx, my) {
    const cols = 3, rows = 2;
    const pad = 12;
    const gridW = w * 0.82;
    const gridH = h * 0.62;
    const startX = (w - gridW) / 2 + mx * 0.25;
    const startY = (h - gridH) / 2 - 14 + my * 0.22;
    const cw = (gridW - pad * (cols - 1)) / cols;
    const ch = (gridH - pad * (rows - 1)) / rows;
    const roles = ["Aula Virtual", "Teletrabajo", "Telemedicina", "Nube Docs", "E-Commerce", "Campus Web"];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = startX + c * (cw + pad);
        const y = startY + r * (ch + pad);
        const speaking = Math.floor(t * 1.2) % 6 === idx;

        ctx.fillStyle = speaking ? "#162038" : "#0b1324";
        ctx.strokeStyle = speaking ? accent : "rgba(148, 163, 184, 0.42)";
        ctx.lineWidth = speaking ? 2.4 : 1.3;
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = speaking ? hexToRgba(accent, 0.28) : "rgba(56, 189, 248, 0.14)";
        ctx.strokeStyle = speaking ? accent : "rgba(148, 163, 184, 0.4)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x + cw / 2, y + ch / 2 - 10, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (speaking) {
          for (let b = -2; b <= 2; b++) {
            const bh = 6 + Math.abs(Math.sin(t * 10 + b)) * 12;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(x + cw / 2 + b * 5.5 - 1.5, y + ch / 2 - 10 - bh / 2, 3, bh);
          }
        } else {
          ctx.fillStyle = "#cbd5e1";
          ctx.beginPath();
          ctx.arc(x + cw / 2, y + ch / 2 - 13, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        drawLabel(roles[idx], x + cw / 2, y + ch - 13, "#f8fafc", "center", 9.5);
      }
    }
    drawCaption("CONECTIVIDAD COMO INFRAESTRUCTURA VITAL (2020–2021)", w, h, accent);
  }

  function drawGenAi(w, h, t, accent, mx, my) {
    const cy = h * 0.45 + my * 0.25;
    const waveColors = [hexToRgba(accent, 0.35), "rgba(56, 189, 248, 0.35)", "rgba(167, 139, 250, 0.32)"];

    waveColors.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 24; x <= w - 24; x += 6) {
        const norm = (x - 24) / (w - 48);
        const env = Math.sin(norm * Math.PI);
        const y = cy + Math.sin(norm * 9 + t * (1.8 + i * 0.55) + i * 1.4) * 44 * env;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    const tokens = [
      { lbl: "Texto / LLM", col: "#34d399" },
      { lbl: "Código", col: "#38bdf8" },
      { lbl: "Imagen", col: "#f472b6" },
      { lbl: "Audio", col: "#facc15" },
      { lbl: "Razonar", col: "#a78bfa" }
    ];
    tokens.forEach((tk, i) => {
      const x = w * (0.14 + i * 0.18) + mx * 0.2;
      const y = cy + Math.sin(t * 2 + i * 1.15) * 52;
      drawPill(tk.lbl, x, y, tk.col, "#ffffff", 9.5);
    });

    drawCaption("INTELIGENCIA ARTIFICIAL GENERATIVA Y CO-CREACIÓN", w, h, accent);
  }

  function drawFuture(w, h, t, accent, mx, my) {
    const cx = w * 0.5 + mx * 0.35;
    const cy = h * 0.45 + my * 0.25;

    // Órbitas con contraste limpio (azules/plateadas y dorado sutil, sin saturar el fondo)
    for (let r = 1; r <= 4; r++) {
      ctx.strokeStyle = r % 2 === 0 ? "rgba(148, 163, 184, 0.24)" : hexToRgba(accent, 0.32);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 36, r * 16, t * 0.22 + r * 0.6, 0, Math.PI * 2);
      ctx.stroke();
    }

    const items = [
      { lbl: "Agentes IA", col: "#facc15" },
      { lbl: "Satelital", col: "#38bdf8" },
      { lbl: "HTTP/3", col: "#34d399" },
      { lbl: "Cuántica", col: "#c084fc" },
      { lbl: "Espacial", col: "#fb923c" },
      { lbl: "Ética Digital", col: "#f472b6" }
    ];
    const rx = Math.min(w * 0.31, 150);
    const ry = Math.min(h * 0.26, 84);

    const pts = items.map((item, i) => {
      const a = t * 0.36 + (i * Math.PI * 2) / items.length;
      return { ...item, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    });

    pts.forEach((p) => {
      ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    // Núcleo central oscuro con borde dorado/blanco nítido
    drawNode(cx, cy, 26, accent, null, "#0a1020");
    drawLabel("HOY", cx, cy + 1, "#ffffff", "center", 12);

    pts.forEach((p) => drawNode(p.x, p.y, 8, p.col, p.lbl));
    drawCaption("SOCIEDAD DIGITAL INTELIGENTE Y SOSTENIBLE", w, h, accent);
  }

  return { init, setEvent };
})();
