(() => {
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const isPortrait =
    document.body.classList.contains("coming-soon-916") ||
    document.body.classList.contains("portrait") ||
    params.get("format") === "916";
  const W = isPortrait ? 1080 : 1920;
  const H = isPortrait ? 1920 : 1080;
  const LAYOUT = isPortrait
    ? {
        revealX: 540,
        revealY: 718,
        logoL: 287,
        logoT: 88,
        logoW: 505,
        logoH: 305,
        waveTextW: 1000,
        waveTextX: W / 2,
        waveBaseline: H - 1080 + 1009,
      }
    : {
        revealX: 944,
        revealY: 467,
        logoL: 70.5,
        logoT: 343.5,
        logoW: 532,
        logoH: 321,
        waveTextW: 920,
        waveTextX: 973.5,
        waveBaseline: 1009,
      };
  const CX = 521, CY = 549;
  const SVGNS = "http://www.w3.org/2000/svg";

  const stage = $("#stage");
  let stageScale = 1;
  function fitStage() {
    const inset = isPortrait && document.body.classList.contains("coming-soon-916") ? 12 : 0;
    const pad = document.body.classList.contains("coming-soon-916") ? 0.98 : innerWidth <= 640 ? 0.92 : 0.96;
    const availW = Math.max(1, innerWidth - inset * 2);
    const availH = Math.max(1, innerHeight - inset * 2);
    stageScale = Math.min(availW / W, availH / H) * pad;
    stage.style.transform = `translate(-50%, -50%) scale(${stageScale})`;
  }
  fitStage();
  addEventListener("resize", () => {
    fitStage();
    if (typeof fitWaveText === "function") fitWaveText();
  });

  const svgEl = (tag, attrs, parent) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  const polar = (r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };

  const measureCtx = document.createElement("canvas").getContext("2d");
  function measure(text, font) {
    measureCtx.font = font;
    measureCtx.textAlign = "center";
    return measureCtx.measureText(text);
  }

  /* ---------- Wave (rebuilt over the baked one so it can move) ---------- */
  const WAVE_SRC = [
    [-80, 1060], [0, 1023], [100, 986], [200, 955], [300, 929], [400, 908], [500, 891], [600, 878],
    [700, 868], [800, 861], [900, 857], [1000, 856], [1100, 858], [1200, 864], [1300, 872],
    [1400, 884], [1500, 899], [1600, 918], [1700, 941], [1800, 969], [1919, 1009], [2000, 1040],
  ];
  const WAVE_PTS = isPortrait
    ? WAVE_SRC.map(([x, y]) => [(x * W) / 1920, H - 1080 + y - 4])
    : WAVE_SRC.map(([x, y]) => [x, y - 4]);
  const wave = { p: 0, wobble: 0, breath: 0 };
  const wavePath = $("#wavePath");

  function drawWave(t) {
    const base = isPortrait ? H + 50 : 1130;
    const pts = WAVE_PTS.map(([x, y]) => {
      const wob = wave.wobble * Math.sin(x / 230 - t * 3.2) * 22;
      const br = -wave.breath * (0.5 + 0.5 * Math.sin(t * 1.4 + x / 420)) * 6;
      return [x, base + (y - base) * wave.p + wob + br];
    });
    const padB = isPortrait ? 2 : 60;
    let d = `M-100,${H + padB} L${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1].toFixed(1)}`;
    }
    d += ` L${W + 100},${H + padB} L-100,${H + padB} Z`;
    wavePath.setAttribute("d", d);
  }

  /* ---------- Logo pieces cut out of bedz.png ---------- */
  const LW = 1857, LH = 1121;
  const cols = [[30, 229], [229, 426], [426, 630]];
  const rows = [[15, 216], [216, 415], [415, 615]];
  const logo = $("#logo");
  const pct = (v, total) => ((v / total) * 100).toFixed(3) + "%";
  const insetOf = (x0, x1, y0, y1) =>
    `inset(${pct(y0, LH)} ${pct(LW - x1, LW)} ${pct(LH - y1, LH)} ${pct(x0, LW)})`;

  function makePiece(name, x0, x1, y0, y1, isTile) {
    const div = document.createElement("div");
    div.className = "piece" + (isTile ? " tile" : "");
    div.dataset.name = name;
    const img = document.createElement("img");
    img.src = "bedz.png";
    img.draggable = false;
    img.style.clipPath = insetOf(x0, x1, y0, y1);
    const origin = `${pct((x0 + x1) / 2, LW)} ${pct((y0 + y1) / 2, LH)}`;
    img.style.transformOrigin = origin;
    div.style.transformOrigin = origin;
    div.appendChild(img);
    logo.appendChild(div);
    div._box = { x0, x1, y0, y1 };
    return div;
  }

  const tiles = {};
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      tiles[`${r}${c}`] = makePiece(`t${r}${c}`, cols[c][0], cols[c][1], rows[r][0], rows[r][1], true);
  const brand = makePiece("brand", 660, 1857, 165, 420);
  const sub = makePiece("sub", 660, 1857, 425, 520);
  const line1 = makePiece("line1", 0, 1857, 800, 955);
  const line2 = makePiece("line2", 0, 1857, 955, 1121);
  const heartTile = tiles["00"];

  const wipes = [];
  function addWipe(tl, piece, at, duration, ease) {
    const b = piece._box, img = piece.firstChild, state = { p: 0, last: -1 };
    state.apply = () => {
      if (state.p === state.last) return;
      state.last = state.p;
      img.style.clipPath = insetOf(b.x0, b.x0 + (b.x1 - b.x0) * state.p, b.y0, b.y1);
    };
    tl.fromTo(state, { p: 0 }, { p: 1, duration, ease }, at);
    wipes.push(state);
  }

  /* ---------- Badge construction ---------- */
  const arcsG = $("#arcs");
  const arcPath = (r, a0, a1) => {
    const [x0, y0] = polar(r, a0), [x1, y1] = polar(r, a1);
    return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
  };
  const arcs = [[110, 220], [-122, -58], [-39, 70]].map(([a, b]) =>
    svgEl("path", { d: arcPath(321, a, b) }, arcsG)
  );

  const RING = [
    ["I", 144.5], ["S", 151], ["K", 159.75], ["U", 168.75], ["S", 177.75], ["T", 185.5], ["V", 193.75], ["A", 202.75],
    ["P", 233], ["O", 241.25], ["V", 249.75], ["J", 256.5], ["E", 264.5], ["R", 272.5], ["E", 280.75], ["N", 289.25], ["J", 296.75], ["A", 304.5],
    ["P", 328.75], ["O", 336.5], ["S", 344], ["V", 351], ["E", 358.75], ["Ć", 366.25], ["E", 374.25], ["N", 381.75], ["O", 390.25], ["S", 397.75], ["T", 404.75], ["I", 410.25],
  ];
  const ringG = $("#ringText");
  const ringLetters = RING.map(([ch, deg]) => {
    const g = svgEl("g", { transform: `rotate(${deg + 90} ${CX} ${CY})` }, ringG);
    const t = svgEl("text", { x: CX, y: CY - 368, "text-anchor": "middle" }, g);
    t.textContent = ch;
    return t;
  });

  const dotsG = $("#dots");
  const dots = [-142, -43.5].map((deg) => {
    const [x, y] = polar(398, deg);
    return svgEl("circle", { cx: x, cy: y, r: 7.5 }, dotsG);
  });

  const ripplesG = $("#ripples");
  const ripples = [0, 1, 2].map(() =>
    svgEl("circle", { cx: CX, cy: CY, r: 489, fill: "none", stroke: "#fff", "stroke-width": 3, opacity: 0 }, ripplesG)
  );

  const num = $("#num"), god = $("#god"), heart = $("#heart");

  function fitBadgeText() {
    const fit = (textEl, wrap, str, weight, x0, x1, y0, y1) => {
      const m = measure(str, `${weight} 100px Montserrat`);
      const asc = m.actualBoundingBoxAscent, desc = Math.max(0, m.actualBoundingBoxDescent);
      const size = (100 * (y1 - y0)) / (asc + desc);
      const k = size / 100;
      const inkW = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) * k;
      const inkCenter = ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * k;
      const sx = (x1 - x0) / inkW;
      const ox = (x0 + x1) / 2 - inkCenter * sx;
      textEl.setAttribute("font-size", size.toFixed(2));
      wrap.setAttribute("transform", `translate(${ox.toFixed(2)} ${(y1 - desc * k).toFixed(2)}) scale(${sx.toFixed(4)} 1)`);
    };
    fit(num, $("#numFit"), "20", 700, 306, 755, 340, 650);
    fit(god, $("#godFit"), "GODINA", 600, 351, 693, 705, 768);

    const mh = measure("H", "400 100px Montserrat");
    const ringSize = (56 / mh.actualBoundingBoxAscent) * 100;
    ringG.setAttribute("font-size", ringSize.toFixed(2));
  }

  /* ---------- Bottom line text ---------- */
  const WAVE_TEXT = "Uskoro nova web stranica";
  const waveText = $("#waveText");
  const waveChars = [...WAVE_TEXT].map((ch) => {
    const s = document.createElement("span");
    s.textContent = ch === " " ? "\u00a0" : ch;
    waveText.appendChild(s);
    return s;
  });
  function fitWaveText() {
    const narrow = document.body.classList.contains("coming-soon-916") || innerWidth <= 640;
    if (narrow) {
      waveText.style.whiteSpace = "normal";
      waveText.style.textAlign = "center";
      waveText.style.left = "50%";
      waveText.style.transform = "translateX(-50%)";
      const boxW = document.body.classList.contains("coming-soon-916")
        ? LAYOUT.waveTextW
        : Math.min(innerWidth * 0.92, LAYOUT.waveTextW);
      waveText.style.width = boxW + "px";
    } else {
      waveText.style.whiteSpace = "nowrap";
      waveText.style.textAlign = "";
      waveText.style.transform = "";
      waveText.style.width = "";
    }
    const m = measure(WAVE_TEXT, "400 100px Poppins");
    const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const size = (LAYOUT.waveTextW / inkW) * 100;
    const k = size / 100;
    const inkCenterOffset = ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * k;
    const baseline = LAYOUT.waveBaseline - m.actualBoundingBoxDescent * k;
    waveText.style.fontSize = size.toFixed(2) + "px";
    waveText.style.top = (baseline - 0.85 * size).toFixed(2) + "px";
    const w = waveText.getBoundingClientRect().width / stageScale;
    waveText.style.left = (LAYOUT.waveTextX - inkCenterOffset - w / 2).toFixed(2) + "px";
  }

  /* ---------- Birds ---------- */
  const birdsSvg = $("#birds");
  const birdY = isPortrait ? [120, 155, 98, 175] : [150, 185, 128, 205];
  const birds = [
    { y: birdY[0], s: 1.0, d: 0 }, { y: birdY[1], s: 0.8, d: 0.35 }, { y: birdY[2], s: 0.7, d: 0.7 }, { y: birdY[3], s: 0.65, d: 1.1 },
  ].map((b) => {
    const g = svgEl("g", { opacity: 0 }, birdsSvg);
    const inner = svgEl("g", {}, g);
    const wing = svgEl("path", {
      d: "M-18,0 Q-9,-9 0,0 Q9,-9 18,0",
      fill: "none", stroke: "#5f7783", "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round",
    }, inner);
    inner.setAttribute("transform", `scale(${b.s})`);
    return { g, wing, flap: 1.8 + b.d * 0.6, phase: b.d * 2.1, ...b };
  });
  function flapBirds(t) {
    for (const b of birds) {
      const s = 0.225 + 0.775 * Math.cos(t * Math.PI * 2 * b.flap + b.phase);
      b.wing.setAttribute("transform", `scale(1 ${s.toFixed(3)})`);
    }
  }

  /* ---------- Particles (ambient light + click bursts) ---------- */
  const fx = $("#fx").getContext("2d");
  const fxState = { ambient: 0 };
  const AMBIENT_Y = isPortrait ? H - 220 : 860;
  const motes = Array.from({ length: 46 }, () => newMote(true));
  function newMote(initial) {
    const nearBadge = Math.random() < 0.45;
    return {
      x: nearBadge ? LAYOUT.revealX + (Math.random() - 0.5) * 900 : Math.random() * W,
      y: initial ? Math.random() * AMBIENT_Y : AMBIENT_Y + Math.random() * 60,
      r: 1.5 + Math.random() * 5.5,
      vy: -(8 + Math.random() * 22),
      vx: (Math.random() - 0.5) * 8,
      a: 0.15 + Math.random() * 0.45,
      ph: Math.random() * Math.PI * 2,
      teal: Math.random() < 0.3,
    };
  }
  const bursts = [];
  const BURST_COLORS = ["#1fbba6", "#0a8f8b", "#e8202e", "#ffffff", "#7fe0d0"];
  function burst(x, y, count, spread, hearts) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = spread * (0.35 + Math.random() * 0.65);
      bursts.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - spread * 0.35,
        life: 0, max: 1.3 + Math.random() * 0.9,
        size: hearts && Math.random() < 0.6 ? 9 + Math.random() * 12 : 4 + Math.random() * 6,
        heart: hearts && Math.random() < 0.6,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 6,
        c: BURST_COLORS[(Math.random() * BURST_COLORS.length) | 0],
      });
    }
  }
  function heartShape(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.9, -s * 0.25, -s * 0.45, -s * 0.95, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.45, -s * 0.95, s * 0.9, -s * 0.25, 0, s * 0.35);
    ctx.fill();
  }
  /* ---------- Confetti falling from the top ---------- */
  // Every piece is a closed-form function of loop time, so the loop wraps seamlessly.
  const CONFETTI_COLORS = ["#1fbba6", "#1fbba6", "#0a8f8b", "#e8202e", "#ffffff", "#7fe0d0", "#ffd166"];
  const CONFETTI = { loop: 14, rate: 5, showerAt: 3.1, showerCount: 24 };
  const confetti = [];
  function mulberry32(a) {
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  (function buildConfetti() {
    const rnd = mulberry32(2026);
    const make = (spawn, yMin, yMax, fast) => {
      const r = rnd();
      const shape = r < 0.68 ? "rect" : r < 0.84 ? "dot" : "strip";
      confetti.push({
        shape, spawn,
        x: -40 + rnd() * (W + 80),
        y: yMin + rnd() * (yMax - yMin),
        vx: (rnd() - 0.5) * 40,
        term: fast ? 230 + rnd() * 120 : 160 + rnd() * 110,
        w: shape === "strip" ? 6 + rnd() * 2 : 14 + rnd() * 10,
        h: shape === "strip" ? 28 + rnd() * 16 : 8 + rnd() * 6,
        rot: rnd() * Math.PI * 2,
        vr: (rnd() - 0.5) * 7,
        flip: rnd() * Math.PI * 2,
        vf: 4 + rnd() * 8,
        sway: 14 + rnd() * 30,
        swf: 1 + rnd() * 2,
        ph: rnd() * Math.PI * 2,
        c: CONFETTI_COLORS[(rnd() * CONFETTI_COLORS.length) | 0],
      });
    };
    const n = CONFETTI.rate * CONFETTI.loop;
    for (let i = 0; i < n; i++) make(((i + rnd()) / n) * CONFETTI.loop, -60, -20, false);
    for (let i = 0; i < CONFETTI.showerCount; i++) make(CONFETTI.showerAt, -900, -20, true);
  })();

  function drawConfetti(loopTime) {
    const L = CONFETTI.loop;
    for (const p of confetti) {
      for (let k = 0; k >= -1; k--) {
        const age = loopTime - (p.spawn + k * L);
        if (age < 0) continue;
        const y = p.y + p.term * age;
        if (y > H + 50) continue;
        const x = p.x + p.vx * age + Math.sin(age * p.swf + p.ph) * p.sway;
        const f = Math.cos(p.flip + p.vf * age);
        fx.setTransform(1, 0, 0, 1, x, y);
        fx.rotate(p.rot + p.vr * age);
        fx.fillStyle = p.c;
        if (p.shape === "dot") {
          fx.scale(Math.max(0.15, Math.abs(f)), 1);
          fx.beginPath();
          fx.arc(0, 0, p.w * 0.38, 0, Math.PI * 2);
          fx.fill();
        } else {
          fx.scale(1, Math.max(0.08, Math.abs(f)));
          fx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          if (f < 0) {
            fx.fillStyle = "rgba(0,0,0,0.12)";
            fx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
        }
      }
    }
    fx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ---------- Gentle pulse of the badge ---------- */
  const PULSE_PERIOD = 1.75;
  const badgePulse = $("#badgePulse"), pulseGlow = $("#pulseGlow");
  function pulseBadge(loopTime) {
    const p = 0.5 - 0.5 * Math.cos((loopTime / PULSE_PERIOD) * Math.PI * 2);
    const s = 1 + 0.028 * p;
    badgePulse.setAttribute("transform", `translate(${CX} ${CY}) scale(${s.toFixed(4)}) translate(${-CX} ${-CY})`);
    pulseGlow.setAttribute("r", (489 + 34 * p).toFixed(1));
    pulseGlow.setAttribute("opacity", (0.18 + 0.42 * p).toFixed(3));
  }

  function drawFx(t, dt, loopTime) {
    fx.clearRect(0, 0, W, H);
    if (fxState.ambient > 0.01) {
      for (const m of motes) {
        m.y += m.vy * dt;
        m.x += m.vx * dt + Math.sin(t * 0.8 + m.ph) * 0.15;
        if (m.y < -20) Object.assign(m, newMote(false));
        const tw = 0.6 + 0.4 * Math.sin(t * 2 + m.ph);
        const fade = Math.min(1, (AMBIENT_Y - m.y) / 120, (m.y + 20) / 140);
        const alpha = m.a * tw * fade * fxState.ambient;
        if (alpha <= 0) continue;
        const g = fx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.4);
        const col = m.teal ? "160,240,225" : "255,255,245";
        g.addColorStop(0, `rgba(${col},${alpha})`);
        g.addColorStop(1, `rgba(${col},0)`);
        fx.fillStyle = g;
        fx.beginPath();
        fx.arc(m.x, m.y, m.r * 2.4, 0, Math.PI * 2);
        fx.fill();
      }
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life += dt;
      if (b.life > b.max) { bursts.splice(i, 1); continue; }
      b.vy += 520 * dt;
      b.vx *= 0.985;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rot += b.vr * dt;
      fx.save();
      fx.globalAlpha = Math.max(0, 1 - b.life / b.max);
      fx.translate(b.x, b.y);
      fx.rotate(b.rot);
      fx.fillStyle = b.c;
      if (b.heart) heartShape(fx, b.size);
      else fx.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
      fx.restore();
    }
    drawConfetti(loopTime);
  }

  /* ---------- Interaction: parallax, tilt, glare ---------- */
  const REST = { x: LAYOUT.revealX, y: LAYOUT.revealY };
  const mouse = { x: REST.x, y: REST.y, tx: REST.x, ty: REST.y, inside: false };
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width) * W;
    mouse.ty = ((e.clientY - r.top) / r.height) * H;
    mouse.inside = true;
    showHint();
  });
  stage.addEventListener("pointerleave", () => {
    mouse.inside = false;
    mouse.tx = REST.x;
    mouse.ty = REST.y;
  });

  const bgWrap = $("#bgWrap"), logoWrap = $("#logoWrap"), badgeTilt = $("#badgeTilt");
  const glare = $("#glare");
  const glareState = { o: 0 };
  function applyParallax() {
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    const nx = (mouse.x - REST.x) / (W / 2), ny = (mouse.y - REST.y) / (H / 2);
    const bx0 = -nx * 10, by0 = -ny * 4;
    const bs = 1 + 2 * Math.max(Math.abs(bx0) / W, Math.abs(by0) / H);
    bgWrap.style.transform = `translate(${bx0.toFixed(2)}px, ${by0.toFixed(2)}px) scale(${bs.toFixed(4)})`;
    logoWrap.style.transform = `translate(${(nx * 6).toFixed(2)}px, ${(ny * 4).toFixed(2)}px)`;

    const bx = mouse.x - LAYOUT.revealX, by = mouse.y - LAYOUT.revealY;
    const rx = Math.max(-1, Math.min(1, by / 600)), ry = Math.max(-1, Math.min(1, bx / 800));
    badgeTilt.style.transform =
      `perspective(1400px) translate(${(nx * 12).toFixed(2)}px, ${(ny * 7).toFixed(2)}px) rotateX(${(-rx * 9).toFixed(2)}deg) rotateY(${(ry * 11).toFixed(2)}deg)`;

    const gx = CX + (bx / 281) * 489 * 0.7, gy = CY + (by / 281) * 489 * 0.7;
    glare.setAttribute("cx", gx.toFixed(1));
    glare.setAttribute("cy", gy.toFixed(1));
    glareState.o += ((mouse.inside ? 1 : 0.35) - glareState.o) * 0.05;
    glare.setAttribute("opacity", (glareState.o * fxState.ambient).toFixed(3));
  }

  const badgeClick = $("#badgeClick");
  const countProxy = { n: 0, extra: 0 };
  let clickBusy = false;
  badgeClick.addEventListener("click", (e) => {
    e.stopPropagation();
    burst(LAYOUT.revealX, LAYOUT.revealY, 18, 380, true);
    if (clickBusy) return;
    clickBusy = true;
    const ctl = gsap.timeline({ onComplete: () => (clickBusy = false) });
    ctl.to(badgeClick, { rotation: "+=360", duration: 1.1, ease: "back.inOut(1.4)" }, 0)
      .to(badgeClick, { scale: 1.08, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" }, 0)
      .fromTo(countProxy, { extra: 1 }, { extra: 0, duration: 1.2, ease: "power2.out" }, 0.1)
      .add(() => gsap.set(badgeClick, { rotation: 0 }));
    rippleOnce(0.1);
  });

  for (const k in tiles) {
    const img = tiles[k].querySelector("img");
    img.addEventListener("click", (e) => {
      e.stopPropagation();
      const b = tiles[k]._box;
      const sx = LAYOUT.logoL + ((b.x0 + b.x1) / 2 / LW) * LAYOUT.logoW;
      const sy = LAYOUT.logoT + ((b.y0 + b.y1) / 2 / LH) * LAYOUT.logoH;
      burst(sx, sy, k === "00" ? 34 : 14, k === "00" ? 380 : 240, k === "00");
      gsap.fromTo(tiles[k], { rotation: 0 }, { rotation: k === "00" ? 0 : 360, scale: 1, duration: 0.8, ease: "back.out(2)" });
      if (k === "00") beat(heartTile, gsap.timeline(), 0, 1.3);
    });
  }

  function rippleOnce(delay) {
    ripples.forEach((c, i) => {
      gsap.fromTo(c, { attr: { r: 489, "stroke-width": 4 }, opacity: 0.75 }, {
        attr: { r: 760, "stroke-width": 0.5 }, opacity: 0, duration: 1.8, ease: "power2.out", delay: delay + i * 0.22,
      });
    });
  }

  /* ---------- Hint ---------- */
  const hint = $("#hint");
  let hintTimer;
  const clean = params.has("clean");
  function showHint() {
    if (clean) return;
    hint.classList.add("show");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hint.classList.remove("show"), 2500);
  }

  /* ---------- Master timeline ---------- */
  function beat(target, tl, at, strength = 1) {
    tl.to(target, { scale: 1 + 0.16 * strength, duration: 0.14, ease: "power2.out" }, at)
      .to(target, { scale: 1, duration: 0.18, ease: "power2.in" }, at + 0.14)
      .to(target, { scale: 1 + 0.1 * strength, duration: 0.12, ease: "power2.out" }, at + 0.34)
      .to(target, { scale: 1, duration: 0.3, ease: "power2.inOut" }, at + 0.46);
    return tl;
  }

  function buildTimeline() {
    const tl = gsap.timeline({ repeat: -1, paused: true });
    const LOOP = 14;
    const bgImg = $("#bg img"), bg = $("#bg"), sun = $("#sun");

    // initial state (time 0)
    tl.set(wave, { p: 0, wobble: 0, breath: 0 }, 0)
      .set(fxState, { ambient: 0 }, 0)
      .set(countProxy, { n: 0 }, 0);

    // 1. wave rises
    tl.to(wave, { p: 1, duration: 1.3, ease: "back.out(1.25)" }, 0.05)
      .fromTo(wave, { wobble: 1 }, { wobble: 0, duration: 2.2, ease: "power2.out", immediateRender: false }, 0.05)
      .fromTo(waveChars, { opacity: 0, y: 26, rotation: 8 }, {
        opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.028,
      }, 0.75);

    // 2. background reveal from badge center
    const rc = `${LAYOUT.revealX}px ${LAYOUT.revealY}px`;
    tl.fromTo(bg, { clipPath: `circle(0px at ${rc})` }, {
      clipPath: `circle(2300px at ${rc})`, duration: 2.0, ease: "power2.inOut",
    }, 0.45)
      .fromTo(bgImg, { scale: 1.16, filter: "blur(6px) saturate(0.7)" }, {
        scale: 1, filter: "blur(0px) saturate(1)", duration: 2.6, ease: "power3.out",
      }, 0.45)
      .fromTo(sun, { opacity: 0 }, { opacity: 1, duration: 2.0, ease: "sine.inOut" }, 1.4);

    // 3. badge
    tl.fromTo("#badgeSpin", { scale: 0.001, rotation: -140, opacity: 0 }, {
      scale: 1, rotation: 0, opacity: 1, duration: 1.15, ease: "back.out(1.5)",
    }, 1.2);
    const outerLen = 2 * Math.PI * 473;
    tl.fromTo("#outerRing", { strokeDasharray: outerLen, strokeDashoffset: outerLen }, {
      strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut",
    }, 1.45);
    arcs.forEach((a, i) => {
      const len = a.getTotalLength();
      tl.fromTo(a, { strokeDasharray: len, strokeDashoffset: len }, {
        strokeDashoffset: 0, duration: 0.8, ease: "power2.out",
      }, 1.75 + i * 0.12);
    });
    tl.fromTo(ringLetters, { opacity: 0, scale: 0.2, y: -40 }, {
      opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.04,
    }, 1.8);
    tl.fromTo(dots, { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(3)", stagger: 0.5 }, 2.2);
    tl.fromTo(num, { opacity: 0, scale: 0.55 }, {
      opacity: 1, scale: 1, duration: 0.9, ease: "back.out(1.7)",
    }, 1.75)
      .to(countProxy, { n: 20, duration: 1.5, ease: "power3.out" }, 1.75)
      .fromTo(god, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 2.75);
    const heartLen = heart.getTotalLength();
    tl.fromTo(heart, { strokeDasharray: heartLen, strokeDashoffset: heartLen }, {
      strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut",
    }, 2.9);

    // 4. logo
    const tileOrder = ["11", "01", "12", "21", "10", "02", "22", "20"];
    tileOrder.forEach((k, i) => {
      tl.fromTo(tiles[k], { scale: 0, rotation: -60, opacity: 0 }, {
        scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: "back.out(2.2)",
      }, 1.55 + i * 0.08);
    });
    tl.fromTo(heartTile, { y: -260, scale: 0.4, opacity: 0, rotation: -25 }, {
      y: 0, scale: 1, opacity: 1, rotation: 0, duration: 0.85, ease: "bounce.out",
    }, 2.25);
    tl.fromTo(brand, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "power4.out" }, 2.3)
      .fromTo(sub, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 2.75)
      .fromTo(line1, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 3.0)
      .fromTo(line2, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 3.25);
    addWipe(tl, brand, 2.3, 0.9, "power3.inOut");
    addWipe(tl, line1, 3.0, 1.0, "power2.inOut");
    addWipe(tl, line2, 3.25, 0.9, "power2.inOut");

    // 5. idle life
    tl.to(fxState, { ambient: 1, duration: 1.5 }, 2.6)
      .to(wave, { breath: 1, duration: 1.5 }, 3.5);
    for (let t = 3.9; t < 11.3; t += 1.5) {
      beat(heart, tl, t, 1);
      beat(heartTile, tl, t + 0.1, 0.9);
    }
    tl.to("#badgeFloat", { y: -9, duration: 1.75, ease: "sine.inOut", yoyo: true, repeat: 3 }, 4.0);
    [4.2, 7.8].forEach((t) => {
      tl.fromTo("#shine", { attr: { x: -500 } }, { attr: { x: 1300 }, duration: 1.3, ease: "power2.inOut" }, t);
    });
    [3.6, 6.6, 9.6].forEach((t) => {
      ripples.forEach((c, i) => {
        tl.fromTo(c, { attr: { r: 489, "stroke-width": 4 }, opacity: 0.7 }, {
          attr: { r: 740, "stroke-width": 0.5 }, opacity: 0, duration: 2.0, ease: "power2.out", immediateRender: false,
        }, t + i * 0.25);
      });
    });
    tl.to(ringLetters, { scale: 1.25, duration: 0.18, stagger: 0.035, ease: "power2.out" }, 6.0)
      .to(ringLetters, { scale: 1, duration: 0.3, stagger: 0.035, ease: "power2.inOut" }, 6.18);
    const birdX0 = isPortrait ? 80 : 220, birdX1 = isPortrait ? 920 : 1500;
    birds.forEach((b) => {
      tl.fromTo(b.g, { x: birdX0 - b.d * 90, y: b.y + 40, opacity: 0 }, {
        x: birdX1 - b.d * 90, y: b.y - 60, duration: 6.5, ease: "none",
      }, 4.6 + b.d)
        .to(b.g, { opacity: 0.85, duration: 0.8 }, 4.6 + b.d)
        .to(b.g, { opacity: 0, duration: 0.8 }, 10.3 + b.d);
    });

    // 6. outro
    const OUT = 11.8;
    tl.to(fxState, { ambient: 0, duration: 0.8 }, OUT)
      .to("#badgeSpin", { scale: 0.001, rotation: 160, opacity: 0, duration: 0.8, ease: "back.in(1.6)" }, OUT)
      .to([line2, line1, sub, brand], { x: -80, opacity: 0, duration: 0.55, ease: "power3.in", stagger: 0.07 }, OUT)
      .to(tileOrder.concat("00").reverse().map((k) => tiles[k]), {
        scale: 0, rotation: 45, opacity: 0, duration: 0.45, ease: "back.in(2)", stagger: 0.04,
      }, OUT + 0.1)
      .to(waveChars, { opacity: 0, y: 20, duration: 0.35, stagger: { each: 0.015, from: "end" } }, OUT + 0.1)
      .to(sun, { opacity: 0, duration: 0.6 }, OUT + 0.3)
      .to(bg, { clipPath: `circle(0px at ${rc})`, duration: 1.0, ease: "power3.in" }, OUT + 0.5)
      .to(bgImg, { scale: 1.1, duration: 1.0, ease: "power2.in" }, OUT + 0.5)
      .to(wave, { breath: 0, duration: 0.3 }, OUT + 0.9)
      .to(wave, { p: 0, duration: 0.8, ease: "back.in(1.3)" }, OUT + 1.2)
      .set({}, {}, LOOP);

    return tl;
  }

  /* ---------- Start ---------- */
  let tl;
  const ref = $("#ref");
  let resumeAfterRef = false;

  addEventListener("keydown", (e) => {
    if (!tl) return;
    if (e.code === "Space") { e.preventDefault(); tl.paused(!tl.paused()); }
    else if (e.key === "r" || e.key === "R") tl.restart();
    else if (e.key === "f" || e.key === "F") {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } else if (e.key === "d" || e.key === "D") {
      const on = ref.classList.toggle("on");
      if (on) { resumeAfterRef = !tl.paused(); tl.pause(); tl.seek(5.6); }
      else if (resumeAfterRef) tl.play();
    }
  });

  Promise.all([
    document.fonts.load("700 100px Montserrat"),
    document.fonts.load("600 100px Montserrat"),
    document.fonts.load("400 100px Montserrat"),
    document.fonts.load("400 100px Poppins"),
    ...[...document.images].map((im) => (im.complete ? 0 : new Promise((r) => (im.onload = im.onerror = r)))),
  ]).then(() => {
    fitBadgeText();
    fitWaveText();
    gsap.set(["#badgeSpin", badgeClick], { svgOrigin: `${CX} ${CY}` });
    gsap.set(ringLetters, { svgOrigin: `${CX} ${CY - 396}` });
    dots.forEach((d) => gsap.set(d, { svgOrigin: `${d.getAttribute("cx")} ${d.getAttribute("cy")}` }));
    gsap.set(num, { svgOrigin: "0 -155" });
    gsap.set(god, { svgOrigin: "0 -31" });
    gsap.set(heart, { svgOrigin: "50 45" });
    tl = buildTimeline();
    window.tl = tl;

    function frame(t, dt) {
      drawWave(t);
      flapBirds(t);
      applyParallax();
      pulseBadge(tl.time());
      drawFx(t, dt, tl.time());
      wipes.forEach((w) => w.apply());
      const n = Math.round(countProxy.n);
      const shown = countProxy.extra > 0.001 ? Math.round(20 * (1 - countProxy.extra)) : n;
      if (num.textContent !== String(shown)) num.textContent = String(shown);
    }

    if (params.has("render")) {
      // Deterministic frame-by-frame mode used by render/record.js
      const fps = parseFloat(params.get("fps")) || 60;
      window.LOOP_SECONDS = tl.duration();
      window.renderFrame = (i) => {
        const t = i / fps;
        tl.time(t % tl.duration());
        frame(t, 1 / fps);
      };
      window.renderReady = true;
      return;
    }

    let last = performance.now();
    gsap.ticker.add(() => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      frame(now / 1000, dt);
    });

    const startAt = parseFloat(params.get("t"));
    if (!isNaN(startAt)) tl.seek(startAt);
    if (params.has("pause")) tl.pause();
    else tl.play();
    showHint();
  });
})();
