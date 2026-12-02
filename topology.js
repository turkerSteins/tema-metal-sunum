'use strict';

/* ═══════════════════════════════════════════════════════════════════════════
   TEMA METAL × CODEMASTER — 3D ISOMETRIC TOPOLOGY & ENERGY ENGINE
   Matches izometrik_akis.html visual language (3D isometric platforms,
   photorealistic RGBA CAD renders, glowing flowlines & floating glass cards)
═══════════════════════════════════════════════════════════════════════════ */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const XLINK = 'http://www.w3.org/1999/xlink';
  const ASSET_VER = '?v=3d2';
  const svgArch = document.getElementById('topoSvgArch');
  const svgEnergy = document.getElementById('topoSvgEnergy');
  if (!svgArch || !svgEnergy) return;

  function el(tag, attrs = {}, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) {
      if (k === 'href') {
        n.setAttribute('href', attrs[k]);
        n.setAttributeNS(XLINK, 'xlink:href', attrs[k]);
      } else {
        n.setAttribute(k, attrs[k]);
      }
    }
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  function isoImg(parent, path, x, y, width, height, extra = {}) {
    const url = path.includes('?') ? path : path + ASSET_VER;
    return el('image', {
      href: url, x, y, width, height,
      preserveAspectRatio: 'xMidYMid meet',
      class: 'topo-3d-img',
      ...extra
    }, parent);
  }

  const txt = (p, x, y, size, fill, str, extra = {}) =>
    el('text', { x, y, 'font-size': size, fill, 'font-weight': 700, ...extra }, p, str);

  const bez3 = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
    ];
  };

  function setupIsoStage(svg, pfx, watermarks) {
    const defs = el('defs', {}, svg);

    // Exact izometrik_akis.html floor & 60px grid palette
    const floor = el('linearGradient', { id: `${pfx}Floor`, x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#0b1a2e' }, floor);
    el('stop', { offset: '100%', 'stop-color': '#06101e' }, floor);

    const grid = el('pattern', { id: `${pfx}Grid`, width: 60, height: 60, patternUnits: 'userSpaceOnUse' }, defs);
    el('path', { d: 'M 60 0 H 0 V 60', fill: 'none', stroke: '#16304b', 'stroke-width': 1 }, grid);

    const glass = el('linearGradient', { id: `${pfx}Glass`, x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#0d223d', 'stop-opacity': '0.96' }, glass);
    el('stop', { offset: '100%', 'stop-color': '#051020', 'stop-opacity': '0.98' }, glass);

    [
      ['Cyan', '#38bdf8'],
      ['Amber', '#f59e0b'],
      ['Emerald', '#10b981'],
      ['Purple', '#a855f7']
    ].forEach(([name, col]) => {
      const spot = el('radialGradient', { id: `${pfx}Spot${name}`, cx: '50%', cy: '50%', r: '50%' }, defs);
      el('stop', { offset: '0%', 'stop-color': col, 'stop-opacity': '0.28' }, spot);
      el('stop', { offset: '100%', 'stop-color': col, 'stop-opacity': '0' }, spot);
    });

    const shadow = el('filter', { id: `${pfx}Shadow`, filterUnits: 'userSpaceOnUse', x: '-100', y: '-100', width: '2000', height: '1100' }, defs);
    el('feDropShadow', { dx: 0, dy: 12, stdDeviation: 11, 'flood-color': '#000', 'flood-opacity': '0.58' }, shadow);

    const glow = el('filter', { id: `${pfx}Glow`, filterUnits: 'userSpaceOnUse', x: '-100', y: '-100', width: '2000', height: '1100' }, defs);
    el('feGaussianBlur', { stdDeviation: '4.5', result: 'b' }, glow);
    const fm = el('feMerge', {}, glow);
    el('feMergeNode', { in: 'b' }, fm);
    el('feMergeNode', { in: 'SourceGraphic' }, fm);

    el('rect', { width: 1800, height: 840, fill: `url(#${pfx}Floor)` }, svg);
    el('rect', { width: 1800, height: 840, fill: `url(#${pfx}Grid)`, opacity: 0.55 }, svg);

    // Floor zone watermarks matching izometrik_akis.html
    const wg = el('g', { fill: '#1d3a57', 'font-size': 27, 'font-weight': 900, 'letter-spacing': '2.2', opacity: 0.44 }, svg);
    watermarks.forEach(([wx, wStr]) => txt(wg, wx, 818, 27, '#1d3a57', wStr, { class: 'tf-display', 'font-weight': 900 }));

    return defs;
  }

  // Top Narration Bar matching izometrik_akis.html .narr
  function addNarrBar(svg, pfx, x, w, badgeStr, descStr) {
    const g = el('g', { class: 'topo-card-shadow' }, svg);
    el('rect', {
      x, y: 12, width: w, height: 40, rx: 15,
      fill: 'rgba(5,14,28,0.94)', stroke: '#22d3ee', 'stroke-opacity': '0.6', 'stroke-width': 1.5
    }, g);
    el('circle', { cx: x + 22, cy: 32, r: 5.5, fill: '#22d3ee' }, g);
    txt(g, x + 38, 37, 13, '#22d3ee', badgeStr, { class: 'tf-mono', 'font-weight': 800, 'letter-spacing': '.06em' });
    const sepX = x + 44 + badgeStr.length * 8.4;
    el('line', { x1: sepX, x2: sepX, y1: 21, y2: 43, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 1.5 }, g);
    const dNode = txt(g, sepX + 15, 37, 13.5, '#f1f5f9', descStr, { 'font-weight': 600 });
    return dNode;
  }

  // 3D Extruded Isometric Diamond Platform matching izometrik_akis.html
  function isoPlatform(parent, pfx, cx, cy, rx, ry, strokeCol, spotName = 'Cyan', depth = 14) {
    const g = el('g', {}, parent);
    el('ellipse', { cx, cy: cy + 12, rx: rx * 1.15, ry: ry * 0.95, fill: `url(#${pfx}Spot${spotName})` }, g);
    const poly = el('polygon', {
      points: `${cx - rx},${cy} ${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry}`,
      fill: 'rgba(12,32,56,0.9)', stroke: strokeCol, 'stroke-width': 2.4
    }, g);
    el('polygon', {
      points: `${cx - rx * 0.76},${cy} ${cx},${cy - ry * 0.76} ${cx + rx * 0.76},${cy} ${cx},${cy + ry * 0.76}`,
      fill: 'none', stroke: strokeCol, 'stroke-opacity': '0.28', 'stroke-width': 1.2, 'stroke-dasharray': '6 5'
    }, g);
    el('polygon', {
      points: `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`,
      fill: '#081728'
    }, g);
    el('polygon', {
      points: `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + depth} ${cx},${cy + ry + depth}`,
      fill: '#0d233a'
    }, g);
    return { g, poly };
  }

  // Floating Glass Info Card matching izometrik_akis.html woCard
  function isoCard(parent, pfx, x, y, w, color, title, code, sub, label = 'KATMAN') {
    const g = el('g', { transform: `translate(${x} ${y})`, class: 'topo-card-shadow' }, parent);
    const box = el('rect', { width: w, height: 118, rx: 16, fill: `url(#${pfx}Glass)`, stroke: color, 'stroke-width': 2 }, g);
    el('line', { x1: 18, x2: w - 18, y1: 2, y2: 2, stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 1.2 }, g);
    el('rect', { width: 8, height: 118, rx: 4, fill: color }, g);
    const tNode = txt(g, 22, 30, 16.5, '#ffffff', title, { class: 'tf-display', 'font-weight': 800 });
    el('rect', { x: 20, y: 42, width: w - 36, height: 38, rx: 9, fill: 'rgba(3,10,22,0.75)', stroke: color, 'stroke-opacity': '0.5' }, g);
    txt(g, 32, 65, 11, '#94a3b8', label, { class: 'tf-mono', 'letter-spacing': '.07em' });
    const cNode = txt(g, 32 + label.length * 8.2 + 12, 67, 21, color, code, { class: 'tf-mono', 'font-weight': 800 });
    const sNode = txt(g, 22, 102, 13.2, '#cbd5e1', sub, { 'font-weight': 600 });
    return { g, box, tNode, cNode, sNode };
  }

  function addBezierFlow(flowLayer, orbLayer, pfx, p0, p1, p2, p3, col, nOrbs, speed) {
    const d = `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${p3[0]} ${p3[1]}`;
    el('path', { d, fill: 'none', stroke: col, 'stroke-width': 7, opacity: 0.11 }, flowLayer);
    const pathEl = el('path', { d, fill: 'none', stroke: col, 'stroke-width': 2.8, opacity: 0.72, class: 'topo-flowline' }, flowLayer);
    const orbs = [];
    for (let i = 0; i < nOrbs; i++) {
      const g = el('g', {}, orbLayer);
      el('circle', { r: 7.5, fill: col, opacity: 0.32, filter: `url(#${pfx}Glow)` }, g);
      el('circle', { r: 3.6, fill: '#ffffff', stroke: col, 'stroke-width': 2 }, g);
      orbs.push({ p0, p1, p2, p3, g, speed, offset: i / nOrbs });
    }
    return { pathEl, orbs };
  }

  /* ═════════════════════════════════════════════════════════════════════════
     SCENE 1: 3B İZOMETRİK UYGULAMA, EDGE & LOKAL SUNUCU MİMARİSİ (#topoSvgArch)
  ═════════════════════════════════════════════════════════════════════════ */
  const archOrbs = [];

  {
    const defs = setupIsoStage(svgArch, 'a', [
      [55, 'ÜRETİM SAHASI'],
      [505, 'EDGE & OT AĞI'],
      [925, 'LOKAL SUNUCULAR'],
      [1390, 'MES & EMS PLATFORMU']
    ]);

    const cpMon = el('clipPath', { id: 'isoMonClip' }, defs);
    el('rect', { x: 1388, y: 176, width: 326, height: 192, rx: 9 }, cpMon);
    const cpTab = el('clipPath', { id: 'isoTabClip' }, defs);
    el('rect', { x: 1522, y: 304, width: 218, height: 132, rx: 9 }, cpTab);

    addNarrBar(
      svgArch, 'a', 210, 1380,
      'UÇTAN UCA 3B MİMARİ',
      '56 Makine & Terazi  ➔  CodeBox Edge & İzole OT Switch  ➔  Tema Metal Lokal SQL & Web Sunucu  ⟷  ERP & CodeMaster'
    );

    const flowLayer = el('g', {}, svgArch);
    const stageLayer = el('g', {}, svgArch);
    const orbLayer = el('g', {}, svgArch);

    // Bezier Data Conduits matching izometrik_akis.html
    [
      [[355, 255], [435, 255], [455, 365], [535, 385], '#38bdf8', 3, 0.36],
      [[345, 485], [430, 485], [455, 425], [535, 415], '#f59e0b', 3, 0.32],
      [[785, 400], [855, 400], [885, 395], [965, 395], '#10b981', 4, 0.38],
      [[1095, 215], [1095, 165], [1095, 165], [1095, 138], '#a855f7', 2, 0.45],
      [[1215, 385], [1300, 385], [1315, 285], [1384, 285], '#00f2fe', 4, 0.40]
    ].forEach(([p0, p1, p2, p3, col, n, spd]) => {
      const res = addBezierFlow(flowLayer, orbLayer, 'a', p0, p1, p2, p3, col, n, spd);
      archOrbs.push(...res.orbs);
    });

    // ── ZONE 01: SAHA ÜRETİM HATLARI (3D Slitter + 3D Press) ──
    isoPlatform(stageLayer, 'a', 220, 268, 148, 56, '#38bdf8', 'Cyan');
    isoImg(stageLayer, 'assets/flow/slitter.png', 78, 138, 284, 152);

    isoPlatform(stageLayer, 'a', 220, 492, 136, 52, '#f59e0b', 'Amber');
    isoImg(stageLayer, 'assets/flow/press.png', 136, 332, 168, 186);

    isoCard(
      stageLayer, 'a', 44, 628, 352, '#38bdf8',
      '01 · ÜRETİM SAHASI & PLC AĞI', '56 HAT · 25 TERAZİ',
      'PROFINET PLC + Pano Röle/DI + Barkod & Kiosk', 'SAHA'
    );

    // ── ZONE 02: 3D CODEBOX EDGE GATEWAY & İZOLE OT SWITCH ──
    isoPlatform(stageLayer, 'a', 660, 412, 162, 68, '#f59e0b', 'Amber', 16);
    isoImg(stageLayer, 'assets/energy/edge_gateway.png', 522, 184, 276, 262);

    // Floating Store & Forward Badge above Edge
    const sfBadge = el('g', { transform: 'translate(530 112)', class: 'topo-card-shadow' }, stageLayer);
    el('rect', { width: 260, height: 38, rx: 19, fill: 'url(#aGlass)', stroke: '#f59e0b', 'stroke-width': 1.6 }, sfBadge);
    el('circle', { cx: 22, cy: 19, r: 5, fill: '#10b981' }, sfBadge);
    txt(sfBadge, 38, 24, 12, '#fde68a', 'STORE & FORWARD · EDGE HUB', { class: 'tf-mono', 'font-weight': 800 });

    isoCard(
      stageLayer, 'a', 485, 628, 350, '#f59e0b',
      '02 · CODEBOX EDGE & OT AĞI', 'TCP/IP',
      'MCS CodeBox Edge + Tema Metal Endüstriyel OT Ağı', 'KÖPRÜ'
    );

    // ── ZONE 03: 3D TEMA METAL ON-PREMISE SERVER RACK + ERP BRIDGE ──
    // ERP Floating Pill at Top
    const erpBox = el('g', { transform: 'translate(935 84)', class: 'topo-card-shadow' }, stageLayer);
    el('rect', { width: 320, height: 58, rx: 14, fill: 'url(#aGlass)', stroke: '#a855f7', 'stroke-width': 2 }, erpBox);
    txt(erpBox, 160, 26, 13.5, '#e9d5ff', 'TEMA METAL ERP ⟷ MES KÖPRÜSÜ', { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });
    txt(erpBox, 160, 45, 11.5, '#cbd5e1', 'İş Emri · Barkod Eşleşme Kilidi · Otomatik İrsaliye', { 'text-anchor': 'middle' });

    isoPlatform(stageLayer, 'a', 1095, 426, 158, 66, '#10b981', 'Emerald', 16);
    isoImg(stageLayer, 'assets/energy/server_rack.png', 980, 162, 230, 296);

    isoCard(
      stageLayer, 'a', 915, 628, 360, '#10b981',
      '03 · LOKAL SQL & WEB SUNUCU', '%100 ON-PREMISE',
      'Tema Metal Lokal Sunucular, MSSQL', 'GÜVENLİK'
    );

    // ── ZONE 04: CODEMASTER MES / EMS MULTI-DEVICE SHOWCASE ──
    const z4 = el('g', {}, stageLayer);
    isoPlatform(z4, 'a', 1564, 444, 174, 68, '#00f2fe', 'Cyan', 16);

    // Monitor Frame
    el('rect', { x: 1382, y: 150, width: 338, height: 224, rx: 13, fill: '#050b16', stroke: '#38bdf8', 'stroke-width': 2.2, class: 'topo-card-shadow' }, z4);
    el('circle', { cx: 1398, cy: 163, r: 3.5, fill: '#ef4444' }, z4);
    el('circle', { cx: 1410, cy: 163, r: 3.5, fill: '#f59e0b' }, z4);
    el('circle', { cx: 1422, cy: 163, r: 3.5, fill: '#10b981' }, z4);
    txt(z4, 1438, 167, 10, '#94a3b8', 'CodeMaster Web · Yönetim Kokpiti', { class: 'tf-mono' });
    isoImg(z4, 'images/Cokcpit_Dashboard.png', 1388, 176, 326, 192, { preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#isoMonClip)', class: '' });

    // Tablet Frame (opaque dark bezel cleanly overlapping monitor)
    el('rect', { x: 1516, y: 280, width: 230, height: 162, rx: 13, fill: '#050b16', stroke: '#10b981', 'stroke-width': 2.2, class: 'topo-card-shadow' }, z4);
    txt(z4, 1631, 297, 9.5, '#6ee7b7', 'TABLET · 3D DİJİTAL İKİZ', { 'text-anchor': 'middle', class: 'tf-mono' });
    isoImg(z4, 'images/Tema_Dashboard.png', 1522, 304, 218, 132, { preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#isoTabClip)', class: '' });

    // Dark Glass CodeMaster Badge above Card (high contrast for white logo lettering)
    el('rect', { x: 1434, y: 554, width: 260, height: 54, rx: 14, fill: 'url(#aGlass)', stroke: '#38bdf8', 'stroke-opacity': '0.55', 'stroke-width': 1.6, class: 'topo-card-shadow' }, z4);
    isoImg(z4, 'images/codemaster_logo.png', 1454, 562, 220, 38, { class: '' });

    isoCard(
      z4, 'a', 1368, 628, 388, '#00f2fe',
      '04 · CODEMASTER MES & EMS', 'WEB · TABLET · MOBİL',
      'OEE · Enerji & GES', 'PLATFORM'
    );
  }

  /* ═════════════════════════════════════════════════════════════════════════
     SCENE 2: 3B İZOMETRİK MAKİNE BAZLI AKIM TRAFOSU & ENERJİ ANALİZÖRÜ
  ═════════════════════════════════════════════════════════════════════════ */
  const LANES = [
    { code: '03A', block: 'A BLOK', name: 'DİLME HATTI', mach: 'ADL-01', img: 'assets/flow/slitter.png', kw: 84.6, amp: 138, pf: '0.95', spec: 14.2, col: '#38bdf8', iw: 156, ih: 92 },
    { code: '03B', block: 'C BLOK', name: '25T PRES HATTI', mach: 'CPR-25', img: 'assets/flow/press.png', kw: 32.4, amp: 54, pf: '0.91', spec: 18.6, col: '#f59e0b', iw: 102, ih: 118 },
    { code: '03C', block: 'D BLOK', name: 'BOY KESİM HATTI', mach: 'KSM-02', img: 'assets/flow/shear.png', kw: 46.8, amp: 76, pf: '0.93', spec: 11.8, col: '#10b981', iw: 146, ih: 98 },
    { code: '03D', block: 'A/C BLOK', name: 'UNICORE & SARIM', mach: 'UNC-01', img: 'assets/flow/unicore.png', kw: 28.5, amp: 47, pf: '0.96', spec: 9.4, col: '#a855f7', iw: 134, ih: 102 }
  ];
  const LY = [184, 338, 492, 646];

  const engAnim = {
    orbs: [],
    pathOrbs: [],
    laneCards: [],
    selectedLane: 0,
    manualUntil: 0,
    lastCycleSec: 0,
    anCard: null,
    narrDesc: null,
    totalKwTxt: null,
    gesKwTxt: null,
    netKwTxt: null
  };

  {
    setupIsoStage(svgEnergy, 'e', [
      [34, 'BEDAŞ API & GES'],
      [422, 'MAKİNE PANOSU (56×)'],
      [930, '56 ÜRETİM MAKİNESİ'],
      [1420, 'CODEMASTER EMS']
    ]);

    engAnim.narrDesc = addNarrBar(
      svgEnergy, 'e', 70, 1660,
      'ENERJİ MİMARİSİ',
      'Ana Harcama: BEDAŞ API  |  Çatı GES: 6× İnverter Doğrudan Modbus TCP  |  56 Makine: Her Makinede 3× CT & Enerji Analizörü'
    );

    const flowLayer = el('g', {}, svgEnergy);
    const stageLayer = el('g', {}, svgEnergy);
    const orbLayer = el('g', {}, svgEnergy);
    const topHudLayer = el('g', {}, svgEnergy);

    function addPathBus(dStr, glowCol, lineCol, orbFill, count, speed) {
      el('path', { d: dStr, fill: 'none', stroke: glowCol, 'stroke-opacity': '0.24', 'stroke-width': 7, 'stroke-linecap': 'round' }, flowLayer);
      const p = el('path', { d: dStr, fill: 'none', stroke: lineCol, 'stroke-opacity': '0.9', 'stroke-width': 2.5, class: 'topo-flowline' }, flowLayer);
      for (let k = 0; k < count; k++) {
        const og = el('g', {}, orbLayer);
        el('circle', { r: 9.5, fill: glowCol, opacity: 0.35, filter: 'url(#eGlow)' }, og);
        el('circle', { r: 4.5, fill: orbFill }, og);
        engAnim.pathOrbs.push({ g: og, path: p, offset: k / count, speed });
      }
    }

    // A. BEDAŞ API (Ana Harcama) -> Direct HTTPS/REST API along top corridor -> CodeMaster EMS Cockpit (NO CT / NO Trafo!)
    addPathBus(
      'M 356 172 C 388 78, 430 78, 520 78 L 1640 78 C 1732 78, 1748 118, 1748 356',
      '#0ea5e9', '#38bdf8', '#e0f2fe', 4, 0.22
    );
    const bedasPill = el('g', { transform: 'translate(832 61)', class: 'topo-card-shadow' }, topHudLayer);
    el('rect', { width: 492, height: 34, rx: 17, fill: 'rgba(7,34,62,0.96)', stroke: '#38bdf8', 'stroke-width': 1.8 }, bedasPill);
    el('circle', { cx: 20, cy: 17, r: 5, fill: '#38bdf8' }, bedasPill);
    txt(bedasPill, 34, 22, 12, '#bae6fd', 'ANA HARCAMA: BEDAŞ API  ➔  DOĞRUDAN WEB SERVİS (SAHA CT YOK)', { class: 'tf-mono', 'font-weight': 800 });

    // B. Çatı GES (6× İnverter) -> Direct Modbus TCP along bottom corridor -> CodeBox Edge (NO CT / NO Analyzer!)
    addPathBus(
      'M 372 684 C 404 762, 445 762, 525 762 L 1315 762 C 1368 762, 1378 292, 1474 268',
      '#10b981', '#34d399', '#ecfdf5', 4, 0.23
    );
    const gesPill = el('g', { transform: 'translate(822 745)', class: 'topo-card-shadow' }, topHudLayer);
    el('rect', { width: 502, height: 34, rx: 17, fill: 'rgba(6,48,38,0.96)', stroke: '#10b981', 'stroke-width': 1.8 }, gesPill);
    el('circle', { cx: 20, cy: 17, r: 5, fill: '#34d399' }, gesPill);
    txt(gesPill, 34, 22, 12, '#a7f3d0', '6× ÇATI GES İNVERTER  ➔  DOĞRUDAN MODBUS TCP (ANALİZÖRSÜZ)', { class: 'tf-mono', 'font-weight': 800 });

    // C. Per-Machine Panel Zoom: 3D CT Assembly (595, 298) -> S1/S2 -> 3D Digital Energy Analyzer (595, 404)
    engAnim.orbs.push(...addBezierFlow(flowLayer, orbLayer, 'e', [595, 298], [595, 332], [595, 364], [595, 404], '#00f2fe', 2, 0.52).orbs);

    // Per-Machine Analyzer Kit coupled to all 56 Production Machines (4 Representative Swimlanes) -> Modbus to CodeBox Edge
    LANES.forEach((L, i) => {
      const y = LY[i];
      engAnim.orbs.push(...addBezierFlow(flowLayer, orbLayer, 'e', [688, 456], [762, 456], [768, y], [826, y], L.col, 2, 0.34 + i * 0.02).orbs);
      const dst = i < 2 ? [1472, 224 + i * 24] : [1396, 462 + (i - 2) * 86];
      const c2 = i < 2 ? [1412, 224 + i * 24] : [1365, y];
      engAnim.orbs.push(...addBezierFlow(flowLayer, orbLayer, 'e', [1332, y], [1372, y], c2, dst, L.col, 2, 0.36 + i * 0.02).orbs);
    });
    // Vertical Edge -> EMS Cockpit internal link
    engAnim.orbs.push(...addBezierFlow(flowLayer, orbLayer, 'e', [1580, 314], [1580, 328], [1580, 342], [1580, 356], '#00f2fe', 1, 0.55).orbs);

    // ── STATION 01A (TOP-LEFT): BEDAŞ API — FABRİKA ANA HARCAMA VERİSİ ──
    const bedasCard = el('g', { transform: 'translate(34 104)', class: 'topo-card-shadow' }, stageLayer);
    el('rect', { width: 326, height: 174, rx: 16, fill: 'url(#eGlass)', stroke: '#38bdf8', 'stroke-width': 2 }, bedasCard);
    el('rect', { width: 326, height: 38, rx: 16, fill: 'rgba(14,165,233,0.22)' }, bedasCard);
    el('circle', { cx: 304, cy: 19, r: 5.5, fill: '#38bdf8' }, bedasCard);
    txt(bedasCard, 18, 25, 14.5, '#ffffff', '01A · BEDAŞ API ENTEGRASYONU', { class: 'tf-display', 'font-weight': 800 });

    el('rect', { x: 18, y: 50, width: 290, height: 42, rx: 10, fill: '#061326', stroke: '#0284c7', 'stroke-width': 1.4 }, bedasCard);
    txt(bedasCard, 30, 76, 11, '#7dd3fc', 'KAYNAK', { class: 'tf-mono' });
    txt(bedasCard, 92, 77, 17.5, '#38bdf8', 'ANA HARCAMA VERİSİ', { class: 'tf-mono', 'font-weight': 900 });

    txt(bedasCard, 18, 114, 12, '#cbd5e1', '• Fabrika toplam şebeke tüketimi API’den çekilir', { 'font-weight': 600 });
    txt(bedasCard, 18, 136, 12, '#cbd5e1', '• Ana trafoda akım trafosu / saha analizörü yoktur', { 'font-weight': 600 });
    txt(bedasCard, 18, 158, 11.5, '#7dd3fc', 'Protokol: HTTPS / REST API ➔ CodeMaster EMS', { class: 'tf-mono', 'font-weight': 700 });

    // ── STATION 01B (BOTTOM-LEFT): 6× ÇATI GES İNVERTER (NO TRANSFORMER!) ──
    isoPlatform(stageLayer, 'e', 198, 566, 138, 52, '#10b981', 'Emerald', 14);
    isoImg(stageLayer, 'assets/energy/solar_ges_inverter.png', 108, 344, 182, 242);

    isoCard(
      stageLayer, 'e', 28, 622, 344, '#10b981',
      '01B · ÇATI GES (6× İNVERTER)', 'MODBUS TCP',
      'CT & Analizör Yok · Doğrudan İnverterden Veri', 'ÜRETİM'
    );

    // ── STATION 02: PER-MACHINE 3× CURRENT TRANSFORMERS (CT) + ENERGY ANALYZER ──
    isoPlatform(stageLayer, 'e', 595, 268, 146, 54, '#f59e0b', 'Amber', 14);
    isoImg(stageLayer, 'assets/energy/ct_3phase.png', 452, 138, 286, 168);

    const ctPill = el('g', { transform: 'translate(442 100)', class: 'topo-card-shadow' }, stageLayer);
    el('rect', { width: 306, height: 34, rx: 17, fill: 'url(#eGlass)', stroke: '#f59e0b', 'stroke-width': 1.8 }, ctPill);
    txt(ctPill, 153, 22, 11.8, '#fde68a', '02A · MAKİNE PANOSU 3× AKIM TRAFOSU', { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });

    // Lower 3D Platform: 3D Digital Energy Analyzer
    isoPlatform(stageLayer, 'e', 595, 516, 128, 52, '#38bdf8', 'Cyan', 14);
    isoImg(stageLayer, 'assets/energy/energy_analyzer.png', 504, 344, 182, 208);

    engAnim.anCard = isoCard(
      stageLayer, 'e', 425, 620, 340, '#38bdf8',
      '02B · ENERJİ ANALİZÖRÜ', '84.6 kW · 138 A',
      'ADL-01 Dilme · cosφ 0.95 · 14.2 kWh/T', 'ÖLÇÜM'
    );

    // ── STATION 03: 4 PARALLEL 3D PRODUCTION SWIMLANES (REPRESENTING ALL 56 MACHINES) ──
    LANES.forEach((L, i) => {
      const y = LY[i];
      const g = el('g', { class: 'topo-bay-hit' }, stageLayer);

      const bg = el('rect', {
        x: 826, y: y - 68, width: 506, height: 136, rx: 18,
        fill: 'rgba(8,20,38,0.88)', stroke: L.col,
        'stroke-opacity': i === 0 ? '0.95' : '0.45',
        'stroke-width': i === 0 ? 2.6 : 1.8,
        class: 'topo-card-shadow'
      }, g);
      el('rect', { x: 826, y: y - 68, width: 506, height: 136, rx: 18, fill: L.col, 'fill-opacity': '0.05' }, g);

      // Block Badge + Machine Title
      el('rect', { x: 842, y: y - 54, width: 52, height: 22, rx: 6, fill: L.col }, g);
      txt(g, 868, y - 39, 12, '#04121f', L.code, { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 900 });
      txt(g, 904, y - 38, 15.5, '#ffffff', `${L.block} · ${L.name}`, { class: 'tf-display', 'font-weight': 800 });

      // Mini 3D CT + Mini 3D Analyzer Badge inside each lane (proving every machine has both!)
      el('rect', { x: 842, y: y - 22, width: 108, height: 48, rx: 9, fill: '#061224', stroke: '#334e73', 'stroke-width': 1.2 }, g);
      isoImg(g, 'assets/energy/ct_3phase.png', 847, y - 16, 56, 34, { class: '' });
      isoImg(g, 'assets/energy/energy_analyzer.png', 907, y - 19, 36, 42, { class: '' });

      // Live kW & kWh/Ton Readout Box
      el('rect', { x: 958, y: y - 22, width: 174, height: 48, rx: 9, fill: 'rgba(4,11,22,0.92)', stroke: L.col, 'stroke-opacity': '0.6', 'stroke-width': 1.5 }, g);
      const kwNode = txt(g, 970, y - 1, 18, L.col, `${L.kw.toFixed(1)} kW`, { class: 'tf-mono', 'font-weight': 800 });
      txt(g, 1120, y - 2, 11.5, '#cbd5e1', `${L.amp} A`, { 'text-anchor': 'end', class: 'tf-mono' });
      const specNode = txt(g, 970, y + 18, 11.5, '#6ee7b7', `${L.spec.toFixed(1)} kWh / Ton`, { class: 'tf-mono', 'font-weight': 700 });

      txt(g, 842, y + 48, 11.5, '#94a3b8', `3× CT + Analizör · Makine: ${L.mach}`, { class: 'tf-mono' });

      // Right Side of Lane: 3D Machine Render on Glowing Spot
      el('ellipse', { cx: 1232, cy: y + 40, rx: 82, ry: 15, fill: L.col, opacity: 0.22, filter: 'url(#eGlow)' }, g);
      isoImg(g, L.img, 1232 - L.iw / 2, y - L.ih / 2 + 2, L.iw, L.ih);

      g.addEventListener('click', () => {
        selectEnergyLane(i);
        engAnim.manualUntil = performance.now() * 0.001 + 14;
      });

      engAnim.laneCards.push({ bg, kwNode, specNode, meta: L });
    });

    // ── STATION 04: 3D CODEBOX EDGE + CODEMASTER EMS ANALYTICS CARD ──
    isoPlatform(stageLayer, 'e', 1580, 270, 146, 56, '#00f2fe', 'Cyan', 14);
    isoImg(stageLayer, 'assets/energy/edge_gateway.png', 1472, 116, 216, 204);

    const emsCard = el('g', { transform: 'translate(1396 356)', class: 'topo-card-shadow' }, stageLayer);
    el('rect', { width: 368, height: 392, rx: 18, fill: 'url(#eGlass)', stroke: '#00f2fe', 'stroke-width': 2 }, emsCard);
    el('rect', { width: 8, height: 392, rx: 4, fill: '#00f2fe' }, emsCard);
    txt(emsCard, 24, 32, 17, '#ffffff', '04 · CODEMASTER EMS KOKPİTİ', { class: 'tf-display', 'font-weight': 800 });

    // 56 Analizör · 168 CT Scale Badge
    el('rect', { x: 22, y: 46, width: 326, height: 54, rx: 11, fill: 'rgba(6,78,59,0.45)', stroke: '#10b981', 'stroke-width': 1.4 }, emsCard);
    txt(emsCard, 36, 79, 26, '#34d399', '56', { class: 'tf-mono', 'font-weight': 900 });
    txt(emsCard, 82, 69, 13, '#ffffff', 'Makine Enerji Analizörü', { class: 'tf-display', 'font-weight': 800 });
    txt(emsCard, 82, 88, 11.5, '#a7f3d0', '168 Akım Trafosu (3 Faz L1·L2·L3 CT)', { class: 'tf-mono' });

    // Live Factory Balance Summary Rows
    const summaryRows = [
      ['BEDAŞ API Ana Harcama', 'netKwTxt', '642.4 kW', '#38bdf8'],
      ['6 İnverter Çatı GES', 'gesKwTxt', '218.6 kW', '#10b981'],
      ['56 Makine Analizör Toplamı', 'totalKwTxt', '614.2 kW', '#f59e0b']
    ];
    summaryRows.forEach(([lbl, key, initVal, col], si) => {
      const ry = 114 + si * 38;
      el('rect', { x: 22, y: ry, width: 326, height: 32, rx: 8, fill: 'rgba(4,11,22,0.8)', stroke: '#1e3a5f' }, emsCard);
      txt(emsCard, 34, ry + 21, 12.2, '#cbd5e1', lbl, { 'font-weight': 600 });
      engAnim[key] = txt(emsCard, 334, ry + 21, 13.8, col, initVal, { 'text-anchor': 'end', class: 'tf-mono', 'font-weight': 800 });
    });

    // 3 Crisp Takeaways
    const bullets = [
      ['Ana Tüketim: BEDAŞ API', 'Saha sayacı/trafo CT olmadan doğrudan API verisi'],
      ['Çatı GES: İnverter Modbus TCP', '6 solar inverterden doğrudan üretim telemetrisi'],
      ['Makine Bazlı: 56× CT & Analizör', 'Her üretim makinesinin tekil kW ve kWh takibi']
    ];
    bullets.forEach(([b1, b2], bi) => {
      const by = 238 + bi * 48;
      el('circle', { cx: 34, cy: by + 16, r: 4.5, fill: '#00f2fe' }, emsCard);
      txt(emsCard, 48, by + 14, 13, '#ffffff', b1, { class: 'tf-display', 'font-weight': 800 });
      txt(emsCard, 48, by + 31, 11.2, '#94a3b8', b2, { 'font-weight': 600 });
    });
  }

  function selectEnergyLane(idx) {
    engAnim.selectedLane = idx;
    const L = LANES[idx];
    engAnim.laneCards.forEach((c, i) => {
      const on = i === idx;
      c.bg.setAttribute('stroke-opacity', on ? '0.98' : '0.42');
      c.bg.setAttribute('stroke-width', on ? '2.8' : '1.8');
    });
    engAnim.anCard.box.setAttribute('stroke', L.col);
    engAnim.anCard.cNode.setAttribute('fill', L.col);
    engAnim.anCard.cNode.textContent = `${L.kw.toFixed(1)} kW · ${L.amp} A`;
    engAnim.anCard.sNode.textContent = `${L.mach} ${L.name} · cosφ ${L.pf} · ${L.spec} kWh/T`;
  }

  /* ═════════════════════════════════════════════════════════════════════════
     60FPS ANIMATION LOOP (PAUSES AUTOMATICALLY OFF-SLIDE)
  ═════════════════════════════════════════════════════════════════════════ */
  let activeMode = 'arch';
  let isSlideVisible = false;
  let rafId = null;

  function stepOrbs(orbList, sec) {
    orbList.forEach(o => {
      const u = (sec * o.speed + o.offset) % 1;
      const [x, y] = bez3(o.p0, o.p1, o.p2, o.p3, u);
      o.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const op = u < 0.08 ? u / 0.08 : u > 0.92 ? (1 - u) / 0.08 : 0.96;
      o.g.setAttribute('opacity', op.toFixed(2));
    });
  }

  function renderArch(sec) {
    stepOrbs(archOrbs, sec);
  }

  function renderEnergy(sec) {
    stepOrbs(engAnim.orbs, sec);
    engAnim.pathOrbs.forEach(o => {
      if (!o.len && o.path && typeof o.path.getTotalLength === 'function') {
        o.len = o.path.getTotalLength();
      }
      if (o.len) {
        const u = (sec * o.speed + o.offset) % 1;
        const pt = o.path.getPointAtLength(u * o.len);
        o.g.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        const op = u < 0.06 ? u / 0.06 : u > 0.94 ? (1 - u) / 0.06 : 0.96;
        o.g.setAttribute('opacity', op.toFixed(2));
      }
    });

    if (sec > engAnim.manualUntil && sec - engAnim.lastCycleSec > 4.8) {
      engAnim.lastCycleSec = sec;
      selectEnergyLane((engAnim.selectedLane + 1) % LANES.length);
    }

    let sampleSum = 0;
    engAnim.laneCards.forEach((c, i) => {
      const d = Math.sin(sec * 2.2 + i * 1.6) * (c.meta.kw * 0.015);
      const kw = c.meta.kw + d;
      sampleSum += kw;
      c.kwNode.textContent = `${kw.toFixed(1)} kW`;
      if (i === engAnim.selectedLane) {
        const amp = Math.round(c.meta.amp + d * 1.5);
        engAnim.anCard.cNode.textContent = `${kw.toFixed(1)} kW · ${amp} A`;
      }
    });

    const machKw = 420 + sampleSum;
    const gesKw = 218.6 + Math.sin(sec * 1.4) * 3.2;
    const bedasKw = machKw + 38.4;
    engAnim.totalKwTxt.textContent = `${machKw.toFixed(1)} kW`;
    engAnim.gesKwTxt.textContent = `${gesKw.toFixed(1)} kW`;
    engAnim.netKwTxt.textContent = `${bedasKw.toFixed(1)} kW`;
  }

  function loop(now) {
    if (!isSlideVisible) {
      rafId = null;
      return;
    }
    const sec = now * 0.001;
    if (activeMode === 'arch') renderArch(sec);
    else renderEnergy(sec);
    rafId = requestAnimationFrame(loop);
  }

  const titleEl = document.getElementById('topoMainTitle');
  const pillEl = document.getElementById('topoLivePill');

  document.querySelectorAll('.topo-vtab').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.topoView === 'energy' ? 'energy' : 'arch';
      activeMode = mode;
      document.querySelectorAll('.topo-vtab').forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      svgArch.classList.toggle('active', mode === 'arch');
      svgEnergy.classList.toggle('active', mode === 'energy');
      if (titleEl) {
        titleEl.textContent = mode === 'arch'
          ? '3B Uygulama, Edge & Lokal Sunucu Veri Mimarisi'
          : '3B Makine Bazlı Akım Trafosu & Enerji Analizörü Akışı';
      }
      if (pillEl) {
        pillEl.textContent = mode === 'arch'
          ? '3B OT / IT MİMARİSİ'
          : '56 ANALİZÖR · 168 AKIM TRAFOSU';
      }
      const sec = performance.now() * 0.001;
      engAnim.lastCycleSec = sec;
      if (mode === 'arch') renderArch(sec);
      else renderEnergy(sec);
    });
  });

  renderArch(1.0);
  renderEnergy(1.0);

  // Support ?topo=energy URL query parameter for direct testing/linking
  const topoQs = new URLSearchParams(window.location.search);
  if (topoQs.get('topo') === 'energy') {
    const eBtn = document.querySelector('.topo-vtab[data-topo-view="energy"]');
    if (eBtn) eBtn.click();
  }

  window.setTopologyActive = function (visible) {
    isSlideVisible = !!visible;
    if (isSlideVisible && !rafId) {
      engAnim.lastCycleSec = performance.now() * 0.001;
      rafId = requestAnimationFrame(loop);
    }
  };

  const sTopo = document.getElementById('sTopo');
  if (sTopo && sTopo.classList.contains('active')) {
    window.setTopologyActive(true);
  }
})();
