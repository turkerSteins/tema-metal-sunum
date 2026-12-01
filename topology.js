'use strict';

/* ═══════════════════════════════════════════════════════════════════════════
   TEMA METAL × CODEMASTER — EXECUTIVE MINIMALIST TOPOLOGY ENGINE
   Scene 1 (#topoSvgArch)  : Clean 4-Stage OT/IT & On-Premise Data Architecture
   Scene 2 (#topoSvgEnergy): Single-Line Hero Anatomy of 3-Phase Current
                             Transformers (3× CT) + Digital Energy Analyzer + EMS
═══════════════════════════════════════════════════════════════════════════ */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const svgArch = document.getElementById('topoSvgArch');
  const svgEnergy = document.getElementById('topoSvgEnergy');
  if (!svgArch || !svgEnergy) return;

  function el(tag, attrs = {}, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  const txt = (p, x, y, size, fill, str, extra = {}) =>
    el('text', { x, y, 'font-size': size, fill, 'font-weight': 600, ...extra }, p, str);

  // Sample a polyline path [{x,y}, ...] at normalized distance u in [0,1]
  function buildPolySampler(pts) {
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0];
      const dy = pts[i + 1][1] - pts[i][1];
      const len = Math.hypot(dx, dy);
      segs.push({ x0: pts[i][0], y0: pts[i][1], dx, dy, len, start: total });
      total += len;
    }
    return (u) => {
      const target = Math.max(0, Math.min(1, u)) * total;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        if (target <= s.start + s.len || i === segs.length - 1) {
          const f = s.len > 0 ? (target - s.start) / s.len : 0;
          return [s.x0 + s.dx * f, s.y0 + s.dy * f];
        }
      }
      return pts[0];
    };
  }

  function addExecutiveDefs(svg, pfx) {
    const defs = el('defs', {}, svg);

    const bg = el('radialGradient', { id: `${pfx}Bg`, cx: '50%', cy: '42%', r: '70%' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#0b182e' }, bg);
    el('stop', { offset: '100%', 'stop-color': '#050b16' }, bg);

    const dots = el('pattern', { id: `${pfx}Dots`, width: 36, height: 36, patternUnits: 'userSpaceOnUse' }, defs);
    el('circle', { cx: 18, cy: 18, r: 1.1, fill: '#38bdf8', opacity: 0.14 }, dots);

    const card = el('linearGradient', { id: `${pfx}Card`, x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#101e36', 'stop-opacity': '0.96' }, card);
    el('stop', { offset: '100%', 'stop-color': '#081121', 'stop-opacity': '0.98' }, card);

    const subCard = el('linearGradient', { id: `${pfx}Sub`, x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#0d192e', 'stop-opacity': '0.95' }, subCard);
    el('stop', { offset: '100%', 'stop-color': '#070f1e', 'stop-opacity': '0.98' }, subCard);

    const ctBody = el('linearGradient', { id: `${pfx}CtBody`, x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
    el('stop', { offset: '0%', 'stop-color': '#475569' }, ctBody);
    el('stop', { offset: '50%', 'stop-color': '#1e293b' }, ctBody);
    el('stop', { offset: '100%', 'stop-color': '#0f172a' }, ctBody);

    const glow = el('filter', { id: `${pfx}Glow`, x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
    el('feGaussianBlur', { stdDeviation: '4', result: 'b' }, glow);
    const fm = el('feMerge', {}, glow);
    el('feMergeNode', { in: 'b' }, fm);
    el('feMergeNode', { in: 'SourceGraphic' }, fm);

    const shadow = el('filter', { id: `${pfx}Shadow`, x: '-15%', y: '-15%', width: '130%', height: '140%' }, defs);
    el('feDropShadow', { dx: 0, dy: 12, stdDeviation: 12, 'flood-color': '#000', 'flood-opacity': '0.5' }, shadow);

    el('rect', { width: 1800, height: 840, fill: `url(#${pfx}Bg)` }, svg);
    el('rect', { width: 1800, height: 840, fill: `url(#${pfx}Dots)` }, svg);
    return defs;
  }

  function cleanCard(parent, pfx, x, y, w, h, borderCol = '#223859', borderOp = '0.7') {
    const g = el('g', {}, parent);
    el('rect', {
      x, y, width: w, height: h, rx: 18,
      fill: `url(#${pfx}Card)`,
      stroke: borderCol, 'stroke-opacity': borderOp, 'stroke-width': 1.5,
      filter: `url(#${pfx}Shadow)`
    }, g);
    el('line', {
      x1: x + 20, x2: x + w - 20, y1: y + 1.5, y2: y + 1.5,
      stroke: '#ffffff', 'stroke-opacity': '0.12', 'stroke-width': 1
    }, g);
    return g;
  }

  function pillBadge(parent, x, y, w, label, col) {
    el('rect', { x, y, width: w, height: 24, rx: 12, fill: col, 'fill-opacity': '0.13', stroke: col, 'stroke-opacity': '0.5', 'stroke-width': 1 }, parent);
    txt(parent, x + w / 2, y + 16, 10.5, col, label, { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 700, 'letter-spacing': '.06em' });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     SCENE 1: SADE VE KURUMSAL UYGULAMA & VERİ MİMARİSİ (#topoSvgArch)
  ═════════════════════════════════════════════════════════════════════════ */
  const archPulses = [];

  {
    const defs = addExecutiveDefs(svgArch, 'a');

    const cpMon = el('clipPath', { id: 'cleanMonClip' }, defs);
    el('rect', { x: 1384, y: 148, width: 312, height: 182, rx: 8 }, cpMon);
    const cpTab = el('clipPath', { id: 'cleanTabClip' }, defs);
    el('rect', { x: 1516, y: 266, width: 204, height: 122, rx: 8 }, cpTab);

    // Column Header Step Titles
    const headers = [
      [226, '01 · SAHA EKİPMANLARI', '#38bdf8'],
      [650, '02 · EDGE & OT AĞI', '#f59e0b'],
      [1084, '03 · LOKAL SUNUCULAR', '#10b981'],
      [1548, '04 · UYGULAMA PLATFORMU', '#38bdf8']
    ];
    headers.forEach(([cx, title, col]) => {
      pillBadge(svgArch, cx - 108, 30, 216, title, col);
    });

    const pipeGroup = el('g', {}, svgArch);
    const orbGroup = el('g', {}, svgArch);

    function addOrthoConduit(pts, col, count, speed) {
      const d = pts.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ');
      el('path', { d, fill: 'none', stroke: col, 'stroke-width': 6, opacity: 0.09, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, pipeGroup);
      el('path', { d, fill: 'none', stroke: col, 'stroke-width': 2, opacity: 0.45, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, pipeGroup);
      const sample = buildPolySampler(pts);
      for (let i = 0; i < count; i++) {
        const g = el('g', {}, orbGroup);
        el('circle', { r: 6.5, fill: col, opacity: 0.28, filter: 'url(#aGlow)' }, g);
        el('circle', { r: 3.2, fill: '#ffffff' }, g);
        archPulses.push({ sample, g, speed, offset: i / count });
      }
    }

    // Orthogonal, zero-crossing conduits between the 4 stages
    addOrthoConduit([[396, 178], [444, 178], [444, 246], [492, 246]], '#38bdf8', 2, 0.34);
    addOrthoConduit([[396, 392], [444, 392], [444, 272], [492, 272]], '#f59e0b', 2, 0.30);
    addOrthoConduit([[396, 606], [444, 606], [444, 566], [492, 566]], '#10b981', 2, 0.32);
    addOrthoConduit([[650, 394], [650, 434]], '#38bdf8', 1, 0.45);
    addOrthoConduit([[808, 260], [858, 260], [858, 198], [908, 198]], '#f59e0b', 2, 0.34);
    addOrthoConduit([[808, 566], [858, 566], [858, 220], [908, 220]], '#38bdf8', 3, 0.36);
    addOrthoConduit([[1084, 286], [1084, 326]], '#10b981', 2, 0.48);
    addOrthoConduit([[1072, 496], [1072, 536]], '#a855f7', 1, 0.42);
    addOrthoConduit([[1096, 536], [1096, 496]], '#10b981', 1, 0.42);
    addOrthoConduit([[1260, 410], [1352, 410]], '#38bdf8', 3, 0.38);

    // ── STAGE 01: SAHA EKİPMANLARI (3 Clean Cards) ──
    {
      // 1A: PLC'li Hatlar
      const c1 = cleanCard(svgArch, 'a', 56, 84, 340, 188, '#38bdf8', '0.35');
      el('rect', { x: 78, y: 108, width: 52, height: 52, rx: 12, fill: '#0b223e', stroke: '#38bdf8', 'stroke-width': 1.5 }, c1);
      el('rect', { x: 90, y: 120, width: 12, height: 12, rx: 2, fill: '#10b981' }, c1);
      el('rect', { x: 90, y: 136, width: 12, height: 12, rx: 2, fill: '#10b981' }, c1);
      el('line', { x1: 108, x2: 118, y1: 126, y2: 126, stroke: '#7dd3fc', 'stroke-width': 2 }, c1);
      el('line', { x1: 108, x2: 118, y1: 142, y2: 142, stroke: '#7dd3fc', 'stroke-width': 2 }, c1);
      pillBadge(c1, 282, 108, 92, '56 PLC HATTI', '#38bdf8');
      txt(c1, 144, 132, 18.5, '#ffffff', 'Endüstriyel PLC Ağı', { class: 'tf-display', 'font-weight': 800 });
      txt(c1, 144, 154, 12.5, '#7dd3fc', 'SIMATIC ET 200SP · PROFINET', { class: 'tf-mono' });
      txt(c1, 78, 196, 13.5, '#cbd5e1', 'Dilme, V-Kesim, Boy Kesim, Toroid ve Unicore');
      txt(c1, 78, 218, 13.5, '#94a3b8', 'hatlarından anlık hız, metraj ve çevrim okuma.');

      // 1B: Pano Retrofit
      const c2 = cleanCard(svgArch, 'a', 56, 298, 340, 188, '#f59e0b', '0.35');
      el('rect', { x: 78, y: 322, width: 52, height: 52, rx: 12, fill: '#271a07', stroke: '#f59e0b', 'stroke-width': 1.5 }, c2);
      el('path', { d: 'M 88 354 H 98 V 338 H 110 V 354 H 120', fill: 'none', stroke: '#fcd34d', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, c2);
      pillBadge(c2, 278, 322, 96, 'DI / DO MODÜL', '#f59e0b');
      txt(c2, 144, 346, 18.5, '#ffffff', 'Pano & Röle Retrofit', { class: 'tf-display', 'font-weight': 800 });
      txt(c2, 144, 368, 12.5, '#fcd34d', 'PS · Röle R1/R2 · S7-1200', { class: 'tf-mono' });
      txt(c2, 78, 410, 13.5, '#cbd5e1', 'Klasik eksantrik preslerde pano içi klemens');
      txt(c2, 78, 432, 13.5, '#94a3b8', 'bağlantısıyla vuruş, kalıp ve duruş sinyali.');

      // 1C: Terazi, Barkod & Kiosk
      const c3 = cleanCard(svgArch, 'a', 56, 512, 340, 188, '#10b981', '0.35');
      el('rect', { x: 78, y: 536, width: 52, height: 52, rx: 12, fill: '#06281f', stroke: '#10b981', 'stroke-width': 1.5 }, c3);
      [90, 96, 101, 108, 114, 118].forEach((bx, bi) => el('rect', { x: bx, y: 549, width: bi % 2 ? 3 : 1.6, height: 26, fill: '#6ee7b7' }, c3));
      pillBadge(c3, 274, 536, 100, '25+25 NOKTA', '#10b981');
      txt(c3, 144, 560, 18.5, '#ffffff', 'Terazi, Barkod & Kiosk', { class: 'tf-display', 'font-weight': 800 });
      txt(c3, 144, 582, 12.5, '#6ee7b7', 'El Terminali · Analizör · Andon', { class: 'tf-mono' });
      txt(c3, 78, 624, 13.5, '#cbd5e1', '25 hassas terazi, barkod – iş emri kilidi,');
      txt(c3, 78, 646, 13.5, '#94a3b8', '56 makine enerji analizörü ve operatör ekranları.');

      txt(svgArch, 226, 742, 12.5, '#64748b', 'TEMA METAL SAHA KATMANI (A · C · D BLOKLARI)', { 'text-anchor': 'middle', class: 'tf-mono' });
    }

    // ── STAGE 02: CODEBOX EDGE & İZOLE OT AĞI ──
    {
      // 2A: CodeBox Edge
      const e1 = cleanCard(svgArch, 'a', 492, 120, 316, 274, '#f59e0b', '0.42');
      pillBadge(e1, 514, 142, 124, 'MCS SAĞLAYICI', '#f59e0b');
      // Clean Minimalist SIMATIC Nanobox Edge Illustration
      const nb = el('g', { transform: 'translate(556 184)' }, e1);
      el('rect', { width: 188, height: 68, rx: 8, fill: '#16243b', stroke: '#64748b', 'stroke-width': 1.5 }, nb);
      for (let i = 0; i < 9; i++) {
        const fx = i < 2 ? 12 + i * 14 : 74 + (i - 2) * 15;
        el('rect', { x: fx, y: 6, width: 7, height: 56, rx: 1.5, fill: '#293b56' }, nb);
      }
      el('rect', { x: 42, y: 2, width: 24, height: 64, fill: '#0d9488', 'fill-opacity': '0.28', stroke: '#2dd4bf', 'stroke-width': 1 }, nb);
      [88, 104, 120, 136].forEach(cx => el('circle', { cx, cy: 50, r: 3, fill: '#10b981' }, nb));

      txt(e1, 650, 286, 20, '#ffffff', 'CodeBox Edge & Edge Hub', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
      txt(e1, 650, 314, 13.5, '#cbd5e1', 'Çoklu makine kümelerinden yüksek hızlı veri', { 'text-anchor': 'middle' });
      txt(e1, 650, 336, 13.5, '#94a3b8', 'toplar; kesintide Store & Forward tamponlar.', { 'text-anchor': 'middle' });
      pillBadge(e1, 552, 354, 196, 'SIFIR VERİ KAYBI GARANTİSİ', '#10b981');

      // 2B: Tema Metal İzole OT Ağı
      const e2 = cleanCard(svgArch, 'a', 492, 434, 316, 266, '#38bdf8', '0.42');
      pillBadge(e2, 514, 456, 154, 'TEMA METAL ALTYAPISI', '#38bdf8');
      // Clean Switch Vector
      const sw = el('g', { transform: 'translate(546 498)' }, e2);
      el('rect', { width: 208, height: 58, rx: 8, fill: '#0b182d', stroke: '#38bdf8', 'stroke-opacity': '0.6', 'stroke-width': 1.5 }, sw);
      for (let p = 0; p < 6; p++) {
        el('rect', { x: 14 + p * 24, y: 18, width: 16, height: 18, rx: 2.5, fill: '#1e293b', stroke: '#10b981', 'stroke-width': 1.2 }, sw);
      }
      el('rect', { x: 164, y: 16, width: 32, height: 22, rx: 3, fill: '#082f49', stroke: '#38bdf8', 'stroke-width': 1.3 }, sw);
      txt(sw, 180, 31, 8, '#7dd3fc', 'FIBER', { 'text-anchor': 'middle', class: 'tf-mono' });

      txt(e2, 650, 594, 20, '#ffffff', 'İzole Endüstriyel OT Ağı', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
      txt(e2, 650, 622, 13.5, '#cbd5e1', 'A, C ve D bloklarını birleştiren güvenli', { 'text-anchor': 'middle' });
      txt(e2, 650, 644, 13.5, '#94a3b8', 'endüstriyel switch ve fiber haberleşme omurgası.', { 'text-anchor': 'middle' });
      txt(e2, 650, 676, 11.5, '#7dd3fc', 'PROFINET · OPC-UA · MODBUS TCP', { 'text-anchor': 'middle', class: 'tf-mono' });

      txt(svgArch, 650, 742, 12.5, '#64748b', 'UÇTAN MERKEZE GÜVENLİ HABERLEŞME', { 'text-anchor': 'middle', class: 'tf-mono' });
    }

    // ── STAGE 03: TEMA METAL ON-PREMISE SUNUCULAR (Clean Vault) ──
    {
      el('rect', { x: 894, y: 74, width: 380, height: 636, rx: 22, fill: '#071520', 'fill-opacity': '0.55', stroke: '#10b981', 'stroke-opacity': '0.45', 'stroke-dasharray': '8 6', 'stroke-width': 1.5 }, svgArch);

      // 3A: Veri Toplama Servisi
      const s1 = cleanCard(svgArch, 'a', 908, 124, 352, 162, '#38bdf8', '0.4');
      pillBadge(s1, 928, 144, 128, 'MCS 7/24 SERVİS', '#38bdf8');
      txt(s1, 928, 194, 19, '#ffffff', 'CodeMaster Veri Toplama', { class: 'tf-display', 'font-weight': 800 });
      txt(s1, 928, 222, 13.5, '#cbd5e1', 'Sahadaki 56 PLC, EdgeBox, terazi, GES ve');
      txt(s1, 928, 244, 13.5, '#94a3b8', 'BEDAŞ verilerini gerçek zamanlı işleyen motor.');

      // 3B: Tema Metal Lokal SQL & Web Sunucu
      const s2 = cleanCard(svgArch, 'a', 908, 326, 352, 170, '#10b981', '0.55');
      pillBadge(s2, 928, 346, 208, 'TEMA METAL LOKAL SUNUCULAR', '#10b981');
      // Clean Minimal SQL Cylinder Icon on Top-Right
      const cyl = el('g', { transform: 'translate(1222 368)' }, s2);
      el('path', { d: 'M -20 -12 V 18 C -20 25, 20 25, 20 18 V -12', fill: '#064e3b', stroke: '#34d399', 'stroke-width': 1.6 }, cyl);
      el('ellipse', { cx: 0, cy: -12, rx: 20, ry: 6.5, fill: '#065f46', stroke: '#6ee7b7', 'stroke-width': 1.6 }, cyl);
      txt(cyl, 0, 10, 9, '#ecfdf5', 'SQL', { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });

      txt(s2, 928, 398, 19, '#ffffff', 'SQL DB & Web Server', { class: 'tf-display', 'font-weight': 800 });
      txt(s2, 928, 426, 13.5, '#cbd5e1', 'Tüm veriler dış buluta çıkmadan %100');
      txt(s2, 928, 448, 13.5, '#6ee7b7', 'Tema Metal’in kendi sunucularında saklanır.');

      // 3C: ERP Köprüsü
      const s3 = cleanCard(svgArch, 'a', 908, 536, 352, 158, '#a855f7', '0.45');
      pillBadge(s3, 928, 556, 158, 'ÇİFT YÖNLÜ ENTEGRASYON', '#a855f7');
      txt(s3, 928, 604, 19, '#ffffff', 'Tema Metal ERP Köprüsü', { class: 'tf-display', 'font-weight': 800 });
      txt(s3, 928, 632, 13.5, '#cbd5e1', 'İş emri indirme, rulo/dilim barkod teyidi,');
      txt(s3, 928, 654, 13.5, '#94a3b8', 'anlık stok düşümü ve otomatik irsaliye.');

      txt(svgArch, 1084, 742, 12.5, '#6ee7b7', '%100 ON-PREMISE · KURUMSAL VERİ GÜVENLİĞİ', { 'text-anchor': 'middle', class: 'tf-mono' });
    }

    // ── STAGE 04: CODEMASTER MES / EMS PLATFORMU ──
    {
      const p4 = cleanCard(svgArch, 'a', 1352, 84, 392, 616, '#38bdf8', '0.5');

      // Crisp Monitor + Tablet Preview
      el('rect', { x: 1380, y: 124, width: 320, height: 210, rx: 12, fill: '#040913', stroke: '#334e73', 'stroke-width': 1.8, filter: 'url(#aShadow)' }, p4);
      el('circle', { cx: 1394, cy: 136, r: 3, fill: '#ef4444' }, p4);
      el('circle', { cx: 1404, cy: 136, r: 3, fill: '#f59e0b' }, p4);
      el('circle', { cx: 1414, cy: 136, r: 3, fill: '#10b981' }, p4);
      txt(p4, 1428, 140, 9.5, '#94a3b8', 'CodeMaster Web · Yönetim Kokpiti', { class: 'tf-mono' });
      el('image', { href: 'images/Cokcpit_Dashboard.png', x: 1384, y: 148, width: 312, height: 182, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#cleanMonClip)' }, p4);

      el('rect', { x: 1512, y: 244, width: 212, height: 148, rx: 12, fill: '#040913', stroke: '#10b981', 'stroke-width': 2, filter: 'url(#aShadow)' }, p4);
      txt(p4, 1618, 259, 9, '#6ee7b7', 'TABLET · 3D DİJİTAL İKİZ', { 'text-anchor': 'middle', class: 'tf-mono' });
      el('image', { href: 'images/Tema_Dashboard.png', x: 1516, y: 266, width: 204, height: 122, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#cleanTabClip)' }, p4);

      txt(p4, 1380, 428, 21, '#ffffff', 'CodeMaster MES & EMS', { class: 'tf-display', 'font-weight': 800 });
      txt(p4, 1380, 452, 13.5, '#94a3b8', 'Web, tablet ve mobilden gerçek zamanlı izleme');

      const feats = [
        '3D Fabrika Dijital İkizi & 56 Hat Canlı Durum',
        'OEE, Vardiya Üretim Cetveli & Duruş Analizi',
        'El Terminali Barkod Kilidi & Tam Lot İzlenebilirlik',
        'Makine Bazlı Enerji (EMS), GES & WhatsApp Uyarı'
      ];
      feats.forEach((fStr, fi) => {
        const fy = 482 + fi * 34;
        el('circle', { cx: 1390, cy: fy - 4, r: 4, fill: '#10b981' }, p4);
        txt(p4, 1404, fy, 13.2, '#e2e8f0', fStr);
      });

      el('rect', { x: 1380, y: 626, width: 336, height: 48, rx: 12, fill: '#f8fafc' }, p4);
      txt(p4, 1398, 655, 12, '#0f172a', 'Powered by', { class: 'tf-display', 'font-weight': 700 });
      el('image', { href: 'images/codemaster_logo.png', x: 1546, y: 632, width: 154, height: 36, preserveAspectRatio: 'xMidYMid meet' }, p4);

      txt(svgArch, 1548, 742, 12.5, '#64748b', 'MCS UYGULAMA & KARAR DESTEK KATMANI', { 'text-anchor': 'middle', class: 'tf-mono' });
    }
  }

  /* ═════════════════════════════════════════════════════════════════════════
     SCENE 2: KRİSTAL NETLİĞİNDE MAKİNE BAZLI AKIM TRAFOSU (3× CT) & ANALİZÖR
  ═════════════════════════════════════════════════════════════════════════ */
  const MACHINES = [
    { code: 'ADL-01', block: 'A BLOK', name: 'Dilme Hattı', img: 'assets/flow/slitter.png', kw: 84.6, amp: 138.4, pf: '0.95', spec: 14.2, col: '#38bdf8' },
    { code: 'CPR-25', block: 'C BLOK', name: '25T Pres Hattı', img: 'assets/flow/press.png', kw: 32.4, amp: 53.8, pf: '0.91', spec: 18.6, col: '#f59e0b' },
    { code: 'KSM-02', block: 'D BLOK', name: 'Boy Kesim Hattı', img: 'assets/flow/shear.png', kw: 46.8, amp: 76.2, pf: '0.93', spec: 11.8, col: '#10b981' },
    { code: 'UNC-01', block: 'A BLOK', name: 'Unicore Hattı', img: 'assets/flow/unicore.png', kw: 28.5, amp: 46.6, pf: '0.96', spec: 9.4, col: '#a855f7' }
  ];

  const eState = {
    selectedIdx: 0,
    manualLockUntil: 0,
    lastSwitchSec: 0,
    cableOrbs: [],
    ctSecondaryOrbs: [],
    modbusOrbs: [],
    ctAuras: [],
    heroImg: null,
    heroGlow: null,
    heroTitle: null,
    lcdMachine: null,
    lcdKw: null,
    lcdPf: null,
    lcdL1: null,
    lcdL2: null,
    lcdL3: null,
    lcdSpec: null,
    lcdWave: null,
    pills: []
  };

  {
    addExecutiveDefs(svgEnergy, 'e');

    // Top Clean Summary Pill
    const topBar = cleanCard(svgEnergy, 'e', 330, 20, 1140, 44, '#38bdf8', '0.35');
    el('circle', { cx: 364, cy: 42, r: 5, fill: '#10b981', filter: 'url(#eGlow)' }, topBar);
    const topLine = el('text', { x: 912, y: 47, 'font-size': 13.5, 'text-anchor': 'middle' }, topBar);
    el('tspan', { fill: '#e2e8f0', 'font-weight': 700 }, topLine, '56 Makinenin Tamamında Standart Yapı:   ');
    el('tspan', { fill: '#38bdf8', class: 'tf-mono', 'font-weight': 700 }, topLine, '3× Akım Trafosu (CT)  ➔  Enerji Analizörü  ➔  CodeMaster EMS');

    // ── STAGE A (LEFT): 3 FAZ ANA ENERJİ BESLEMESİ (x = 56..236) ──
    const src = cleanCard(svgEnergy, 'e', 56, 152, 180, 344, '#334e73', '0.7');
    pillBadge(src, 76, 174, 140, '400V AC · 50 Hz', '#38bdf8');
    txt(src, 146, 226, 18, '#ffffff', '3 Faz Bara', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
    txt(src, 146, 250, 12.5, '#94a3b8', 'BEDAŞ Şebeke', { 'text-anchor': 'middle' });
    txt(src, 146, 270, 12.5, '#6ee7b7', '+ 6 İnverter GES', { 'text-anchor': 'middle', 'font-weight': 700 });

    const PHASE_LINES = [
      { label: 'L1', y: 230, col: '#fb7185' },
      { label: 'L2', y: 325, col: '#fbbf24' },
      { label: 'L3', y: 420, col: '#38bdf8' }
    ];

    PHASE_LINES.forEach(ph => {
      el('rect', { x: 184, y: ph.y - 13, width: 40, height: 26, rx: 6, fill: '#07101f', stroke: ph.col, 'stroke-width': 1.4 }, src);
      txt(src, 204, ph.y + 4.5, 11.5, ph.col, ph.label, { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });
    });

    // ── 3D PASS-THROUGH LAYERS FOR CABLES & 3× CURRENT TRANSFORMERS (x = 236..610) ──
    // Layer 1: Back half of the 3 Toroidal Current Transformers (x = 390)
    const ctBackLayer = el('g', {}, svgEnergy);
    // Layer 2: Thick 3-Phase Power Cables + Smooth Current Pulses passing THROUGH the CTs!
    const cableLayer = el('g', {}, svgEnergy);
    // Layer 3: Front half of the 3 Toroidal Current Transformers (overlaps cable for true 3D pass-through!)
    const ctFrontLayer = el('g', {}, svgEnergy);

    const CT_X = 392;

    // Clean Orthogonal Secondary Measurement Conduit from CT Caps (x=428) -> Analyzer Top Center (x=1100, y=144)
    const secLineGroup = el('g', {}, svgEnergy);
    const secOrbGroup = el('g', {}, svgEnergy);
    const secPts = [[428, 382], [428, 104], [1100, 104], [1100, 144]];
    [192, 287, 382].forEach(sy => {
      el('line', { x1: CT_X + 14, x2: 428, y1: sy, y2: sy, stroke: '#00f2fe', 'stroke-width': 2, opacity: 0.75 }, secLineGroup);
      el('circle', { cx: 428, cy: sy, r: 3, fill: '#00f2fe' }, secLineGroup);
    });
    el('path', {
      d: 'M 428 382 V 104 H 1100 V 144',
      fill: 'none', stroke: '#00f2fe', 'stroke-width': 6, opacity: 0.09, 'stroke-linejoin': 'round'
    }, secLineGroup);
    el('path', {
      d: 'M 428 382 V 104 H 1100 V 144',
      fill: 'none', stroke: '#00f2fe', 'stroke-width': 2.2, 'stroke-dasharray': '6 5', opacity: 0.78, 'stroke-linejoin': 'round'
    }, secLineGroup);
    el('rect', { x: 610, y: 88, width: 310, height: 30, rx: 15, fill: '#081529', stroke: '#00f2fe', 'stroke-opacity': '0.5', 'stroke-width': 1.2 }, secLineGroup);
    txt(secLineGroup, 765, 107.5, 11.5, '#a5f3fc', 'CT Sekonder Ölçüm Sinyali (S1 / S2 ➔ Analizör)', { 'text-anchor': 'middle', class: 'tf-mono' });

    const secSampler = buildPolySampler(secPts);
    for (let i = 0; i < 3; i++) {
      const g = el('g', {}, secOrbGroup);
      el('circle', { r: 6, fill: '#00f2fe', opacity: 0.3, filter: 'url(#eGlow)' }, g);
      el('circle', { r: 3, fill: '#ffffff' }, g);
      eState.ctSecondaryOrbs.push({ sample: secSampler, g, offset: i / 3 });
    }

    PHASE_LINES.forEach((ph, pi) => {
      const y = ph.y;

      // 1) Breathing induction aura + Back Half of Toroidal CT (drawn behind cable)
      const aura = el('ellipse', { cx: CT_X, cy: y, rx: 22, ry: 38, fill: 'none', stroke: '#00f2fe', 'stroke-width': 2, opacity: 0.35, filter: 'url(#eGlow)' }, ctBackLayer);
      eState.ctAuras.push(aura);

      // Left/Back half of donut ring
      el('path', {
        d: `M ${CT_X} ${y - 31} A 16 31 0 0 0 ${CT_X} ${y + 31}`,
        fill: 'none', stroke: '#1e293b', 'stroke-width': 14, 'stroke-linecap': 'butt'
      }, ctBackLayer);
      el('path', {
        d: `M ${CT_X} ${y - 31} A 16 31 0 0 0 ${CT_X} ${y + 31}`,
        fill: 'none', stroke: '#475569', 'stroke-width': 10, 'stroke-linecap': 'butt'
      }, ctBackLayer);

      // 2) Thick Insulated Phase Power Cable passing straight through the CT hole (x = 236 -> 585)
      el('line', { x1: 236, x2: 585, y1: y, y2: y, stroke: ph.col, 'stroke-width': 12, opacity: 0.12 }, cableLayer);
      el('line', { x1: 236, x2: 585, y1: y, y2: y, stroke: '#0f172a', 'stroke-width': 8 }, cableLayer);
      el('line', { x1: 236, x2: 585, y1: y, y2: y, stroke: ph.col, 'stroke-width': 5.2 }, cableLayer);

      for (let k = 0; k < 3; k++) {
        const pOrb = el('circle', { cy: y, r: 4.5, fill: '#ffffff', stroke: ph.col, 'stroke-width': 2, filter: 'url(#eGlow)' }, cableLayer);
        eState.cableOrbs.push({ orb: pOrb, offset: k / 3 + pi * 0.11 });
      }

      // 3) Front Half of Toroidal CT (drawn IN FRONT of the cable!) + Copper Windings + S1/S2 Cap
      el('path', {
        d: `M ${CT_X} ${y - 31} A 16 31 0 0 1 ${CT_X} ${y + 31}`,
        fill: 'none', stroke: '#0f172a', 'stroke-width': 15, 'stroke-linecap': 'round'
      }, ctFrontLayer);
      el('path', {
        d: `M ${CT_X} ${y - 31} A 16 31 0 0 1 ${CT_X} ${y + 31}`,
        fill: 'none', stroke: 'url(#eCtBody)', 'stroke-width': 11, 'stroke-linecap': 'round'
      }, ctFrontLayer);
      // Crisp copper coil ticks on the front arc
      [-18, -9, 0, 9, 18].forEach(dy => {
        const dx = Math.sqrt(Math.max(0, 1 - (dy * dy) / (31 * 31))) * 16;
        el('line', { x1: CT_X + dx - 5, x2: CT_X + dx + 5, y1: y + dy, y2: y + dy, stroke: '#f59e0b', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, ctFrontLayer);
      });
      // Top S1/S2 Terminal Block on CT
      el('rect', { x: CT_X - 14, y: y - 44, width: 28, height: 13, rx: 3, fill: '#0b192e', stroke: '#00f2fe', 'stroke-width': 1.4 }, ctFrontLayer);
      txt(ctFrontLayer, CT_X, y - 34.5, 8, '#a5f3fc', `CT-${pi + 1}`, { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });
    });

    // Step 01 Caption under CTs
    txt(svgEnergy, CT_X, 526, 12, '#00f2fe', 'ADIM 01', { 'text-anchor': 'middle', class: 'tf-mono', 'letter-spacing': '.1em' });
    txt(svgEnergy, CT_X, 552, 20, '#ffffff', '3× Akım Trafosu (CT)', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
    txt(svgEnergy, CT_X, 578, 13.5, '#94a3b8', 'Faz kablolarından geçen akımı', { 'text-anchor': 'middle' });
    txt(svgEnergy, CT_X, 598, 13.5, '#94a3b8', 'temassız olarak ölçer.', { 'text-anchor': 'middle' });

    // ── STAGE B (CENTER-LEFT): BÜYÜK ÜRETİM MAKİNESİ (x = 560..855) ──
    {
      const mGroup = el('g', {}, svgEnergy);
      eState.heroGlow = el('ellipse', { cx: 712, cy: 432, rx: 138, ry: 34, fill: '#38bdf8', opacity: 0.22, filter: 'url(#eGlow)' }, mGroup);
      // Isometric Platform Base
      el('polygon', { points: '556,422 712,356 868,422 712,488', fill: '#0c1c34', stroke: '#38bdf8', 'stroke-opacity': '0.5', 'stroke-width': 2 }, mGroup);
      el('polygon', { points: '556,422 712,488 712,502 556,436', fill: '#071121' }, mGroup);
      el('polygon', { points: '712,488 868,422 868,436 712,502', fill: '#0a182d' }, mGroup);

      // 3-Phase Motor Junction Box on Machine Left
      el('rect', { x: 568, y: 210, width: 32, height: 230, rx: 8, fill: '#0f1d33', stroke: '#475569', 'stroke-width': 1.6 }, mGroup);
      PHASE_LINES.forEach(ph => el('circle', { cx: 584, cy: ph.y, r: 5, fill: ph.col }, mGroup));

      eState.heroImg = el('image', {
        href: MACHINES[0].img,
        x: 590, y: 215, width: 256, height: 220,
        preserveAspectRatio: 'xMidYMid meet',
        filter: 'url(#eShadow)'
      }, mGroup);

      txt(svgEnergy, 712, 526, 12, '#38bdf8', 'İZLENEN MAKİNE', { 'text-anchor': 'middle', class: 'tf-mono', 'letter-spacing': '.1em' });
      eState.heroTitle = txt(svgEnergy, 712, 552, 20, '#ffffff', 'A Blok · Dilme Hattı (ADL-01)', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
      txt(svgEnergy, 712, 578, 13.5, '#94a3b8', 'Makinenin çektiği gerçek yük', { 'text-anchor': 'middle' });
      txt(svgEnergy, 712, 598, 13.5, '#94a3b8', 'saniye saniye takip edilir.', { 'text-anchor': 'middle' });
    }

    // ── STAGE C (CENTER-RIGHT): BÜYÜK DİJİTAL ENERJİ ANALİZÖRÜ (x = 920..1280) ──
    {
      const anCard = cleanCard(svgEnergy, 'e', 920, 144, 360, 356, '#38bdf8', '0.55');

      // Siemens SENTRON PAC Header Bezel
      el('rect', { x: 942, y: 164, width: 72, height: 20, rx: 4, fill: '#0d9488' }, anCard);
      txt(anCard, 978, 178, 10, '#ffffff', 'SIEMENS', { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 800 });
      txt(anCard, 1024, 178, 11.5, '#94a3b8', 'SENTRON PAC · ANALİZÖR', { class: 'tf-mono' });
      el('circle', { cx: 1254, cy: 174, r: 4.5, fill: '#10b981', filter: 'url(#eGlow)' }, anCard);

      // Large High-Contrast Digital LCD Screen
      el('rect', { x: 942, y: 196, width: 316, height: 252, rx: 12, fill: '#040a15', stroke: '#1e3a5f', 'stroke-width': 1.6 }, anCard);

      eState.lcdMachine = txt(anCard, 962, 222, 11, '#7dd3fc', 'AKTİF HAT: ADL-01 DİLME', { class: 'tf-mono' });
      eState.lcdPf = txt(anCard, 1238, 222, 11, '#6ee7b7', 'cosφ 0.95', { 'text-anchor': 'end', class: 'tf-mono' });

      // Big Active Power kW
      eState.lcdKw = txt(anCard, 962, 268, 40, '#ffffff', '84.6 kW', { class: 'tf-mono', 'font-weight': 800 });
      txt(anCard, 1238, 264, 12, '#38bdf8', 'ANLIK GÜÇ', { 'text-anchor': 'end', class: 'tf-mono' });

      el('line', { x1: 960, x2: 1240, y1: 284, y2: 284, stroke: '#162c4a', 'stroke-width': 1.2 }, anCard);

      // 3 Crisp Phase Current & Voltage Rows
      txt(anCard, 962, 312, 13.5, '#fb7185', 'L1 Fazı', { class: 'tf-mono', 'font-weight': 700 });
      eState.lcdL1 = txt(anCard, 1238, 312, 15, '#e2e8f0', '138.4 A   ·   230.2 V', { 'text-anchor': 'end', class: 'tf-mono' });

      txt(anCard, 962, 340, 13.5, '#fbbf24', 'L2 Fazı', { class: 'tf-mono', 'font-weight': 700 });
      eState.lcdL2 = txt(anCard, 1238, 340, 15, '#e2e8f0', '137.9 A   ·   230.4 V', { 'text-anchor': 'end', class: 'tf-mono' });

      txt(anCard, 962, 368, 13.5, '#38bdf8', 'L3 Fazı', { class: 'tf-mono', 'font-weight': 700 });
      eState.lcdL3 = txt(anCard, 1238, 368, 15, '#e2e8f0', '138.7 A   ·   230.1 V', { 'text-anchor': 'end', class: 'tf-mono' });

      // Calm Single Smooth Sinewave + Specific Energy
      el('line', { x1: 960, x2: 1240, y1: 384, y2: 384, stroke: '#162c4a', 'stroke-width': 1.2 }, anCard);
      eState.lcdSpec = txt(anCard, 962, 412, 13.5, '#6ee7b7', 'Birim: 14.2 kWh / Ton', { class: 'tf-mono', 'font-weight': 700 });
      eState.lcdWave = el('path', { d: '', fill: 'none', stroke: '#38bdf8', 'stroke-width': 2, filter: 'url(#eGlow)' }, anCard);

      // 4 Minimal Function Keys
      ['F1', 'F2', 'F3', 'F4'].forEach((fk, fi) => {
        const kx = 988 + fi * 62;
        el('rect', { x: kx, y: 460, width: 42, height: 22, rx: 5, fill: '#13233d', stroke: '#334e73', 'stroke-width': 1 }, anCard);
        txt(anCard, kx + 21, 475, 10, '#94a3b8', fk, { 'text-anchor': 'middle', class: 'tf-mono' });
      });

      txt(svgEnergy, 1100, 526, 12, '#38bdf8', 'ADIM 02', { 'text-anchor': 'middle', class: 'tf-mono', 'letter-spacing': '.1em' });
      txt(svgEnergy, 1100, 552, 20, '#ffffff', 'Makine Enerji Analizörü', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
      txt(svgEnergy, 1100, 578, 13.5, '#94a3b8', 'Akım ve gerilimden anlık kW, kWh', { 'text-anchor': 'middle' });
      txt(svgEnergy, 1100, 598, 13.5, '#94a3b8', 've birim tüketimi hesaplar.', { 'text-anchor': 'middle' });
    }

    // ── MODBUS TCP STRAIGHT CONDUIT (x = 1280 -> 1376, y = 322) ──
    {
      el('line', { x1: 1280, x2: 1376, y1: 322, y2: 322, stroke: '#10b981', 'stroke-width': 8, opacity: 0.12 }, svgEnergy);
      el('line', { x1: 1280, x2: 1376, y1: 322, y2: 322, stroke: '#10b981', 'stroke-width': 2.5 }, svgEnergy);
      txt(svgEnergy, 1328, 304, 10.5, '#6ee7b7', 'MODBUS', { 'text-anchor': 'middle', class: 'tf-mono', 'font-weight': 700 });
      txt(svgEnergy, 1328, 346, 10, '#94a3b8', 'TCP / IP', { 'text-anchor': 'middle', class: 'tf-mono' });

      const mbSample = buildPolySampler([[1280, 322], [1376, 322]]);
      for (let i = 0; i < 2; i++) {
        const g = el('g', {}, svgEnergy);
        el('circle', { r: 6.5, fill: '#10b981', opacity: 0.35, filter: 'url(#eGlow)' }, g);
        el('circle', { r: 3.2, fill: '#ffffff' }, g);
        eState.modbusOrbs.push({ sample: mbSample, g, offset: i * 0.5 });
      }
    }

    // ── STAGE D (RIGHT): CODEMASTER EMS (×56 MAKİNE ÖLÇEĞİ) (x = 1376..1744) ──
    {
      const ems = cleanCard(svgEnergy, 'e', 1376, 144, 368, 356, '#10b981', '0.5');

      // Scale Highlight Box: 56 Analizör / 168 CT
      el('rect', { x: 1398, y: 166, width: 324, height: 84, rx: 13, fill: '#071d1b', stroke: '#10b981', 'stroke-opacity': '0.55', 'stroke-width': 1.4 }, ems);
      txt(ems, 1418, 212, 36, '#34d399', '×56', { class: 'tf-mono', 'font-weight': 800 });
      txt(ems, 1502, 198, 15.5, '#ffffff', 'Tüm Makinelerde Standart', { class: 'tf-display', 'font-weight': 800 });
      txt(ems, 1502, 220, 12, '#a7f3d0', '56 Analizör · 168 Akım Trafosu', { class: 'tf-mono' });

      const benefits = [
        ['İş Emri Bazlı kWh / Ton', 'Her partinin gerçek elektrik maliyeti', '#38bdf8'],
        ['Çatı GES & BEDAŞ Mahsubu', '6 inverter GES ile canlı enerji dengesi', '#10b981'],
        ['Kayıp & Aşırı Akım Tespiti', 'Boşta çalışma ve pik yükte anlık uyarı', '#f59e0b']
      ];
      benefits.forEach(([bTitle, bSub, bCol], bi) => {
        const by = 268 + bi * 72;
        el('rect', { x: 1398, y: by, width: 324, height: 60, rx: 11, fill: 'url(#eSub)', stroke: '#1e3352', 'stroke-width': 1.2 }, ems);
        el('circle', { cx: 1420, cy: by + 30, r: 5, fill: bCol }, ems);
        txt(ems, 1438, by + 26, 15, '#ffffff', bTitle, { class: 'tf-display', 'font-weight': 800 });
        txt(ems, 1438, by + 46, 12.5, '#94a3b8', bSub);
      });

      txt(svgEnergy, 1560, 526, 12, '#10b981', 'ADIM 03', { 'text-anchor': 'middle', class: 'tf-mono', 'letter-spacing': '.1em' });
      txt(svgEnergy, 1560, 552, 20, '#ffffff', 'CodeMaster EMS Platformu', { 'text-anchor': 'middle', class: 'tf-display', 'font-weight': 800 });
      txt(svgEnergy, 1560, 578, 13.5, '#94a3b8', 'Merkezi izleme, birim maliyet', { 'text-anchor': 'middle' });
      txt(svgEnergy, 1560, 598, 13.5, '#94a3b8', 've enerji verimliliği yönetimi.', { 'text-anchor': 'middle' });
    }

    // ── BOTTOM INTERACTIVE 4-MACHINE SELECTOR BAR (y = 656..760) ──
    {
      txt(svgEnergy, 900, 646, 11.5, '#64748b', 'ÖRNEK HAT SEÇİMİ (TIKLAYARAK VEYA OTOMATİK İZLEYEBİLİRSİNİZ)', { 'text-anchor': 'middle', class: 'tf-mono', 'letter-spacing': '.08em' });

      MACHINES.forEach((m, idx) => {
        const px = 56 + idx * 428; // 4 cards * 400 + 3 gaps * 28 = 1684 -> 56..1740
        const g = el('g', { class: 'topo-bay-hit' }, svgEnergy);
        const bg = el('rect', {
          x: px, y: 662, width: 400, height: 84, rx: 15,
          fill: 'url(#eCard)', stroke: idx === 0 ? m.col : '#1e3352',
          'stroke-width': idx === 0 ? 2.2 : 1.4, filter: 'url(#eShadow)'
        }, g);
        const dot = el('circle', { cx: px + 28, cy: 704, r: 6, fill: m.col, opacity: idx === 0 ? 1 : 0.45 }, g);
        txt(g, px + 48, 697, 16.5, '#ffffff', `${m.block} · ${m.name}`, { class: 'tf-display', 'font-weight': 800 });
        txt(g, px + 48, 721, 12.5, '#94a3b8', `${m.code}  ·  ${m.spec.toFixed(1)} kWh / Ton`, { class: 'tf-mono' });
        txt(g, px + 378, 710, 18, m.col, `${m.kw.toFixed(1)} kW`, { 'text-anchor': 'end', class: 'tf-mono', 'font-weight': 800 });

        g.addEventListener('click', () => {
          applySelectedMachine(idx);
          eState.manualLockUntil = performance.now() * 0.001 + 14;
        });

        eState.pills.push({ bg, dot, col: m.col });
      });
    }
  }

  function applySelectedMachine(idx) {
    eState.selectedIdx = idx;
    const m = MACHINES[idx];
    eState.heroImg.setAttribute('href', m.img);
    eState.heroGlow.setAttribute('fill', m.col);
    eState.heroTitle.textContent = `${m.block} · ${m.name} (${m.code})`;
    eState.lcdMachine.textContent = `AKTİF HAT: ${m.code} ${m.name.toUpperCase()}`;
    eState.lcdPf.textContent = `cosφ ${m.pf}`;

    eState.pills.forEach((p, i) => {
      const on = i === idx;
      p.bg.setAttribute('stroke', on ? p.col : '#1e3352');
      p.bg.setAttribute('stroke-width', on ? '2.4' : '1.4');
      p.dot.setAttribute('opacity', on ? '1' : '0.4');
    });
  }

  /* ═════════════════════════════════════════════════════════════════════════
     CALM, REFINED 60FPS ANIMATION LOOP
  ═════════════════════════════════════════════════════════════════════════ */
  let activeMode = 'arch';
  let isSlideVisible = false;
  let rafId = null;

  function renderArch(sec) {
    archPulses.forEach(p => {
      const u = (sec * p.speed + p.offset) % 1;
      const [x, y] = p.sample(u);
      p.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const op = u < 0.1 ? u / 0.1 : u > 0.9 ? (1 - u) / 0.1 : 0.95;
      p.g.setAttribute('opacity', op.toFixed(2));
    });
  }

  function renderEnergy(sec) {
    // Gentle 5.5-second auto-showcase unless user recently clicked a machine pill
    if (sec > eState.manualLockUntil && sec - eState.lastSwitchSec > 5.5) {
      eState.lastSwitchSec = sec;
      applySelectedMachine((eState.selectedIdx + 1) % MACHINES.length);
    }

    const m = MACHINES[eState.selectedIdx];
    const flowSpeed = 0.28 + (m.kw / 140) * 0.25;

    // 1. Smooth laminar current pulses passing physically through the 3 CT rings
    eState.cableOrbs.forEach(co => {
      const u = (sec * flowSpeed + co.offset) % 1;
      co.orb.setAttribute('cx', (236 + u * 346).toFixed(1));
      const op = u < 0.08 ? u / 0.08 : u > 0.92 ? (1 - u) / 0.08 : 1;
      co.orb.setAttribute('opacity', op.toFixed(2));
    });

    // 2. Gentle breathing magnetic induction aura on the 3 CTs
    eState.ctAuras.forEach((aura, i) => {
      const b = 0.5 + 0.5 * Math.sin(sec * 3.2 - i * 0.7);
      aura.setAttribute('rx', (20 + b * 4.5).toFixed(1));
      aura.setAttribute('ry', (36 + b * 5).toFixed(1));
      aura.setAttribute('opacity', (0.2 + b * 0.35).toFixed(2));
    });

    // 3. CT Secondary Signal Orbs -> Analyzer
    eState.ctSecondaryOrbs.forEach(so => {
      const u = (sec * 0.36 + so.offset) % 1;
      const [x, y] = so.sample(u);
      so.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    });

    // 4. Modbus TCP Orbs -> CodeMaster EMS
    eState.modbusOrbs.forEach(mo => {
      const u = (sec * 0.45 + mo.offset) % 1;
      const [x, y] = mo.sample(u);
      mo.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    });

    // 5. Realistic, calm Analyzer LCD live values
    const delta = Math.sin(sec * 2.1) * (m.kw * 0.012);
    const liveKw = m.kw + delta;
    const liveAmp = m.amp + delta * 1.5;
    eState.lcdKw.textContent = `${liveKw.toFixed(1)} kW`;
    eState.lcdL1.textContent = `${liveAmp.toFixed(1)} A   ·   230.2 V`;
    eState.lcdL2.textContent = `${(liveAmp - 0.5).toFixed(1)} A   ·   230.4 V`;
    eState.lcdL3.textContent = `${(liveAmp + 0.4).toFixed(1)} A   ·   230.1 V`;
    eState.lcdSpec.textContent = `Birim: ${(m.spec + delta * 0.03).toFixed(1)} kWh / Ton`;

    // Calm mini sinewave on LCD bottom-right (x = 1138..1238, y = 408)
    let wPath = '';
    for (let x = 1138; x <= 1238; x += 4) {
      const wy = 408 + Math.sin((x - 1138) * 0.11 - sec * 5.2) * 8;
      wPath += (x === 1138 ? 'M ' : ' L ') + x + ' ' + wy.toFixed(1);
    }
    eState.lcdWave.setAttribute('d', wPath);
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
          ? 'Uygulama, Edge & Lokal Sunucu Veri Mimarisi'
          : 'Makine Bazlı Akım Trafosu (CT) & Enerji Analizörü Yapısı';
      }
      if (pillEl) {
        pillEl.textContent = mode === 'arch'
          ? 'ON-PREMISE MİMARİ'
          : '56 MAKİNE · 168 AKIM TRAFOSU';
      }
      const sec = performance.now() * 0.001;
      eState.lastSwitchSec = sec;
      if (mode === 'arch') renderArch(sec);
      else renderEnergy(sec);
    });
  });

  renderArch(1.0);
  renderEnergy(1.0);

  window.setTopologyActive = function (visible) {
    isSlideVisible = !!visible;
    if (isSlideVisible && !rafId) {
      eState.lastSwitchSec = performance.now() * 0.001;
      rafId = requestAnimationFrame(loop);
    }
  };

  const sTopo = document.getElementById('sTopo');
  if (sTopo && sTopo.classList.contains('active')) {
    window.setTopologyActive(true);
  }
})();
