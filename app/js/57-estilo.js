  /* ================= Invicta 16.9: estilo ilustrado (como os retratos feitos à mão) ================= */
  /* Traço a tinta à volta das formas, sombra recortada e mais detalhe na roupa e no fundo. Só funções aqui. */
  /* inkFig: põe contorno escuro nas formas cheias de um pedaço de SVG (fora de <defs> e de grupos com traço ou
     transparência). Não toca em linhas que já têm traço, em brilhos pequenos nem em sombras translúcidas. */
  function inkFig(svg, w, col, obj) {
    w = w || 2.6;
    col = col || "#1b1311";
    const st = [];
    const DEF = /^(defs|clipPath|pattern|mask|linearGradient|radialGradient|filter|symbol|marker)$/;
    return svg.replace(/<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>/g, (m, cl, tag, at, sl) => {
      const skip = st.length && st[st.length - 1];
      if (cl) {
        if (tag === "g" || DEF.test(tag)) st.pop();
        return m;
      }
      if (DEF.test(tag)) {
        if (!sl) st.push(true);
        return m;
      }
      if (tag === "g") {
        const op = /\sopacity="([\d.]+)"/.exec(at);
        if (!sl) st.push(!!(skip || (op && +op[1] < 0.7) || /\sstroke="(?!none)/.test(at) || /\sfill="none"/.test(at) || /\sdata-nk/.test(at)));
        return m;
      }
      if (skip || !/^(path|circle|ellipse|rect|polygon)$/.test(tag)) return m;
      if (/\sstroke=/.test(at) || /\sdata-nk/.test(at) || /(sf|bd|fd|nx)\)"/.test(at) || /\sfill="none"/.test(at)) return m;
      const op = /\sopacity="([\d.]+)"/.exec(at);
      if (op && +op[1] < 0.7) return m;
      if (/\sfill="#fff(fff)?"/i.test(at) && tag === "circle") return m;
      let ww = w;
      if (tag === "rect") {
        const rw = /\swidth="([\d.]+)"/.exec(at),
          rh = /\sheight="([\d.]+)"/.exec(at);
        if (rw && rh && +rw[1] >= 180 && +rh[1] >= 60) return m;
        if (obj && rw && +rw[1] >= 180) return m;
      }
      const r = /\sr="([\d.]+)"/.exec(at) || /\srx="([\d.]+)"/.exec(at);
      if ((tag === "circle" || tag === "ellipse") && r) {
        if (+r[1] < 2.2 || (+r[1] >= 20 && /\sfill="url\(/.test(at) && obj)) return m;
        if (+r[1] < 6) ww = w * 0.55;
      }
      return `<${tag}${at} stroke="${col}" stroke-width="${ww}" stroke-linejoin="round" paint-order="stroke"${sl}>`;
    });
  }
  /* roupa: escolhe o tipo de peça pela gangue, pela força e pelo papel da carta */
  function ofKind(c) {
    const L = c.lk || {};
    if (c.kind || L.suit || L.shirt || L.tank || L.scoop || L.p) return "";
    const r = (c.role || "") + " " + (c.nm || ""),
      f = c.f,
      pol = L.pol;
    if (pol === "army") return /General|Coronel|Capit|Tenente|Major|Comandante|Brigadeir/.test(r) ? "farda" : "camo";
    if (pol === "psi" || pol === "gni" || pol === "pji") return /Comiss|Diretor|Superintendent/.test(r) ? "blazer" : "tac";
    if (f === "L" && /PSI|GNI|PJI|Judiciária|Polícia|Guarda|Agente|Inspetor|Sargento|Cabo /.test(r)) return /Comiss|Diretor|Inspetor-chefe/.test(r) ? "blazer" : "tac";
    if (/Juiz|Juíza|Procurador/.test(r)) return "robe";
    if (f === "S") return "";
    if (/médic|medicina|enfermeir|cirurgi|bisturi|farmacêut|veterin|dentist/i.test(r)) return "bata";
    if (/\btun[ao]\b|caloir|finalista|estudante de (direito|engenharia|medicina)/i.test(r)) return "traje";
    if (L.t === "chef" || /cozinh|padeir|assador|peixe|talhant|pasteleir|bifan|tasc|churrasq|vendedora do mercado|francesinh|taberneir|castanhas|roulotte/i.test(r)) return "apron";
    if (/FC |futebol|jogador|treinador|guarda-redes|avançad|ponta de lança/i.test(r)) return "jersey";
    if (f === "LL" || /pescador|lota|estivad|marinheir|xávega|rabelo|arrais|faroleir|barqueir|nadador/i.test(r)) return "oil";
    if (f === "CP" || /caves|vinho|provador|escansã|sommeli|enólog|tanoeir|barman|empregad/i.test(r)) return "vest";
    if (f === "R" || /hacker|carteirist|arrumador|\bDJ\b|grafit|skater|rapper|trapper|estafeta|olheir|mula|puto/i.test(r)) return "hood";
    if (f === "lx" || /motorista|piloto|camionist|duplo|mecânic|taxist|motoqueir|maquinista|condutor|guia de trilhos/i.test(r)) return "zip";
    if (/senhora|avó|avô|reformad|cartomante|costureir|rendeir|rendilh|bordadeir|florist|bibliotec|professor/i.test(r) || f === "VG") return "knit";
    if (f === "Fz" || f === "H" || f === "V" || /influencer|realizador|advogad|empresári|gerente|comendador|herdeir|\bdon[oa]\b|diretor|presidente|autarca|vereador|banqueir|colecionador|galerista|arquitet|barbeiro|crupiê/i.test(r)) return "blazer";
    return c.i % 3 === 0 ? "tee" : c.i % 3 === 1 ? "zip" : "hood";
  }
  function ofDark(h) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(h || "");
    if (!m) return true;
    return 0.3 * parseInt(m[1], 16) + 0.59 * parseInt(m[2], 16) + 0.11 * parseInt(m[3], 16) < 120;
  }
  /* desenha a peça por cima do tronco (o tronco já está pintado com a cor da roupa) */
  function ofSVG(c, k, u, o, acc, skD) {
    const OF_T = "M8 240C12 204 40 184 80 174L100 184L120 174C160 184 188 204 192 240Z",
      L = c.lk,
      sh = shade,
      tee = ofDark(o) ? "#ece7dc" : "#23252c",
      fold = (a) => `<path d="M58 216Q68 207 72 224M144 212Q134 206 130 224M84 232q8-4 14 2" stroke="${sh(a, 0.62)}" stroke-width="1.5" fill="none" opacity=".55"/>`,
      seam = (a) => `<path d="M50 194Q42 214 39 240M150 194Q158 214 161 240" stroke="${sh(a, 0.62)}" stroke-width="1.2" fill="none" opacity=".7"/>`,
      notch = `<path data-nk="1" d="M78 170Q100 194 122 170L122 166H78Z" fill="${skD}"/>`;
    let s = "";
    if (k === "tee") {
      s += notch + `<path d="M80 174Q100 198 120 174L125 177.5Q100 206 75 177.5Z" fill="${sh(o, 0.82)}"/>` + seam(o) + fold(o);
      if (c.i % 2) s += `<path d="M118 214l6-10 2 6 6-2-6 12-2-6Z" fill="${acc}"/>`;
    } else if (k === "zip") {
      const st = c.i % 2 === 0;
      s += `<path d="M74 178C76 168 84 164 89 165Q100 171 111 165C116 164 124 168 126 178Q100 191 74 178Z" fill="${sh(o, 0.78)}"/><path d="M80 170v9M86 168v12M92 169v13M108 169v13M114 168v12M120 170v9" stroke="${sh(o, 0.55)}" stroke-width=".9" opacity=".7"/>`;
      s += seam(o) + fold(o);
      if (st) s += `<path d="M60 186Q40 204 32 240H40Q46 206 66 190Z" fill="${acc}"/><path d="M140 186Q160 204 168 240H160Q154 206 134 190Z" fill="${acc}"/>`;
      s += `<path d="M100 186V240" stroke="#c9ced6" stroke-width="4.2" stroke-dasharray="1.1 1.3"/><path d="M100 186V240" stroke="#2b2d33" stroke-width="1.2"/><rect x="97.4" y="187" width="5.2" height="9" rx="1.6" fill="#d7dbe0"/><path d="M60 226L74 214M140 226L126 214" stroke="${sh(o, 0.45)}" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (k === "hood") {
      s += `<path d="M54 192C56 178 68 169 80 166L81 176Q100 202 119 176L120 166C132 169 144 178 146 192C134 210 116 217 100 217C84 217 66 210 54 192Z" fill="${sh(o, 1.12)}"/><path d="M82 178Q100 204 118 178" stroke="${sh(o, 0.5)}" stroke-width="1.6" fill="none"/>`;
      s += `<path d="M66 200Q82 214 100 214Q118 214 134 200" stroke="${sh(o, 0.7)}" stroke-width="1.2" fill="none" opacity=".7"/>` + seam(o);
      s += `<path d="M92 204Q90 216 91 230M108 204Q110 216 109 230" stroke="#ece6da" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="89.6" y="229" width="2.8" height="5" rx="1" fill="#c9ced6"/><rect x="107.6" y="229" width="2.8" height="5" rx="1" fill="#c9ced6"/>`;
      s += `<path d="M70 240L78 226Q100 230 122 226L130 240" stroke="${sh(o, 0.55)}" stroke-width="1.5" fill="none"/>`;
    } else if (k === "oil") {
      s += `<path d="M80 172L100 208L120 172Z" fill="#26324a"/><path d="M84 176Q100 194 116 176" stroke="#3d4d6b" stroke-width="3" fill="none"/>`;
      s += `<path d="M79 170L58 186L78 210L96 202L84 178Z" fill="${sh(o, 1.1)}"/><path d="M121 170L142 186L122 210L104 202L116 178Z" fill="${sh(o, 1.02)}"/>`;
      s += `<path d="M100 206V240" stroke="${sh(o, 0.5)}" stroke-width="1.6"/><circle cx="104" cy="218" r="2.6" fill="#d9dde3"/><circle cx="104" cy="232" r="2.6" fill="#d9dde3"/>` + seam(o);
      s += `<path d="M60 194L69 191L82 240H73Z" fill="#22262d"/><path d="M140 194L131 191L118 240H127Z" fill="#22262d"/><rect x="69.5" y="213" width="9" height="7" rx="1" fill="none" stroke="#c9ced6" stroke-width="1.3"/><rect x="121.5" y="213" width="9" height="7" rx="1" fill="none" stroke="#c9ced6" stroke-width="1.3"/>`;
    } else if (k === "vest") {
      const sw = "#f1ede4";
      s += `<path d="${OF_T}" fill="${sw}"/><path d="M50 194Q42 214 39 240M150 194Q158 214 161 240" stroke="#cfc8b9" stroke-width="1.2" fill="none"/>` + notch;
      s += `<path d="M80 171L88 190L98 182Z" fill="#fbf9f4"/><path d="M120 171L112 190L102 182Z" fill="#fbf9f4"/><path d="M89 183Q100 190 111 183L104 197L100 206L96 197Z" fill="${c.i % 2 ? "#b3262e" : sh(acc, 0.85)}"/><circle cx="100" cy="186" r="3.6" fill="${c.i % 2 ? "#951d25" : sh(acc, 0.7)}"/>`;
      s += `<path d="M40 240C42 214 52 198 66 190L86 188L100 222V240Z" fill="${o}"/><path d="M160 240C158 214 148 198 134 190L114 188L100 222V240Z" fill="${sh(o, 0.9)}"/>`;
      s += `<circle cx="100" cy="227" r="1.9" fill="#e7c25a"/><circle cx="100" cy="235" r="1.9" fill="#e7c25a"/><path d="M58 214H74M126 214H142" stroke="${sh(o, 0.5)}" stroke-width="1.8"/><path d="M72 215Q86 226 99 223" stroke="#e7c25a" stroke-width="1.1" fill="none"/>`;
    } else if (k === "tac" || k === "camo") {
      const pol = L.pol,
        vc = k === "camo" ? "#6b5c3e" : { psi: "#1a2233", gni: "#2a3420", pji: "#17171b" }[pol] || sh(o, 0.5);
      if (k === "camo")
        s += `<defs><pattern id="${u}cm" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M2 6q8-6 14 2t-4 10q-10 2-10-12Z" fill="${sh(o, 0.7)}"/><path d="M20 18q10-4 14 4t-6 8q-8 0-8-12Z" fill="${sh(o, 1.28)}"/><path d="M8 26q6-2 8 4t-6 4q-4-2-2-8Z" fill="#3a2e20"/><path d="M24 2q6 0 6 5t-7 3Z" fill="#3a2e20"/></pattern></defs><path d="${OF_T}" fill="url(#${u}cm)"/>`;
      s += `<path data-nk="1" d="M82 170L100 188L118 170Z" fill="${skD}"/><path d="M80 171L84 188L98 183Z" fill="${sh(o, 1.12)}"/><path d="M120 171L116 188L102 183Z" fill="${sh(o, 1.04)}"/>`;
      s += `<path d="M48 240C48 220 51 205 57 197L80 189L88 199H112L120 189L143 197C149 205 152 220 152 240Z" fill="${vc}"/><path d="M64 193L80 187L87 199L71 205Z" fill="${sh(vc, 1.3)}"/><path d="M136 193L120 187L113 199L129 205Z" fill="${sh(vc, 1.22)}"/>`;
      s += `<path d="M56 215H84M116 215H144" stroke="${sh(vc, 1.7)}" stroke-width="1.3" stroke-dasharray="3 2"/>`;
      s += [56, 76, 108, 128].map((x) => `<rect x="${x}" y="222" width="16" height="18" rx="2" fill="${sh(vc, 1.2)}"/><rect x="${x}" y="222" width="16" height="6.5" rx="2" fill="${sh(vc, 1.45)}"/>`).join("");
      s += `<path d="M100 200V240" stroke="${sh(vc, 0.6)}" stroke-width="1.4"/>`;
    } else if (k === "farda") {
      s += `<path d="M84 172L100 212L116 172Z" fill="#e6e0cc"/><path d="M96.6 184h6.8l2 22-5.4 6-5.4-6Z" fill="#2a2f22"/><path d="M95.6 181h8.8l-1 5h-6.8Z" fill="#20241a"/>`;
      s += `<path d="M84 172L100 212L84 226L70 186Z" fill="${sh(o, 0.86)}"/><path d="M116 172L100 212L116 226L130 186Z" fill="${sh(o, 0.8)}"/>` + seam(o);
      s += `<path d="M42 196L66 187L69 194L45 203Z" fill="url(#${u}au)"/><path d="M158 196L134 187L131 194L155 203Z" fill="url(#${u}au)"/><circle cx="100" cy="224" r="2.4" fill="url(#${u}au)"/><circle cx="100" cy="235" r="2.4" fill="url(#${u}au)"/><path d="M56 214h20v6l-10 3-10-3Z" fill="${sh(o, 0.78)}"/>`;
    } else if (k === "apron") {
      const bt = /Talhant|Peixeir/.test(c.role),
        ap = bt ? "#e9eef3" : c.i % 2 ? "#f3efe6" : "#3c3f48";
      s += notch + `<path d="M80 174Q100 198 120 174L125 177.5Q100 206 75 177.5Z" fill="${sh(o, 0.82)}"/>` + seam(o);
      s += `<path d="M76 192H124L133 240H67Z" fill="${ap}"/>`;
      if (bt) s += `<path d="M84 192V240M96 192V240M108 192V240M120 192V240" stroke="#3d6fa8" stroke-width="3" opacity=".8"/>`;
      s += `<path d="M78 192L84 170M122 192L116 170" stroke="${sh(ap, 0.75)}" stroke-width="3.2"/><rect x="88" y="214" width="24" height="15" rx="2" fill="${sh(ap, 0.92)}"/><path d="M100 214v15" stroke="${sh(ap, 0.7)}" stroke-width="1"/>`;
      if (/Padeir|Pasteleir/.test(c.role)) s += `<g fill="#fff" opacity=".8"><circle cx="82" cy="206" r="1.2"/><circle cx="118" cy="222" r="1.4"/><circle cx="92" cy="234" r="1"/></g>`;
    } else if (k === "bata") {
      const sc = c.i % 2 ? "#3f8f8a" : "#5b7fb8";
      s += `<path d="${OF_T}" fill="#f2f5f7"/><path d="M80 172L100 214L120 172Z" fill="${sc}"/><path d="M86 172L100 198L114 172" stroke="${sh(sc, 0.7)}" stroke-width="1.4" fill="none"/>`;
      s += `<path d="M80 172L100 214L80 240L64 194L74 186Z" fill="#e4e9ee"/><path d="M120 172L100 214L120 240L136 194L126 186Z" fill="#dde3e9"/><path d="M50 194Q42 214 39 240M150 194Q158 214 161 240" stroke="#c3ccd4" stroke-width="1.2" fill="none"/>`;
      s += `<path d="M128 210h16v14h-16Z" fill="#e9eef2"/><path d="M132 204v10M137 205v9" stroke-linecap="round" stroke-width="2.2" stroke="#2a62b8"/><path d="M137 205v9" stroke="#c23b3b" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (k === "traje") {
      s += `<path d="${OF_T}" fill="#141418"/><path d="M84 172L100 212L116 172Z" fill="#f7f6f2"/><path d="M96.6 184h6.8l2 22-5.4 6-5.4-6Z" fill="#141418"/><path d="M95.6 181h8.8l-1 5h-6.8Z" fill="#0c0c0f"/>`;
      s += `<path d="M84 172L100 212L82 240L66 194Z" fill="#1f1f25"/><path d="M116 172L100 212L118 240L134 194Z" fill="#1b1b20"/><path d="M8 240C14 212 34 194 60 186L58 240Z" fill="#0d0d10"/><path d="M192 240C186 212 166 194 140 186L142 240Z" fill="#0d0d10"/>`;
      if (/tun/i.test(c.role)) s += `<g transform="translate(36 214) rotate(-18)"><rect x="-7" y="-4" width="14" height="8" rx="1.5" fill="#c0392b"/><rect x="-3" y="-4" width="6" height="8" fill="#2e86c1"/></g>`;
    } else if (k === "robe") {
      s += `<path d="${OF_T}" fill="#15161b"/>` + notch + `<path d="M80 174Q100 196 120 174L124 178Q100 204 76 178Z" fill="#26272e"/><path d="M93.6 182h5.8v17h-5.8ZM100.6 182h5.8v17h-5.8Z" fill="#f6f4ee"/><path d="M60 200Q56 222 58 240M76 206Q74 224 76 240M124 206Q126 224 124 240M140 200Q144 222 142 240" stroke="#2c2d35" stroke-width="1.6" fill="none"/>`;
    } else if (k === "jersey") {
      s += `<defs><clipPath id="${u}tc"><path d="${OF_T}"/></clipPath></defs><g clip-path="url(#${u}tc)">${[58, 86, 114, 142].map((x) => `<rect data-nk="1" x="${x}" y="160" width="14" height="90" fill="#f4f4f2"/>`).join("")}</g>`;
      s += `<path data-nk="1" d="M86 171L100 193L114 171Z" fill="${skD}"/><path d="M80 173L100 199L120 173L114 171L100 192L86 171Z" fill="${acc}"/><path d="M28 218L46 208L51 219L33 229Z" fill="#f2c230"/><text x="40.5" y="222.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="7" font-weight="900" fill="#3a2a06" transform="rotate(-28 40 220)">C</text><path d="M124 204h12v6q0 6-6 8q-6-2-6-8Z" fill="${acc}"/>`;
    } else if (k === "blazer") {
      s += `<path d="M82 172L100 222L118 172Z" fill="${tee}"/><path d="M86 175Q100 187 114 175" stroke="${sh(tee, 0.72)}" stroke-width="1.6" fill="none"/>`;
      s += `<path d="M82 172L100 222L80 240L65 194L75 186Z" fill="${sh(o, 0.8)}"/><path d="M118 172L100 222L120 240L135 194L125 186Z" fill="${sh(o, 0.74)}"/><path d="M75 186l-4 6M125 186l4 6" stroke="${sh(o, 0.45)}" stroke-width="1.2"/>` + seam(o);
      s += `<path d="M132 207l13-2 1 5-13 2Z" fill="${acc}"/><path d="M130 211l17-3" stroke="${sh(o, 0.5)}" stroke-width="1.4"/><circle cx="97" cy="233" r="2.1" fill="${sh(o, 0.5)}"/>`;
    } else if (k === "knit") {
      const bl = "#f3ede1";
      s += `<defs><pattern id="${u}kn" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0l3 3 3-3M0 3l3 3 3-3" stroke="${sh(o, 0.72)}" fill="none" stroke-width=".8"/></pattern></defs><path d="${OF_T}" fill="url(#${u}kn)" opacity=".55"/>`;
      s += `<path d="M82 172L100 214L118 172Z" fill="${bl}"/><path d="M86 173L93 184L100 178L107 184L114 173" stroke="#d8cfbd" stroke-width="1.2" fill="none"/>`;
      s += `<path d="M81 171L100 214V240" stroke="${sh(o, 1.25)}" stroke-width="5" fill="none"/><path d="M119 171L100 214" stroke="${sh(o, 1.18)}" stroke-width="5" fill="none"/><circle cx="103.5" cy="222" r="2" fill="#efe6d2"/><circle cx="103.5" cy="233" r="2" fill="#efe6d2"/>` + seam(o);
    }
    /* sombra recortada do lado direito */
    s += `<defs><clipPath id="${u}tx"><path d="${OF_T}"/></clipPath></defs><path clip-path="url(#${u}tx)" d="M126 176C158 186 186 206 192 240H144C148 218 142 196 126 176Z" fill="#000" opacity=".17"/>`;
    return s;
  }
  /* olhos de pálpebra pesada e sobrancelhas grossas, como nos retratos: homens adultos (não nos sorrisos rasgados) */
  function stHeavy(c, L, fem) {
    return !fem && !L.yng && L.m !== "bigsmile" && L.eyeO !== 1;
  }
  /* madeixas escuras e um brilho no cabelo, para dar textura como nos retratos */
  function stHair(h, hc) {
    const D2 = {
      short: "M74 70Q90 62 104 66M80 80Q96 70 116 74M108 60Q120 64 130 78M70 92Q74 82 84 77",
      slick: "M68 88Q90 68 128 72M74 79Q98 63 126 64M82 70Q100 59 118 59",
      long: "M90 58Q78 70 68 100M110 58Q122 72 130 104M100 55Q94 64 86 74",
      bun: "M78 71Q100 63 122 71M70 88Q84 76 100 74",
      pony: "M78 70Q100 62 122 70M70 88Q84 76 100 74M130 88Q118 76 104 74",
      liso: "M92 56Q80 66 72 92M108 56Q120 66 128 92M100 52Q96 60 90 66",
      part: "M94 57Q80 66 72 94M106 57Q120 66 128 94",
      buzz: "M80 70l2 3M92 66l1 3M104 66l1 3M116 69l1 3M86 78l1 2M110 76l1 2",
    }[h];
    if (!D2) return "";
    const hl = { short: "M84 62Q100 57 116 62", slick: "M86 60Q104 54 120 62", long: "M82 62Q100 55 118 62", bun: "M84 66Q100 61 116 66", pony: "M84 64Q100 59 116 64", liso: "M84 58Q100 53 116 58", part: "M80 62Q90 55 98 54", buzz: "M86 66Q100 62 114 66" }[h];
    return `<path d="${D2}" stroke="${shade(hc, 0.5)}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".75"/><path d="${hl}" stroke="${shade(hc, 1.9)}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".35"/>`;
  }
  /* cartas de objetos (carros, armas, marcas, comida…): o mesmo traço a tinta; os emojis grandes ganham contorno de autocolante */
  function stObj(svg) {
    let s = inkFig(svg, 2.4, null, true);
    if (/<text[^>]*font-size="(4\d|[5-9]\d|\d{3})"/.test(s)) {
      const id = "ik" + uid++;
      s = s.replace(/<svg([^>]*)>/, `<svg$1><defs><filter id="${id}" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d"/><feFlood flood-color="#1b1311"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);
      s = s.replace(/<text([^>]*font-size="(?:4\d|[5-9]\d|\d{3})"[^>]*)>/g, `<text$1 filter="url(#${id})">`);
    }
    return s;
  }
  /* a Torre dos Clérigos desenhada (o emoji da torre é a de Tóquio) */
  function stClerigos() {
    const st = "#e6d9bc",
      sd = "#c9b791",
      dk = "#3b2f25";
    return `<g><rect x="76" y="150" width="48" height="52" fill="${sd}"/><rect x="74" y="146" width="52" height="6" fill="${st}"/><rect x="81" y="112" width="38" height="36" fill="${st}"/><rect x="79" y="108" width="42" height="5" fill="${sd}"/><rect x="85" y="80" width="30" height="30" fill="${st}"/><rect x="83" y="76" width="34" height="5" fill="${sd}"/><path d="M86 77Q86 58 100 54Q114 58 114 77Z" fill="${sd}"/><rect x="96" y="44" width="8" height="12" rx="1.5" fill="${st}"/><path d="M95 58q5-4 10 0" stroke="${dk}" stroke-width="1" fill="none" opacity=".6"/><path d="M100 30v14M95 36h10" stroke="#c9a227" stroke-width="2.6" stroke-linecap="round"/>${[
      [92, 122],
      [104, 122],
    ]
      .map(([x, y]) => `<path d="M${x} ${y + 16}v-12a4 4 0 0 1 8 0v12Z" fill="${dk}"/>`)
      .join("")}<path d="M95 106v-10a5 5 0 0 1 10 0v10Z" fill="${dk}"/><circle cx="100" cy="88" r="4.2" fill="#fbf6e8"/><path d="M100 85.6V88l1.8 1.2" stroke="${dk}" stroke-width=".9" fill="none"/><path d="M93 202v-16a7 7 0 0 1 14 0v16Z" fill="${dk}"/><path d="M80 150v52M120 150v52M84 114v34M116 114v34M88 82v26M112 82v26" stroke="${sd}" stroke-width="1.6"/><path d="M83 158h8v10h-8ZM109 158h8v10h-8Z" fill="${dk}" opacity=".85"/></g>`;
  }
