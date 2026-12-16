/**
 * Responzivna HTML landing stranica — bedž + lagani konfeti (bez video timelinea).
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const SVGNS = "http://www.w3.org/2000/svg";
  const CX = 521;
  const CY = 549;

  const frame = $("#landing-frame");
  const canvas = $("#landing-confetti");
  if (!frame) return;

  const svgEl = (tag, attrs, parent) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent.appendChild(el);
    return el;
  };

  const polar = (r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };

  const measureCtx = document.createElement("canvas").getContext("2d");
  const measure = (text, font) => {
    measureCtx.font = font;
    measureCtx.textAlign = "center";
    return measureCtx.measureText(text);
  };

  /* --- Badge --- */
  const arcsG = $("#arcs");
  const ringG = $("#ringText");
  const num = $("#num");
  const god = $("#god");
  const glare = $("#glare");
  const pulseGlow = $("#pulseGlow");
  const pulseGroup = $("#badgePulse");
  const badgeWrap = $(".landing-badge-wrap");

  const arcPath = (r, a0, a1) => {
    const [x0, y0] = polar(r, a0);
    const [x1, y1] = polar(r, a1);
    return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
  };

  [[110, 220], [-122, -58], [-39, 70]].forEach(([a, b]) => {
    svgEl("path", { d: arcPath(321, a, b), fill: "none", stroke: "#fff", "stroke-width": "7", "stroke-linecap": "round" }, arcsG);
  });

  const RING = [
    ["I", 144.5], ["S", 151], ["K", 159.75], ["U", 168.75], ["S", 177.75], ["T", 185.5], ["V", 193.75], ["A", 202.75],
    ["P", 233], ["O", 241.25], ["V", 249.75], ["J", 256.5], ["E", 264.5], ["R", 272.5], ["E", 280.75], ["N", 289.25], ["J", 296.75], ["A", 304.5],
    ["P", 328.75], ["O", 336.5], ["S", 344], ["V", 351], ["E", 358.75], ["Ć", 366.25], ["E", 374.25], ["N", 381.75], ["O", 390.25], ["S", 397.75], ["T", 404.75], ["I", 410.25],
  ];
  RING.forEach(([ch, deg]) => {
    const g = svgEl("g", { transform: `rotate(${deg + 90} ${CX} ${CY})` }, ringG);
    svgEl("text", { x: CX, y: CY - 368, "text-anchor": "middle" }, g).textContent = ch;
  });

  [-142, -43.5].forEach((deg) => {
    const [x, y] = polar(398, deg);
    svgEl("circle", { cx: x, cy: y, r: 7.5, fill: "#fff" }, $("#dots"));
  });

  function fitBadgeText(displayNum) {
    const fit = (textEl, wrap, str, weight, x0, x1, y0, y1) => {
      const m = measure(str, `${weight} 100px Montserrat`);
      const asc = m.actualBoundingBoxAscent;
      const desc = Math.max(0, m.actualBoundingBoxDescent);
      const size = (100 * (y1 - y0)) / (asc + desc);
      const k = size / 100;
      const inkW = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) * k;
      const inkCenter = ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * k;
      const sx = (x1 - x0) / inkW;
      const ox = (x0 + x1) / 2 - inkCenter * sx;
      textEl.setAttribute("font-size", size.toFixed(2));
      wrap.setAttribute("transform", `translate(${ox.toFixed(2)} ${(y1 - desc * k).toFixed(2)}) scale(${sx.toFixed(4)} 1)`);
    };
    fit(num, $("#numFit"), String(displayNum), 700, 306, 755, 340, 650);
    fit(god, $("#godFit"), "GODINA", 600, 351, 693, 705, 768);
    const mh = measure("H", "400 100px Montserrat");
    ringG.setAttribute("font-size", ((56 / mh.actualBoundingBoxAscent) * 100).toFixed(2));
  }

  let displayNum = 0;
  fitBadgeText(0);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const start = performance.now();
    const duration = 1600;
    const tickCount = (now) => {
      const t = Math.min(1, (now - start) / duration);
      displayNum = Math.round((1 - (1 - t) ** 3) * 20);
      num.textContent = String(displayNum);
      fitBadgeText(displayNum);
      if (t < 1) requestAnimationFrame(tickCount);
    };
    requestAnimationFrame(tickCount);
  } else {
    displayNum = 20;
    num.textContent = "20";
    fitBadgeText(20);
  }

  document.fonts?.ready?.then(() => fitBadgeText(displayNum || 20));

  const pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
  let glareO = 0.35;
  badgeWrap?.addEventListener("pointermove", (e) => {
    const r = badgeWrap.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    pointer.inside = true;
  });
  badgeWrap?.addEventListener("pointerleave", () => {
    pointer.inside = false;
    pointer.tx = 0;
    pointer.ty = 0;
  });

  const PULSE_PERIOD = 1.75;
  const loopStart = performance.now();

  /* --- Lagani konfeti (canvas u okviru stranice) --- */
  const ctx = canvas?.getContext("2d");
  const colors = ["#1fbba6", "#0a8f8b", "#ffffff", "#7fe0d0"];
  const flakes = canvas ? Array.from({ length: 18 }, () => ({
    x: Math.random(),
    y: Math.random(),
    s: 3 + Math.random() * 5,
    vy: 0.00008 + Math.random() * 0.00012,
    vx: (Math.random() - 0.5) * 0.00004,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.002,
    c: colors[(Math.random() * colors.length) | 0],
  })) : [];

  function sizeCanvas() {
    if (!canvas || !ctx) return { w: 0, h: 0 };
    const r = frame.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(r.width * dpr));
    canvas.height = Math.max(1, Math.floor(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: r.width, h: r.height };
  }

  let { w: CW, h: CH } = sizeCanvas();
  new ResizeObserver(() => {
    ({ w: CW, h: CH } = sizeCanvas());
  }).observe(frame);

  function drawConfetti(dt) {
    if (!ctx) return;
    ctx.clearRect(0, 0, CW, CH);
    for (const p of flakes) {
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      if (p.y > 1.05) {
        p.y = -0.05;
        p.x = Math.random();
      }
      const x = p.x * CW;
      const y = p.y * CH;
      p.rot += p.vr * dt;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
  }

  let last = performance.now();
  function frameLoop(now) {
    const dt = Math.min(50, now - last);
    last = now;
    const loopTime = (now - loopStart) / 1000;

    if (!reduced) {
      const p = 0.5 - 0.5 * Math.cos((loopTime / PULSE_PERIOD) * Math.PI * 2);
      const s = 1 + 0.028 * p;
      pulseGroup?.setAttribute("transform", `translate(${CX} ${CY}) scale(${s.toFixed(4)}) translate(${-CX} ${-CY})`);
      pulseGlow?.setAttribute("r", (489 + 34 * p).toFixed(1));
      pulseGlow?.setAttribute("opacity", (0.16 + 0.38 * p).toFixed(3));

      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;
      glare?.setAttribute("cx", (CX + pointer.x * 489 * 0.55).toFixed(1));
      glare?.setAttribute("cy", (CY + pointer.y * 489 * 0.55).toFixed(1));
      glareO += ((pointer.inside ? 1 : 0.35) - glareO) * 0.08;
      glare?.setAttribute("opacity", glareO.toFixed(3));
    }

    if (!reduced && canvas) drawConfetti(dt);
    requestAnimationFrame(frameLoop);
  }
  requestAnimationFrame(frameLoop);
})();