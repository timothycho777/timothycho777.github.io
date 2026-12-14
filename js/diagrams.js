/* ==========================================================================
   Inline SVG diagrams — used for project cards/details that don't have
   photos yet, and for the animated four-bar linkage in the hero.
   Kept as line-art in the site's blueprint palette via CSS variables.
   ========================================================================== */

const DIAGRAMS = {
  fourbar: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-bar leg linkage schematic">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <g stroke="var(--blue)" stroke-width="2.5" stroke-linecap="round">
        <line x1="90" y1="200" x2="90" y2="70" stroke-dasharray="1 7"/>
        <line x1="300" y1="200" x2="300" y2="70" stroke-dasharray="1 7"/>
        <line x1="90" y1="200" x2="300" y2="200" stroke="var(--ink-faint)" stroke-width="2"/>
        <line x1="90" y1="200" x2="150" y2="90"/>
        <line x1="150" y1="90" x2="280" y2="110"/>
        <line x1="300" y1="200" x2="280" y2="110"/>
      </g>
      <circle cx="90" cy="200" r="6" fill="var(--blue)"/>
      <circle cx="300" cy="200" r="6" fill="var(--blue)"/>
      <circle cx="150" cy="90" r="6" fill="var(--accent)"/>
      <circle cx="280" cy="110" r="6" fill="var(--accent)"/>
      <path d="M 150 90 Q 130 40 175 35" stroke="var(--accent)" stroke-width="1.6" fill="none" stroke-dasharray="3 4"/>
      <text x="90" y="222" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--ink-faint)">GROUND</text>
      <text x="300" y="222" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--ink-faint)">GROUND</text>
      <text x="215" y="30" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--accent)">FOOT PATH</text>
    </svg>`,

  quadrotor: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadrotor two-bus wiring schematic">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <g stroke="var(--ink-faint)" stroke-width="2">
        <line x1="70" y1="70" x2="330" y2="190"/>
        <line x1="330" y1="70" x2="70" y2="190"/>
      </g>
      <g stroke="var(--accent)" stroke-width="3" stroke-linecap="round">
        <line x1="200" y1="130" x2="70" y2="70"/>
        <line x1="200" y1="130" x2="330" y2="70"/>
      </g>
      <g stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="2 3">
        <line x1="200" y1="130" x2="70" y2="190"/>
        <line x1="200" y1="130" x2="330" y2="190"/>
      </g>
      <circle cx="70" cy="70" r="16" fill="none" stroke="var(--ink-faint)" stroke-width="2"/>
      <circle cx="330" cy="70" r="16" fill="none" stroke="var(--ink-faint)" stroke-width="2"/>
      <circle cx="70" cy="190" r="16" fill="none" stroke="var(--ink-faint)" stroke-width="2"/>
      <circle cx="330" cy="190" r="16" fill="none" stroke="var(--ink-faint)" stroke-width="2"/>
      <rect x="178" y="110" width="44" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--blue)" stroke-width="2"/>
      <text x="200" y="134" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--blue)">FC</text>
      <text x="70" y="235" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--accent)">POWER BUS</text>
      <text x="330" y="235" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--blue)">SIGNAL BUS</text>
    </svg>`,

  heatsink: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heat sink fin array with airflow">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <g stroke="var(--blue)" stroke-width="2.5">
        ${[0,1,2,3,4,5,6].map(i => `<line x1="${100 + i*30}" y1="200" x2="${100 + i*30}" y2="90"/>`).join('')}
      </g>
      <rect x="90" y="200" width="220" height="16" fill="var(--blue)"/>
      <circle cx="200" cy="60" r="26" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
      <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
        <line x1="200" y1="42" x2="200" y2="78"/>
        <line x1="182" y1="60" x2="218" y2="60"/>
      </g>
      <g stroke="var(--ink-faint)" stroke-width="1.4" stroke-dasharray="3 4">
        <path d="M 200 90 L 195 105 M 200 90 L 205 105" />
      </g>
      <text x="200" y="240" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-faint)">FIN ARRAY</text>
    </svg>`,

  cubesat: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CubeSat solar panel hinge, V1 to V2 iteration">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <g>
        <rect x="40" y="110" width="90" height="14" rx="2" fill="var(--ink-faint)" opacity="0.5"/>
        <rect x="140" y="110" width="90" height="14" rx="2" fill="var(--ink-faint)" opacity="0.5"/>
        <circle cx="135" cy="117" r="9" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="2 2"/>
        <text x="135" y="150" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--ink-faint)">V1 — pin shear fail</text>
      </g>
      <g transform="translate(30,0)">
        <rect x="230" y="70" width="90" height="14" rx="2" fill="var(--blue)"/>
        <rect x="230" y="94" width="90" height="14" rx="2" fill="var(--blue)" transform="rotate(18 230 94)"/>
        <circle cx="230" cy="88" r="10" fill="var(--accent)"/>
        <text x="270" y="140" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--blue)">V2 — reinforced hinge</text>
      </g>
      <path d="M 175 130 L 210 100" stroke="var(--ink-faint)" stroke-width="1.6" marker-end="url(#arrow)" fill="none"/>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--ink-faint)"/>
        </marker>
      </defs>
    </svg>`,

  // Design-phase roadmap for the senior capstone. Deliberately NOT a drawing of the
  // aircraft: it shows only the stage reached (concept CAD) and the stages still ahead.
  capstone: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capstone design roadmap: concept CAD done, later stages planned">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <line x1="40" y1="120" x2="360" y2="120" stroke="var(--ink-faint)" stroke-width="1.6" stroke-dasharray="3 4"/>
      <rect x="22" y="96" width="62" height="48" rx="5" fill="var(--accent)"/>
      <text x="53" y="117" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--on-accent)">CONCEPT</text>
      <text x="53" y="129" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--on-accent)">CAD</text>
      <g stroke="var(--blue)" stroke-width="1.8" fill="var(--bg-elevated)">
        <rect x="92" y="96" width="62" height="48" rx="5" stroke-dasharray="4 3"/>
        <rect x="162" y="96" width="62" height="48" rx="5" stroke-dasharray="4 3"/>
        <rect x="232" y="96" width="62" height="48" rx="5" stroke-dasharray="4 3"/>
        <rect x="302" y="96" width="62" height="48" rx="5" stroke-dasharray="4 3"/>
      </g>
      <g font-family="var(--font-sans)" font-size="8" fill="var(--blue)" text-anchor="middle">
        <text x="123" y="117">TRADE</text><text x="123" y="129">STUDIES</text>
        <text x="193" y="117">DETAILED</text><text x="193" y="129">DESIGN</text>
        <text x="263" y="123">BUILD</text>
        <text x="333" y="117">FLIGHT</text><text x="333" y="129">TEST</text>
      </g>
      <text x="53" y="168" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--accent)">DONE</text>
      <text x="213" y="168" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-faint)">PLANNED</text>
      <text x="200" y="60" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--ink-faint)">SENIOR CAPSTONE: DESIGN PHASE</text>
    </svg>`,

  bearwalker: `
    <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight-leg rectilinear walking robot schematic">
      <rect width="400" height="260" fill="var(--bg-inset)"/>
      <rect x="80" y="100" width="240" height="30" rx="4" fill="var(--blue)"/>
      <g stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round">
        ${[100,150,200,250,300].filter(x=>x!==200).map(x => `<line x1="${x}" y1="130" x2="${x-8}" y2="190"/><line x1="${x-8}" y1="190" x2="${x+14}" y2="210"/>`).join('')}
      </g>
      <text x="200" y="235" text-anchor="middle" font-family="var(--font-sans)" font-size="8" fill="var(--ink-faint)">8-LEG RECTILINEAR LINKAGE</text>
    </svg>`,
};

function diagramSVG(key) {
  return DIAGRAMS[key] || DIAGRAMS.fourbar;
}

/* ---------- Animated hero four-bar linkage ---------- */
function initHeroLinkage() {
  const mount = document.getElementById('hero-linkage');
  if (!mount) return;

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 400 400');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Animated four-bar linkage mechanism');

  const groundA = { x: 130, y: 260 };
  const groundB = { x: 290, y: 260 };
  const crankLen = 70;
  const couplerLen = 150;
  const rockerLen = 120;

  function makeLine(stroke, width, dash) {
    const l = document.createElementNS(ns, 'line');
    l.setAttribute('stroke', stroke);
    l.setAttribute('stroke-width', width);
    l.setAttribute('stroke-linecap', 'round');
    if (dash) l.setAttribute('stroke-dasharray', dash);
    svg.appendChild(l);
    return l;
  }
  function makeCircle(r, fill) {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('r', r);
    c.setAttribute('fill', fill);
    svg.appendChild(c);
    return c;
  }

  // ground rail
  const rail = makeLine('var(--ink-faint)', 2);
  rail.setAttribute('x1', groundA.x - 30);
  rail.setAttribute('y1', groundA.y);
  rail.setAttribute('x2', groundB.x + 30);
  rail.setAttribute('y2', groundB.y);

  const crank = makeLine('var(--blue)', 4);
  const coupler = makeLine('var(--accent)', 4);
  const rocker = makeLine('var(--blue)', 4);
  const trace = document.createElementNS(ns, 'path');
  trace.setAttribute('stroke', 'var(--accent)');
  trace.setAttribute('stroke-width', '1.4');
  trace.setAttribute('fill', 'none');
  trace.setAttribute('opacity', '0.35');
  trace.setAttribute('stroke-dasharray', '2 4');
  svg.appendChild(trace);

  const pivotA = makeCircle(6, 'var(--blue)'); pivotA.setAttribute('cx', groundA.x); pivotA.setAttribute('cy', groundA.y);
  const pivotB = makeCircle(6, 'var(--blue)'); pivotB.setAttribute('cx', groundB.x); pivotB.setAttribute('cy', groundB.y);
  const jointC = makeCircle(5.5, 'var(--accent)');
  const jointD = makeCircle(5.5, 'var(--accent)');

  mount.appendChild(svg);

  let t = 0;
  const tracePoints = [];
  function frame() {
    t += 0.012;
    const cx = groundA.x + crankLen * Math.cos(t);
    const cy = groundA.y - crankLen * Math.sin(t) * 0.75 - 20;

    // solve rocker joint D via circle intersection (approx, stable for this geometry)
    const dx = cx - groundB.x, dy = cy - groundB.y;
    const distCB = Math.sqrt(dx * dx + dy * dy);
    const a = (couplerLen ** 2 - rockerLen ** 2 + distCB ** 2) / (2 * distCB);
    const h = Math.sqrt(Math.max(couplerLen ** 2 - a ** 2, 1));
    const midx = cx - (a * dx) / distCB;
    const midy = cy - (a * dy) / distCB;
    const dxJoint = midx - (h * dy) / distCB;
    const dyJoint = midy + (h * dx) / distCB;

    crank.setAttribute('x1', groundA.x); crank.setAttribute('y1', groundA.y);
    crank.setAttribute('x2', cx); crank.setAttribute('y2', cy);

    coupler.setAttribute('x1', cx); coupler.setAttribute('y1', cy);
    coupler.setAttribute('x2', dxJoint); coupler.setAttribute('y2', dyJoint);

    rocker.setAttribute('x1', groundB.x); rocker.setAttribute('y1', groundB.y);
    rocker.setAttribute('x2', dxJoint); rocker.setAttribute('y2', dyJoint);

    jointC.setAttribute('cx', cx); jointC.setAttribute('cy', cy);
    jointD.setAttribute('cx', dxJoint); jointD.setAttribute('cy', dyJoint);

    // foot point extended past the coupler for a "leg tip" trace
    const footx = cx + (dxJoint - cx) * 1.35;
    const footy = cy + (dyJoint - cy) * 1.35;
    tracePoints.push([footx, footy]);
    if (tracePoints.length > 260) tracePoints.shift();
    trace.setAttribute('d', tracePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '));

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- Animated hero figure: CubeSat in a 500 km circular orbit ----------
   Drawn to scale: Earth radius 6371 km, orbit radius 6871 km. Sun from the
   left (beta angle 0), so Earth's cylindrical shadow extends to the right.
   The readout uses the real period (about 94.6 min) and eclipse geometry;
   the animation runs one orbit every 24 s. */
function initHeroOrbit() {
  const mount = document.getElementById('hero-figure');
  if (!mount) return;

  const ns = 'http://www.w3.org/2000/svg';
  const RE = 6371, ALT = 500, MU = 398600.4418;
  const rOrbitKm = RE + ALT;
  const periodMin = 2 * Math.PI * Math.sqrt(rOrbitKm ** 3 / MU) / 60;   // ~94.6 min
  const eclipseHalf = Math.asin(RE / rOrbitKm);                          // ~68 deg from anti-sun line

  const C = { x: 214, y: 192 };
  const R = 96;                                  // Earth radius in px
  const ro = R * rOrbitKm / RE;                   // orbit radius in px (to scale)

  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 400 400');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Animated, to-scale diagram of a CubeSat in a 500 km circular orbit passing through Earth\'s shadow');

  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(ns, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(n);
    return n;
  };
  const mono = "var(--font-mono, monospace)";

  // Sunlight: parallel rays from the left
  const rays = el('g', { stroke: 'var(--ink-faint)', 'stroke-width': 1, opacity: 0.45 });
  [-80, -40, 0, 40, 80].forEach(dy => {
    el('line', { x1: 18, y1: C.y + dy, x2: 52, y2: C.y + dy }, rays);
    el('path', { d: `M 52 ${C.y + dy} l -5 -3 M 52 ${C.y + dy} l -5 3`, fill: 'none' }, rays);
  });
  el('text', { x: 18, y: C.y - 96, 'font-family': mono, 'font-size': 8.5, 'letter-spacing': '0.08em', fill: 'var(--ink-faint)' }).textContent = 'SUN';

  // Earth's shadow (cylindrical, beta = 0)
  el('rect', { x: C.x, y: C.y - R, width: 400 - C.x, height: 2 * R, fill: 'var(--ink)', opacity: 0.06 });
  el('text', { x: 382, y: C.y + R - 8, 'text-anchor': 'end', 'font-family': mono, 'font-size': 8.5, 'letter-spacing': '0.08em', fill: 'var(--ink-faint)' }).textContent = 'UMBRA';

  // Earth: day side, night side, a few graticule lines
  el('circle', { cx: C.x, cy: C.y, r: R, fill: 'var(--bg-elevated)', stroke: 'var(--ink-soft)', 'stroke-width': 1.2 });
  el('path', { d: `M ${C.x} ${C.y - R} A ${R} ${R} 0 0 1 ${C.x} ${C.y + R} Z`, fill: 'var(--ink)', opacity: 0.12 });
  const grat = el('g', { stroke: 'var(--ink-faint)', 'stroke-width': 0.6, fill: 'none', opacity: 0.45 });
  [0.35, 0.7].forEach(k => el('ellipse', { cx: C.x, cy: C.y, rx: R * k, ry: R }, grat));
  [-0.5, 0, 0.5].forEach(k => {
    const y = C.y + R * k, hw = Math.sqrt(R * R - (R * k) ** 2);
    el('line', { x1: C.x - hw, y1: y, x2: C.x + hw, y2: y }, grat);
  });

  // Orbit and the eclipse arc on it
  el('circle', { cx: C.x, cy: C.y, r: ro, fill: 'none', stroke: 'var(--ink-faint)', 'stroke-width': 1, 'stroke-dasharray': '2 3' });
  const a0 = -eclipseHalf, a1 = eclipseHalf;   // angles measured from the anti-sun (+x) direction
  el('path', {
    d: `M ${C.x + ro * Math.cos(a0)} ${C.y + ro * Math.sin(a0)} A ${ro} ${ro} 0 0 1 ${C.x + ro * Math.cos(a1)} ${C.y + ro * Math.sin(a1)}`,
    fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2, opacity: 0.55,
  });

  // CubeSat: 1U body with two deployed panels, kept nadir-pointing
  const sat = el('g', {});
  const panelL = el('rect', { x: -15, y: -2, width: 9, height: 4, fill: 'var(--accent)' }, sat);
  const panelR = el('rect', { x: 6, y: -2, width: 9, height: 4, fill: 'var(--accent)' }, sat);
  const body = el('rect', { x: -4.5, y: -4.5, width: 9, height: 9, fill: 'var(--bg-elevated)', stroke: 'var(--accent)', 'stroke-width': 1.6 }, sat);

  // Readout
  const ro1 = el('text', { x: 382, y: 30, 'text-anchor': 'end', 'font-family': mono, 'font-size': 9, fill: 'var(--ink-soft)' });
  const ro2 = el('text', { x: 382, y: 44, 'text-anchor': 'end', 'font-family': mono, 'font-size': 9, fill: 'var(--ink-faint)' });
  ro2.textContent = `h = ${ALT} km · T = ${periodMin.toFixed(1)} min · eclipse ${(periodMin * eclipseHalf / Math.PI).toFixed(1)} min`;

  mount.appendChild(svg);

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loopMs = 24000;
  let start = null;

  function draw(phase) {
    // phase 0..1 around the orbit, clockwise on screen, starting at the sub-solar point
    const ang = Math.PI - phase * 2 * Math.PI;           // screen angle from +x
    const x = C.x + ro * Math.cos(ang), y = C.y - ro * Math.sin(ang);
    const fromAntiSun = Math.atan2(-(y - C.y), x - C.x);  // 0 on the shadow axis
    const inShadow = Math.abs(fromAntiSun) < eclipseHalf;
    const deg = -ang * 180 / Math.PI + 90;                // panels tangent to the orbit
    sat.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg.toFixed(1)})`);
    const col = inShadow ? 'var(--ink-faint)' : 'var(--accent)';
    panelL.setAttribute('fill', col); panelR.setAttribute('fill', col); body.setAttribute('stroke', col);
    const tMin = phase * periodMin;
    ro1.textContent = `t = ${tMin.toFixed(1).padStart(4, '0')} min   ${inShadow ? 'ECLIPSE' : 'SUNLIT'}`;
  }

  if (reduce) { draw(0.42); return; }
  function frame(ts) {
    if (start === null) start = ts;
    draw(((ts - start) % loopMs) / loopMs);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
