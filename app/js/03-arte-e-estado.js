  const N = D.length;
  {
    const ru = D.find((c) => c.nm === "Rui Venera"),
      wa = D.find((c) => c.nm === "Wadilla Amorim");
    if (ru && wa) {
      [ru.no, wa.no] = [wa.no, ru.no];
      ru.ord = wa.i - 0.5;
    }
  }
  const ordOf = (c) => (c.ord != null ? c.ord : c.i);
  const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
  const shade = (h, k) => {
    const n = parseInt(h.slice(1), 16);
    let r = n >> 16,
      g = (n >> 8) & 255,
      b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
    return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  };
  let uid = 0;
  const PH = new Map();
  let db = null;
  const FEM = new Set([
    "Sandra Navalha",
    "Rita Fusível",
    "Bárbara Shot",
    "Rainha Purpurina",
    "Dona Fátima",
    "Gigi Karaoke",
    "Mariana Caloira",
    "Íris Feupiana",
    "Professora Clotilde",
    "Luísa Filigrana",
    "Kátia Bronze",
    "Dona Hortense",
    "Irmã Benedita",
    "Sílvia Pneu",
    "Carina Venera",
    "Albertina Seda",
    "Diana Rocha",
    "Teresa Faísca",
    "Mila Telhados",
    "Lurdes do Peixe",
    "Kika Onda",
    "Patrícia Strike",
    "Arminda Bilros",
    "Joana Leão",
    "Sara Torre",
    "Dona Celeste",
    "Clara Roteiro",
    "Rosário Pinto",
    "Mafalda Valadares",
    "Tânia Ribeiro",
    "Amélia Brás",
    "Vera Neves",
    "Lúcia Paiva",
    "Ana Gavião",
    "Madame Roleta",
    "Wallida Amorim",
    "Sofia Matos",
    "Filipa Araújo",
    "Delphine Arceneaux",
    "Ingrid Solveig",
    "Kiki Starling",
    "Gaivota Negra",
    "Francesinha Flamejante",
    "Faiança",
    "A Bruma",
    "Tia Regueifa",
    "Vanessa Lopes",
    "Rita Sobral",
    "Graça Pimenta",
    "Lola Bastos",
    "Marta Azevedo",
    "Inês Pacheco",
    "Helena Barros",
    "Wadilla Amorim",
    "Dona Glória",
    "Matilde Sá Couto",
    "Sónia Rocha",
    "Rosa da Grelha",
    "Leonor Sandemónio",
    "Catarina Lopes",
    "Beatriz Valente",
    "Joana Faria",
    "Sandra Lemos",
  ]);
  FEM12.forEach((n) => FEM.add(n));
  const EYE = ["#5b3a1e", "#3e6b8a", "#4a6b3a", "#2f1f14", "#6b4a2a"];
  function rnd(seed) {
    let x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }
  function bokeh(u, f, seed) {
    let s = "";
    for (let k = 0; k < 9; k++) {
      const x = (rnd(seed + k) * 200).toFixed(0),
        y = (20 + rnd(seed + k * 3) * 120).toFixed(0),
        r = (6 + rnd(seed + k * 7) * 16).toFixed(0);
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}b)" opacity="${(0.25 + rnd(seed + k * 11) * 0.5).toFixed(2)}"/>`;
    }
    return s;
  }
  /* Invicta 15.5: o Porto ao fundo das cartas de pessoas (ponte, Clérigos, Sé e casario), com três variações */
  function skylineP_(col, i) {
    const v = i % 3,
      far = `<path d="M0 176V150h10v-6h8v-8h10v10h12v-16l6-4 6 4v16h10v-10h14v14h8V128h3v-6h2v6h3v22h12v-8h10v10h14v-20l7-5 7 5v20h10v-12h12v14h8v-6h12v32Z" fill="${shade(col, 1.6)}" opacity=".45"/>`,
      win = (pts) => `<g fill="#ffcf7a" opacity=".85">${pts.map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="4" rx=".6"/>`).join("")}</g>`;
    if (v === 2) return far + skyline(col) + win([[6, 150], [16, 144], [30, 152], [36, 140], [110, 156], [120, 150], [137, 152], [150, 146], [167, 158], [178, 150], [189, 160]]);
    const g = `<g fill="${col}"><path d="M0 141h80v4H0Z"/><path d="M3 176V139h7v37ZM71 176V139h7v37Z"/><path d="M7 176Q40 112 74 176" stroke="${col}" stroke-width="4" fill="none"/><path d="M15 141v14M25 141v-0.5V132M35 141v-14M45 141v-14M55 141v-0.5V132M65 141v14" stroke="${col}" stroke-width="1.4"/><path d="M0 160h80v2.6H0Z"/><path d="M84 176v-22h10v-6l6-5 6 5v6h9v-12l7-6 7 6v12h6v22Z"/><path d="M133 176V122h4v-8h3v-14h3v-8l1.6-6 1.6 6v8h3v14h3v8h4v54Z"/><path d="M144.6 80v-7M142 76h5.2" stroke="${col}" stroke-width="1.2"/><path d="M160 176v-26h8v-6h6v6h4v-20h9v-4h4v4h9v46Z"/><path d="M178 124v-8l4-3 4 3v8ZM191 124v-8l4-3 4 3v8Z"/></g>`;
    const gw = g + win([[88, 160], [97, 158], [113, 162], [120, 150], [139, 132], [164, 156], [172, 158], [182, 140], [193, 140]]);
    return far + (v === 1 ? `<g transform="translate(200 0) scale(-1 1)">${gw}</g>` : gw);
  }
  /* detalhes de roupa por grupo: emblemas das gangues, crachás da polícia, costuras e tatuagens */
  function artBody_(c, L, u, o) {
    const A = L.a || [],
      f = c.f;
    let s = "";
    const crow = (x, y, k, col) =>
      `<g transform="translate(${x} ${y}) scale(${k})" fill="${col}"><path d="M-7 1Q-2-4 4-3L8-5L6-2Q9 0 6 2Q2 5-4 4L-9 7Z"/><circle cx="5" cy="-3.2" r="1.8"/><path d="M6.6-3.4l3 .4-3 1.2Z"/></g>`;
    if (!L.suit && !L.shirt && !L.tank && !L.scoop && !L.p && !ofKind(c)) {
      s += `<path d="M100 206V240" stroke="${shade(o, 0.55)}" stroke-width="1.6" opacity=".7"/><path d="M98 212h4M98 220h4M98 228h4M98 236h4" stroke="${shade(o, 1.45)}" stroke-width=".8" opacity=".6"/><path d="M42 194Q52 186 62 184M158 194Q148 186 138 184" stroke="${shade(o, 0.6)}" stroke-width="1.3" fill="none" opacity=".55"/><path d="M118 214h22l-1 6h-20Z" fill="${shade(o, 0.8)}" opacity=".7"/>`;
    }
    if (f === "R")
      s += `<path d="M52 204h30v16q0 6-15 9q-15-3-15-9Z" fill="${shade(o, 0.7)}" stroke="#9aa0a8" stroke-width="1"/>${crow(67, 214, 1.15, "#c9cdd3")}<path d="M54 205.5h26" stroke="#9aa0a8" stroke-width=".7" opacity=".6"/>`;
    else if (f === "LL")
      s += `<path d="M52 202h30v16q0 7-15 11q-15-4-15-11Z" fill="#1d2b33" stroke="#e6dcc6" stroke-width="1"/><path d="M60 222l3-11 4 4 4-4 3 11q-7 4-14 0Z" fill="#e6dcc6"/><path d="M58 225q9 4 18 0" stroke="#7fb3c4" stroke-width="1.2" fill="none"/>`;
    else if (f === "CP")
      s += `<g transform="translate(72 206)"><path d="M0-6q5-4 9-1q-5 1-9 1Z" fill="#6a8f2b"/>${[
        [0, 0],
        [4.2, 0],
        [-2.1, 3.6],
        [2.1, 3.6],
        [6.3, 3.6],
        [0, 7.2],
        [4.2, 7.2],
        [2.1, 10.8],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="url(#${u}au)" stroke="#9c7514" stroke-width=".4"/>`)
        .join("")}</g>`;
    else if (f === "lx")
      s += `<g transform="translate(58 204)"><rect width="22" height="12" rx="3" fill="#f2c230" stroke="#8a6a0a" stroke-width=".8"/><rect x="3" y="2.5" width="5" height="4" fill="#fff8d8"/><rect x="10" y="2.5" width="5" height="4" fill="#fff8d8"/><path d="M11-4v4M8-4h6" stroke="#333" stroke-width=".9"/><circle cx="6" cy="13" r="1.8" fill="#333"/><circle cx="16" cy="13" r="1.8" fill="#333"/></g>`;
    else if (f === "L") {
      const pol = L.pol || "";
      if (pol === "pji" && !A.includes("badge"))
        s += `<path d="M88 180Q100 206 112 180" stroke="url(#${u}au)" stroke-width="1.4" fill="none" stroke-dasharray="2 1.2"/><path d="M100 204l9 4v8q0 8-9 12q-9-4-9-12v-8Z" fill="url(#${u}au)" stroke="#8a6410" stroke-width=".9"/><text x="100" y="216" text-anchor="middle" font-family="Inter,sans-serif" font-size="5.4" font-weight="800" fill="#3a2a06">PJI</text>`;
      if (pol === "pji" || pol === "psi" || pol === "gni") {
        const pc = { pji: ["#16161c", "#e7b93e"], psi: ["#1d3a6b", "#e9eef6"], gni: ["#2c4a2a", "#f1e6b8"] }[pol];
        s += `<rect x="52" y="204" width="30" height="16" rx="2.5" fill="${pc[0]}" stroke="${pc[1]}" stroke-width=".9"/><text x="67" y="215" text-anchor="middle" font-family="Inter,sans-serif" font-size="7" font-weight="800" fill="${pc[1]}" letter-spacing=".6">${pol.toUpperCase()}</text>`;
        if (!A.includes("badge") && pol !== "pji") s += `<rect x="134" y="186" width="5" height="22" rx="2" fill="#1a1a1a"/><rect x="132" y="190" width="9" height="12" rx="2" fill="#2a2a2a"/>`;
      }
      if (pol === "army")
        s += `<g transform="translate(118 204)">${["#c0392b", "#2e86c1", "#f1c40f", "#27ae60", "#8e44ad", "#e67e22"].map((col, k) => `<rect x="${(k % 3) * 7}" y="${Math.floor(k / 3) * 4}" width="6.4" height="3.4" fill="${col}"/>`).join("")}<circle cx="4" cy="16" r="3" fill="url(#${u}au)"/><circle cx="12" cy="16" r="3" fill="#c9ced6"/><path d="M4 9v4M12 9v4" stroke="#c0392b" stroke-width="2"/></g>`;
    }
    /* tatuagem no pescoço (gangues) */
    if ((f === "R" || f === "LL") && c.i % 2 === 0)
      s += f === "R" ? crow(110, 166, 0.7, "#2a2a2e") : `<g transform="translate(110 163)" stroke="#23303a" stroke-width="1.1" fill="none" opacity=".85"><path d="M0-5v10M-3-3h6M-4 2q4 5 8 0"/><circle cy="-6" r="1.3"/></g>`;
    return s;
  }
  /* cicatrizes e argolas para quem anda na rua */
  function artFace_(c, L) {
    const f = c.f;
    if (!["R", "LL", "CP", "lx"].includes(f) && !L.bad) return "";
    let s = "";
    if (c.i % 3 !== 1 && !FEM.has(c.nm)) s += `<path d="M117 110l6 14" stroke="#b5473f" stroke-width="1.7" stroke-linecap="round" opacity=".75"/><path d="M117.5 115l4-1.5M119.5 120l4-1.5" stroke="#b5473f" stroke-width=".9" opacity=".6"/>`;
    if (c.i % 4 === 0 && !(L.a || []).some((a) => ["hoops", "pearl", "pstud"].includes(a))) s += `<circle cx="137" cy="128" r="3.6" fill="none" stroke="#c9ced6" stroke-width="1.6"/>`;
    return s;
  }
  function skyline(col) {
    return `<g fill="${col}"><path d="M0 176V140h14v-12l9-8 9 8v12h12v-18l9-7 9 7v18h10V96h4V82h3v-6h2v6h3v14h4v80Z"/><path d="M104 176v-30h12v-14l9-8 9 8v14h12v-20l10-8 10 8v20h14v-10l10-8 10 8v40Z"/></g>`;
  }
  function catArt(c, u) {
    const L = c.lk,
      F1 = L.fur,
      F2 = L.fur2,
      dark = /^#[0-3]/.test(F1),
      line = dark ? "#55556a" : "#3a2410",
      hy = 122;
    let g = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}b" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="${L.bg[0]}"/><stop offset="1" stop-color="${L.bg[1]}"/></radialGradient></defs><rect width="200" height="240" fill="url(#${u}b)"/><g opacity=".16" fill="#fff"><path d="M24 40l6-10 6 10M150 60l6-10 6 10"/><circle cx="170" cy="30" r="3"/><circle cx="40" cy="70" r="2.5"/></g>`;
    g += `<path d="M150 240C176 220 186 190 170 170" stroke="${F1}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M48 240C52 196 72 174 100 172C128 174 148 196 152 240Z" fill="${F1}"/><path d="M80 240C82 206 90 190 100 188C110 190 118 206 120 240Z" fill="${F2}" opacity=".85"/>`;
    if (L.fl) {
      let p = "";
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2,
          r = k % 2 ? 46 : 54;
        p += (k ? "L" : "M") + (100 + Math.cos(a) * r).toFixed(1) + " " + (hy + 6 + Math.sin(a) * r * 0.92).toFixed(1);
      }
      g += `<path d="${p}Z" fill="${F1}"/>`;
    }
    [-1, 1].forEach((d) => {
      g += `<path d="M${100 + d * 14} ${hy - 30}L${100 + d * 40} ${hy - 72}L${100 + d * 44} ${hy - 20}Z" fill="${F1}" stroke="${line}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${100 + d * 22} ${hy - 32}L${100 + d * 38} ${hy - 60}L${100 + d * 40} ${hy - 28}Z" fill="#f2a7b5" opacity=".8"/>`;
    });
    g += `<ellipse cx="100" cy="${hy}" rx="46" ry="40" fill="${F1}" stroke="${line}" stroke-width="1.5"/>`;
    if (L.calico) g += `<path d="M58 ${hy - 14}Q70 ${hy - 40} 96 ${hy - 36}Q86 ${hy - 10} 58 ${hy - 14}Z" fill="${F2}"/><path d="M142 ${hy + 4}Q132 ${hy + 30} 112 ${hy + 26}Q122 ${hy} 142 ${hy + 4}Z" fill="#f2eee6"/>`;
    if (L.tab) for (let k = -1; k <= 1; k++) g += `<path d="M${100 + k * 10} ${hy - 38}Q${100 + k * 8} ${hy - 28} ${100 + k * 10} ${hy - 22}" stroke="${F2}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
    g += `<ellipse cx="100" cy="${hy + 18}" rx="22" ry="15" fill="${dark ? "#2c2c36" : F2}"/>`;
    [-1, 1].forEach((d) => {
      const ex = 100 + d * 18,
        ey = hy - 4;
      g += `<ellipse cx="${ex}" cy="${ey}" rx="9" ry="10" fill="${L.eye}"/><ellipse cx="${ex}" cy="${ey}" rx="2.6" ry="8" fill="#0c0c10"/><circle cx="${ex - 3}" cy="${ey - 4}" r="2.4" fill="#fff"/>`;
      g += `<path d="M${100 + d * 26} ${hy + 14}L${100 + d * 58} ${hy + 8}M${100 + d * 26} ${hy + 19}L${100 + d * 60} ${hy + 20}M${100 + d * 26} ${hy + 24}L${100 + d * 56} ${hy + 32}" stroke="${dark ? "#c9c9d6" : "#fff"}" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>`;
    });
    g += `<path d="M94 ${hy + 10}L106 ${hy + 10}L100 ${hy + 17}Z" fill="#f28b9b"/><path d="M100 ${hy + 17}v5M100 ${hy + 22}q-6 5-10 1M100 ${hy + 22}q6 5 10 1" stroke="#120a05" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M62 ${hy + 38}Q100 ${hy + 52} 138 ${hy + 38}" stroke="${L.col}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="100" cy="${hy + 52}" r="6" fill="#ffd166" stroke="#a37a12" stroke-width="1.5"/>`;
    if (L.crown) g += `<path d="M76 ${hy - 44}L82 ${hy - 64}L92 ${hy - 50}L100 ${hy - 68}L108 ${hy - 50}L118 ${hy - 64}L124 ${hy - 44}Z" fill="#ffd166" stroke="#a37a12" stroke-width="2"/>`;
    return g + "</svg>";
  }
  function dogArt(c, u) {
    const L = c.lk,
      s = L.sz || 1,
      sn = L.sn || 1,
      F1 = L.fur,
      F2 = L.fur2,
      dark = /^#[0-3]/.test(F1),
      line = dark ? "#55556a" : "#3a2410",
      hy = 118;
    let g = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}b" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="${L.bg[0]}"/><stop offset="1" stop-color="${L.bg[1]}"/></radialGradient></defs><rect width="200" height="240" fill="url(#${u}b)"/><g opacity=".14" fill="#fff"><circle cx="30" cy="40" r="5"/><circle cx="44" cy="30" r="3.4"/><circle cx="20" cy="30" r="3.4"/><circle cx="32" cy="24" r="3.4"/><circle cx="172" cy="60" r="5"/><circle cx="186" cy="50" r="3.4"/><circle cx="162" cy="50" r="3.4"/><circle cx="174" cy="44" r="3.4"/></g>`;
    // corpo
    if (L.long) g += `<ellipse cx="128" cy="214" rx="86" ry="30" fill="${F1}"/><ellipse cx="128" cy="222" rx="70" ry="16" fill="${F2}" opacity=".55"/>`;
    g += `<path d="M${100 - 62 * s} 240C${100 - 58 * s} 190 ${100 - 36 * s} 168 100 166C${100 + 36 * s} 168 ${100 + 58 * s} 190 ${100 + 62 * s} 240Z" fill="${F1}"/>`;
    if (L.pts || L.mask === 1) g += `<path d="M${100 - 24 * s} 240C${100 - 22 * s} 206 ${100 - 12 * s} 188 100 186C${100 + 12 * s} 188 ${100 + 22 * s} 206 ${100 + 24 * s} 240Z" fill="${F2}" opacity=".9"/>`;
    else if (!dark || L.spots) g += `<path d="M${100 - 26 * s} 240C${100 - 22 * s} 204 ${100 - 12 * s} 186 100 184C${100 + 12 * s} 186 ${100 + 22 * s} 204 ${100 + 26 * s} 240Z" fill="${L.spots ? F1 : F2}" opacity=".8"/>`;
    // pelo fofo
    if (L.fl) {
      let p = "";
      for (let k = 0; k < 22; k++) {
        const a = (k / 22) * Math.PI * 2,
          r = (k % 2 ? 50 : 60) * s;
        p += (k ? "L" : "M") + (100 + Math.cos(a) * r * 1.04).toFixed(1) + " " + (hy + 4 + Math.sin(a) * r * 0.98).toFixed(1);
      }
      g += `<path d="${p}Z" fill="${F1}"/><path d="${p}Z" fill="none" stroke="${F2}" stroke-width="2" opacity=".55"/>`;
    }
    // orelhas
    const eL = L.eL || 1;
    if (L.ear === "up" || L.ear === "big") {
      const w = L.ear === "big" ? 34 : 22,
        hh = (L.ear === "big" ? 54 : 50) * eL;
      [-1, 1].forEach((d) => {
        const bx = 100 + d * 30 * s,
          tx = 100 + d * (L.ear === "big" ? 62 : 40) * s;
        g += `<path d="M${bx - d * w * 0.2 * s} ${hy - 30 * s}L${tx} ${hy - 30 * s - hh * s}L${bx + d * w * s} ${hy - 10 * s}Z" fill="${F1}" stroke="${line}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${bx + d * w * 0.15 * s} ${hy - 30 * s}L${tx - d * 4 * s} ${hy - 30 * s - hh * 0.75 * s}L${bx + d * w * 0.75 * s} ${hy - 16 * s}Z" fill="${L.ear === "big" ? "#e8a0a8" : F2}" opacity=".8"/>`;
      });
    } else if (L.ear === "fold") {
      [-1, 1].forEach((d) => {
        const bx = 100 + d * 34 * s;
        g += `<path d="M${bx - d * 6 * s} ${hy - 34 * s}Q${bx + d * 22 * s} ${hy - 62 * s * eL} ${bx + d * 30 * s} ${hy - 24 * s}Q${bx + d * 18 * s} ${hy - 26 * s} ${bx + d * 8 * s} ${hy - 14 * s}Z" fill="${L.mask === 1 || L.pts ? F2 : F1}" stroke="${line}" stroke-width="1.5" stroke-linejoin="round"/>`;
      });
    } else {
      [-1, 1].forEach((d) => {
        const bx = 100 + d * 38 * s;
        g += `<path d="M${bx - d * 4 * s} ${hy - 34 * s}Q${bx + d * 26 * s} ${hy - 30 * s} ${bx + d * 22 * s} ${hy + 20 * s * eL}Q${bx + d * 16 * s} ${hy + 34 * s * eL} ${bx + d * 4 * s} ${hy + 12 * s}Z" fill="${L.mask === 2 ? F2 : L.spots ? F2 : F1}" stroke="${line}" stroke-width="1.5" stroke-linejoin="round"/>`;
      });
    }
    // cabeça
    g += `<ellipse cx="100" cy="${hy}" rx="${44 * s}" ry="${42 * s}" fill="${F1}" stroke="${line}" stroke-width="1.5"/>`;
    if (L.mask === 1) g += `<path d="M${100 - 40 * s} ${hy - 20 * s}Q100 ${hy - 56 * s} ${100 + 40 * s} ${hy - 20 * s}Q100 ${hy - 2 * s} ${100 - 40 * s} ${hy - 20 * s}Z" fill="${F2}" opacity=".85"/>`;
    if (L.mask === 2) g += `<ellipse cx="100" cy="${hy + 14 * s}" rx="${30 * s}" ry="${24 * s}" fill="${F2}" opacity=".7"/>`;
    if (L.spots) g += `<ellipse cx="${100 + 20 * s}" cy="${hy - 14 * s}" rx="${16 * s}" ry="${14 * s}" fill="${F2}" opacity=".85"/>`;
    if (dark) g += `<ellipse cx="${100 - 14 * s}" cy="${hy - 22 * s}" rx="${16 * s}" ry="${10 * s}" fill="#fff" opacity=".08"/>`;
    if (L.pts) [-1, 1].forEach((d) => (g += `<circle cx="${100 + d * 15 * s}" cy="${hy - 18 * s}" r="${4.5 * s}" fill="${F2}"/>`));
    // olhos
    const er = (L.big ? 9.5 : 6.5) * s,
      ey = hy - 6 * s;
    [-1, 1].forEach((d) => {
      const ex = 100 + d * (L.big ? 19 : 16) * s;
      g += `<circle cx="${ex}" cy="${ey}" r="${er + 2}" fill="${dark ? "#6a6a7a" : "#fff"}" opacity="${dark ? 0.35 : 0.6}"/><circle cx="${ex}" cy="${ey}" r="${er}" fill="${L.eye}"/><circle cx="${ex}" cy="${ey}" r="${er * 0.55}" fill="#120a05"/><circle cx="${ex - er * 0.35}" cy="${ey - er * 0.4}" r="${er * 0.32}" fill="#fff"/>`;
    });
    // focinho
    const my = hy + 18 * s;
    g += `<ellipse cx="100" cy="${my}" rx="${20 * s * Math.min(1.15, 0.75 + sn * 0.25)}" ry="${(12 + 8 * sn) * s * 0.85}" fill="${L.mask === 1 || L.pts ? F2 : dark ? "#3c3c48" : F2}" stroke="${line}" stroke-width="1.2"/><path d="M100 ${my - 2 * s}v${8 * s}M100 ${my + 6 * s}q${-7 * s} ${6 * s} ${-12 * s} ${1 * s}M100 ${my + 6 * s}q${7 * s} ${6 * s} ${12 * s} ${1 * s}" stroke="#120a05" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="${my - 8 * s * sn * 0.6}" rx="${9 * s}" ry="${6.5 * s}" fill="#0c0c10"/><ellipse cx="${100 - 3 * s}" cy="${my - 10 * s * sn * 0.6}" rx="${3 * s}" ry="${1.6 * s}" fill="#fff" opacity=".6"/>`;
    if (!L.spk && c.r !== "Lendária") g += `<path d="M${100 - 6 * s} ${my + 9 * s}q${6 * s} ${12 * s} ${12 * s} 0Z" fill="#ff7f96"/>`;
    // coleira
    const cy2 = hy + 44 * s;
    g += `<path d="M${100 - 40 * s} ${cy2 - 6}Q100 ${cy2 + 12} ${100 + 40 * s} ${cy2 - 6}" stroke="${L.col}" stroke-width="${9 * s}" fill="none" stroke-linecap="round"/>`;
    if (L.spk)
      for (let k = -3; k <= 3; k++) {
        const x = 100 + k * 11 * s,
          y = cy2 - 2 + Math.abs(k) * -1.6 + 3;
        g += `<path d="M${x - 3} ${y}L${x} ${y + 8}L${x + 3} ${y}Z" fill="#e8e8f0"/>`;
      }
    g += `<circle cx="100" cy="${cy2 + 10}" r="${7 * s}" fill="#ffd166" stroke="#a37a12" stroke-width="1.5"/><text x="100" y="${cy2 + 13}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${7 * s}" font-weight="800" fill="#6b4c00">${esc(c.nm[0])}</text></svg>`;
    return g;
  }
  function art(c) {
    if (c.lk && c.lk.img) return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${c.lk.img}" width="200" height="240" preserveAspectRatio="xMidYMid slice"/></svg>`;
    if (c.lk && c.lk.xm) return stObj(xmasArt(c, "a" + uid++));
    if (c.lk && c.lk.t1) return stObj(t1Art(c, "a" + uid++));
    if (c.kind) {
      const u = "a" + uid++;
      if (c.kind === "dog") return stObj(dogArt(c, u));
      if (c.kind === "cat") return stObj(catArt(c, u));
      return stObj(c.kind === "car"
        ? carArt(c, u)
        : c.kind === "brand"
          ? brandArt(c, u)
          : c.kind === "event"
            ? eventArt(c, u)
            : c.kind === "sec"
              ? secArt(c, u)
              : c.kind === "food"
                ? foodArt(c, u)
                : c.kind === "trof"
                  ? trofArt(c, u)
                  : ["lux", "base", "cave", "opc", "plc"].includes(c.kind)
                    ? art12(c, u)
                    : iconArt(c, u));
    }
    const L = c.lk,
      f = F[c.f],
      u = "a" + uid++;
    if (L.ph)
      return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f.c[2]}"/><stop offset="1" stop-color="#151a2c"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}g)"/><ellipse cx="100" cy="104" rx="34" ry="42" fill="#fff" opacity=".14"/><path d="M24 240C28 196 62 178 100 176C138 178 172 196 176 240Z" fill="#fff" opacity=".14"/><text x="100" y="112" text-anchor="middle" font-size="30" fill="#fff" opacity=".9">📷</text><text x="100" y="214" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#fff" opacity=".85">Retrato por pôr</text></svg>`;
    const fem = FEM.has(c.nm),
      sk = L.sk || SK[L.s],
      hc = L.hc,
      o = L.o,
      acc = f.k,
      eye = L.eye || EYE[c.i % EYE.length],
      A = L.a || [];
    const skL = shade(sk, 1.08),
      skD = shade(sk, 0.8),
      skDD = shade(sk, 0.66),
      lip = L.lips || (fem ? shade("#b8475a", L.s > 3 ? 0.7 : 1) : shade(sk, 0.62));
    const grey = /^#(c|d|e|b)/i.test(hc),
      brow = L.bc || (grey ? "#8a8a8a" : shade(hc, hc === "#e3c07a" || hc === "#e8c77c" ? 0.75 : 1));
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(f.c[0], 0.55)}"/><stop offset=".55" stop-color="${f.c[0]}"/><stop offset="1" stop-color="${f.c[1]}"/></linearGradient>
  <radialGradient id="${u}b"><stop offset="0" stop-color="#fff6d8"/><stop offset=".6" stop-color="#ffd38a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd38a" stop-opacity="0"/></radialGradient>
  <radialGradient id="${u}s" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="${skL}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${skD}"/></radialGradient>
  <radialGradient id="${u}sf" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(94.2 95.3) scale(54 73.5)"><stop offset="0" stop-color="${skL}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${skD}"/></radialGradient>
  <linearGradient id="${u}h" x1="0" y1="0" x2=".3" y2="1">${L.hr ? `<stop offset="0" stop-color="${L.hr}"/><stop offset=".38" stop-color="${shade(L.hr, 1.15)}"/><stop offset=".62" stop-color="${hc}"/><stop offset="1" stop-color="${shade(hc, 1.1)}"/>` : `<stop offset="0" stop-color="${shade(hc, 1.35)}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${shade(hc, 0.7)}"/>`}</linearGradient>
  <linearGradient id="${u}o" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${shade(o, 1.22)}"/><stop offset=".6" stop-color="${o}"/><stop offset="1" stop-color="${shade(o, 0.62)}"/></linearGradient>
  <radialGradient id="${u}v" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
  <linearGradient id="${u}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f4b"/><stop offset=".5" stop-color="#0d0f14"/><stop offset="1" stop-color="#262a33"/></linearGradient>
  <linearGradient id="${u}au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient>
  </defs><rect width="200" height="240" fill="url(#${u}g)"/>${bokeh(u, f, c.i * 13 + 5)}${skylineP(shade(f.c[2], 0.55), c.i)}<rect y="174" width="200" height="66" fill="${shade(f.c[2], 0.5)}" opacity=".6"/>`;
    const fig0 = s.length;
    if (A.includes("cape")) s += capeSVG(L);
    if (L.h === "long")
      s += `<path d="M56 100C50 58 76 46 100 46C124 46 150 58 144 100L154 192C130 202 70 202 46 192Z" fill="url(#${u}h)"/><path d="M60 120Q56 160 52 188M140 120Q144 160 148 188" stroke="${shade(hc, 1.5)}" stroke-width="1.5" fill="none" opacity=".4"/>`;
    if (L.h === "liso")
      s += `<path d="M57 100C53 58 78 47 100 47C122 47 147 58 143 100L146 162C128 170 72 170 54 162Z" fill="url(#${u}h)"/>`;
    if (L.h === "braids") s += `<path d="M60 100C56 56 144 56 140 100L144 200C126 206 74 206 56 200Z" fill="url(#${u}h)"/>`;
    if (L.h === "part")
      s += `<path d="M54 98C50 56 76 42 100 42C124 42 150 56 146 98L154 226C130 236 70 236 46 226Z" fill="url(#${u}h)"/><path d="M58 110Q54 170 52 222M142 110Q146 170 148 222M66 130Q62 180 62 226M134 130Q138 180 138 226" stroke="${shade(hc, 2.4)}" stroke-width="1.2" fill="none" opacity=".35"/>`;
    // neck & body
    s += `<path d="M83 134C84 150 82 166 79 178L121 178C118 166 116 150 117 134Z" fill="${skD}"/><path d="M83 142Q100 162 117 142L117 156Q100 170 83 156Z" fill="${skDD}" opacity=".55"/>`;
    s += `<path d="M8 240C12 204 40 184 80 174L100 184L120 174C160 184 188 204 192 240Z" fill="url(#${u}o)"/><path d="M8 240C12 204 40 184 80 174" stroke="${acc}" stroke-width="2.5" fill="none" opacity=".75"/><path d="M40 214Q52 204 60 222M150 210Q140 204 136 222" stroke="${shade(o, 0.6)}" stroke-width="2" fill="none" opacity=".5"/>`;
    if (L.suit)
      s += `<path d="M84 174L100 222L116 174L108 172L100 190L92 172Z" fill="#f4f4f2"/><path d="M96 190h8l3 26-7 8-7-8Z" fill="${c.f === "L" ? "#8e1b3a" : shade(acc, 0.8)}"/><path d="M84 174L100 222L76 240L62 190Z" fill="${shade(o, 0.78)}"/><path d="M116 174L100 222L124 240L138 190Z" fill="${shade(o, 0.72)}"/><path d="M62 190L76 240M138 190L124 240" stroke="${shade(o, 1.3)}" stroke-width="1.2" opacity=".5"/><path d="M142 204l12-3 2 8-12 3Z" fill="${shade(acc, 1.2)}"/>`;
    else if (L.shirt === "open")
      s += `<defs><linearGradient id="${u}nk" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="240"><stop offset="0" stop-color="${skDD}"/><stop offset=".3" stop-color="${skD}"/><stop offset=".5" stop-color="${sk}"/><stop offset="1" stop-color="${skD}"/></linearGradient><linearGradient id="${u}nx" gradientUnits="userSpaceOnUse" x1="56" y1="0" x2="138" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs><path d="M70.5 180Q72 171 79.5 168Q100 163.5 120.5 168Q128 171 129.5 180L126 181.5Q120.5 174.5 100 173.5Q79.5 174.5 74 181.5Z" fill="${shade(o, 0.88)}" stroke="${shade(o, 0.72)}" stroke-width="1"/><path d="M80 146C81 158 79 167 74 173Q66 176 57 178C68 198 82 216 94 240L105 240L137 175Q130 176 126 173C121 167 119 158 120 146Z" fill="url(#${u}nk)"/><path d="M80 146C81 158 79 167 74 173Q66 176 57 178C68 198 82 216 94 240L105 240L137 175Q130 176 126 173C121 167 119 158 120 146Z" fill="url(#${u}nx)"/><path d="M80 146C81 158 79 167 74 173M120 146C119 158 121 167 126 173" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".4"/><path d="M78 150Q101 182 122 147L122 156Q101 194 78 160Z" fill="${skDD}" opacity=".42"/><path d="M85 159Q91 170 97.5 177.5M115 157Q109 170 102.5 177.5" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".32"/><path d="M96.5 178.8q3.5 2.4 7 0" stroke="${skDD}" stroke-width="1" fill="none" opacity=".45"/><path d="M64 183Q82 190 97 186M103 186Q118 189 131 181" stroke="${skDD}" stroke-width="1.2" fill="none" opacity=".5"/><path d="M70 208Q85 214 97 209M103 209Q115 213 126 205" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".35"/><path d="M100 192v26" stroke="${skDD}" stroke-width=".9" opacity=".25"/><path d="M55 176C64 194 80 214 93 238L82 240C70 220 56 202 44 188Z" fill="${shade(o, 1.03)}" stroke="${shade(o, 0.8)}" stroke-width="1.1"/><path d="M138 173L105 238L115 240L149 186Z" fill="${shade(o, 0.97)}" stroke="${shade(o, 0.8)}" stroke-width="1.1"/><path d="M52 192q14 20 30 44M140 190l-22 44" stroke="${shade(o, 0.85)}" stroke-width=".8" fill="none" opacity=".55"/><path d="M28 224q10-6 18-3M156 220q10-3 18 3" stroke="${shade(o, 0.82)}" stroke-width="1" fill="none" opacity=".5"/>`;
    else if (L.tank)
      s += `<path d="M8 240C12 204 40 184 80 174L100 184L120 174C160 184 188 204 192 240Z" fill="url(#${u}s)"/><path d="M8 240C12 204 40 184 80 174" stroke="${acc}" stroke-width="2.5" fill="none" opacity=".7"/><path d="M42 240C44 222 54 212 66 206Q100 230 134 206C146 212 156 222 158 240Z" fill="${o}"/><path d="M66 206L74 184M134 206L126 184" stroke="${o}" stroke-width="4"/><path d="M70 212Q100 234 130 212" stroke="#2c2c2c" stroke-width="1.4" fill="none"/>`;
    else if (L.scoop)
      s += `<path d="M78 174Q100 214 122 174Z" fill="${shade(sk, 0.9)}"/><path d="M78 175Q100 216 122 175" stroke="${shade(o, 1.25)}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    else if (ofKind(c)) s += ofSVG(c, ofKind(c), u, o, acc, skD);
    else
      s += `<path d="M80 174L100 206L120 174L112 171L100 194L88 171Z" fill="${shade(o, 1.25)}"/><path d="M88 174L100 196L112 174Z" fill="${skD}"/>`;
    if (L.p)
      s += `<defs><pattern id="${u}pt" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><ellipse cx="7" cy="8" rx="6" ry="2.6" fill="${shade(o, 1.45)}" transform="rotate(40 7 8)"/><ellipse cx="19" cy="18" rx="6" ry="2.6" fill="${shade(o, 0.6)}" transform="rotate(-30 19 18)"/><circle cx="19" cy="6" r="2.4" fill="#fff" opacity=".7"/></pattern></defs><path d="M8 240C12 204 40 184 80 174L100 184L120 174C160 184 188 204 192 240Z" fill="url(#${u}pt)" opacity=".8"/>`;
    if (A.includes("emblem")) s += emblemSVG(L);
    if (A.includes("steth")) s += stethSVG();
    if (A.includes("rolex")) s += rolexSVG(u, sk, skD, o);
    if (A.includes("tat"))
      s += `<text x="77" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="4.9" letter-spacing=".25" fill="#241c18" opacity=".8" transform="rotate(-5 77 196)">MLXXXI</text>`;
    if (A.includes("heart"))
      s += `<path d="M86 177Q100 199 114 177" stroke="url(#${u}au)" stroke-width="1.3" fill="none"/><path d="M100 195l-4-4a2.4 2.4 0 0 1 4-3.2a2.4 2.4 0 0 1 4 3.2Z" fill="url(#${u}au)" stroke="#9c7514" stroke-width=".5"/>`;
    if (A.includes("silver"))
      s += `<path d="M86 177Q100 196 114 177" stroke="#aeb4bd" stroke-width="1.6" fill="none"/><path d="M86 177Q89 213 100 215Q111 213 114 177" stroke="#c3c8cf" stroke-width="1.3" fill="none"/><circle cx="100" cy="222" r="6" fill="#c9ced6" stroke="#80868f" stroke-width="1.2"/><circle cx="100" cy="222" r="3.6" fill="none" stroke="#80868f" stroke-width=".8"/><circle cx="98.4" cy="220.4" r="1.2" fill="#fff" opacity=".8"/>`;
    s += artBody(c, L, u, o);
    // head
    if (L.tilt) s += `<g transform="rotate(${L.tilt} 100 152)">`;
    s += `<ellipse cx="64" cy="113" rx="7.5" ry="11" fill="${skD}"/><ellipse cx="136" cy="113" rx="7.5" ry="11" fill="${skD}"/><path d="M62 108q3-4 4 2q-1 6-3 2M138 108q-3-4-4 2q1 6 3 2" stroke="${skDD}" stroke-width="1.4" fill="none"/>`;
    s += `<path d="${L.round ? "M62 104C60 70 82 60 100 60C118 60 140 70 138 104C138 133 124 154 100 156C76 154 62 133 62 104Z" : L.yng ? "M64 104C62 70 82 60 100 60C118 60 138 70 136 104C136 128 123 150 100 152C77 150 64 128 64 104Z" : "M64 104C62 70 82 60 100 60C118 60 138 70 136 104C135 132 122 156 100 158C78 156 65 132 64 104Z"}" fill="url(#${u}s)"/>`;
    s += `<path d="M118 70C132 80 138 96 136 112C134 136 120 154 100 158C114 148 124 128 124 104C124 88 122 76 118 70Z" fill="${skDD}" opacity=".35"/>`;
    s += `<ellipse cx="78" cy="125" rx="9" ry="4.5" fill="#e0606a" opacity="${fem ? 0.26 : 0.14}"/><ellipse cx="122" cy="125" rx="9" ry="4.5" fill="#e0606a" opacity="${fem ? 0.26 : 0.14}"/>`;
    if (L.b === "boxed")
      s += `<defs><linearGradient id="${u}bd" gradientUnits="userSpaceOnUse" x1="0" y1="98" x2="0" y2="126"><stop offset="0" stop-color="${hc}" stop-opacity="0"/><stop offset=".45" stop-color="${hc}" stop-opacity=".72"/><stop offset="1" stop-color="${hc}"/></linearGradient></defs><path d="M65.5 108C67 118 72 125 80 129L84 136.5C80 135 72 129 68 122C66 118 65 113 65.5 108ZM134.5 108C133 118 128 125 120 129L116 136.5C120 135 128 129 132 122C134 118 135 113 134.5 108Z" fill="${hc}" opacity=".16"/><path d="M64.5 102C64.5 136 78 161 100 166.5C122 161 135.5 136 135.5 102C134.5 116 130 126 123 131.5C120 134 117.5 135.5 116 137.2C114 131.6 108 128.6 100 129.2C92 128.6 86 131.6 84 137.2C82.5 135.5 80 134 77 131.5C70 126 65.5 116 64.5 102Z" fill="url(#${u}bd)"/><path d="M135.5 102C134.5 116 130 126 123 131.5C120 134 117.5 135.5 116 137.2M84 137.2C82.5 135.5 80 134 77 131.5C70 126 65.5 116 64.5 102" stroke="${hc}" stroke-width="2" fill="none" opacity=".3"/><g fill="none" stroke-linecap="round"><path d="M74 134q5 12 14 20M126 134q-5 12-14 20M88 150q12 6 24 0M94 157q6 3 12 0" stroke="${shade(hc, 3)}" stroke-width=".9" opacity=".3"/><path d="M90 131q-3 2-4 5M110 131q3 2 4 5M96 130.5l-1 3M104 130.5l1 3" stroke="${shade(hc, 3)}" stroke-width=".8" opacity=".3"/></g>`;
    if (L.b === "trim")
      s += `<path d="M64.5 100C63.5 134 77 162 100 168.5C123 162 136.5 134 135.5 100C133 109 129 117 122 124C115 125.5 108 126.5 100 129.5C92 126.5 85 125.5 78 124C71 117 67 109 64.5 100Z" fill="url(#${u}h)"/><path d="M135.5 100C133 109 129 117 122 124C115 125.5 108 126.5 100 129.5C92 126.5 85 125.5 78 124C71 117 67 109 64.5 100" stroke="${hc}" stroke-width="2.2" fill="none" opacity=".28"/><g stroke="${shade(hc, 2.4)}" stroke-width=".9" opacity=".3" fill="none"><path d="M70 118q4 16 13 30M130 118q-4 16-13 30M78 132q6 14 14 22M122 132q-6 14-14 22M100 156v9"/></g><path d="M70 104C70 112 73 118 77 122" stroke="${shade(hc, 2.6)}" stroke-width="1" fill="none" opacity=".2"/>`;
    if (L.b === "full" || L.b === "stub")
      s += `<path d="M64 108C64 140 80 162 100 164C120 162 136 140 136 108C130 128 120 142 100 144C80 142 70 128 64 108Z" fill="${L.b === "stub" ? shade(hc, 0.9) : `url(#${u}h)`}" opacity="${L.b === "stub" ? 0.3 : 1}"/>${L.b === "full" ? `<path d="M74 136q4 8 2 14M126 136q-4 8-2 14M100 150v8" stroke="${shade(hc, 1.5)}" stroke-width="1.2" opacity=".4"/>` : ""}`;
    // mouth
    const M = {
      smile: `<path d="M88 136Q100 148 112 136Q100 141 88 136Z" fill="#fff"/><path d="M87 135.5Q100 150 113 135.5" stroke="${lip}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      grin: `<path d="M86 134Q100 154 114 134Z" fill="#fff"/><path d="M90 141h20" stroke="#ddd" stroke-width="1"/><path d="M86 134Q100 154 114 134Z" fill="none" stroke="${lip}" stroke-width="2.6" stroke-linejoin="round"/>`,
      smirk: `<path d="M89 139Q100 142 112 134" stroke="${lip}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M113 132q2 2 1 5" stroke="${skDD}" stroke-width="1.2" fill="none"/>`,
      flat: `<path d="M90 138Q100 140 110 138" stroke="${lip}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
      fullsmirk: `<path d="M85.5 137.4Q91 133 96.6 133.6Q100 134.6 103.4 133.2Q109 131.6 115 134.4Q101 138.8 85.5 137.4Z" fill="${shade(lip, 0.84)}"/><path d="M86 137.6Q99 148.6 114.6 134.7Q101 139.4 86 137.6Z" fill="${lip}"/><path d="M85.5 137.5Q101 139.8 115.2 134.4" stroke="${shade(lip, 0.5)}" stroke-width="1.15" fill="none" stroke-linecap="round"/><path d="M116 133.2q1.8 1.4 1.4 4" stroke="${shade(sk, 0.55)}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/><path d="M95.5 142.4q5.5 1.6 10.5-.8" stroke="#fff" stroke-width="1.2" opacity=".26" fill="none"/>`,
      full: `<path d="M85.5 136.6Q91 132.2 96.6 133Q100 134.2 103.4 133Q109 132.2 114.5 136.6Q100 139 85.5 136.6Z" fill="${shade(lip, 0.84)}"/><path d="M86 136.8Q100 149 114 136.8Q100 139.6 86 136.8Z" fill="${lip}"/><path d="M85.5 136.7Q100 139.8 114.5 136.7" stroke="${shade(lip, 0.5)}" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M94.5 142.8q5.5 1.8 11 0" stroke="#fff" stroke-width="1.2" opacity=".26" fill="none"/>`,
      bigsmile: `<path d="M83 132Q100 156 117 132Q100 139 83 132Z" fill="#fff"/><path d="M86 135.5Q100 140 114 135.5" stroke="#e3ddd4" stroke-width="1"/><path d="M90 146Q100 150 110 146" stroke="#d9a6a0" stroke-width="2.2" fill="none" opacity=".8"/><path d="M83 132Q100 156 117 132" stroke="${shade(sk, 0.55)}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M83 132Q100 138 117 132" stroke="${shade(sk, 0.5)}" stroke-width="1.8" fill="none"/><path d="M80 128q-3 5-1 10M120 128q3 5 1 10" stroke="${skDD}" stroke-width="1.3" fill="none" opacity=".7"/>`,
    };
    if (L.m === "soft")
      s += `<path d="M86 137Q93 131.2 100 134Q107 131.2 114 137Q100 140.2 86 137Z" fill="${shade(lip, 0.92)}"/><path d="M86 137Q100 151.5 114 137Q100 141.4 86 137Z" fill="${shade(lip, 1.08)}"/><path d="M87 137.2Q100 141 113 137.2" stroke="${shade(lip, 0.62)}" stroke-width="1" fill="none"/><path d="M95.5 143.4q4.5 1.6 9 0" stroke="#fff" stroke-width="1.1" opacity=".32" fill="none"/><path d="M86 136.5q-2.5-.6-3.6-3.2M114 136.5q2.5-.6 3.6-3.2" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".8"/>`;
    else if (fem && L.m !== "grin" && L.m !== "bigsmile")
      s += `<path d="M89 136Q94 132.5 100 134.5Q106 132.5 111 136Q100 139 89 136Z" fill="${lip}"/><path d="M89 136Q100 146 111 136Q100 140 89 136Z" fill="${shade(lip, 1.12)}"/><path d="M96 140q4 1.5 8 0" stroke="#fff" stroke-width="1" opacity=".5"/>`;
    else s += M[L.m] || M.flat;
    if (L.b === "must" || L.b === "full")
      s += `<path d="M85 131Q92 125 100 128Q108 125 115 131Q108 136 100 133Q92 136 85 131Z" fill="url(#${u}h)"/>`;
    // nose
    s += `<path d="M100 104Q98 118 94 125Q99 130 106 125" stroke="${skDD}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M101 108q1 8 3 13" stroke="#fff" stroke-width="1.5" opacity=".25" fill="none"/>`;
    // eyes
    const sq = L.m === "bigsmile",
      lb = sq ? 110.6 : 114.5;
    const eyeG = (cx, flip) => {
      const d = flip ? -1 : 1;
      if (L.eyeH || stHeavy(c, L, fem)) {
        const lb = L.bad ? 112.6 : 114,
          pb = L.bad ? 109.6 : 110.1,
          pc = L.bad ? 111.0 : 111.89;
        return `<path d="M${cx - 11} 108Q${cx} 101.2 ${cx + 11} 108Q${cx} ${lb} ${cx - 11} 108Z" fill="#f4eee6"/><circle cx="${cx}" cy="108.4" r="4.5" fill="${eye}"/><circle cx="${cx}" cy="108.4" r="2.2" fill="#0e0907"/><circle cx="${cx + 1.5}" cy="107.3" r="1.1" fill="#fff" opacity=".9"/><path d="M${cx - 6} 105.61Q${cx} 103.59 ${cx + 6} 105.61L${cx + 6} 100L${cx - 6} 100Z" fill="url(#${u}sf)"/><path d="M${cx - 6} ${pb}Q${cx} ${pc} ${cx + 6} ${pb}L${cx + 6} 115L${cx - 6} 115Z" fill="url(#${u}sf)"/><path d="M${cx - 12} 107.8Q${cx} 102.6 ${cx + 12} 107.8" stroke="#1a110d" stroke-width="2.3" fill="none" stroke-linecap="round"/><path d="M${cx - 10.5} 104.2Q${cx} 99.4 ${cx + 11} 103.8" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".6"/><path d="M${cx - 9.5} ${L.bad ? 109.9 : 110.6}Q${cx} ${L.bad ? 111.6 : 112.6} ${cx + 9.5} ${L.bad ? 109.9 : 110.6}" stroke="${skDD}" stroke-width="${L.bad ? 1.1 : 0.8}" fill="none" opacity=".65"/><path d="M${cx - 8} 114.2Q${cx} 116.6 ${cx + 8} 114.2" stroke="${skDD}" stroke-width=".9" fill="none" opacity=".3"/>`;
      }
      return `<path d="M${cx - 11} 108Q${cx} ${fem ? 98.5 : 100} ${cx + 11} 108Q${cx} ${lb} ${cx - 11} 108Z" fill="#fbf7f2"/><circle cx="${cx}" cy="${sq ? 107.4 : 108.3}" r="4.6" fill="${eye}"/><circle cx="${cx}" cy="${sq ? 107.4 : 108.3}" r="2.2" fill="#120c0a"/><circle cx="${cx + 1.6}" cy="${sq ? 105.8 : 106.6}" r="1.3" fill="#fff"/>${sq ? `<path d="M${cx - 11.5} 108Q${cx} ${lb} ${cx + 11.5} 108L${cx + 11.5} 115L${cx - 11.5} 115Z" fill="url(#${u}sf)"/><path d="M${cx - 10} 108.4Q${cx} ${lb + 0.2} ${cx + 10} 108.4" stroke="#241815" stroke-width=".9" fill="none" opacity=".55"/><path d="M${cx - 9} 112Q${cx} 115.6 ${cx + 9} 112" stroke="${skDD}" stroke-width="1.1" fill="none" opacity=".6"/><path d="M${cx + d * 13} 107.5l${d * 3.4} 1.2M${cx + d * 12.6} 110l${d * 3} 2.4" stroke="${skDD}" stroke-width=".9" opacity=".55"/>` : ""}<path d="M${cx - 12} 107.5Q${cx} ${fem ? 97 : 99} ${cx + 12} 107.5" stroke="#241815" stroke-width="${fem ? (L.nat ? 1.9 : 2.6) : 1.8}" fill="none" stroke-linecap="round"/>${fem && !L.nat ? `<path d="M${cx + d * 11} 106.5l${d * (L.wing ? 7 : 4)} ${L.wing ? -4.4 : -3}" stroke="#241815" stroke-width="${L.wing ? 2.4 : 2}" stroke-linecap="round"/>` : ""}${L.wing ? `<path d="M${cx + d * 8.5} 103l${d * 1.6} -1.6" stroke="#241815" stroke-width="1" stroke-linecap="round"/><path d="M${cx + d * 4} 112.6Q${cx + d * 9} 111.6 ${cx + d * 12} 108.4" stroke="#241815" stroke-width=".9" fill="none" opacity=".55"/>` : ""}<path d="M${cx - 9} 113Q${cx} 116 ${cx + 9} 113" stroke="${skDD}" stroke-width="1" fill="none" opacity=".5"/>`;
    };
    s += eyeG(84, true) + eyeG(116, false);
    if (A.includes("mask")) s += maskSVG(L);
    if (A.includes("glasses")) s += glassesSVG(L);
    const raise = L.m === "smirk" ? -3 : 0,
      bw = L.brow || (fem ? 2.9 : 3.4);
    const bB = L.browB || stHeavy(c, L, fem);
    if (bB && L.bad)
      s += `<path d="M96 99C90 96.4 86 94.6 81 94.6C77 94.6 73.5 96.2 71.2 98.2C75 97.4 78.5 97.4 82 97.9C86.5 98.6 91 100.4 95.6 103Z" fill="${brow}"/><path d="M104.2 98.6C110 95.4 114 92.4 119 92C123 91.8 126.5 93.4 128.8 95.8C125 95 121.5 95.2 118 95.8C113.5 96.6 109 98.8 104.6 102.8Z" fill="${brow}"/><path d="M78.6 94.2l-.9 4.6M81.6 94.1l-.9 4.6" stroke="url(#${u}sf)" stroke-width="1.15"/><path d="M90 97.6l-4-1.8M110 96.4l4-2.2M116 94.6l4-.4" stroke="${shade(brow, 2.4)}" stroke-width=".6" opacity=".35"/><path d="M96.5 102.5q1.6 2.6 1.2 5.2M103.5 102.6q-1.6 2.6-1.2 5" stroke="${skDD}" stroke-width=".9" fill="none" opacity=".5"/>`;
    else if (bB)
      s += `<path d="M95.5 97C90 95 86 93.8 81 94C77 94.2 73.5 96 71.2 98.2C75 97.2 78.5 97.1 82 97.5C86.5 98 91 99.4 95.2 101.8Z" fill="${brow}"/><path d="M104.5 97C110 95 114 93.8 119 94C123 94.2 126.5 96 128.8 98.2C125 97.2 121.5 97.1 118 97.5C113.5 98 109 99.4 104.8 101.8Z" fill="${brow}"/><path d="M90 96.4l-4-1.6M84 95.4l-4 .2M110 96.4l4-1.6M116 95.4l4 .2" stroke="${shade(brow, 2.4)}" stroke-width=".6" opacity=".35"/>`;
    else
      s += `<path d="M73 ${97 + raise}Q83 ${90 + raise} 95 ${95 + raise}" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/><path d="M105 95Q117 90 127 97" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
    s += artFace(c, L);
    // hair front
    const hs = `stroke="${shade(hc, 1.6)}" stroke-width="1.3" fill="none" opacity=".45"`;
    s +=
      {
        short: `<path d="M62 106C58 70 74 54 100 54C126 54 142 70 138 106C134 88 124 78 112 76C100 74 86 76 78 82C70 88 66 96 62 106Z" fill="url(#${u}h)"/><path d="M76 66Q96 58 122 66M70 78Q92 68 128 76" ${hs}/>`,
        slick: `<path d="M62 102C58 66 78 52 102 52C128 52 142 70 138 100C132 82 118 72 100 72C86 72 72 80 62 102Z" fill="url(#${u}h)"/><path d="M70 84Q92 60 132 74M76 74Q100 56 128 64M66 94Q84 70 112 66" ${hs}/>`,
        buzz: `<path d="M64 100C62 70 78 60 100 60C122 60 138 70 136 100C130 82 116 74 100 74C84 74 70 82 64 100Z" fill="url(#${u}h)" opacity=".92"/>`,
        long: `<path d="M60 114C58 66 80 52 100 52C120 52 142 66 140 114C134 88 120 70 100 70C88 74 72 86 60 114Z" fill="url(#${u}h)"/><path d="M98 54Q84 66 72 96M104 56Q122 70 132 100" ${hs}/>`,
        braids: `<path d="M63 102C60 62 140 62 137 102C132 84 118 76 100 76C82 76 68 84 63 102Z" fill="url(#${u}h)"/><g ${hs}>${[80, 92, 104, 116].map((x) => `<path d="M${x} 66q1.4 6 -2.6 10"/>`).join("")}</g>`,
        pony: `<path d="M63 100C60 66 78 56 100 56C122 56 140 66 137 100C131 84 119 75 100 75C81 75 69 84 63 100Z" fill="url(#${u}h)"/><path d="M96 57Q90 66 84 78M104 57Q114 64 122 76M80 64Q72 76 68 92" stroke="${shade(hc, 1.25)}" stroke-width="1.3" fill="none" opacity=".55"/>`,
        bun: `<circle cx="100" cy="52" r="16" fill="url(#${u}h)"/><path d="M90 46q10-6 20 0" ${hs}/><path d="M63 100C60 68 78 58 100 58C122 58 140 68 137 100C130 84 118 76 100 76C82 76 70 84 63 100Z" fill="url(#${u}h)"/><path d="M74 72Q100 62 126 72" ${hs}/>`,
        fluffy: `<g fill="url(#${u}h)">${Array.from({ length: 11 }, (_, k) => {
          const a = Math.PI * (1.02 + k * 0.096),
            x = 100 + 44 * Math.cos(a),
            y = 96 + 42 * Math.sin(a);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17"/>`;
        }).join(
          "",
        )}<ellipse cx="100" cy="64" rx="42" ry="24"/><path d="M62 104C62 70 138 70 138 104C126 84 74 84 62 104Z"/></g><g stroke="${shade(hc, 1.6)}" stroke-width="1.3" fill="none" opacity=".55">${[76, 90, 104, 118].map((x) => `<path d="M${x} 48q8 10 2 24"/>`).join("")}</g>`,
        liso: `<path d="M100 49C77 49 60 63 59 93C58 112 60 132 62 152L67 152C66 128 67 106 72 92C74 84 78 79 84 77C98 80 116 76 128 82C132 100 134 126 133 152L138 152C140 132 142 112 141 93C140 63 123 49 100 49Z" fill="url(#${u}h)"/><path d="M84 60Q104 64 124 80M76 70Q92 72 106 76M66 100Q64 126 66 148M134 100Q136 126 134 148" ${hs}/>`,
        curly: `<g fill="url(#${u}h)">${Array.from({ length: 12 }, (_, k) => {
          const a = Math.PI * (1.0 + k * 0.09),
            x = 100 + 41 * Math.cos(a),
            y = 98 + 36 * Math.sin(a);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13"/>`;
        }).join("")}<path d="M65 100C65 68 135 68 135 100C124 86 76 86 65 100Z"/></g><g fill="${shade(hc, 1.6)}" opacity=".35">${Array.from(
          { length: 7 },
          (_, k) => {
            const a = Math.PI * (1.1 + k * 0.13);
            return `<circle cx="${(100 + 38 * Math.cos(a)).toFixed(1)}" cy="${(94 + 32 * Math.sin(a)).toFixed(1)}" r="3.5"/>`;
          },
        ).join("")}</g>`,
        bald: `<ellipse cx="94" cy="72" rx="16" ry="6" fill="#fff" opacity=".22"/>`,
        part: `<path d="M100 50C77 50 60 64 59 94C58 112 60 132 62 152L67 152C66 126 68 100 76 82C84 68 93 61 100 57C107 61 116 68 124 82C132 100 134 126 133 152L138 152C140 132 142 112 141 94C140 64 123 50 100 50Z" fill="url(#${u}h)"/><path d="M100 50.6V58.5" stroke="${skD}" stroke-width="1" opacity=".75"/><path d="M95 54Q78 62 70 92M105 54Q122 62 130 92" ${hs}/>`,
        crop: `<defs><linearGradient id="${u}fd" gradientUnits="userSpaceOnUse" x1="0" y1="72" x2="0" y2="104"><stop offset="0" stop-color="${hc}" stop-opacity=".9"/><stop offset=".5" stop-color="${hc}" stop-opacity=".35"/><stop offset="1" stop-color="${hc}" stop-opacity="0"/></linearGradient><linearGradient id="${u}tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(hc, 1.8)}"/><stop offset=".45" stop-color="${hc}"/><stop offset="1" stop-color="${shade(hc, 0.6)}"/></linearGradient></defs><path d="M64.6 104C63.8 92 64.8 82 68.6 74L72 76C70 85 69.5 94 70 106ZM135.4 104C136.2 92 135.2 82 131.4 74L128 76C130 85 130.5 94 130 106Z" fill="url(#${u}fd)"/><path d="M68.8 81C62.5 57 78 39.5 100 38.5C122 37.5 137.5 57 131.2 81L128.4 70.2C119 66.4 109 66 100 66.3C91 66 81 66.4 71.6 70.2Z" fill="url(#${u}tp)"/><path d="M74 70Q88 60.6 100 61.6Q112 60.6 126 70Q112 64.6 100 65.4Q88 64.6 74 70Z" fill="#fff" opacity=".12"/><g fill="${shade(hc, 2.6)}" opacity=".42">${[
          [78, 68, -28],
          [86, 64.5, -18],
          [95, 63.5, -8],
          [104, 63.5, 4],
          [113, 64.5, 14],
          [122, 67.5, 24],
          [84, 58, -22],
          [93, 55, -10],
          [103, 54, 4],
          [113, 56, 16],
          [121, 60, 24],
          [98, 50, -2],
        ]
          .map(([x, y, r]) => `<path d="M${x} ${y}q1.6-6 .6-10q-2.6 4-2.6 9Z" transform="rotate(${r} ${x} ${y})"/>`)
          .join("")}</g><g fill="${shade(hc, 0.35)}" opacity=".55">${[
          [82, 62, -22],
          [91, 59.5, -12],
          [100, 58.5, 0],
          [109, 59.5, 10],
          [118, 62, 20],
          [88, 52.5, -14],
          [99, 51, -2],
          [110, 52, 10],
        ]
          .map(([x, y, r]) => `<path d="M${x} ${y}q1.4-5 .4-8.5q-2.4 3.5-2.2 8Z" transform="rotate(${r} ${x} ${y})"/>`)
          .join("")}</g><path d="M71.6 70.2L68.8 81M128.4 70.2L131.2 81" stroke="${shade(hc, 0.6)}" stroke-width=".9"/>`,
        slickfade: `<defs><linearGradient id="${u}fd" gradientUnits="userSpaceOnUse" x1="0" y1="74" x2="0" y2="112"><stop offset="0" stop-color="${hc}" stop-opacity=".95"/><stop offset=".55" stop-color="${hc}" stop-opacity=".45"/><stop offset="1" stop-color="${hc}" stop-opacity="0"/></linearGradient><linearGradient id="${u}tp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(hc, 1.9)}"/><stop offset=".35" stop-color="${hc}"/><stop offset="1" stop-color="${shade(hc, 0.6)}"/></linearGradient></defs><path d="M61.5 106C60 92 62 82 68 74L76 76C71 86 69.5 96 70 110ZM138.5 106C140 92 138 82 132 74L124 76C129 86 130.5 96 130 110Z" fill="url(#${u}fd)"/><path d="M64.5 95C58 62 74 34 100 32.5C126 31 143 60 135.5 95C133.5 84 129.5 76 124.5 71.5C118 66 110 64 104 65L100 68.5L96 65C90 64 82 66 75.5 71.5C70.5 76 66.5 84 64.5 95Z" fill="url(#${u}tp)"/><path d="M73 76Q86 58 100 60.5Q114 58 127 76Q114 65 100 67Q86 65 73 76Z" fill="#fff" opacity=".13"/><g fill="none" stroke-linecap="round"><path d="M70 82Q67 62 84 44M79 74Q80 54 95 40M92 66.5Q94 50 104 38M108 66.5Q110 52 118 42M121 71Q127 58 126 46M129.5 80Q133 68 131 56" stroke="${shade(hc, 0.35)}" stroke-width="1.3" opacity=".7"/><path d="M73 81Q72 58 89 42M85 69Q88 50 100 39M100 67Q103 50 111 40M114 68Q119 54 122 44" stroke="${shade(hc, 3)}" stroke-width=".9" opacity=".35"/><path d="M84 50Q90 42 98 38M104 44Q109 39 114 37M76 62Q78 54 83 48" stroke="#fff" stroke-width="1.8" opacity=".2"/></g><path d="M67.5 90Q67 64 83 45" stroke="${skL}" stroke-width="1.1" fill="none" opacity=".7"/>`,
      }[L.h] || "";
    s += stHair(L.h, hc);
    if (L.h === "part")
      s += `<path d="M60 122C57 154 56 186 59 216L74 220C70 190 70 156 70 132Z" fill="url(#${u}h)"/><path d="M140 122C143 154 144 186 141 216L126 220C130 190 130 156 130 132Z" fill="url(#${u}h)"/><path d="M64 140Q62 180 66 214M136 140Q138 180 134 214" stroke="${shade(hc, 2.4)}" stroke-width="1" fill="none" opacity=".35"/>`;
    if (A.includes("shades"))
      s += `<path d="M72 101h24v8q0 8-12 8t-12-8Z" fill="url(#${u}gl)"/><path d="M104 101h24v8q0 8-12 8t-12-8Z" fill="url(#${u}gl)"/><path d="M70 101h60M96 104h8" stroke="#0d0f14" stroke-width="2.6"/><path d="M76 106l8-4M108 106l8-4" stroke="#fff" stroke-width="1.6" opacity=".5"/>`;
    if (L.strand)
      s += `<path d="M68 90C62 102 62 116 66 128" stroke="url(#${u}h)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M132 90C138 102 138 114 135 124" stroke="url(#${u}h)" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    if (A.includes("flor"))
      s += [
        [62, 130],
        [138, 130],
      ]
        .map(
          ([x, y]) =>
            `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-3.6" rx="2.5" ry="3.6" fill="#ffd21f" stroke="#e0a800" stroke-width=".6" transform="rotate(${a})"/>`).join("")}<circle r="1.9" fill="#e08a00"/></g>`,
        )
        .join("");
    if (A.includes("hoops"))
      s += `<circle cx="63" cy="129" r="6.5" fill="none" stroke="url(#${u}au)" stroke-width="2.6"/><circle cx="137" cy="129" r="6.5" fill="none" stroke="url(#${u}au)" stroke-width="2.6"/>`;
    if (A.includes("pstud"))
      s += `<circle cx="64" cy="127" r="2.9" fill="#f6f2ea" stroke="#d8cfc0" stroke-width=".5"/><circle cx="63.2" cy="126.1" r="1" fill="#fff"/><circle cx="136" cy="127" r="2.9" fill="#f6f2ea" stroke="#d8cfc0" stroke-width=".5"/><circle cx="135.2" cy="126.1" r="1" fill="#fff"/>`;
    if (A.includes("pearl"))
      s += `<circle cx="63" cy="127" r="4" fill="#f6f2ea"/><circle cx="62" cy="126" r="1.4" fill="#fff"/><circle cx="137" cy="127" r="4" fill="#f6f2ea"/><circle cx="136" cy="126" r="1.4" fill="#fff"/><path d="M82 178Q100 194 118 178" stroke="#f6f2ea" stroke-width="4" stroke-dasharray=".1 6" stroke-linecap="round" fill="none"/>`;
    if (A.includes("chain"))
      s += `<path d="M80 178Q100 212 120 178" stroke="url(#${u}au)" stroke-width="3.6" fill="none" stroke-dasharray="5 2"/><circle cx="100" cy="202" r="5" fill="url(#${u}au)"/>`;
    if (A.includes("stud")) s += `<circle cx="93.2" cy="125.6" r="1.7" fill="#f2f4f7" stroke="#8d96a1" stroke-width=".6"/>`;
    if (A.includes("mole")) s += `<circle cx="103.4" cy="104.6" r="1.15" fill="#24130b"/>`;
    if (A.includes("frek"))
      s += `<g fill="${shade(sk, 0.6)}" opacity=".3">${[
        [79, 119],
        [83, 121.6],
        [87, 118.4],
        [90.5, 121.2],
        [95, 116.6],
        [105, 116.6],
        [109.5, 121.2],
        [113, 118.4],
        [117, 121.6],
        [121, 119],
        [81, 116],
        [119, 116],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".75"/>`)
        .join("")}</g>`;
    if (A.includes("badge"))
      s += `<path d="M140 200l5 10 11 1-8 7 2 11-10-6-10 6 2-11-8-7 11-1Z" fill="url(#${u}au)" stroke="#9c7514" stroke-width="1"/>`;
    const tc = L.tc || "#222",
      tg = `<linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(tc, 1.3)}"/><stop offset="1" stop-color="${shade(tc, 0.75)}"/></linearGradient>`;
    s +=
      `<defs>${tg}</defs>` +
      ({
        kepi: `<path d="M63 80C60 48 140 48 137 80Z" fill="url(#${u}t)"/><rect x="62" y="74" width="76" height="9" fill="${shade(tc, 0.55)}"/><path d="M63 82Q100 92 137 82L133 89Q100 98 67 89Z" fill="#101010"/><circle cx="100" cy="64" r="6" fill="url(#${u}au)" stroke="#7a5c10" stroke-width="1"/>`,
        beret: `<path d="M60 92Q54 60 98 56Q146 54 146 82Q142 94 60 92Z" fill="url(#${u}t)"/><rect x="60" y="86" width="80" height="7" rx="3" fill="${shade(tc, 0.6)}"/><circle cx="76" cy="79" r="5" fill="url(#${u}au)"/>`,
        cap: `<path d="M62 92C62 54 138 54 138 92Z" fill="url(#${u}t)"/><path d="M100 58v34M80 62q-6 14-6 28M120 62q6 14 6 28" stroke="${shade(tc, 0.6)}" stroke-width="1.2" opacity=".6"/><path d="M98 88Q148 82 174 96Q140 102 98 95Z" fill="${shade(tc, 0.7)}"/><circle cx="100" cy="57" r="3.2" fill="${shade(tc, 1.4)}"/>`,
        capt: `<path d="M58 84C56 54 144 54 142 84Z" fill="#f8f8f6"/><path d="M58 84C58 66 80 58 100 58" stroke="#fff" stroke-width="3" fill="none"/><rect x="60" y="78" width="80" height="10" fill="#141414"/><path d="M64 88Q100 98 136 88L132 97Q100 106 68 97Z" fill="#141414"/><path d="M72 92Q100 99 128 92" stroke="#555" stroke-width="1.5" fill="none"/><circle cx="100" cy="69" r="6.5" fill="url(#${u}au)"/>`,
        beanie: `<path d="M60 96C56 48 144 48 140 96Z" fill="url(#${u}t)"/><rect x="58" y="84" width="84" height="15" rx="5" fill="${shade(tc, 0.8)}"/><g stroke="${shade(tc, 1.4)}" stroke-width="2" opacity=".55">${[66, 74, 82, 90, 98, 106, 114, 122, 130].map((x) => `<path d="M${x} 86v11"/>`).join("")}</g>`,
        wrap: `<path d="M60 100C52 44 148 44 140 100C130 80 70 80 60 100Z" fill="url(#${u}t)"/><path d="M64 84Q100 58 138 86M62 94Q100 70 138 96" stroke="${shade(tc, 0.7)}" stroke-width="2" fill="none"/><circle cx="128" cy="62" r="9" fill="${shade(tc, 1.25)}"/>`,
        flat: `<path d="M60 94C56 66 78 54 104 54C130 54 144 66 143 84L152 92C132 99 82 100 60 94Z" fill="url(#${u}t)"/><path d="M58 93Q104 103 152 92L154 99Q104 111 56 100Z" fill="${shade(tc, 0.7)}"/><path d="M74 62Q104 52 134 64" stroke="${shade(tc, 1.5)}" stroke-width="1.4" fill="none" opacity=".5"/>`,
        band: `<path d="M62 88Q100 66 138 88L137 98Q100 77 63 98Z" fill="url(#${u}t)"/><path d="M137 90q10-2 14 6q-8 2-12 0Z" fill="${shade(tc, 0.8)}"/><g fill="#fff" opacity=".7"><circle cx="80" cy="86" r="1.3"/><circle cx="96" cy="81" r="1.3"/><circle cx="112" cy="81" r="1.3"/><circle cx="126" cy="86" r="1.3"/></g>`,
        santa: `<path d="M63 86C60 56 84 42 106 45C130 49 151 71 158 110L146 106C140 80 124 64 104 62C88 62 74 70 70 86Z" fill="url(#${u}t)"/><path d="M106 45C130 49 151 71 158 110" stroke="#fff" stroke-width="2" fill="none" opacity=".18"/><rect x="57" y="76" width="86" height="15" rx="7.5" fill="#f8f8f6"/><path d="M62 80q38-6 76 0" stroke="#e3e3df" stroke-width="2" fill="none"/><circle cx="154" cy="113" r="9.5" fill="#f8f8f6"/>`,
        chef: `<rect x="66" y="58" width="68" height="30" rx="4" fill="#fbfbfb"/><g fill="#fbfbfb"><circle cx="76" cy="52" r="14"/><circle cx="100" cy="44" r="17"/><circle cx="124" cy="52" r="14"/></g><path d="M66 80h68M84 60v20M100 58v22M116 60v20" stroke="#ddd" stroke-width="1.6"/>`,
      }[L.t] || "");
    s += L.tilt ? "</g>" : "";
    return s.slice(0, fig0) + inkFig(s.slice(fig0)) + `<rect width="200" height="240" fill="url(#${u}v)"/></svg>`;
  }

  function pic(c) {
    return PH.has(c.i) ? `<img src="${PH.get(c.i)}" alt="">` : c.lk.img ? `<img src="${c.lk.img}" alt="" loading="lazy">` : art(c);
  }
  function front(c, cls = "", rev) {
    if (c.kind === "sec" && !cnt[c.i]) return mystery(c);
    if (c.cap && !capOn(c.cap) && !cnt[c.i]) return capMyst(c);
    const f = F[c.f],
      n = cnt[c.i] || 0,
      hid = !n && !rev;
    return `<button class="card r-${c.r} ${cls}${SH[c.i] && n ? " shiny" : ""}${c.holo ? " holo" : ""}${c.ed ? " ed" : ""}${n ? "" : " lock"}${hid ? " hid" : ""}${!n && rev ? " rev" : ""}" data-i="${c.i}" style="--fc:${f.k}" aria-label="${hid ? `Carta por descobrir: ${esc(c.role)}` : esc(c.nm)}, ${esc(c.r)}"><span class="cin"><span class="ctop"><span>${f.e} ${esc(f.n)}</span>${lvl(c) > 1 ? `<i class="lvb">Nv ${lvl(c)}</i>` : ""}<b>${c.no}</b></span><span class="cart">${pic(c)}</span><span class="cnp"><strong>${hid ? "???" : esc(c.nm)}</strong><small>${esc(c.role)}</small></span></span><span class="rb">${c.holo ? "Holográfica" : esc(c.r)}${c.r === "Mítica" ? " ✨" : ""}</span>${c.ed ? `<span class="edb" title="Edição de Natal">🎄</span>` : ""}${!c.kind && !hid ? eqBadge(c) + spBadge(c) : ""}${c.kind === "food" && !hid && foodTxt(c) ? `<span class="fbb" title="Dá ${foodTxt(c)} a quem comer">🍽️ ${foodTxt(c, 1)}</span>` : ""}${SH[c.i] && n ? `<span class="shb" title="Brilhante">✨</span>` : ""}${n ? `<span class="own">${n > 1 ? "×" + n : "✓"}</span>` : ""}</button>`;
  }
  /* o que um item dá a quem o usa, no verso da carta */
  function eqTag(c) {
    if (c.kind === "food" && c.lk.sb != null) return `<span class="fbt">🍽️ ${foodTxt(c)} a quem comer</span>`;
    if (c.kind === "lux" && c.lk.sb != null) return `<span class="fbt">⌚ +${eqPts(c)} ${STN[c.lk.sb]} a quem usar</span>`;
    const k = { gun: 1, car: 2, gear: 0 }[c.kind];
    if (k == null || (c.kind === "car" && c.lk.law)) return "";
    return `<span class="fbt">🎒 +${eqPts(c)} ${STN[k]} a quem usar</span>`;
  }
  /* nome de uma carta: só se vê depois de a teres */
  function cNm(c) {
    return cnt[c.i] ? c.nm : "??? (" + c.role + ")";
  }
  function back(c, rev) {
    const f = F[c.f];
    if (!cnt[c.i] && !rev)
      return `<div class="card r-${c.r}" style="--fc:${f.k}"><div class="back hidb"><h3>???</h3><div class="nick">${esc(c.role)}</div><p>🔒 Ainda não tens esta carta. Por agora só se sabe o trabalho. O nome, a história e os números aparecem quando a ganhares.</p><div class="tags"><span>${c.kind ? "🏷️ " + esc(c.role) : "👤 " + esc(c.role)}</span></div>${(c.kind ? STL[c.kind] : STN)
        .map((s) => `<div class="st"><span>${s}</span><i><b style="width:0%"></b></i><span>?</span></div>`)
        .join("")}<div class="bk-foot"><span>${f.e} ${esc(f.n)}</span><span>${c.no}/${N} · ${c.holo ? "Holográfica" : esc(c.r)}</span></div></div></div>`;
    return `<div class="card r-${c.r}" style="--fc:${f.k}"><div class="back"><h3>${esc(c.nm)}</h3><div class="nick">“${esc(c.nk)}” · ${esc(c.role)}</div><p>${esc(c.bio)}</p><div class="tags">${
      c.kind === "event"
        ? `<span>🎯 ${esc(c.br)}</span>`
        : c.kind === "sec"
          ? `<span>🔍 Segredo</span><span>🎁 ${esc(c.br)}</span>`
          : c.kind
            ? `<span>🏷️ ${esc(c.br)}</span><span>🧩 ${esc(c.role)}</span>${eqTag(c)}`
            : `<span>📍 ${esc(c.pl)}</span><span>${esc(c.br)}</span>${
                eqBadge(c)
                  ? `<span>🎒 ${["gun", "car", "gear", "food"]
                      .map((s) => (EQ[c.i] || {})[s])
                      .filter((i) => i != null && cnt[i])
                      .map((i) => esc(D[i].nm))
                      .join(", ")}</span>`
                  : ""
              }`
    }</div>${est(c)
      .map(
        (v, k) =>
          `<div class="st"><span>${(c.kind ? STL[c.kind] : STN)[k]}</span><i><b style="width:${Math.min(100, (v / 12) * 100).toFixed(0)}%"></b></i><span>${v}</span></div>`,
      )
      .join("")}<div class="bk-foot"><span>${f.e} ${esc(f.n)}</span><span>${c.no}/${N} · ${c.holo ? "Holográfica" : esc(c.r)}</span></div></div></div>`;
  }
  const $ = (id) => document.getElementById(id);
  let cnt = {},
    packs = 0,
    ff = "all",
    euros = 1000,
    wanted = 0,
    done = {},
    maxW = 0,
    biz = {},
    ST = { att: 0, win: 0, loot: 0, best: 0, rep: 0, perfect: 0 },
    DY = { d: "", s: 0 },
    LV = {},
    MN = { d: "", b: [] },
    EG = {},
    EQ = {},
    PB = { n: 3, g: 0, day: { d: "", c: {}, n: 0, b: false }, st: { d: "", s: 0 }, tm: null, log: [], tot: 0, cnt: {} },
    sujo = 0,
    BX = {},
    POL = { psi: 0, gni: 0, pj: 0, t: 0 },
    WT = 0,
    IN = { d: "" },
    PLN = {},
    TR = {},
    GY = { s: [null, null, null, null] },
    PSEL = "",
    GSUB = "golpes",
    CHAT = [],
    RADIO = [],
    AQ = "",
    AS = "n",
    AM = false,
    SH = {},
    OWN = "all",
    ISUB = "hoje",
    LSUB = "pk",
    RV = { lv: 1, w: 0, l: 0, p: 0, cw: 0, cd: 0, a: null, next: 0, log: [], sel: [], last: null },
    US = {},
    WX = null,
    MS = { w: "", l: [], ch: 0 },
    TM = [null, null, null],
    CS = { th: "", bk: "", fr: "" },
    LE = { xp: 0, ok: 0, fail: 0, d: "", n: 0, c: null, sel: [] },
    PSUB = "",
    ACHN = 0,
    BS = { lv: {} },
    NSUB = "meus",
    MSUB = "mapa",
    SAT = false,
    PO = 0,
    MB = { first: false, last: "", om: "", of: [] },
    FP = { ok: {}, done: false },
    LIM = { g: "", gn: 0, l: "", ln: 0 },
    CFG = { ap: "sistema" },
    OB = { ev: [], et: 0, mo: null, mt: 0, cr: null, ct: 0, rt: [], rc: {}, vc: {}, lk: {}, log: [], s: {} },
    DG = { base: null, g: null, cv: {} };
  /* ---------- versão do progresso: antes de mudar de versão, guarda uma cópia ---------- */
  const SAVE_V = 14;
  function svMigrate(r) {
    if (!r || typeof r !== "object") return r;
    const v = r.sv || 0;
    if (v < SAVE_V) {
      try {
        localStorage.setItem("invictaCartas.antes", JSON.stringify({ t: Date.now(), v, d: JSON.stringify(r) }));
      } catch (e) {}
      /* migrações, da mais antiga para a mais recente; até à 14 nada mudou de forma, os campos novos ganham valores por omissão */
      r.sv = SAVE_V;
    }
    return r;
  }
  try {
    const r = svMigrate(JSON.parse(localStorage.getItem("invictaCartas") || "null"));
    if (r) {
      cnt = r.c || {};
      packs = r.p || 0;
      if (r.e != null) euros = r.e;
      wanted = r.w || 0;
      done = r.d || {};
      maxW = r.mw || 0;
      biz = r.b || {};
      if (r.st) ST = Object.assign(ST, r.st);
      if (r.dy) DY = r.dy;
      if (r.lv) LV = r.lv;
      if (r.mn) MN = r.mn;
      if (r.eg) EG = r.eg;
      if (r.eq) EQ = r.eq;
      if (r.pb) PB = Object.assign(PB, r.pb);
      if (r.sj != null) sujo = r.sj;
      if (r.bx) BX = r.bx;
      if (r.pol) POL = Object.assign(POL, r.pol);
      if (r.wt) WT = r.wt;
      if (r.in) IN = r.in;
      if (r.pln) PLN = r.pln;
      if (r.tr) TR = r.tr;
      if (r.gy) GY = r.gy;
      if (r.sh) SH = r.sh;
      if (r.rv) RV = Object.assign(RV, r.rv);
      if (r.us) US = r.us;
      if (r.ms) MS = r.ms;
      if (r.tm) TM = r.tm;
      if (r.cs) CS = Object.assign(CS, r.cs);
      if (r.le) LE = Object.assign(LE, r.le);
      if (r.bs) BS = r.bs;
      if (r.po) PO = r.po;
      if (r.mb) MB = Object.assign(MB, r.mb);
      if (r.fp) FP = Object.assign(FP, r.fp);
      if (r.lim) LIM = Object.assign(LIM, r.lim);
      if (r.ob) OB = Object.assign(OB, r.ob);
      if (r.dg) DG = Object.assign(DG, r.dg);
    }
    /* Invicta 15.4: quem começa do zero não recebe prendas (Sónia, cães, kit, negócio). Só os 3 pacotes de iniciante,
       com uma pessoa e um equipamento garantidos para o primeiro golpe, e um Pacote Dourado no dia seguinte. */
    if (!r) {
      ST.v13 = 1;
      ST.dogs = 1;
      ST.kit = 1;
      ST.sp = 3;
      ST.ini = Date.now();
      // os presentes antigos de atualização não são para quem começa agora
      ST.znI = 1;
      ST.opg = 1;
    }
  } catch (e) {}
  try {
    CFG = Object.assign(CFG, JSON.parse(localStorage.getItem("invictaCfg") || "{}"));
  } catch (e) {}
  try {
    WX = JSON.parse(localStorage.getItem("invictaWx") || "null");
  } catch (e) {}
  try {
    OWN = localStorage.getItem("invictaOwn") || "all";
  } catch (e) {}
  csApply();
  /* ---------- Invicta 11: constantes ---------- */
  const APO = [
    ["claro", "☀️", "Claro", "O fundo de sempre"],
    ["escuro", "🌙", "Escuro", "Fundo preto, sempre"],
    ["noite", "🌗", "Escuro à noite", "Preto das 20h às 8h"],
    ["sistema", "📱", "Sistema", "Igual ao iPhone"],
  ];
  const ymOf = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  let CMSUB = "album";
  const THF = /carteir|arromb|hacker|ladr|disfarces|planeador|explosiv|vigia dos|ralis|informador|barraca de tiro|crupiê lendária|banqueiro caído/i;
  const VIBE = [
    [0, "🌫️", "Deserto"],
    [0.01, "🏚️", "Sossegado"],
    [0.25, "🚶", "Com gente"],
    [0.5, "☕", "Animado"],
    [0.75, "🎉", "A fervilhar"],
    [1, "🌟", "Vivo como nunca"],
  ];
  const PODUST = { Comum: 5, Rara: 12, Épica: 30, Lendária: 80, Mítica: 300, Secreta: 0 },
    POUP = { Comum: 20, Rara: 50, Épica: 120, Lendária: 300, Mítica: 1000, Secreta: 0 };
  const poCost = (c) => {
    const k = upCost(c);
    return k ? POUP[c.r] * k.dup : 0;
  };
  const gymCost = (c, k) => 150 * (1 + ((TR[c.i] || [0, 0, 0, 0])[k] || 0));
  const STRK = [
    [3, "🎴", "1 pacote", (p) => p.n++],
    [7, "🏆", "1 Pacote Dourado", (p) => p.g++],
    [14, "🏆", "2 Pacotes Dourados", (p) => (p.g += 2)],
    [30, "🌟", "Pacote Lendário grátis", (p) => (p.lg = (p.lg || 0) + 1)],
    [60, "🌟", "2 Pacotes Lendários", (p) => (p.lg = (p.lg || 0) + 2)],
  ];
  const dkey = (x) => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  const RIT = {
    dis: ["🤫", "Discreto", 0.7, 0.5, "Menos lucro e quase ninguém repara."],
    nor: ["⚖️", "Normal", 1, 1, "O equilíbrio de sempre."],
    gas: ["🔥", "A todo o gás", 1.5, 1.8, "Lucro a sério, com a PJI à porta."],
  };
  let OPW = null;
  /* ---------- Invicta 11.2: submundo ---------- */
  const IMPB = [
    ["rb", "🌉", "Ribeira & Baixa", ["Ribeira", "Baixa", "Bolhão", "Palácio de Cristal"]],
    ["fz", "💎", "Foz & Boavista", ["Foz", "Boavista", "Parque da Cidade"]],
    ["mt", "⚓", "Matosinhos & Leça", ["Matosinhos", "Leixões", "Leça da Palmeira", "Leça do Balio", "Senhora da Hora", "NorteChopping"]],
    ["gc", "🍷", "Gaia & Caves", ["Gaia", "Afurada", "Avintes", "Praia da Madalena", "Espinho"]],
    ["ca", "🐉", "Campanhã & Antas", ["Campanhã", "Estádio do Dragoeiro", "Paranhos", "Rio Tinto"]],
    ["ar", "🌲", "Arredores", ["Valongo", "Serra de Valongo", "Gondomar", "Ermesinde", "Baltar", "A1 · Carvalhos", "Santa Maria da Feira"]],
    ["nt", "✈️", "Norte & Aeroporto", ["Maia", "Aeroporto", "Póvoa de Varzim", "Vila do Conde"]],
  ];
  const IMPT = [
    [1, "🕳️", "Dono de uma cave"],
    [2, "🏚️", "Patrão de bairro"],
    [3, "🦹", "Senhor do submundo"],
    [5, "🐍", "Barão da Invicta"],
  ];
  const CEV = [
    {
      k: "cheiro",
      e: "👃",
      t: "Um vizinho queixa-se do cheiro",
      d: (c) => `A D. Rosa do prédio ao lado jura que a cave do ${c.nm} cheira a coisa estranha e ameaça ligar à polícia.`,
      o: [
        ["pay", "💶", "Pagar", "Um cabaz e um envelope para a D. Rosa", { cost: 300, ok: "A D. Rosa ficou contente e já não sente cheiro nenhum." }],
        ["hide", "🙈", "Esconder", "Parar a cave e arejar", { pause: 2 }],
        ["risk", "🎲", "Arriscar", "Ignorar e esperar que passe", { p: 0.6, win: "A D. Rosa esqueceu-se do assunto.", fail: { pj: 15, m: "A D. Rosa ligou mesmo à polícia." } }],
      ],
    },
    {
      k: "luz",
      e: "💡",
      t: "Falta a luz na cave",
      d: (c) => `Foi-se a luz na cave do ${c.nm} e a produção parou a meio.`,
      o: [
        ["pay", "💶", "Pagar", "Alugar um gerador", { cost: 400, ok: "O gerador ronca, mas a cave voltou a trabalhar." }],
        ["hide", "🙈", "Esconder", "Fechar até a luz voltar", { pause: 3 }],
        ["risk", "🎲", "Arriscar", "Puxar a luz do vizinho", { p: 0.65, gain: 1.5, win: "Ninguém deu por nada e ainda sobrou luz para trabalhar mais.", fail: { close: 6, m: "Houve um curto-circuito e os bombeiros vieram ver." } }],
      ],
    },
    {
      k: "inspecao",
      e: "🧑‍💼",
      t: "Aparece uma inspeção",
      d: (c) => `Um inspetor de colete refletor quer ver a cave do ${c.nm}. Diz que é só rotina.`,
      o: [
        ["pay", "💶", "Pagar", "Um envelope de dinheiro sujo", { cost: 800, dirty: true, ok: "O inspetor viu tudo em ordem. Que coincidência." }],
        ["hide", "🙈", "Esconder", "Fechar a cave e dizer que é arrecadação", { pause: 4 }],
        [
          "risk",
          "🎲",
          "Arriscar",
          "O chefe da cave fala com ele",
          {
            p: (c) => {
              const f = chefeF((BX[c.i] || {}).ch);
              return f.c ? Math.min(0.85, 0.3 + 0.06 * est(f.c)[3]) : 0.3;
            },
            win: "O chefe enrolou o inspetor com tanta conversa que ele ainda pediu desculpa.",
            fail: { pj: 25, close: 8, m: "O inspetor não foi na conversa." },
          },
        ],
      ],
    },
    {
      k: "fornecedor",
      e: "🚚",
      t: "O fornecedor não apareceu",
      d: (c) => `A carrinha com o material para a cave do ${c.nm} ficou presa algures no caminho.`,
      o: [
        ["pay", "💶", "Pagar", "Entrega urgente com outro fornecedor", { cost: 500, ok: "Chegou tudo a tempo, mais caro mas a tempo." }],
        ["hide", "🙈", "Esconder", "Esperar com a cave parada", { pause: 3 }],
        ["risk", "🎲", "Arriscar", "Ir buscar o material com a carrinha", { p: 0.7, gain: 2, win: "A carrinha voltou cheia e ainda trouxe material a mais.", fail: { star: 1, m: "Uma patrulha mandou parar a carrinha." } }],
      ],
    },
    {
      k: "cao",
      e: "🐕",
      t: "O cão da vizinha não pára de ladrar à porta",
      d: (c) => `O Bolinhas fareja a porta da cave do ${c.nm} desde manhã e já há gente a reparar.`,
      o: [
        ["pay", "💶", "Pagar", "Biscoitos para o Bolinhas", { cost: 150, ok: "O Bolinhas ficou teu amigo para a vida." }],
        ["hide", "🙈", "Esconder", "Usar a porta das traseiras", { pause: 1 }],
        ["risk", "🎲", "Arriscar", "Deixar o cão ladrar", { p: 0.5, win: "O Bolinhas cansou-se e foi dormir.", fail: { pj: 10, m: "Um vizinho foi ver o que o cão tanto fareja." } }],
      ],
    },
    {
      k: "agua",
      e: "💧",
      t: "Rebentou um cano na cave",
      d: (c) => `Há água por todo o lado na cave do ${c.nm} e a mercadoria está a ficar molhada.`,
      o: [
        ["pay", "💶", "Pagar", "Canalizador de confiança", { cost: 600, ok: "O canalizador não fez perguntas e ficou tudo seco." }],
        ["hide", "🙈", "Esconder", "Fechar e secar tudo", { pause: 4 }],
        ["risk", "🎲", "Arriscar", "Pôr baldes e continuar", { p: 0.5, win: "Os baldes aguentaram.", fail: { lose: 0.6, m: "A água estragou a mercadoria." } }],
      ],
    },
    {
      k: "turista",
      e: "📸",
      t: "Um turista tira fotografias à porta da cave",
      d: (c) => `Um turista acha a porta da cave do ${c.nm} «muito autêntica» e não pára de tirar fotografias.`,
      o: [
        ["pay", "💶", "Pagar", "Comprar-lhe o telemóvel", { cost: 250, ok: "O turista voltou para casa com mais dinheiro e menos fotografias." }],
        ["hide", "🙈", "Esconder", "Fechar até ele se ir embora", { pause: 2 }],
        ["risk", "🎲", "Arriscar", "Deixar estar", { p: 0.55, win: "As fotografias ficaram tremidas.", fail: { pj: 12, m: "As fotografias foram parar à internet." } }],
      ],
    },
    {
      k: "obras",
      e: "🚧",
      t: "Obras na rua da cave",
      d: (c) => `A câmara abriu a rua à frente do ${c.nm} e há fiscais de capacete por todo o lado.`,
      o: [
        ["pay", "💶", "Pagar", "Um jantar para o encarregado das obras", { cost: 350, ok: "O encarregado pôs as barreiras de maneira a tapar a porta." }],
        ["hide", "🙈", "Esconder", "Parar enquanto há fiscais", { pause: 3 }],
        ["risk", "🎲", "Arriscar", "Trabalhar com o barulho das máquinas", { p: 0.65, gain: 1, win: "O barulho das obras tapou o barulho da cave.", fail: { pj: 15, m: "Um fiscal foi espreitar pela janela." } }],
      ],
    },
  ];
  let RTW = { a: null, b: null, v: -1 };
  const dogOk = (i) => i != null && !!D[i] && !!cnt[i] && D[i].kind === "dog";
  const dogG = () => (dogOk(DG.g) ? D[DG.g] : null);
  const dogBase = () => (dogOk(DG.base) ? D[DG.base] : null);
  const dogCv = (c) => (dogOk(DG.cv[c.i]) ? D[DG.cv[c.i]] : null);
  const dogB = () => {
    const d = dogG();
    if (!d) return 0;
    const e = est(d);
    return Math.round((Math.round((e[2] + e[0]) * 0.3) + dtLv(d.i, "d")) * (mhToday().dg || 1));
  };
  const lkKey = (a, b) => (a < b ? a + "-" + b : b + "-" + a);
  const obLeft = (t) => {
    const m = Math.max(0, Math.round((t - Date.now()) / 6e4));
    return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${m} min`;
  };
  /* ---------- Invicta 12: constantes ---------- */
  let DT = { tr: {}, cur: null },
    JG = null,
    PR = { on: 0 },
    AU = { wk: "" },
    CTS = { on: null },
    INS = { lv: 0, t: 0, fk: 0 },
    LX = { wk: "" },
    JT = { f: null };
  let XM = { free: 0, g25: 0, d: "", n: 0, op: 0 },
    VG = { c: { wires: 0, combo: 0, rol: 0, lav: 0 } },
    MG = null,
    HL = null;
  /* estes estados dependem de constantes declaradas mais abaixo: lêem-se já e aplicam-se no fim do arranque */
  let R12 = null;
  try {
    R12 = JSON.parse(localStorage.getItem("invictaCartas") || "null");
  } catch (e) {}
  /* ---------- Invicta 13: constantes ---------- */
  const HXR = 3;
  /* economia (afinada com a simulação de 6 meses em tools/economia): rendimento dos negócios e subida de preço por negócio que já tens */
  const ECO_INC = 0.5,
    ECO_PK = 0.04;
  const XMS = new Date(2026, 11, 1).getTime(),
    XME = new Date(2027, 0, 7).getTime(),
    XMP = 1500,
    XMD = 3,
    XMW = { Comum: 40, Rara: 32, Épica: 20, Lendária: 8 };
  const WCOL = [
    ["vermelho", "#e63946"],
    ["azul", "#2f6fde"],
    ["amarelo", "#f2c94c"],
    ["verde", "#2bb673"],
    ["branco", "#f4f4f2"],
    ["preto", "#25252e"],
  ];
  const VGM = [
    { nm: "Sónia Soares", e: "📋", fx: "+4 segundos nos minijogos com tempo e +3% nos golpes com plano.", p: { k: "plan", n: 5, t: "Conclui 5 golpes com um plano da sala de planeamento. A Sónia só confia em quem planeia." } },
    { nm: "Nuno Venera", e: "🔧", fx: "No alarme de fios, risca um fio errado. +2% em cada escolha da fuga.", p: { k: "wires", t: "Prova do mecânico: corta o fio certo cinco vezes seguidas." } },
    { nm: "Alessandra Fidalgo", e: "🔐", fx: "No cofre, a zona verde fica maior e o disco de combinação aceita um número ao lado.", p: { k: "combo", t: "Prova da especialista: abre um disco de quatro números sem errar nenhum." } },
    { nm: "Carlos Fidalgo", e: "😂", fx: "Nos imprevistos, conta uma anedota: resulta sempre e dá +8%.", p: { k: "rol", n: 3, t: "Acerta 3 vezes na roleta da entrada. O Carlos só entra na equipa de quem tem sorte." } },
    { nm: "Palmira Félix", e: "💶", fx: "+10% de lucro em todos os golpes ganhos.", p: { k: "lav", n: 60000, t: "Lava 60 000 € de dinheiro sujo. A Madrinha quer as contas em ordem." } },
    { nm: "António Júlio Soares", e: "🚓", fx: "−10 de alerta no início do golpe e menos um carro da polícia na perseguição.", p: { k: "all", n: 5, t: "Junta as cartas dos outros cinco mestres. O Patriarca é o último a entrar." } },
  ];
  const SCH = [
    { k: "cams", e: "🕶️", n: "Corredor das câmaras", d: "Atravessa o corredor sem que a câmara te veja." },
    { k: "code", e: "💻", n: "Código do alarme", d: "Memoriza a sequência de luzes e repete-a." },
    { k: "fios", e: "✂️", n: "Alarme de fios", d: "Lê a nota do técnico e corta o fio certo." },
    { k: "agulha", e: "🔓", n: "Ponteiro do cofre", d: "Para o ponteiro em cima da zona verde." },
    { k: "disco", e: "🔐", n: "Disco de combinação", d: "Roda o disco com o dedo e fixa cada número no clique." },
    { k: "fuga", e: "🚐", n: "Fuga ao piquete", d: "Leva a carrinha ao esconderijo antes de o piquete te apanhar." },
  ];
  const SCHP = 250;
  const TRK = {
    f: ["🐽", "Farejar", 0, "Faro +1 por nível. No nível 2, fareja toupeiras mesmo sem faro apurado."],
    m: ["🦷", "Morder", 1, "Mordida +1 por nível e +4 de defesa nas caves por nível."],
    d: ["🎭", "Distrair", 2, "Velocidade +1 por nível e +1% nos golpes por nível."],
  };
  const TRC = [
    [200, 2],
    [500, 6],
    [1000, 12],
  ];
  const PORTO = ["Francesinha do Santiaguinho", "Tripas da Tia Alzira", "Bifana Tonga", "Sardinha Assada", "Caldo Verde", "Bacalhau à Gomes de Sá", "Porto Sandemónio 1863"];
  const MHL = [
    { e: "🌧️", t: "Chuva torrencial no Porto", d: "Pouca polícia na rua: +4% nos golpes e −3% de risco nas carrinhas.", h: 4, rt: -0.03 },
    { e: "🚓", t: "Operação stop em toda a VCI", d: "As carrinhas arriscam mais: +8% de risco de piquete.", rt: 0.08 },
    { e: "🎉", t: "Festa no Bolhão", d: "+6% nos golpes no Bolhão e na Baixa.", z: ["Bolhão", "Baixa"], zb: 6 },
    { e: "⚽", t: "Dérbi no Dragoeiro", d: "A cidade está distraída: as caves rendem +15% hoje.", op: 1.15 },
    { e: "🪧", t: "Greve na Judiciária", d: "A investigação da PJI sobe metade hoje.", pj: 0.5 },
    { e: "📰", t: "Jornalista a fazer perguntas", d: "A investigação da PJI sobe 30% mais depressa hoje.", pj: 1.3 },
    { e: "🛳️", t: "Cruzeiro gigante em Leixões", d: "+6% nos golpes em Matosinhos, Leixões e Leça.", z: ["Matosinhos", "Leixões", "Leça da Palmeira"], zb: 6 },
    { e: "🌫️", t: "Nevoeiro no Douro", d: "+3% nos golpes e −5% de risco nas carrinhas.", h: 3, rt: -0.05 },
    { e: "🚨", t: "Piquete reforçado esta noite", d: "−4% nos golpes.", h: -4 },
    { e: "💼", t: "Dia de pagamento", d: "Os negócios das caves rendem +10% hoje.", op: 1.1 },
    { e: "🎭", t: "Carnaval fora de época", d: "Os disfarces valem mais 50% hoje.", dx: 1.5 },
    { e: "🐕", t: "Concurso canino no Palácio", d: "Os cães dão mais 50% de bónus nos golpes hoje.", dg: 1.5 },
  ];
  const SETS = [
    ["vf", "👨‍👩‍👧", "Família Venera", (c) => c.f === "V", "+3% em todos os golpes"],
    ["dg", "🐕", "Matilha", (c) => c.kind === "dog", "+10 de defesa em todas as caves"],
    ["ct", "🐈", "Gatos do bairro", (c) => c.kind === "cat", "No leilão vês o limite exato do rival"],
    ["pf", "🥪", "Tasca do Porto", (c) => PORTO.includes(c.nm), "+2% a mais no jantar de equipa"],
    ["pl", "🏛️", "Postais do Porto", (c) => c.kind === "plc" && !c.t1, "+2% em todos os golpes"],
    ["cs", "⛓️", "Malta de Custoias", (c) => c.f === "cus", "Fuga de Custoias muito mais fácil"],
    ["vgs", "👑", "A Velha Guarda", (c) => c.f === "VG", "+3% em todos os golpes"],
    ["nts", "🎄", "Natal na Invicta", (c) => c.f === "NT", "+2% em todos os golpes, para sempre"],
    ["t1s", "🏆", "Tesouro da Invicta", (c) => c.t1 && c.cap, "+3% em todos os golpes, para sempre"],
    ["hv", "🔫", "Arsenal pesado", (c) => ["Espingarda G3 da Tropa", "Pistola Glok 17", "Caçadeira do Avô", "Pistola de Bolso"].includes(c.nm), "+2% em todos os golpes"],
    /* Invicta 16.3: mais coleções, cada uma com +1% nos golpes e um prémio quando a completas */
    ["hwd", "🎬", "Hollywood na Invicta", (c) => c.f === "H", "+1% em todos os golpes", 1],
    ["her", "🦸", "Heróis da Invicta", (c) => c.f === "S", "+1% em todos os golpes", 1],
    ["nox", "🪩", "Noite da Invicta", (c) => c.f === "N", "+1% em todos os golpes", 1],
    ["aca", "🎓", "Académicos", (c) => c.f === "U", "+1% em todos os golpes", 1],
    ["crv", "🐦‍⬛", "Os Corvos", (c) => c.f === "R", "+1% em todos os golpes", 1],
    ["alf", "🚋", "Os Alfacinhas", (c) => c.f === "lx", "+1% em todos os golpes", 1],
    ["cpp", "🍷", "A Confraria das Pipas", (c) => c.f === "CP", "+1% em todos os golpes", 1],
    ["lob", "🐺", "Os Lobos da Lota", (c) => c.f === "LL", "+1% em todos os golpes", 1],
    ["lei", "🚓", "Lei & Ordem", (c) => c.f === "L", "+2% em todos os golpes", 2],
    ["sjj", "🎆", "Noite de São João", (c) => /São João|Manjeric|Sardinha Assada/.test(c.nm) && !c.ed && !c.hx, "+1% em todos os golpes", 1],
  ];
  const setOn = (k) => {
    const s = SETS.find((x) => x[0] === k);
    if (!s) return false;
    const l = D.filter(s[3]);
    return l.length > 0 && l.every((c) => cnt[c.i]);
  };
  const IC13 = {
    doctor: () =>
      `<path d="M62 200V96Q62 74 84 70L100 92L116 70Q138 74 138 96V200Z" fill="#f4f6f8" stroke="#c9d1db" stroke-width="3"/><path d="M100 92V200" stroke="#c9d1db" stroke-width="3"/><path d="M84 70L100 112L116 70" fill="#8ecae6"/><rect x="112" y="128" width="18" height="12" rx="2" fill="#e63946"/><path d="M121 130v8M117 134h8" stroke="#fff" stroke-width="2.5"/><path d="M76 96Q70 130 90 140Q104 146 98 160" stroke="#3d4048" stroke-width="4" fill="none"/><circle cx="98" cy="164" r="7" fill="#7d828f"/>`,
    postman: () =>
      `<path d="M60 200V104Q60 84 80 80H120Q140 84 140 104V200Z" fill="#1f4e9c"/><path d="M60 120H140" stroke="#ffd166" stroke-width="6"/><path d="M72 60H128Q134 60 132 72H68Q66 60 72 60Z" fill="#1f4e9c"/><rect x="66" y="70" width="68" height="6" fill="#0d2b5c"/><rect x="104" y="136" width="44" height="40" rx="5" fill="#c98a2b" stroke="#7a4a12" stroke-width="3"/><path d="M60 100L148 150" stroke="#7a4a12" stroke-width="5"/>`,
    vest: () =>
      `<path d="M64 200V100L84 78H116L136 100V200Z" fill="#ff8c1a"/><path d="M64 130H136M64 168H136" stroke="#e9ecef" stroke-width="9"/><path d="M84 78L100 120L116 78" fill="none" stroke="#c45a00" stroke-width="4"/><path d="M70 56Q100 30 130 56V64H70Z" fill="#ffd166" stroke="#c99a1c" stroke-width="3"/><rect x="64" y="62" width="72" height="7" rx="3" fill="#c99a1c"/>`,
    santa: () =>
      `<path d="M62 200V108Q62 88 82 84H118Q138 88 138 108V200Z" fill="#c1121f"/><rect x="62" y="150" width="76" height="12" fill="#141414"/><rect x="92" y="148" width="16" height="16" rx="2" fill="#ffd166"/><path d="M100 84V200" stroke="#fff" stroke-width="7"/><path d="M70 70Q96 26 132 52L140 78H70Z" fill="#c1121f"/><rect x="66" y="70" width="76" height="12" rx="6" fill="#fff"/><circle cx="140" cy="52" r="9" fill="#fff"/>`,
    fire: () =>
      `<path d="M62 200V106Q62 88 82 84H118Q138 88 138 106V200Z" fill="#2b2d42"/><path d="M62 130H138M62 170H138" stroke="#ffd166" stroke-width="7"/><path d="M62 130H138M62 170H138" stroke="#c9d1db" stroke-width="2"/><path d="M60 68Q100 22 140 68V76H60Z" fill="#e63946"/><path d="M52 76H148" stroke="#b5101c" stroke-width="8" stroke-linecap="round"/><path d="M100 30V68" stroke="#b5101c" stroke-width="5"/><circle cx="100" cy="54" r="9" fill="#ffd166"/>`,
    rifle: () =>
      `<g transform="rotate(-18 100 120)"><rect x="22" y="110" width="150" height="14" rx="3" fill="#3d4048"/><rect x="150" y="112" width="34" height="6" fill="#2a2d33"/><path d="M22 110L8 104V138L26 132Z" fill="#4a5a2f"/><path d="M40 112L28 112L18 130L36 132Z" fill="#4a5a2f"/><path d="M92 124L86 160L100 162L108 124Z" fill="#2a2d33"/><path d="M110 124Q116 140 124 128" stroke="#3d4048" stroke-width="4" fill="none"/><rect x="118" y="124" width="12" height="30" rx="2" fill="#2a2d33" transform="rotate(10 124 124)"/><rect x="60" y="102" width="44" height="8" rx="2" fill="#4a5a2f"/><path d="M150 106V110M44 106V110" stroke="#2a2d33" stroke-width="4"/></g>`,
    glock: () =>
      `<path d="M40 92H160Q166 92 166 98V116Q166 122 160 122H116L106 172Q104 180 96 180H74Q66 180 68 172L78 122H46Q40 122 40 116Z" fill="#26282e"/><path d="M44 98H162" stroke="#5a5e6a" stroke-width="3"/><path d="M100 122Q106 144 118 132" stroke="#26282e" stroke-width="5" fill="none"/><path d="M76 140L96 140" stroke="#3d4048" stroke-width="2"/><path d="M74 152L94 152" stroke="#3d4048" stroke-width="2"/><text x="132" y="113" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#8a8f9c">17</text>`,
  };
