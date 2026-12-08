  /* ================= Invicta 11.1: operações das caves ================= */
  Object.assign(OPT, {
    francesinha: { n: "🥪 Francesinhas sem licença", d: "Uma cozinha na cave a servir francesinhas pela janela das traseiras, sem fatura e sem inspeção.", cost: 3000, k: 0.35, h: 0.2, rk: 0 },
    pirata: { n: "📀 Filmes piratas", d: "Cópias dos filmes do Invictawood antes de estrearem nos cinemas.", cost: 4500, k: 0.5, h: 0.35, rk: 0 },
    bilhetes: { n: "🎟️ Bilhetes falsos", d: "Bilhetes para o Dragoeiro e para os concertos, impressos com mais cuidado do que os verdadeiros.", cost: 5000, k: 0.55, h: 0.4, rk: 0 },
    telem: { n: "📱 Telemóveis desbloqueados", d: "Telemóveis de origem duvidosa, desbloqueados e com capa nova.", cost: 5500, k: 0.6, h: 0.45, rk: 0 },
    motas: { n: "🏍️ Peças de motas", d: "Motas que desaparecem à noite e voltam aos bocados, vendidas peça a peça.", cost: 6500, k: 0.7, h: 0.55, rk: 0 },
    maquinas: { n: "🕹️ Máquinas viciadas", d: "Máquinas de jogo nos cafés do bairro, afinadas para a casa ganhar sempre.", cost: 7000, k: 0.75, h: 0.55, rk: 0 },
    faturas: { n: "🧾 Faturas falsas", d: "Faturas de obras que nunca aconteceram, para empresas que gostam de pagar menos impostos.", cost: 9500, k: 0.9, h: 0.65, rk: 1 },
    cofres: { n: "🔐 Cofres de aluguer", d: "Cofres na cave alugados à hora, sem perguntas sobre o que lá fica guardado.", cost: 10000, k: 0.95, h: 0.6, rk: 1 },
    cartoes: { n: "💳 Clonagem de cartões", d: "Leitores escondidos em multibancos e uma cave cheia de cartões em branco.", cost: 13000, k: 1.15, h: 1.0, rk: 1 },
    notas: { n: "🖨️ Notas falsas", d: "Uma impressora antiga, papel especial e paciência. As notas de 20 são as que passam melhor.", cost: 16000, k: 1.35, h: 1.25, rk: 2 },
    zbagaco: { n: "🥃 Alambique clandestino", d: "Bagaço de 60 graus destilado na cave, vendido em garrafões sem rótulo.", cost: 6000, k: 0.7, h: 0.45, rk: 0, z: ["Valongo", "Serra de Valongo", "Gondomar", "Baltar", "Santa Maria da Feira"] },
    zpeixe: { n: "🐟 Peixe fora da lota", d: "Peixe que nunca passou pela lota, vendido aos restaurantes pela porta das traseiras.", cost: 5000, k: 0.6, h: 0.35, rk: 0, z: ["Póvoa de Varzim", "Vila do Conde", "Afurada", "Matosinhos", "Leça da Palmeira"] },
    zsjoao: { n: "🎆 Fogo de São João", d: "Foguetes e balões de São João sem licença, guardados numa cave à beira-rio.", cost: 6500, k: 0.7, h: 0.6, rk: 0, z: ["Ribeira", "Gaia", "Afurada", "Baixa"] },
    zhostel: { n: "🏨 Alojamento sem licença", d: "Quartos alugados a turistas numa cave com cheiro a mofo e cinco estrelas no site.", cost: 6000, k: 0.65, h: 0.4, rk: 0, z: ["Baixa", "Ribeira", "Bolhão", "Foz"] },
    zexames: { n: "🎓 Exames vendidos", d: "Enunciados vendidos na véspera do exame, com a resolução incluída por mais vinte euros.", cost: 7000, k: 0.7, h: 0.5, rk: 0, z: ["Parque da Cidade", "Baixa", "Boavista"] },
    zsapatilhas: { n: "👟 Sapatilhas falsas", d: "Sapatilhas de «edição limitada» feitas aos milhares e vendidas à porta do centro comercial.", cost: 5500, k: 0.6, h: 0.4, rk: 0, z: ["NorteChopping", "Matosinhos", "Gaia"] },
    zapostas: { n: "⚽ Apostas do Dragoeiro", d: "Apostas em tudo o que mexe no estádio, do primeiro canto ao último cartão.", cost: 10000, k: 1.0, h: 0.75, rk: 1, z: ["Estádio do Dragoeiro", "Campanhã"] },
    zcorridas: { n: "🏎️ Corridas na VCI", d: "Corridas ilegais de madrugada, apostas no tablier e carros afinados na cave.", cost: 10500, k: 1.0, h: 0.9, rk: 1, z: ["Campanhã", "Boavista", "A1 · Carvalhos", "Maia", "Baltar"] },
  });
  {
    const ks = Object.keys(F),
      at = ks.indexOf("event"),
      tail = at > -1 ? ks.slice(at) : [],
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.opc = {
      n: "Operações",
      e: "☠️",
      d: "Cartas de operações para as caves dos negócios. Sem a carta certa, não se monta a operação.",
      c: ["#0f2a18", "#c8ffd8", "#030a05"],
      k: "#2bb673",
    };
    tail.forEach((k) => (F[k] = keep[k]));
    STL.opc = ["Lucro", "Discrição", "Rapidez", "Valor"];
    FGRP.obj.f.push("opc");
  }
  Object.entries(OPT).forEach(([k, o]) => {
    const i = D.length,
      ic = o.n.split(" ")[0],
      nm = o.n.split(" ").slice(1).join(" "),
      r = o.rk >= 2 ? "Lendária" : o.rk === 1 ? "Épica" : o.k < 0.6 ? "Comum" : "Rara",
      v = Math.round(o.k * 10);
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm,
      nk: "Operação",
      f: "opc",
      kind: "opc",
      r,
      role: `Operação de cave · rende ${Math.round(o.k * 100)}% do negócio`,
      bio: o.d + (o.z ? ` Só nas caves de ${o.z.join(", ")}.` : ""),
      st: [Math.min(10, v), Math.max(1, 10 - Math.round(o.h * 6)), 5 + o.rk * 2, Math.min(10, 3 + o.rk * 3)],
      br: "☠️ Operações",
      lk: { ic, op: k },
    });
  });
  [
    ["Fachada de Lavandaria", "Fachada", "Rara", "+20% de lavagem", "Máquinas a rodar dia e noite. Ninguém estranha o barulho.", [8, 6, 7, 6], { ic: "🫧", cx: { l: 1.2 } }],
    ["Rádio da Polícia", "Rádio", "Épica", "−15% de investigação e rusgas mais curtas", "Ouve-se a central antes de a central se ouvir a si própria.", [9, 5, 9, 8], { ic: "📻", cx: { h: 0.85, rs: 0.75 } }],
    ["Contabilista Criativo", "Contas", "Épica", "+30% de lavagem", "Faz desaparecer números como quem faz desaparecer moedas.", [10, 4, 8, 8], { ic: "🧮", cx: { l: 1.3 } }],
    ["Elevador de Carga", "Elevador", "Rara", "+15% de produção", "Sobe e desce a mercadoria sem ninguém pôr os pés na rua.", [6, 9, 7, 6], { ic: "🛗", cx: { k: 1.15 } }],
    ["Detetor de Escutas", "Escutas", "Rara", "−15% de investigação", "Apita sempre que a PJI se lembra de ouvir.", [9, 4, 8, 7], { ic: "📡", cx: { h: 0.85 } }],
    ["Cofre no Chão", "Cofre", "Lendária", "+20% de produção e −10% de investigação", "Debaixo do tapete, debaixo do soalho, debaixo de qualquer suspeita.", [10, 8, 10, 10], { ic: "🗝️", cx: { k: 1.2, h: 0.9 } }],
  ].forEach((x) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "cave", kind: "cave", r: x[2], role: x[3], bio: x[4], st: x[5], br: "🕳️ Caves", lk: x[6] });
  });
  /* ================= Invicta 11.3: cães ================= */
  {
    const ks = Object.keys(F),
      at = ks.indexOf("event"),
      tail = at > -1 ? ks.slice(at) : [],
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.dog = {
      n: "Cães",
      e: "🐕",
      d: "Os cães da Dupla Venera. Guardam a base e as caves, e ajudam a despistar a polícia nas fugas dos golpes.",
      c: ["#f3d9a4", "#5a3b22", "#2b1a0c"],
      k: "#c98a2b",
    };
    tail.forEach((k) => (F[k] = keep[k]));
    STL.dog = ["Faro", "Mordida", "Velocidade", "Lealdade"];
    FGRP.obj.f.push("dog");
  }
  [
    ["Rolly", "O Guarda-Costas", "Lendária", "Cão de guarda · preto e peludo", "Preto, peludo e de porte médio. Ninguém passa à porta sem a autorização dele, mas com a família é um doce. É o cão mais temido da Invicta.", [8, 10, 7, 10], { fur: "#1d1d24", fur2: "#34343f", ear: "fold", sn: 1, fl: 1, sz: 1, eye: "#d9902b", col: "#d62828", spk: 1, bg: ["#ffb25b", "#8a2b1a"] }],
    ["Pituco", "O Bolso", "Épica", "Chihuahua · pequeno mas valente", "Chihuahua preto que cabe num bolso e acha que é um rottweiler. Ladra a tudo o que mexe e é sempre o primeiro a dar o alarme.", [9, 3, 8, 9], { fur: "#202028", fur2: "#3a3a46", ear: "big", sn: 0.6, sz: 0.82, eye: "#2a1a10", big: 1, col: "#3a86ff", bg: ["#bfe3ff", "#3b4fa0"] }],
    ["Kaiser", "O Polícia Reformado", "Épica", "Pastor alemão · ex-cão polícia", "Foi cão da polícia até descobrir que o crime paga melhor. Conhece todos os truques da brigada canina.", [10, 8, 8, 8], { fur: "#c27a38", fur2: "#1d1712", mask: 1, ear: "up", sn: 1.25, sz: 1.05, eye: "#5a3410", col: "#1f4e9c", bg: ["#ffe1a8", "#7a4a1f"] }],
    ["Chouriço", "O Túnel", "Rara", "Cão salsicha · escava tudo", "Comprido, baixinho e teimoso. Passa por qualquer buraco e já escavou dois túneis entre caves.", [8, 4, 5, 7], { fur: "#8b4a22", fur2: "#a8643a", ear: "flop", eL: 1.3, sn: 1.3, sz: 0.92, eye: "#2a1a10", col: "#2bb673", long: 1, bg: ["#ffd8b0", "#9a4f22"] }],
    ["Farrusco", "O Vadio", "Comum", "Rafeiro do bairro", "Ninguém sabe de quem é. Come em todas as tascas da Ribeira e avisa quando a polícia vira a esquina.", [7, 5, 7, 6], { fur: "#c9a874", fur2: "#f3e6cc", ear: "fold", sn: 1, sz: 0.95, eye: "#3a2410", col: "#a36a2f", bg: ["#e9f1d8", "#6b7d3a"] }],
    ["Flecha", "O Relâmpago", "Rara", "Galgo · o mais rápido", "Corre mais depressa do que qualquer carro da PSI. Nas fugas, é ele que mostra o caminho.", [6, 3, 10, 6], { fur: "#d8cdb8", fur2: "#efe8da", ear: "fold", sn: 1.45, sz: 0.9, eye: "#3a2410", col: "#ffd166", bg: ["#d8ecff", "#2a5f9e"] }],
    ["Bruto", "O Cofre Vivo", "Épica", "Rottweiler · guarda de cave", "Dorme à porta da cave e só acorda para morder. Os Corvos fazem um desvio quando o veem.", [6, 10, 5, 8], { fur: "#19191e", fur2: "#b2652a", pts: 1, ear: "flop", sn: 1.05, sz: 1.08, eye: "#4a2a10", col: "#8a8f9c", spk: 1, bg: ["#f2c49b", "#5a2a1a"] }],
    ["Tyson", "O Pugilista", "Rara", "Boxer · segurança de discoteca", "Pula, ladra e defende. Tem mais energia do que a Queima das Fitas inteira.", [6, 8, 7, 7], { fur: "#c47a3b", fur2: "#f4ede2", ear: "fold", sn: 0.7, sz: 1.02, eye: "#3a2410", col: "#e63946", bg: ["#ffd0d6", "#8e1b3a"] }],
    ["Marés", "O Marinheiro", "Rara", "Cão d'água · contrabando no rio", "Nada no Douro como um peixe. Leva pacotes de uma margem à outra sem molhar a mercadoria.", [7, 5, 7, 8], { fur: "#3a2a20", fur2: "#5a4232", ear: "flop", sn: 1, fl: 1, sz: 1, eye: "#c98a2b", col: "#00a6c7", bg: ["#bfeefa", "#0f5d7a"] }],
    ["Nuvem", "A Montanha", "Épica", "Serra da Estrela · guardiã", "Gigante, peluda e calma. Ninguém se atreve a subir as escadas da base quando ela está deitada no último degrau.", [7, 9, 5, 10], { fur: "#e3c89a", fur2: "#3a2a1c", mask: 2, ear: "flop", sn: 1.05, fl: 1, sz: 1.12, eye: "#3a2410", col: "#7b2cbf", bg: ["#efe4ff", "#4a2a7a"] }],
    ["Faísca", "O Farejador", "Comum", "Podengo · caça pistas", "Fareja uma toupeira a três ruas de distância. Tem as orelhas sempre no ar.", [10, 4, 8, 6], { fur: "#d9a55a", fur2: "#f2dcb0", ear: "up", eL: 1.25, sn: 1.1, sz: 0.9, eye: "#4a2a10", col: "#2bb673", bg: ["#fff1c9", "#9a6a1f"] }],
    ["Bolinhas", "O Vizinho", "Comum", "Cão da D. Rosa", "O cão da vizinha. Ladra a tudo, mas por um biscoito guarda qualquer segredo.", [6, 2, 4, 9], { fur: "#f2eee6", fur2: "#c9874a", spots: 1, ear: "flop", sn: 0.8, sz: 0.88, eye: "#2a1a10", col: "#ff8fab", bg: ["#ffe3ec", "#a3456b"] }],
  ].forEach((x) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "dog", kind: "dog", r: x[2], role: x[3], bio: x[4], st: x[5], br: "🐕 Cães", lk: x[6] });
  });
  /* ================= Invicta 12: cartas novas ================= */
  {
    const ks = Object.keys(F),
      at = ks.indexOf("event"),
      tail = at > -1 ? ks.slice(at) : [],
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.cat = { n: "Gatos de bairro", e: "🐈", d: "Gatos que andam por todo o lado, ouvem tudo e roubam pistas. Um gato de serviço espia para a Dupla.", c: ["#ffe1c2", "#6b3a1f", "#2a1408"], k: "#e07a2f" };
    F.cus = { n: "Malta de Custoias", e: "⛓️", d: "Colegas de cela da prisão de Custoias. Cá fora ajudam nos golpes; lá dentro ajudam a fugir.", c: ["#d9d9de", "#3a3d4a", "#111"], k: "#6b7080" };
    F.lx = { n: "Os Alfacinhas", e: "🚋", d: "A quadrilha de Lisboa que quer mandar no Porto. Licitam nos leilões e lançam desafios à Dupla.", c: ["#ffe9a8", "#c8102e", "#2a0a10"], k: "#c8102e" };
    F.plc = { n: "Lugares míticos", e: "🏛️", d: "Cartas de cenário. Enquanto as tiveres, mudam os golpes que se fazem perto delas.", c: ["#d8ecff", "#1f4e9c", "#061224"], k: "#3a6fd8" };
    tail.forEach((k) => (F[k] = keep[k]));
    STL.cat = ["Espionagem", "Furtividade", "Agilidade", "Manha"];
    STL.plc = ["Fama", "Vigia", "Fuga", "Valor"];
    FGRP.obj.f.push("cat", "plc");
    const pg = Object.values(FGRP).find((g) => g.f && g.f.includes("R")) || Object.values(FGRP)[0];
    if (pg && pg.f) pg.f.push("cus", "lx");
  }
  const FEM12 = [];
  const P12 = (nm, nk, f, r, role, bio, st, pl, lk, fem) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f, r, role, bio, st, pl, br: "", lk });
    if (fem) FEM12.push(nm);
  };
  const K12 = (nm, nk, f, kind, r, role, bio, st, lk, extra) => {
    const i = D.length;
    D.push(Object.assign({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f, kind, r, role, bio, st, br: F[f] ? F[f].e + " " + F[f].n : "", lk }, extra || {}));
  };
  // gatos
  [
    ["Bigodes", "O Escutas", "Comum", "Gato de bairro · ouve tudo", "Dorme em cima do quadro elétrico da tasca e ouve todas as conversas. Ninguém desconfia de um gato.", [7, 6, 5, 6], { fur: "#8a8f9c", fur2: "#d9dce3", eye: "#9ad94a", col: "#e63946", bg: ["#e8f1ff", "#45506b"], tab: 1 }],
    ["Tareco", "O Gordinho", "Comum", "Gato da peixaria", "Gordo, laranja e preguiçoso. Mas quando cheira a sardinha, sabe sempre quem anda por onde.", [6, 5, 4, 8], { fur: "#e58a35", fur2: "#ffd9a8", eye: "#3fa34d", col: "#2bb673", bg: ["#fff1d6", "#a3561f"], tab: 1 }],
    ["Pantufa", "A Madame", "Rara", "Gata do Palácio de Cristal", "Branca, fofa e muito snob. Passeia pelos jardins e traz notícias de toda a gente importante.", [8, 7, 6, 7], { fur: "#f4f1ea", fur2: "#e8c9cf", eye: "#4aa3df", col: "#ff8fab", bg: ["#ffe3ec", "#8e3a5a"], fl: 1 }],
    ["Mia da Ribeira", "A Equilibrista", "Rara", "Gata dos telhados", "Salta de telhado em telhado na Ribeira e vê tudo o que se passa nas janelas.", [7, 8, 9, 6], { fur: "#3a2a20", fur2: "#d9a55a", eye: "#e9c46a", col: "#ffd166", bg: ["#d8f0ff", "#1f5f8a"], calico: 1 }],
    ["Sombra", "A Sombra", "Épica", "Gato preto · espião da Dupla", "Preto como a noite. Entra em esquadras, sai com papéis na boca e ninguém se lembra de o ter visto.", [10, 10, 8, 8], { fur: "#16161c", fur2: "#2c2c36", eye: "#f2c14e", col: "#7b2cbf", bg: ["#d9c8ff", "#2a1a4f"] }],
    ["Marquês", "O Patrão", "Lendária", "Gato do Marquês · chefe dos gatos", "O gato mais respeitado do Porto. Manda em todos os gatos da cidade e cobra em latas de atum.", [10, 8, 7, 10], { fur: "#d9772f", fur2: "#fff1d6", eye: "#3fa34d", col: "#d4a017", bg: ["#fff3c4", "#8a5a12"], fl: 1, tab: 1, crown: 1 }],
  ].forEach((x) => K12(x[0], x[1], "cat", "cat", x[2], x[3], x[4], x[5], x[6]));
  // veículos
  [
    ["Rabelo do Contrabando", "Fundo falso", "Rara", "Barco · rotas pelo rio", "Parece um rabelo de turistas, mas o porão tem fundo falso. No rio, o piquete nem olha duas vezes.", [5, 7, 9, 8], { body: "boat", col: "#7a4a1f" }],
    ["Lancha Noturna do Douro", "Sem luzes", "Épica", "Lancha · rio à noite", "Sobe o Douro às escuras mais depressa do que qualquer patrulha.", [10, 6, 8, 5], { body: "speed", col: "#14213d" }],
    ["Scooter de Entregas Rápidas", "Caixa térmica", "Comum", "Scooter · entregas na cidade", "Uma caixa térmica nas costas e ninguém desconfia. No meio do trânsito da Baixa, chega sempre primeiro.", [8, 4, 9, 2], { body: "scoot", col: "#2bb673" }],
  ].forEach((x) => K12(x[0], x[1], "car", "car", x[2], x[3], x[4], x[5], x[6]));
  // disfarces
  [
    ["Bata de Médico", "Doutor de serviço", "Rara", "Disfarce", "Ninguém manda parar um médico com pressa. Abre portas de hospitais, laboratórios e cofres de clínicas.", [7, 3, 6, 8], { ic: "doctor" }],
    ["Farda de Carteiro", "Correio azul", "Comum", "Disfarce", "Entra em qualquer prédio com uma encomenda na mão. Toda a gente abre a porta ao carteiro.", [6, 4, 7, 7], { ic: "postman" }],
    ["Colete de Obras", "Colete refletor", "Comum", "Disfarce", "Com um colete refletor e um capacete, podes estar em qualquer lado. Até dentro de um banco.", [5, 6, 5, 8], { ic: "vest" }],
    ["Fato de Pai Natal", "Ho ho ho", "Rara", "Disfarce", "Em dezembro, há Pais Natais em todas as esquinas. Mais um não chama a atenção.", [6, 5, 4, 9], { ic: "santa" }],
    ["Farda de Bombeiro", "Emergência", "Épica", "Disfarce", "Com uma farda de bombeiro, mandas evacuar o edifício e és o último a sair. Com o cofre.", [8, 7, 7, 9], { ic: "fire" }],
  ].forEach((x) => K12(x[0], x[1], "gear", "gear", x[2], x[3], x[4], x[5], x[6]));
  // armamento pesado
  [
    ["Espingarda G3 da Tropa", "Rajada", "Lendária", "Armamento pesado", "Desapareceu de um quartel nos anos 90 e apareceu numa cave de Campanhã. Só de a mostrar, ninguém discute.", [7, 10, 6, 9], { ic: "rifle" }],
    ["Pistola Glok 17", "A fiável", "Épica", "Pistola semiautomática", "Leve, fiável e nunca encrava. A preferida de quem não quer surpresas.", [8, 8, 8, 7], { ic: "glock" }],
  ].forEach((x) => K12(x[0], x[1], "gun", "gun", x[2], x[3], x[4], x[5], x[6]));
  // comida
  K12("Tripas da Tia Alzira", "Receita de 1415", "food", "food", "Épica", "Comida do Porto", "A panela da Tia Alzira está ao lume desde sexta. Quem come um prato aguenta um golpe inteiro sem fome.", [7, 9, 6, 9], { ty: "bowl", col: "#c98a2b", c2: "#7a3b12", lb: "", sb: 2 });
  K12("Menu McDouro Imperial", "Com vitrais", "food", "food", "Rara", "Fast food nos Aliados", "Hambúrguer, batatas e um sumo, servidos debaixo de vitrais e lustres. O almoço mais chique de um golpe.", [6, 7, 7, 7], { ty: "bun", col: "#d62828", c2: "#ffd166", lb: "IMPERIAL", sb: 1 });
  // negócio: McDouro Imperial
  K12("McDouro Imperial", "O fast food mais bonito do mundo", "brand", "brand", "Épica", "Negócio · Baixa", "Hambúrgueres servidos debaixo de vitrais, lustres e uma águia de bronze, mesmo nos Aliados. Há filas de turistas só para tirar fotografias.", [6, 8, 5, 8], { em: "🍔", col: "#d62828" }, { pl: "Baixa", bz: { bi: 50, x: 560, y: 484, price: 14000, inc: 560, req: null } });
  // lugares míticos
  [
    ["Torre dos Clérigos", "Vigia do alto", "Lendária", "+4% nos golpes da Baixa, Bolhão e Ribeira", "Do alto da torre vê-se o Porto inteiro. Quem tem lá alguém de vigia sabe onde está cada patrulha.", [10, 10, 5, 10], { ic: "🗼", z: ["Baixa", "Bolhão", "Ribeira"], b: 4 }],
    ["Mercado do Bolhão", "Barulho e pregões", "Épica", "+6% nos golpes no Bolhão", "Entre pregões, flores e bacalhau, ninguém dá por uma equipa a passar com sacos.", [9, 6, 7, 8], { ic: "🧺", z: ["Bolhão"], b: 6 }],
    ["Ponte Luís I", "Fuga pelo tabuleiro", "Épica", "+5% nos golpes da Ribeira e de Gaia", "Pelo tabuleiro de cima ou pelo de baixo, a ponte é a fuga perfeita entre as duas margens.", [10, 5, 10, 8], { ic: "🌉", z: ["Ribeira", "Gaia"], b: 5 }],
    ["Estação de São Bento", "Azulejos e comboios", "Rara", "+4% nos golpes da Baixa e de Campanhã", "Entre turistas a fotografar azulejos, uma equipa apanha o comboio e desaparece.", [9, 6, 8, 7], { ic: "🚉", z: ["Baixa", "Campanhã"], b: 4 }],
    ["Palácio da Bolsa", "O salão árabe", "Rara", "+3% nos golpes da Ribeira e da Baixa", "Os grandes negócios da cidade fecham-se aqui. Quem ouve as conversas certas sabe onde está o dinheiro.", [8, 7, 5, 10], { ic: "🏛️", z: ["Ribeira", "Baixa"], b: 3 }],
  ].forEach((x) => K12(x[0], x[1], "plc", "plc", x[2], x[3], x[4], x[5], x[6]));
  // inimigos
  P12("Brás Cardoso", "O Cão de Caça", "L", "Lendária", "Inspetor da PJI · persegue a Dupla", "Jurou que apanha a Dupla Venera antes de se reformar. Não dorme, não esquece e nunca larga um caso.", [10, 7, 7, 8], "Baixa", { s: 1, h: "short", hc: "#6b6b6b", o: "#3b3b46", suit: 1, m: "flat", b: "must", pol: "pji", a: ["badge"] });
  P12("Duarte Pimenta", "O Alfacinha", "lx", "Lendária", "Chefe da quadrilha de Lisboa", "Veio de Lisboa com um fato caro e muita conversa. Quer o Porto, os negócios e, se puder, a fama da Dupla Venera.", [9, 7, 7, 10], "Baixa", { s: 0, h: "slick", hc: "#2a1a10", o: "#c8102e", suit: 1, m: "smirk", a: ["chain"], sp: "cerebro" });
  P12("Inês Sá", "Elétrico 28", "lx", "Épica", "Braço direito do Alfacinha", "Conduz como se as ruas de Alfama fossem uma pista. Faz qualquer fuga em subida.", [7, 6, 10, 7], "Baixa", { s: 1, h: "long", hc: "#1a1a1a", o: "#ffd166", m: "smirk", a: ["hoops"], sp: "fuga" }, 1);
  P12("Kiko do Chiado", "O Carteirista", "lx", "Rara", "Carteirista de Lisboa", "Tira uma carteira do bolso de alguém e ainda lhe pede as horas.", [8, 4, 8, 7], "Baixa", { s: 0, h: "short", hc: "#5a3b22", o: "#2b2d42", m: "smile", t: "flat", tc: "#2b2d42", sp: "disfarce" });
  // guardas de Custoias
  P12("Guarda Ferraz", "O Insone", "L", "Épica", "Guarda prisional de Custoias", "Nunca dorme no turno da noite. É o pesadelo de qualquer plano de fuga.", [8, 8, 6, 4], "Matosinhos", { s: 1, h: "buzz", hc: "#2a1a10", o: "#2f3e5c", m: "flat", a: ["badge"] });
  P12("Guarda Lurdes", "A Simpática", "L", "Rara", "Guarda prisional de Custoias", "Conhece os presos pelo nome e às vezes distrai-se a falar das novelas.", [6, 5, 5, 8], "Matosinhos", { s: 2, h: "bun", hc: "#3a2a20", o: "#2f3e5c", m: "smile", a: ["badge"] }, 1);
  P12("Chefe Santos", "O Molho de Chaves", "L", "Lendária", "Chefe dos guardas de Custoias", "Tem as chaves de todas as portas e nunca as larga. Nem para comer.", [9, 9, 4, 6], "Matosinhos", { s: 1, h: "short", hc: "#bdbdbd", o: "#1f2a44", m: "flat", b: "must", a: ["badge"] });
  // colegas de cela
  P12("Zeca Colher", "O Escavador", "cus", "Rara", "Colega de cela · escava túneis", "Escavou meio túnel com uma colher de sopa. Diz que no próximo usa uma de sobremesa, que é mais rápida.", [6, 8, 6, 5], "Matosinhos", { s: 1, h: "short", hc: "#3a2a20", o: "#e67e22", b: "stub", m: "smile", sp: "musculo" });
  P12("Tó Lençol", "O Alpinista", "cus", "Rara", "Colega de cela · cordas de lençóis", "Faz uma corda com quatro lençóis em dez minutos. Já desceu de três prisões diferentes.", [6, 6, 9, 5], "Matosinhos", { s: 0, h: "long", hc: "#7a3b12", o: "#e67e22", m: "smirk", sp: "fuga" });
  P12("Mestre Chaves", "O Serralheiro", "cus", "Épica", "Colega de cela · faz chaves de sabão", "Copia qualquer chave para uma barra de sabão. A prisão inteira tem medo dele e do sabão.", [10, 4, 5, 7], "Matosinhos", { s: 2, h: "buzz", hc: "#151515", o: "#e67e22", m: "flat", a: ["chain"], sp: "cofre" });
  P12("Big Gil", "O Armário", "cus", "Épica", "Colega de cela · músculo", "Ninguém se mete com o Big Gil no pátio. Quando ele se encosta a uma porta, a porta cede.", [4, 10, 6, 6], "Matosinhos", { s: 2, h: "buzz", hc: "#151515", o: "#e67e22", b: "full", m: "flat", sp: "musculo" });
  /* ================= Invicta 13: Velha Guarda e Natal ================= */
  {
    const ks = Object.keys(F),
      at = ks.indexOf("V") + 1,
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.VG = {
      n: "A Velha Guarda",
      e: "👑",
      d: "Os chefes da antiga Guarda da Invicta e a família da Dupla. Cartas holográficas que não saem em pacotes: cada mestre só entra na coleção de quem passar a prova dele.",
      c: ["#5b3fa8", "#efe6ff", "#140b2e"],
      k: "#8a6fd1",
    };
    F.NT = {
      n: "Natal na Invicta",
      e: "🎄",
      d: "Edição limitada. Estas cartas só saem no Pacote de Natal até 6 de janeiro de 2027 e depois nunca mais.",
      c: ["#c8102e", "#ffe3e3", "#0f3d24"],
      k: "#1f8a4c",
    };
    tail.forEach((k) => (F[k] = keep[k]));
    FGRP.esp.f.push("NT");
  }
  [
    [
      "António Júlio Soares",
      "O Patriarca",
      "Antigo GNI · mestre do crime",
      "Avô do Rui. Passou a vida fardado na GNI e conhece todos os truques da polícia por dentro. Depois de se reformar, passou a usá-los do outro lado. É o chefe da Velha Guarda.",
      [10, 7, 8, 9],
      "Baixa",
      { sk: "#e0b48f", h: "short", hc: "#d6d6d6", b: "must", o: "#2e4a32", m: "smirk", t: "kepi", tc: "#2e6b3f", a: ["badge"], sp: "vigia" },
    ],
    [
      "Palmira Félix",
      "A Madrinha",
      "Mestre da Velha Guarda",
      "Avó do Rui. Na Velha Guarda, ninguém dava um passo sem a bênção dela. Sabe onde está o dinheiro de meio Porto e quem o deve à outra metade.",
      [10, 4, 5, 10],
      "Bolhão",
      { sk: "#e8bf9c", h: "bun", hc: "#e6e6e6", o: "#6a2c4a", m: "smile", a: ["pearl", "glasses"], sp: "cerebro" },
      1,
    ],
    [
      "Carlos Fidalgo",
      "O Brincalhão",
      "Mestre da distração · pai da Wadilla",
      "Pai da Wadilla. Conta uma anedota e o segurança esquece-se de onde deixou as chaves. Na Velha Guarda, era ele que fazia rir os guardas enquanto os outros esvaziavam o cofre.",
      [7, 6, 6, 10],
      "Foz",
      { sk: "#b07a52", h: "short", hc: "#2a2a2a", b: "trim", o: "#ff8c42", m: "bigsmile", sp: "disfarce" },
    ],
    [
      "Alessandra Fidalgo",
      "A Especialista",
      "Especialista brasileira · mãe da Wadilla",
      "Mãe da Wadilla. Chegou do Brasil com uma mala pequena e uma fama enorme: não há fechadura que lhe resista. Foi ela que ensinou a Wadilla a sorrir enquanto trabalha.",
      [10, 5, 6, 9],
      "Foz",
      { sk: "#a8704a", h: "long", hc: "#2b1a12", o: "#009c3b", m: "smile", a: ["hoops"], sp: "cofre" },
      1,
    ],
    [
      "Nuno Venera",
      "O Mecânico",
      "Mecânico · pai do Rui",
      "Pai do Rui. Afina um motor de ouvido e corta o fio certo de um alarme de olhos fechados. Na Velha Guarda, os carros de fuga saíam todos da oficina dele.",
      [8, 8, 10, 6],
      "Campanhã",
      { sk: "#dcae88", h: "short", hc: "#4a4a4a", b: "stub", o: "#1f4e79", m: "grin", t: "cap", tc: "#1f4e79", sp: "fuga" },
    ],
    [
      "Sónia Soares",
      "A Estratega",
      "Mestre de planeamento · mãe do Rui",
      "Mãe do Rui. Planeia um golpe como quem planeia o almoço de domingo: horários, plano B e comida para todos. Na Velha Guarda, nenhum plano saía sem a assinatura dela.",
      [10, 5, 7, 9],
      "Baixa",
      { sk: "#d29b76", h: "pony", round: 1, nat: 1, hc: "#d2ab70", hr: "#5a4230", bc: "#4a3222", strand: 1, o: "#8e1b3a", m: "bigsmile", eye: "#3a2414", a: ["flor"], sp: "cerebro" },
      1,
    ],
  ].forEach((x) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "VG", r: "Lendária", role: x[2], bio: x[3], st: x[4], pl: x[5], br: "👑 Velha Guarda", lk: x[6], hx: 1, holo: 1 });
    if (x[7]) FEM12.push(x[0]);
  });
  // Natal: pessoas
  [
    ["Pai Natal de Gaia", "O Chaminé", "Lendária", "Assaltante de chaminés", "Entra pelas chaminés de Gaia na noite de 24 e sai com mais do que levou. Ninguém chama a polícia ao Pai Natal.", [9, 7, 8, 10], "Gaia", { sk: "#f0c8a8", h: "short", hc: "#f4f4f4", b: "full", o: "#c8102e", m: "bigsmile", t: "santa", tc: "#c8102e", sp: "disfarce" }],
    ["Mãe Natal da Ribeira", "A Contabilista", "Épica", "Guarda os livros do Pai Natal", "Faz as contas às prendas e às joias. Diz que a lista dos bem-comportados é, na verdade, a lista dos alvos.", [9, 4, 6, 10], "Ribeira", { sk: "#f0c8a8", h: "bun", hc: "#f0f0f0", o: "#c8102e", m: "smile", a: ["glasses", "pearl"], sp: "cerebro" }, 1],
    ["Duende de Santa Catarina", "Mãos Leves", "Rara", "Carteirista das compras de Natal", "Veste-se de duende à porta das lojas e tira carteiras no meio da multidão. E ainda deseja boas festas.", [8, 3, 7, 8], "Baixa", { s: 0, h: "short", hc: "#c46a2b", o: "#1f8a4c", m: "grin", t: "santa", tc: "#1f8a4c", a: ["frek"], sp: "disfarce" }],
    ["Tio Zé das Janeiras", "O Cantor", "Comum", "Canta as Janeiras de porta em porta", "Canta as Janeiras de porta em porta. Enquanto a família ouve, a equipa ouve os cofres.", [6, 5, 4, 8], "Campanhã", { s: 1, h: "short", hc: "#5a3b22", b: "must", o: "#7a4a1f", m: "bigsmile", t: "flat", tc: "#3a2a20", sp: "vigia" }],
  ].forEach((x) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "NT", r: x[2], role: x[3], bio: x[4], st: x[5], pl: x[6], br: "🎄 Edição de Natal", lk: x[7], ed: "natal" });
    if (x[8]) FEM12.push(x[0]);
  });
  // Natal: objetos e lugares
  [
    ["Bacalhau da Consoada", "Com todos", "food", "Épica", "Comida de Natal", "Bacalhau, batatas, couve, ovo e azeite a sério. Depois da consoada, a equipa aguenta a noite inteira.", [9, 9, 5, 9], { xm: "bac" }],
    ["Rabanadas da Avó Palmira", "Receita secreta", "food", "Rara", "Doce de Natal", "Ninguém faz rabanadas como a avó Palmira. Quem come três aguenta um golpe inteiro.", [10, 8, 8, 10], { xm: "rab" }],
    ["Bolo-Rei com Fava", "Quem tem a fava paga", "food", "Comum", "Doce de Natal", "Quem apanha a fava paga o próximo bolo. E o próximo golpe.", [7, 6, 7, 8], { xm: "bolo" }],
    ["Embrulho Armadilhado", "Não abrir antes do dia 25", "gear", "Rara", "Equipamento · bloqueador", "Laço vermelho por fora, bloqueador de sinal por dentro. Debaixo de uma árvore de Natal, ninguém desconfia.", [7, 8, 9, 7], { xm: "emb" }],
    ["Camisola de Natal", "Com renas", "gear", "Comum", "Disfarce", "Ninguém desconfia de alguém com uma camisola de renas. Em dezembro, meia cidade anda assim.", [5, 6, 4, 9], { xm: "cam" }],
    ["Árvore dos Aliados", "Luzes por todo o lado", "plc", "Lendária", "+5% nos golpes da Baixa e do Bolhão", "A árvore gigante dos Aliados atrai milhares de pessoas. Entre luzes e fotografias, ninguém repara numa equipa a trabalhar.", [10, 7, 6, 9], { xm: "arv", z: ["Baixa", "Bolhão"], b: 5 }],
    ["Presépio da Ribeira", "Figuras de barro", "plc", "Épica", "+4% nos golpes da Ribeira", "Montado no cais com figuras de barro. Os turistas param para ver e a polícia para por causa dos turistas.", [8, 6, 6, 8], { xm: "pres", z: ["Ribeira"], b: 4 }],
    ["Carrinha das Prendas", "Entregas ao domicílio", "car", "Épica", "Carrinha · entregas de Natal", "Branca, cheia de laços e de caixas. Em dezembro pode parar a qualquer porta sem ninguém perguntar nada.", [6, 7, 9, 8], { xm: "van" }],
  ].forEach((x) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "NT", kind: x[2], r: x[3], role: x[4], bio: x[5], st: x[6], br: "🎄 Edição de Natal", lk: x[7], ed: "natal" });
  });
  [
    [["Rui Venera", "Nuno Venera", "Sónia Soares"], "A família Venera", 6, "Sónia: “Comeste antes de vir?” Rui: “Mãe, estamos a meio de um cofre.”"],
    [["Rui Venera", "António Júlio Soares", "Palmira Félix"], "Os avós", 5, "Palmira: “No meu tempo, isto abria-se com um gancho de cabelo.” António: “E ainda abre.”"],
    [["Wadilla Amorim", "Carlos Fidalgo", "Alessandra Fidalgo"], "A família Fidalgo", 6, "Alessandra: “Sorri, filha. Ninguém revista quem sorri.” Carlos: “Então foi daí que ela aprendeu.”"],
    [["Nuno Venera", "Sónia Soares"], "Plano e motor", 4, "Sónia: “Às 3h12 o carro tem de estar à porta.” Nuno: “Às 3h11 já lá está.”"],
    [["Carlos Fidalgo", "Alessandra Fidalgo"], "O casal Fidalgo", 4, "Carlos: “Eu conto uma anedota e tu abres o cofre?” Alessandra: “Conta duas. Este é alemão.”"],
    [["António Júlio Soares", "Palmira Félix"], "Os mestres", 5, "Palmira: “Tu tens a farda, eu tenho a lábia.” António: “E a Invicta nunca percebeu nada.”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ================= Temporada 1 · O Tesouro da Invicta (7 dez 2026 a 6 jun 2027) ================= */
  const T1S = new Date(2026, 11, 7).getTime(),
    T1E = new Date(2027, 5, 7).getTime();
  const capDate = (k) => new Date(2026, 11 + (k - 1), 7).getTime();
  const capOn = (k) => Date.now() >= capDate(k);
  const relOk = (c) => !c.cap || capOn(c.cap);
  {
    const ks = Object.keys(F),
      at = ks.indexOf("NT") + 1,
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.T1 = {
      n: "Temporada 1 · O Tesouro da Invicta",
      e: "🏆",
      d: "Cartas da primeira temporada, de dezembro de 2026 a junho de 2027. Saem por capítulos, um por mês. As do passe e o tesouro só se ganham a jogar.",
      c: ["#b8860b", "#fff3c4", "#2a1d00"],
      k: "#d4a017",
    };
    tail.forEach((k) => (F[k] = keep[k]));
    FGRP.esp.f.push("T1");
  }
  {
    const P = (cap, nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "T1", r, role, bio, st, pl, br: "🏆 Temporada 1", lk, t1: 1, cap });
      if (fem) FEM12.push(nm);
    };
    const K = (cap, nm, nk, kind, r, role, bio, st, lk, extra) => {
      const i = D.length;
      D.push(Object.assign({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "T1", kind, r, role, bio, st, br: "🏆 Temporada 1", lk, t1: 1, cap }, extra || {}));
    };
    // Capítulo 1 · dezembro: as luzes da Baixa
    K(1, "Mapa do Tesouro", "A cruz debaixo da Sé", "gear", "Lendária", "Equipamento · pista", "Estava dentro de um livro velho num alfarrabista da Rua das Flores. Tem uma cruz desenhada por baixo da Sé.", [9, 8, 7, 10], { t1: "🗺️", col: "#c9a227" });
    P(1, "Alfarrabista Mário", "O Guardião dos Livros", "Rara", "Alfarrabista da Rua das Flores", "Vende livros velhos e mapas ainda mais velhos. Foi ele que vendeu o mapa à Dupla, sem saber o que vendia.", [8, 3, 4, 8], "Baixa", { s: 1, h: "bald", hc: "#9a9a9a", b: "full", o: "#5a4632", m: "smile", a: ["glasses"], sp: "cerebro" });
    K(1, "Túneis da Ribeira", "Por baixo das casas", "plc", "Épica", "+4% nos golpes da Ribeira", "Galerias antigas por baixo das casas coloridas. Há quem diga que vão dar à Sé.", [8, 7, 9, 6], { t1: "🕳️", col: "#5a4632", z: ["Ribeira"], b: 4 });
    K(1, "Lanterna de Mineiro", "Luz para os túneis", "gear", "Comum", "Equipamento", "Para ver nos túneis sem acender as luzes da rua.", [6, 7, 5, 4], { t1: "🔦", col: "#c9a227" });
    // Capítulo 2 · janeiro: o inverno no Douro
    P(2, "Barqueiro Joaquim", "O Homem do Rio", "Rara", "Barqueiro do Douro", "Conhece cada curva do rio de olhos fechados. No inverno leva quem pagar, sem perguntas.", [6, 7, 9, 6], "Ribeira", { s: 1, h: "short", hc: "#5a5a5a", b: "stub", o: "#1f4e79", m: "flat", t: "flat", tc: "#2b2d42", sp: "fuga" });
    K(2, "Cave Secreta de Gaia", "Atrás das pipas", "plc", "Épica", "+4% nos golpes de Gaia", "Atrás das pipas de uma cave de vinho do Porto há uma porta que não aparece nas visitas guiadas.", [8, 6, 7, 9], { t1: "🍷", col: "#8e1b3a", z: ["Gaia"], b: 4 });
    K(2, "Lancha de Inverno", "Cinzenta como o nevoeiro", "car", "Rara", "Lancha · rio", "Pequena, rápida e pintada de cinzento. Com o nevoeiro de janeiro, ninguém a vê passar.", [8, 6, 8, 4], { t1: "🚤", col: "#5b6b80", body: "speed" });
    K(2, "Capa de Chuva", "Capuz para cima", "gear", "Comum", "Disfarce", "Em janeiro, meio Porto anda de capa e capuz. Ninguém repara em mais um.", [5, 5, 6, 7], { t1: "🧥", col: "#2f6f5f" });
    // Capítulo 3 · fevereiro: Carnaval
    P(3, "Rei do Carnaval", "Sua Majestade da Folia", "Épica", "Rei do Carnaval da Invicta", "Desfila de coroa e capa na Avenida. Atrás dele, ninguém repara em quem entra pela porta das traseiras do banco.", [7, 6, 6, 10], "Baixa", { s: 0, h: "short", hc: "#3a2a20", b: "full", o: "#7b2cbf", m: "bigsmile", a: ["chain"], sp: "disfarce" });
    K(3, "Máscara Veneziana", "Ninguém te reconhece", "gear", "Rara", "Disfarce", "Com uma máscara destas, nem a tua mãe te reconhecia.", [6, 8, 5, 9], { t1: "🎭", col: "#7b2cbf" });
    K(3, "Carro Alegórico", "Luzes e música", "car", "Épica", "Carro alegórico · desfile", "Enorme, cheio de luzes e de música. Ninguém imagina que leva um cofre lá dentro.", [3, 9, 4, 9], { t1: "🎉", col: "#ff8c42" });
    K(3, "Desfile da Avenida", "Toda a gente a olhar", "plc", "Rara", "+3% nos golpes da Baixa", "Com a Avenida dos Aliados cheia de foliões, a polícia só tem olhos para o desfile.", [8, 5, 6, 7], { t1: "🎊", col: "#ff3cac", z: ["Baixa"], b: 3 });
    // Capítulo 4 · março: a Casa da Moeda
    P(4, "Ourives-Mestre Cândido", "O Último da Casa da Moeda", "Lendária", "Ourives da antiga Casa da Moeda", "Trabalhou a vida toda na Casa da Moeda do Porto. É o único que sabe onde ficou o último lingote.", [10, 4, 4, 9], "Gondomar", { s: 0, h: "slick", hc: "#e6e6e6", b: "trim", o: "#2b2d42", suit: 1, m: "smirk", a: ["glasses"], sp: "cofre" });
    K(4, "Moeda de Ouro de 1830", "A prova", "gear", "Épica", "Equipamento · prova", "Uma moeda verdadeira da Casa da Moeda do Porto. Prova que o tesouro existe.", [7, 9, 6, 10], { t1: "🪙", col: "#d4a017" });
    K(4, "Cofre da Casa da Moeda", "O brasão na porta", "plc", "Lendária", "+5% nos golpes da Baixa e do Bolhão", "Fechado há quase duzentos anos. A porta ainda tem o brasão da cidade.", [10, 10, 4, 10], { t1: "🏦", col: "#2b2d42", z: ["Baixa", "Bolhão"], b: 5 });
    P(4, "Guarda-Noturno Aurélio", "O Apito da Baixa", "Rara", "Guarda-noturno da Baixa", "Faz a ronda há trinta anos com o mesmo apito. Por um café e dois dedos de conversa, esquece-se de uma rua.", [6, 6, 5, 8], "Baixa", { s: 1, h: "short", hc: "#bdbdbd", b: "must", o: "#2f3e5c", m: "smile", t: "kepi", tc: "#2f3e5c", sp: "vigia" });
    // Capítulo 5 · abril: primavera em Serralves
    P(5, "Jardineira Rosa", "Mãos de Camélia", "Rara", "Jardineira de Serralves", "Trata das camélias de Serralves e conhece todos os caminhos entre as árvores. Ninguém desconfia de quem rega as flores.", [7, 5, 6, 8], "Boavista", { s: 2, h: "bun", hc: "#3a2a20", o: "#2bb673", m: "smile", sp: "disfarce" }, 1);
    K(5, "Jardins de Serralves", "Entre as árvores", "plc", "Épica", "+4% nos golpes da Boavista e da Foz", "Jardins enormes, com caminhos que não aparecem em mapa nenhum.", [9, 7, 8, 8], { t1: "🌳", col: "#2bb673", z: ["Boavista", "Foz"], b: 4 });
    K(5, "Bicicleta de Entregas", "Estafeta da Invicta", "car", "Comum", "Bicicleta · cidade", "Silenciosa e rápida no meio do trânsito. Ninguém manda parar um estafeta.", [6, 3, 9, 2], { t1: "🚲", col: "#c9a227", body: "scoot" });
    K(5, "Ramo de Camélias", "A caminho de um casamento", "gear", "Comum", "Disfarce", "Com um ramo de camélias na mão, és só mais alguém a caminho de um casamento.", [4, 5, 5, 8], { t1: "💐", col: "#e46f8f" });
    // Capítulo 6 · maio: a Queima e o grande golpe
    P(6, "Tuna Académica", "Os da Capa Negra", "Épica", "Tuna da universidade", "Cantam à janela de quem for preciso. Enquanto a rua inteira ouve, a equipa entra.", [7, 6, 5, 9], "Paranhos", { s: 1, h: "short", hc: "#1a1a1a", o: "#141414", m: "grin", a: ["cape"], cp: "#141414", sp: "vigia" });
    K(6, "Cartola da Queima", "Finalista por um dia", "gear", "Rara", "Disfarce", "Na semana da Queima, uma cartola e uma bengala chegam para passar por finalista.", [5, 6, 5, 9], { t1: "🎩", col: "#2b2d42" });
    K(6, "Cortejo da Queima", "A cidade inteira na rua", "plc", "Lendária", "+5% nos golpes de Paranhos e da Baixa", "Carros, fitas e a cidade inteira na rua. Nunca houve tanta gente distraída ao mesmo tempo.", [10, 6, 7, 9], { t1: "🎓", col: "#2f6fde", z: ["Paranhos", "Baixa"], b: 5 });
    K(6, "Carrinha do Tesouro", "Matrícula de padaria", "car", "Lendária", "Carrinha blindada", "Feita para levar o tesouro da Invicta sem ninguém dar por ela. Blindada, com matrícula de padaria.", [7, 10, 9, 8], { t1: "🚚", col: "#b8860b" });
    // prémios do passe (não saem em pacotes) e o tesouro
    const X = { hx: 1, pass: 1 };
    K(0, "Bússola da Dupla", "Aponta para o tesouro", "gear", "Épica", "Equipamento", "Não aponta para norte. Aponta para o tesouro. Prémio do nível 10 do passe.", [8, 8, 9, 9], { t1: "🧭", col: "#d4a017" }, Object.assign({ plv: 10 }, X));
    K(0, "Chave da Casa da Moeda", "Só abre uma porta", "gear", "Lendária", "Equipamento", "Uma chave de ferro com o brasão da cidade. Só abre uma porta. Prémio do nível 20 do passe.", [10, 9, 8, 10], { t1: "🗝️", col: "#8a6a2a" }, Object.assign({ plv: 20 }, X));
    K(0, "Lancha Dourada", "A mais rápida do Douro", "car", "Lendária", "Lancha · rio", "Ninguém a apanha no rio, nem de dia nem de noite. Prémio do nível 30 do passe.", [10, 7, 9, 8], { t1: "🛥️", col: "#c9a227", body: "speed" }, Object.assign({ plv: 30 }, X));
    K(0, "Esconderijo da Sé", "Debaixo das pedras", "plc", "Lendária", "+6% nos golpes da Baixa e da Ribeira", "Uma sala escondida debaixo da Sé, onde a Dupla guarda tudo o que encontra. Prémio do nível 40 do passe.", [10, 10, 8, 10], { t1: "⛪", col: "#5a4632", z: ["Baixa", "Ribeira"], b: 6 }, Object.assign({ plv: 40 }, X));
    K(0, "Capa da Lenda", "Ninguém a vê chegar", "gear", "Lendária", "Disfarce", "Quem a veste passa por qualquer porta da Invicta. Prémio do nível 50 do passe.", [9, 9, 8, 10], { t1: "🦸", col: "#7b2cbf" }, Object.assign({ plv: 50 }, X));
    K(0, "Bandeira da Temporada 1", "Lenda da Invicta", "gear", "Lendária", "Troféu da temporada", "Só a tem quem chegou ao fim do passe da primeira temporada. Prémio do nível 60.", [10, 10, 10, 10], { t1: "🏴", col: "#c8102e" }, Object.assign({ plv: 60 }, X));
    K(0, "O Tesouro da Invicta", "Duzentos anos escondido", "gear", "Lendária", "Tesouro da temporada", "Lingotes, moedas e joias da antiga Casa da Moeda, escondidos debaixo da Sé durante duzentos anos. Agora são da Dupla Venera. Só se ganha no Grande Golpe.", [10, 10, 10, 10], { t1: "👑", col: "#ffd200" }, { hx: 1, holo: 1, gg: 1 });
  }
  /* ================= Invicta 14.4: mais negócios famosos do Porto (em versão Invicta) ================= */
  [
    ["Café Guaraná", "Jazz e croissants nos Aliados.", "Rara", "Baixa", "🎷", "#7a3b12", 530, 430, 7000, 300, [6, 8, 5, 8], "Café histórico dos Aliados, com murais nas paredes e piano ao fim da tarde. Os advogados do tribunal combinam aqui o que não dizem lá dentro."],
    ["Cervejaria Gazelinha", "Cachorrinhos desde sempre.", "Rara", "Baixa", "🌭", "#c8102e", 612, 416, 6000, 270, [7, 7, 4, 7], "Balcão comprido, cachorrinhos estaladiços e fino bem tirado. Às duas da manhã ainda há fila, e na fila ouve-se tudo."],
    ["Leitaria da Quinta do Laço", "Éclairs com fila à porta.", "Rara", "Baixa", "🥐", "#e46f8f", 540, 522, 6500, 280, [6, 8, 4, 9], "Éclairs de todas as cores numa leitaria antiga. Ninguém desconfia de uma caixa de bolos, por mais pesada que seja."],
    ["Padaria Ribeirinha", "O bolo-rei mais famoso da cidade.", "Comum", "Baixa", "🥖", "#c98a2b", 478, 476, 3200, 150, [5, 6, 4, 7], "Em dezembro a fila dá a volta ao quarteirão por causa do bolo-rei. Uma fila destas é o melhor disfarce do Porto."],
    ["Rota dos Chás", "Chá, jardim e conversas baixinhas.", "Comum", "Baixa", "🍵", "#2f6f5f", 462, 502, 2800, 130, [4, 6, 6, 7], "Casa de chá escondida numa rua de galerias de arte. O jardim das traseiras tem uma porta que dá para outra rua."],
    ["A Pérola do Mercado", "Mercearia fina desde 1917.", "Rara", "Bolhão", "🫙", "#1f6f8b", 626, 506, 7500, 320, [6, 8, 6, 9], "Fachada de azulejo, frutos secos, chás e vinhos finos. Por trás do balcão, a mercearia guarda mais do que passas."],
    ["Confeitaria do Bulhão", "Pão de ló quentinho.", "Comum", "Bolhão", "🍰", "#d4a017", 676, 440, 3000, 140, [5, 6, 4, 6], "Pão de ló, regueifas e um café de balcão. A dona sabe a que horas passa cada patrulha."],
    ["Cufrinha", "A francesinha que divide famílias.", "Rara", "Boavista", "🥪", "#b5402a", 430, 520, 6800, 290, [7, 7, 5, 7], "Há quem jure que é a melhor francesinha do Porto e quem jure o contrário. Enquanto discutem, ninguém olha para a carrinha à porta."],
    ["Casa da Músika", "Concertos dentro de uma pedra branca.", "Lendária", "Boavista", "🎼", "#5f6b85", 404, 450, 38000, 1600, [9, 10, 8, 10], "Uma sala de concertos que parece uma pedra caída do céu na Rotunda. Durante uma sinfonia, ninguém ouve um cofre a abrir."],
    ["Café Piolhinho", "O café dos estudantes desde sempre.", "Comum", "Paranhos", "🎓", "#2b2d42", 628, 344, 2600, 120, [4, 5, 4, 8], "Mesas riscadas com nomes de várias gerações de estudantes. Os melhores informadores da cidade ainda andam a acabar o curso."],
    ["O Gavetão", "Marisco que chega de manhã.", "Épica", "Matosinhos", "🦞", "#c8102e", 196, 396, 15000, 640, [8, 9, 6, 8], "Marisqueira de Matosinhos com aquário de lagostas à porta. As caixas de gelo que saem pelas traseiras nem sempre levam marisco."],
    ["Caves Calém-te", "Vinho do Porto e boca fechada.", "Épica", "Gaia", "🍷", "#8e1b3a", 566, 726, 14500, 620, [8, 9, 7, 9], "Caves junto ao rio, com provas guiadas para turistas. O nome diz tudo: quem trabalha cá aprende depressa a calar-se."],
    ["Teleférico do Cais", "A melhor vista sobre Gaia.", "Rara", "Gaia", "🚡", "#2f8fb0", 600, 680, 8000, 340, [6, 8, 6, 7], "Cabines por cima das caves e dos telhados. Do alto vê-se cada barco, cada rua e cada carro da polícia."],
    ["Hard Clube", "Concertos no antigo mercado.", "Rara", "Ribeira", "🎸", "#1a1a1a", 540, 612, 7800, 330, [6, 7, 5, 8], "Um mercado de ferro transformado em sala de concertos. Com a música alta, combinar um golpe ao balcão é fácil."],
    ["Casa do Pastel com Queijo", "Bacalhau com queijo da serra. Sim, a sério.", "Comum", "Ribeira", "🧀", "#e3b04b", 586, 624, 3400, 160, [5, 7, 3, 6], "Pastéis de bacalhau recheados com queijo da serra. Os puristas ainda não perdoaram, mas os turistas fazem fila."],
    ["Escalada da Ponte", "Lá em cima, o Porto aos teus pés.", "Rara", "Ribeira", "🧗", "#5b6b80", 612, 642, 7200, 310, [6, 8, 6, 6], "Sobem o arco da ponte com capacete e corda. Lá de cima, a Ribeira inteira parece um mapa de golpes."],
  ].forEach((x, k) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "brand", kind: "brand", r: x[2], role: "Negócio · " + x[3], bio: x[11], st: x[10], pl: x[3], br: x[4] + " " + x[1], lk: { em: x[4], col: x[5] }, bz: { bi: 51 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null } });
  });
