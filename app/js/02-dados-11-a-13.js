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
      d: "Os cães da Família Venera. Guardam a base e as caves, e ajudam a despistar a polícia nas fugas dos golpes.",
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
    F.cat = { n: "Gatos de bairro", e: "🐈", d: "Gatos que andam por todo o lado, ouvem tudo e roubam pistas. Um gato de serviço espia para a Família.", c: ["#ffe1c2", "#6b3a1f", "#2a1408"], k: "#e07a2f" };
    F.cus = { n: "Malta de Custoias", e: "⛓️", d: "Colegas de cela da prisão de Custoias. Cá fora ajudam nos golpes; lá dentro ajudam a fugir.", c: ["#d9d9de", "#3a3d4a", "#111"], k: "#6b7080" };
    F.lx = { n: "Os Alfacinhas", e: "🚋", d: "A quadrilha de Lisboa que quer mandar no Porto. Licitam nos leilões e lançam desafios à Família.", c: ["#ffe9a8", "#c8102e", "#2a0a10"], k: "#c8102e" };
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
    ["Sombra", "A Sombra", "Épica", "Gato preto · espião da Família", "Preto como a noite. Entra em esquadras, sai com papéis na boca e ninguém se lembra de o ter visto.", [10, 10, 8, 8], { fur: "#16161c", fur2: "#2c2c36", eye: "#f2c14e", col: "#7b2cbf", bg: ["#d9c8ff", "#2a1a4f"] }],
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
  P12("Brás Cardoso", "O Cão de Caça", "L", "Lendária", "Inspetor da PJI · persegue a Família", "Jurou que apanha a Família Venera antes de se reformar. Não dorme, não esquece e nunca larga um caso.", [10, 7, 7, 8], "Baixa", { s: 1, h: "short", hc: "#6b6b6b", o: "#3b3b46", suit: 1, m: "flat", b: "must", pol: "pji", a: ["badge"] });
  P12("Duarte Pimenta", "O Alfacinha", "lx", "Lendária", "Chefe da quadrilha de Lisboa", "Veio de Lisboa com um fato caro e muita conversa. Quer o Porto, os negócios e, se puder, a fama da Família Venera.", [9, 7, 7, 10], "Baixa", { s: 0, h: "slick", hc: "#2a1a10", o: "#c8102e", suit: 1, m: "smirk", a: ["chain"], sp: "cerebro" });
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
      d: "Os chefes da antiga Guarda da Invicta e a família da Família. Cartas holográficas que não saem em pacotes: cada mestre só entra na coleção de quem passar a prova dele.",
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
      "Velha Guarda · antigo GNI",
      "Avô do Rui. Passou a vida fardado na GNI e conhece todos os truques da polícia por dentro. Depois de se reformar, passou a usá-los do outro lado. É o chefe da Velha Guarda.",
      [10, 7, 8, 9],
      "Baixa",
      { sk: "#e0b48f", h: "short", hc: "#d6d6d6", b: "must", o: "#2e4a32", m: "smirk", t: "kepi", tc: "#2e6b3f", a: ["badge"], sp: "vigia" },
    ],
    [
      "Palmira Félix",
      "A Madrinha",
      "Velha Guarda · a madrinha",
      "Avó do Rui. Na Velha Guarda, ninguém dava um passo sem a bênção dela. Sabe onde está o dinheiro de meio Porto e quem o deve à outra metade.",
      [10, 4, 5, 10],
      "Bolhão",
      { sk: "#e8bf9c", h: "bun", hc: "#e6e6e6", o: "#6a2c4a", m: "smile", a: ["pearl", "glasses"], sp: "cerebro" },
      1,
    ],
    [
      "Carlos Fidalgo",
      "O Brincalhão",
      "Velha Guarda · mestre da distração",
      "Pai da Wadilla. Conta uma anedota e o segurança esquece-se de onde deixou as chaves. Na Velha Guarda, era ele que fazia rir os guardas enquanto os outros esvaziavam o cofre.",
      [7, 6, 6, 10],
      "Foz",
      { sk: "#b07a52", h: "short", hc: "#2a2a2a", b: "trim", o: "#ff8c42", m: "bigsmile", sp: "disfarce" },
    ],
    [
      "Alessandra Fidalgo",
      "A Especialista",
      "Velha Guarda · especialista em cofres",
      "Mãe da Wadilla. A experiência veio dos tempos do Brasil, de onde trouxe uma mala pequena e uma fama enorme: não há fechadura que lhe resista. Foi ela que ensinou a Wadilla a sorrir enquanto trabalha.",
      [10, 5, 6, 9],
      "Foz",
      { sk: "#f1c8a6", h: "long", hc: "#2b1a12", o: "#009c3b", m: "smile", a: ["hoops"], sp: "cofre" },
      1,
    ],
    [
      "Nuno Venera",
      "O Mecânico",
      "Velha Guarda · mestre mecânico",
      "Pai do Rui. Afina um motor de ouvido e corta o fio certo de um alarme de olhos fechados. Na Velha Guarda, os carros de fuga saíam todos da oficina dele.",
      [8, 8, 10, 6],
      "Campanhã",
      { sk: "#dcae88", h: "short", hc: "#4a4a4a", b: "stub", o: "#1f4e79", m: "grin", t: "cap", tc: "#1f4e79", sp: "fuga" },
    ],
    [
      "Sónia Soares",
      "A Estratega",
      "Velha Guarda · mestre do planeamento",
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
    ["Bacalhau da Consoada", "Com todos", "food", "Épica", "Comida de Natal", "Bacalhau, batatas, couve, ovo e azeite a sério. Depois da consoada, a equipa aguenta a noite inteira.", [9, 9, 5, 9], { xm: "bac", sb: 1 }],
    ["Rabanadas da Avó Palmira", "Receita secreta", "food", "Rara", "Doce de Natal", "Ninguém faz rabanadas como a avó Palmira. Quem come três aguenta um golpe inteiro.", [10, 8, 8, 10], { xm: "rab", sb: 0 }],
    ["Bolo-Rei com Fava", "Quem tem a fava paga", "food", "Comum", "Doce de Natal", "Quem apanha a fava paga o próximo bolo. E o próximo golpe.", [7, 6, 7, 8], { xm: "bolo", sb: 3 }],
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
    P(1, "Alfarrabista Mário", "O Guardião dos Livros", "Rara", "Alfarrabista da Rua das Flores", "Vende livros velhos e mapas ainda mais velhos. Foi ele que vendeu o mapa à Família, sem saber o que vendia.", [8, 3, 4, 8], "Baixa", { s: 1, h: "bald", hc: "#9a9a9a", b: "full", o: "#5a4632", m: "smile", a: ["glasses"], sp: "cerebro" });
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
    K(0, "Bússola da Família", "Aponta para o tesouro", "gear", "Épica", "Equipamento", "Não aponta para norte. Aponta para o tesouro. Prémio do nível 10 do passe.", [8, 8, 9, 9], { t1: "🧭", col: "#d4a017" }, Object.assign({ plv: 10 }, X));
    K(0, "Chave da Casa da Moeda", "Só abre uma porta", "gear", "Lendária", "Equipamento", "Uma chave de ferro com o brasão da cidade. Só abre uma porta. Prémio do nível 20 do passe.", [10, 9, 8, 10], { t1: "🗝️", col: "#8a6a2a" }, Object.assign({ plv: 20 }, X));
    K(0, "Lancha Dourada", "A mais rápida do Douro", "car", "Lendária", "Lancha · rio", "Ninguém a apanha no rio, nem de dia nem de noite. Prémio do nível 30 do passe.", [10, 7, 9, 8], { t1: "🛥️", col: "#c9a227", body: "speed" }, Object.assign({ plv: 30 }, X));
    K(0, "Esconderijo da Sé", "Debaixo das pedras", "plc", "Lendária", "+6% nos golpes da Baixa e da Ribeira", "Uma sala escondida debaixo da Sé, onde a Família guarda tudo o que encontra. Prémio do nível 40 do passe.", [10, 10, 8, 10], { t1: "⛪", col: "#5a4632", z: ["Baixa", "Ribeira"], b: 6 }, Object.assign({ plv: 40 }, X));
    K(0, "Capa da Lenda", "Ninguém a vê chegar", "gear", "Lendária", "Disfarce", "Quem a veste passa por qualquer porta da Invicta. Prémio do nível 50 do passe.", [9, 9, 8, 10], { t1: "🦸", col: "#7b2cbf" }, Object.assign({ plv: 50 }, X));
    K(0, "Bandeira da Temporada 1", "Lenda da Invicta", "gear", "Lendária", "Troféu da temporada", "Só a tem quem chegou ao fim do passe da primeira temporada. Prémio do nível 60.", [10, 10, 10, 10], { t1: "🏴", col: "#c8102e" }, Object.assign({ plv: 60 }, X));
    K(0, "O Tesouro da Invicta", "Duzentos anos escondido", "gear", "Lendária", "Tesouro da temporada", "Lingotes, moedas e joias da antiga Casa da Moeda, escondidos debaixo da Sé durante duzentos anos. Agora são da Família Venera. Só se ganha no Grande Golpe.", [10, 10, 10, 10], { t1: "👑", col: "#ffd200" }, { hx: 1, holo: 1, gg: 1 });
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
  /* ================= Invicta 14.6: gente do Grande Porto ================= */
  {
    const ks = Object.keys(F),
      at = ks.indexOf("R") + 1,
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.BR = {
      n: "Gente do Grande Porto",
      e: "🏘️",
      d: "De Espinho a Leça do Balio: peixeiras, feirantes, estudantes, senhorios e vizinhos. A gente que faz a Invicta mexer.",
      c: ["#2f6f5f", "#e6f4ef", "#0d2a22"],
      k: "#2bb673",
    };
    tail.forEach((k) => (F[k] = keep[k]));
  }
  {
    const G = (nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "BR", r, role, bio, st, pl, br: "", lk });
      if (fem) FEM12.push(nm);
    };
    // Espinho: o mar, a lota, o casino, o voleibol e a feira de segunda-feira
    G("Ti Zé da Xávega", "O Mestre da Arte", "Épica", "Mestre da arte xávega", "Há cinquenta anos que puxa as redes da arte xávega na praia de Espinho. Lê o mar como quem lê o jornal e sabe a que horas entra cada barco.", [8, 8, 6, 7], "Espinho", { s: 1, h: "short", hc: "#d6d6d6", b: "full", o: "#1f4e79", m: "smile", t: "beanie", tc: "#c8102e", sp: "fuga" });
    G("Rosa Varina", "A Voz da Lota", "Rara", "Peixeira de Espinho", "Grita «Ó freguesa, olhe a sardinha!» e ouve-se em Silvalde. Sabe quem comprou o quê, a que preço e com que dinheiro.", [7, 6, 4, 9], "Espinho", { s: 1, h: "bun", hc: "#3a2a20", o: "#2f6fde", m: "bigsmile", t: "wrap", tc: "#c8102e", a: ["hoops"], sp: "disfarce" }, 1);
    G("Manel do Trator", "Puxa-Redes", "Comum", "Tratorista da arte xávega", "Antigamente eram os bois que puxavam as redes para a areia. Agora é o trator do Manel, e na areia ninguém conduz melhor do que ele.", [4, 7, 8, 4], "Espinho", { s: 2, h: "buzz", hc: "#2a2a2a", b: "stub", o: "#2bb673", m: "grin", t: "cap", tc: "#f2c14e", sp: "fuga" });
    G("Lurdes da Banca", "Peixe Fresco ao Quilo", "Comum", "Peixeira do mercado de Espinho", "Escama um carapau em três segundos e faz as contas de cabeça mais depressa do que a máquina registadora.", [7, 5, 3, 7], "Espinho", { s: 1, h: "pony", hc: "#5a3b22", o: "#e46f8f", m: "smile", t: "wrap", tc: "#1f8a4c", a: ["pearl"], sp: "cerebro" }, 1);
    G("Capitão Silvério", "O Lobo da Barra", "Rara", "Pescador de alto mar", "Tem mais tempestades no corpo do que anos. O barco dele entra e sai sem luzes quando é preciso, e nunca se perdeu no nevoeiro.", [6, 8, 9, 4], "Espinho", { s: 2, h: "short", hc: "#9a9a9a", b: "boxed", o: "#2b2d42", m: "flat", t: "capt", tc: "#1f4e79", sp: "fuga" });
    G("Tiago Rede", "Surfista da Baía", "Comum", "Surfista e nadador-salvador", "Nadador-salvador na praia da Baía no verão e surfista o resto do ano. Nada até ao paredão em dois minutos, mesmo de noite.", [5, 7, 7, 6], "Espinho", { sk: "#d29b76", h: "long", hc: "#c98a2b", o: "#e63946", m: "grin", tank: 1, sp: "fuga" });
    G("Croupier Valdemar", "Façam as Vossas Apostas", "Rara", "Croupier do Casino Espinhal", "Há vinte anos que dá cartas no Casino Espinhal. Sabe quem perde, quem deve e quem conta cartas.", [9, 3, 4, 8], "Espinho", { s: 0, h: "slick", hc: "#1a1a1a", o: "#141414", suit: 1, m: "smirk", sp: "cerebro" });
    G("Dona Celeste das Bolas", "Olha a Bolinha!", "Comum", "Vendedora de bolas de Berlim", "Percorre a praia com a caixa das bolas de Berlim ao ombro. Com creme ou sem creme, entra em todo o lado sem ninguém lhe perguntar nada.", [5, 6, 4, 8], "Espinho", { s: 1, h: "short", hc: "#3a2a20", o: "#f4f4f2", m: "bigsmile", t: "cap", tc: "#f4f4f2", sp: "disfarce" }, 1);
    G("Rúben Remate", "O Smash", "Rara", "Jogador de voleibol de Espinho", "Espinho é a terra do voleibol e o Rúben é o melhor do bairro. Salta mais alto do que o muro de qualquer quinta.", [5, 9, 6, 6], "Espinho", { s: 3, h: "crop", hc: "#1a1a1a", o: "#2f6fde", m: "grin", tank: 1, sp: "musculo" });
    G("Carteiro Mendes", "Rua 8, Rua 19, Rua 33", "Comum", "Carteiro de Espinho", "Em Espinho as ruas têm números em vez de nomes, e o Mendes sabe-os todos de cor, com as portas, os cães e os horários de cada casa.", [7, 4, 6, 6], "Espinho", { s: 1, h: "short", hc: "#5a3b22", b: "must", o: "#f1c40f", m: "smile", t: "cap", tc: "#c8102e", sp: "vigia" });
    G("Tio Faustino", "O Patriarca da Feira", "Épica", "Patriarca de uma família cigana · feirante", "Na feira de segunda-feira em Espinho, toda a gente o cumprimenta. Quando há uma zanga entre famílias é a ele que chamam, e a palavra dele vale mais do que um contrato.", [8, 5, 5, 10], "Espinho", { sk: "#b07a52", h: "slick", hc: "#d6d6d6", b: "must", o: "#2b2d42", suit: 1, m: "smirk", t: "flat", tc: "#1a1a1a", sp: "cerebro" });
    G("Rosarinho da Feira", "Vende Tudo", "Rara", "Feirante cigana · roupa e calçado", "Monta a banca antes de o sol nascer e às oito já vendeu metade. Fala com cada cliente como se fosse da família e nunca se esquece de uma cara.", [8, 4, 6, 9], "Espinho", { sk: "#c48d62", h: "long", hc: "#1a1a1a", o: "#8e1b3a", p: 1, m: "bigsmile", a: ["hoops"], sp: "disfarce" }, 1);
    G("Dinis da Guitarra", "A Voz dos Casamentos", "Rara", "Músico cigano de casamentos", "Toca guitarra e canta em casamentos que duram três dias. Quando ele começa a cantar, a festa inteira para para ouvir.", [6, 5, 5, 9], "Espinho", { sk: "#b07a52", h: "curly", hc: "#1a1a1a", b: "trim", o: "#7b2cbf", shirt: "open", m: "grin", sp: "vigia" });
    // Leça do Balio: o mosteiro dos cavaleiros e as quintas
    G("Frei Bartolomeu", "O Guardião do Mosteiro", "Épica", "Guia do mosteiro de Leça do Balio", "Conhece cada pedra do mosteiro e cada história dos cavaleiros que lá viveram. Diz que há passagens antigas por baixo do claustro, mas só as mostra a quem merece.", [9, 4, 3, 9], "Leça do Balio", { s: 0, h: "bald", hc: "#9a9a9a", b: "full", o: "#5a4632", m: "soft", a: ["glasses"], sp: "cerebro" });
    G("Dona Amélia da Quinta", "Senhora das Camélias", "Rara", "Dona de uma quinta antiga", "Herdou uma quinta enorme em Leça do Balio, com portões de ferro e cães de guarda. As festas dela juntam metade dos ricos do Porto.", [8, 3, 5, 9], "Leça do Balio", { s: 0, h: "bun", hc: "#e6e6e6", o: "#2f6f5f", m: "smile", a: ["pearl", "glasses"], sp: "cerebro" }, 1);
    G("Joaquim Jardineiro", "Mãos Verdes", "Comum", "Jardineiro das quintas", "Trata dos jardins de três quintas de Leça do Balio. Sabe onde estão as câmaras, os cães e as chaves escondidas debaixo dos vasos.", [6, 7, 4, 5], "Leça do Balio", { s: 2, h: "short", hc: "#3a2a20", b: "stub", o: "#2bb673", m: "flat", t: "cap", tc: "#2f6f5f", sp: "vigia" });
    G("Neusa do Café Central", "A Bica Mais Rápida", "Comum", "Dona de café em Leça do Balio", "O café da Neusa abre às seis da manhã para os operários e fecha às onze da noite com os mesmos clientes. Ouve tudo e não repete nada. Quase nada.", [7, 4, 3, 8], "Leça do Balio", { s: 1, h: "liso", hc: "#2a2a2a", o: "#c8102e", m: "smirk", a: ["hoops"], sp: "vigia" }, 1);
    G("Cavaleiro Afonso", "O Último Hospitalário", "Lendária", "Colecionador de armaduras", "Diz que descende dos cavaleiros que fundaram o mosteiro. Guarda espadas e armaduras numa cave em Leça do Balio, e um cofre que ninguém sabe abrir.", [9, 9, 6, 9], "Leça do Balio", { s: 0, h: "slick", hc: "#bdbdbd", b: "trim", o: "#8e1b3a", a: ["cape"], cp: "#141414", m: "smirk", sp: "cofre" });
    G("Tia Glorinha dos Doces", "Doces de Convento", "Comum", "Doceira de Leça do Balio", "Faz doces de convento pelas receitas antigas das freiras. Quem prova o toucinho do céu dela conta-lhe tudo.", [6, 3, 3, 9], "Leça do Balio", { s: 1, h: "bun", hc: "#d6d6d6", o: "#e46f8f", m: "bigsmile", a: ["glasses"], sp: "disfarce" }, 1);
    // São Mamede de Infesta: fábricas, cafés de bairro e vizinhos atentos
    G("Engenheiro Zé Faísca", "O Homem dos Transformadores", "Rara", "Engenheiro eletrotécnico reformado", "Passou quarenta anos a fazer transformadores numa fábrica de São Mamede. Corta a luz de um quarteirão inteiro com uma chave de fendas.", [9, 5, 4, 5], "São Mamede de Infesta", { s: 0, h: "bald", hc: "#bdbdbd", b: "must", o: "#1f4e79", m: "flat", a: ["glasses"], sp: "hacker" });
    G("Sandra da Pastelaria", "Bolo de Arroz Quentinho", "Comum", "Pasteleira em São Mamede de Infesta", "Às sete da manhã já há fila para os bolos de arroz da Sandra. Pelo pão que cada um leva, sabe o horário de toda a gente do bairro.", [6, 4, 3, 8], "São Mamede de Infesta", { s: 1, h: "pony", hc: "#7a3b12", o: "#f4f4f2", m: "smile", t: "chef", tc: "#f4f4f2", sp: "vigia" }, 1);
    G("Mister Fonseca", "O Treinador do Bairro", "Rara", "Treinador de futebol distrital", "Treina os juniores do clube de São Mamede há trinta anos. Grita mais do que o árbitro e conhece os pais de todos os jogadores do concelho.", [7, 6, 5, 8], "São Mamede de Infesta", { s: 1, h: "short", hc: "#5a5a5a", b: "stub", o: "#c8102e", m: "grin", t: "cap", tc: "#1a1a1a", sp: "musculo" });
    G("Dona Esmeralda do Rancho", "Viras e Malhões", "Comum", "Dançarina do rancho folclórico", "Dança no rancho desde os doze anos. Nas festas de verão, de traje e lenço, passa por todo o lado sem ninguém dar por ela.", [5, 5, 4, 8], "São Mamede de Infesta", { s: 1, h: "bun", hc: "#3a2a20", o: "#c8102e", p: 1, m: "bigsmile", t: "wrap", tc: "#f1c40f", a: ["hoops"], sp: "disfarce" }, 1);
    G("Ivo Mecânico", "Chave Doze", "Comum", "Mecânico de bairro", "A oficina do Ivo arranja tudo o que tenha motor e não faz perguntas sobre de onde vêm as peças.", [6, 7, 8, 3], "São Mamede de Infesta", { s: 2, h: "buzz", hc: "#1a1a1a", b: "stub", o: "#2b2d42", m: "flat", sp: "fuga" });
    G("Avó Lurdinhas da Janela", "A Câmara de Vigilância", "Rara", "Vizinha que vê tudo", "Passa o dia à janela com uma almofada no parapeito. Nenhum carro entra na rua sem ela saber a matrícula, a cor e quem ia lá dentro.", [9, 1, 1, 7], "São Mamede de Infesta", { s: 0, h: "bun", hc: "#e6e6e6", o: "#5a3b22", m: "flat", a: ["glasses"], sp: "vigia" }, 1);
    // estudantes, senhorios e o mercado das casas
    G("Senhorio Albuquerque", "Dono de Meio Cedofeita", "Lendária", "Senhorio rico", "Tem trinta e oito apartamentos, todos T0 e todos «com muito potencial». Aumenta a renda todos os anos e nunca arranja um esquentador.", [10, 5, 6, 10], "Foz", { s: 0, h: "slick", hc: "#e6e6e6", b: "trim", o: "#2b2d42", suit: 1, m: "smirk", a: ["rolex", "glasses"], sp: "cerebro" });
    G("Dona Albertina Senhoria", "Paga Até Dia 8", "Épica", "Senhoria da Rua de Cedofeita", "Aluga quartos a estudantes há quarenta anos. Tem as regras coladas na porta do frigorífico e uma cópia de todas as chaves.", [9, 3, 3, 9], "Baixa", { s: 0, h: "bun", hc: "#d6d6d6", o: "#6a2c4a", m: "flat", a: ["pearl", "glasses"], sp: "cerebro" }, 1);
    G("Rodrigo Caloiro", "Deslocado de Bragança", "Comum", "Estudante de Engenharia", "Chegou de Bragança com uma mala e um presunto da avó. Partilha um T3 com mais cinco e paga 450 euros por um quarto sem janela.", [6, 5, 4, 5], "Paranhos", { s: 1, h: "fluffy", hc: "#5a3b22", o: "#1f4e79", m: "grin", sp: "hacker" });
    G("Matilde de Medicina", "A Melhor Nota", "Rara", "Estudante de Medicina", "Estuda dezoito horas por dia e ainda organiza o jantar de curso. Sabe dar pontos, ler um raio-X e acalmar qualquer segurança.", [9, 3, 4, 8], "Paranhos", { s: 1, h: "long", hc: "#3a2a20", o: "#f4f4f2", m: "soft", a: ["steth"], sp: "cerebro" }, 1);
    G("Klaus de Erasmus", "Ja, Francesinha!", "Comum", "Estudante de Erasmus", "Veio da Alemanha por um semestre e já vai no terceiro ano. Ninguém sabe se estuda, mas conhece todos os bares das Galerias.", [5, 6, 5, 7], "Baixa", { s: 0, h: "short", hc: "#e3c07a", b: "trim", o: "#2bb673", m: "bigsmile", sp: "disfarce" });
    G("Bea de Erasmus", "Hola, Tripeiros!", "Comum", "Estudante de Erasmus de Madrid", "Diz que o Porto é mais bonito do que Madrid e convence qualquer porteiro a deixá-la entrar. Com o sotaque, convence ainda melhor.", [6, 4, 5, 8], "Baixa", { s: 1, h: "curly", hc: "#1a1a1a", o: "#e63946", m: "bigsmile", a: ["hoops"], sp: "disfarce" }, 1);
    G("Tiago Tuno", "O Pandeireta", "Rara", "Tuno da universidade", "Toca pandeireta na tuna e canta serenatas à janela das residências. Com a capa e o traje, é invisível em qualquer cortejo.", [6, 5, 4, 9], "Paranhos", { s: 1, h: "short", hc: "#1a1a1a", o: "#141414", a: ["cape"], cp: "#141414", m: "grin", sp: "vigia" });
    G("Duarte Dux", "O Dux Veteranorum", "Épica", "Veterano da praxe", "Está no curso há nove anos e manda na praxe toda. Os caloiros fazem tudo o que ele diz, e ele diz muita coisa.", [8, 5, 4, 9], "Paranhos", { s: 0, h: "slick", hc: "#1a1a1a", b: "full", o: "#141414", suit: 1, a: ["cape"], cp: "#141414", m: "smirk", sp: "cerebro" });
    G("Joana do Alojamento Local", "Check-in às 15h", "Rara", "Gestora de alojamento local", "Gere vinte apartamentos para turistas no centro. Tem as chaves de todos numa caixa com código e sabe quando cada casa fica vazia.", [8, 4, 6, 8], "Ribeira", { s: 1, h: "pony", hc: "#c98a2b", o: "#ff3cac", m: "smile", a: ["shades"], sp: "vigia" }, 1);
    G("Nélson da Imobiliária", "Oportunidade Única!", "Épica", "Agente imobiliário de luxo", "Chama «moradia com charme» a uma casa sem telhado. Tem as chaves de metade das casas vazias da Foz e o contacto de todos os compradores que pagam em dinheiro vivo.", [8, 3, 6, 10], "Boavista", { s: 1, h: "slickfade", hc: "#1a1a1a", o: "#1f4e79", suit: 1, m: "bigsmile", a: ["rolex"], sp: "disfarce" });
    G("Senhor Armando, o Fiador", "Assina por Todos", "Comum", "Pai e fiador de estudantes", "Vem de Mirandela todos os meses com a mala do carro cheia de comida e assina como fiador de metade dos amigos do filho.", [5, 6, 7, 6], "Paranhos", { s: 1, h: "short", hc: "#9a9a9a", b: "must", o: "#5b6b80", m: "smile", t: "flat", tc: "#3a2a20", sp: "fuga" });
    G("Leandro das Mudanças", "A Carrinha Branca", "Comum", "Faz mudanças de estudantes", "Em setembro faz quarenta mudanças de estudantes por semana. Com uma carrinha branca e dois amigos, esvazia uma casa inteira em vinte minutos.", [5, 8, 8, 4], "Paranhos", { s: 2, h: "buzz", hc: "#2a2a2a", b: "stub", o: "#f4f4f2", tank: 1, m: "grin", sp: "musculo" });
    G("Gonçalo «Depois Pago»", "Depois Pago", "Comum", "Colega de casa", "Vive num T4 em Paranhos e nunca pagou uma conta da luz. Tem sempre uma desculpa nova e um carregador emprestado.", [7, 3, 4, 8], "Paranhos", { s: 0, h: "fluffy", hc: "#7a3b12", o: "#7b2cbf", m: "smirk", sp: "disfarce" });
    // a cidade inteira: ruas, mercado, São João, padarias e oficinas
    G("Arrumador Tó Cerejo", "Eu Tomo Conta, Chefe!", "Comum", "Arrumador de carros no Bolhão", "«Eu tomo conta, chefe!» Sabe onde está estacionado cada carro da Baixa e quanto tempo o dono vai demorar.", [7, 4, 6, 7], "Bolhão", { s: 2, h: "short", hc: "#3a2a20", b: "full", o: "#5a4632", m: "grin", t: "beanie", tc: "#1f4e79", sp: "vigia" });
    G("Engraxador Belmiro", "Brilho de Espelho", "Comum", "Engraxador dos Aliados", "Engraxa sapatos nos Aliados há cinquenta anos. Pelos sapatos sabe quem é advogado, quem é polícia e quem anda a fugir.", [8, 3, 2, 7], "Baixa", { s: 1, h: "bald", hc: "#bdbdbd", b: "must", o: "#2b2d42", m: "smile", t: "flat", tc: "#3a2a20", sp: "vigia" });
    G("Florista Graça", "Rosas e Recados", "Comum", "Florista do Bolhão", "Vende flores no mercado e entrega ramos por toda a cidade. Ninguém estranha uma florista a tocar à campainha.", [6, 4, 5, 8], "Bolhão", { s: 1, h: "bun", hc: "#3a2a20", o: "#2bb673", m: "bigsmile", a: ["flor"], sp: "disfarce" }, 1);
    G("Taxista Armindo", "Conheço Um Atalho", "Rara", "Taxista tripeiro", "Trinta anos de táxi no Porto. Conhece todos os atalhos e todas as ruas sem câmaras, e tem opinião sobre tudo, sobretudo sobre o FC Dragoeiro.", [6, 5, 9, 7], "Campanhã", { s: 1, h: "short", hc: "#5a5a5a", b: "must", o: "#2b2d42", m: "grin", t: "flat", tc: "#1a1a1a", sp: "fuga" });
    G("Gabriel do 500", "Sempre pela Marginal", "Comum", "Motorista do autocarro 500", "Conduz o 500 entre a Praça da Liberdade e Matosinhos, sempre pela marginal. Sabe a que horas cada turista distraído sai na Foz.", [5, 5, 8, 6], "Foz", { s: 3, h: "crop", hc: "#1a1a1a", b: "trim", o: "#1f4e79", m: "smile", t: "cap", tc: "#1f4e79", sp: "fuga" });
    G("Dona Rosa dos Manjericos", "Quadras de São João", "Comum", "Vendedora de manjericos", "Em junho vende manjericos com quadras e martelinhos perto da Sé. Durante o São João, metade do Porto passa pela banca dela.", [6, 4, 3, 8], "Ribeira", { s: 1, h: "bun", hc: "#e6e6e6", o: "#2f6f5f", m: "bigsmile", t: "wrap", tc: "#c8102e", sp: "disfarce" }, 1);
    G("Fadista Ernesto", "Fado Vadio", "Rara", "Fadista da Ribeira", "Canta fado vadio nas tascas da Ribeira até às três da manhã. Quando ele canta, nem os empregados se mexem.", [6, 4, 3, 10], "Ribeira", { s: 1, h: "slick", hc: "#1a1a1a", b: "must", o: "#141414", suit: 1, m: "soft", sp: "vigia" });
    G("Dona Isaura da Broa", "Broa de Avintes", "Rara", "Padeira de Avintes", "Coze broa no forno a lenha como a avó lhe ensinou. A broa dela chega a todos os restaurantes do Porto, e a carrinha dela também.", [7, 6, 7, 6], "Avintes", { s: 1, h: "bun", hc: "#5a3b22", o: "#c98a2b", m: "smile", t: "wrap", tc: "#f4f4f2", sp: "fuga" }, 1);
    G("Dona Fernanda dos Biscoitos", "Biscoito e Regueifa", "Comum", "Biscoiteira de Valongo", "Faz biscoitos de Valongo desde menina. Tem uma fábrica pequena com um forno grande e um alçapão que só ela conhece.", [6, 5, 4, 7], "Valongo", { s: 1, h: "bun", hc: "#9a9a9a", o: "#e3b04b", m: "smile", t: "chef", tc: "#f4f4f2", a: ["glasses"], sp: "cerebro" }, 1);
    G("Ourives Gaspar", "Filigrana Fina", "Épica", "Ourives de Gondomar", "Faz corações de filigrana com uma lupa e uma pinça. Sabe fundir qualquer peça de ouro em menos de uma hora.", [9, 4, 4, 7], "Gondomar", { s: 0, h: "short", hc: "#bdbdbd", b: "trim", o: "#2b2d42", m: "flat", a: ["glasses"], sp: "cofre" });
    G("Barbeiro Tozé", "Corte e Conversa", "Comum", "Barbeiro de Rio Tinto", "Na cadeira do Tozé os homens contam tudo: dívidas, namoros e onde guardam o dinheiro. Ele corta o cabelo e guarda as histórias.", [7, 4, 3, 8], "Rio Tinto", { s: 2, h: "slickfade", hc: "#1a1a1a", b: "boxed", o: "#f4f4f2", m: "grin", sp: "vigia" });
    G("Bombeiro Hélder", "Sirene Ligada", "Rara", "Bombeiro voluntário de Ermesinde", "Conduz o autotanque, sobe a qualquer varanda e abre qualquer porta trancada em trinta segundos. Para salvar gatos, claro.", [6, 9, 8, 5], "Ermesinde", { s: 1, h: "buzz", hc: "#3a2a20", b: "stub", o: "#c8102e", m: "smile", t: "cap", tc: "#c8102e", sp: "musculo" });
    G("Tia Albina da Afurada", "Roupa a Secar", "Comum", "Lavadeira da Afurada", "Lava roupa no lavadouro público da Afurada e estende-a ao sol. Do estendal vê o rio inteiro e quem o atravessa de barco.", [7, 6, 3, 7], "Afurada", { s: 1, h: "bun", hc: "#5a5a5a", o: "#2f8fb0", m: "smile", t: "wrap", tc: "#1f4e79", sp: "vigia" }, 1);
    G("Kika Nadadora", "Bandeira Vermelha", "Rara", "Nadadora-salvadora da Madalena", "Nada mais depressa do que qualquer barco a remos. Na praia da Madalena, quando ela apita, até os polícias saem da água.", [6, 8, 7, 6], "Praia da Madalena", { sk: "#d29b76", h: "pony", hc: "#c98a2b", o: "#e63946", tank: 1, m: "grin", sp: "fuga" }, 1);
    G("Mestre Arlindo", "As Gaivotas Seguem-no", "Comum", "Pescador do molhe de Leça", "Pesca de cana no molhe de Leça da Palmeira desde que se lembra. Pelo barulho das gruas, sabe cada contentor que entra em Leixões.", [7, 5, 4, 5], "Leça da Palmeira", { s: 2, h: "short", hc: "#bdbdbd", b: "full", o: "#2f6f5f", m: "flat", t: "beanie", tc: "#1a1a1a", sp: "vigia" });
    G("Cláudia do Metro", "Validou?", "Comum", "Fiscal do metro", "Fiscaliza bilhetes entre a Senhora da Hora e a Trindade. Reconhece toda a gente que passa sem validar, e toda a gente que passa sem querer ser vista.", [7, 5, 4, 6], "Senhora da Hora", { s: 1, h: "liso", hc: "#1a1a1a", o: "#2b2d42", m: "flat", t: "cap", tc: "#e63946", a: ["badge"], sp: "vigia" }, 1);
    G("Tio Abílio Poveiro", "Siglas Poveiras", "Rara", "Pescador da Póvoa", "Marca as coisas dele com as siglas poveiras dos pescadores antigos. Quem souber ler aquelas marcas descobre onde ele esconde o melhor peixe.", [8, 6, 7, 5], "Póvoa de Varzim", { s: 1, h: "short", hc: "#9a9a9a", b: "full", o: "#1f4e79", m: "smile", t: "capt", tc: "#141414", sp: "cofre" });
    G("Dedé MC", "Rimas do Bairro", "Rara", "Rapper de Campanhã", "Grava rap sobre o bairro no quarto, com batidas feitas no telemóvel. Os vídeos dão a volta à cidade e as letras contam tudo o que se passa, com os nomes trocados.", [7, 5, 5, 9], "Campanhã", { s: 4, h: "crop", hc: "#1a1a1a", b: "trim", o: "#141414", m: "smirk", a: ["chain"], sp: "disfarce" });
    G("Dona Clara das Rendas", "Renda de Bilros", "Comum", "Rendilheira de Vila do Conde", "Faz renda de bilros com uma paciência infinita. Com os mesmos dedos desfaz qualquer nó e qualquer fechadura antiga.", [8, 3, 3, 7], "Vila do Conde", { s: 0, h: "bun", hc: "#e6e6e6", o: "#2f6fde", m: "soft", t: "wrap", tc: "#f4f4f2", a: ["glasses"], sp: "cofre" }, 1);
  }
  [
    [["Ti Zé da Xávega", "Manel do Trator", "Rosa Varina"], "A arte xávega", 5, "Rosa: “Puxa, Manel!” Manel: “O trator puxa, Rosa. O mar é que não quer largar.”"],
    [["Tio Faustino", "Rosarinho da Feira", "Dinis da Guitarra"], "A família da feira", 6, "Faustino: “Primeiro a família, depois o negócio.” Rosarinho: “E no fim a música, tio.” Dinis: “A música é sempre no fim.”"],
    [["Rodrigo Caloiro", "Gonçalo «Depois Pago»", "Matilde de Medicina"], "O T3 de Paranhos", 5, "Matilde: “Quem deixou a loiça na pia?” Gonçalo: “Depois lavo. E depois pago.”"],
    [["Senhorio Albuquerque", "Nélson da Imobiliária"], "Negócio imobiliário", 4, "Nélson: “Este T0 tem muito potencial.” Albuquerque: “Então sobe a renda. O potencial também se paga.”"],
    [["Tiago Tuno", "Duarte Dux"], "Traje académico", 4, "Duarte: “Caloiro, canta.” Tiago: “Sou tuno, Dux. Eu canto sempre.”"],
    [["Frei Bartolomeu", "Cavaleiro Afonso"], "Os segredos do mosteiro", 5, "Frei Bartolomeu: “Há uma passagem por baixo do claustro.” Afonso: “Eu sei. Fui eu que a tapei.”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ---------- Invicta 14.6: feiras de Espinho e de São Mamede, e o Flame Kebab ---------- */
  [
    ["Feira de Espinho", "Todas as segundas, desde sempre.", "Épica", "Espinho", "🛍️", "#e67e22", 178, 1276, 13000, 560, [8, 7, 5, 8], "Uma das maiores feiras do país, todas as segundas-feiras. Roupa, sapatos, louça, fruta e animais, e milhares de pessoas entre as bancas. Quem tem uma banca aqui ouve falar de tudo."],
    ["Feira Medieval de São Mamede", "Cavaleiros, tabernas e archotes.", "Rara", "São Mamede de Infesta", "🏰", "#8e5a2b", 486, 270, 7500, 320, [6, 8, 5, 9], "Uma vez por ano, São Mamede volta à Idade Média: torneios a cavalo, tabernas, bobos e archotes. Entre tanta gente mascarada, ninguém repara em mais um capuz."],
    ["Flame Kebab", "Kebab no ponto, a qualquer hora.", "Comum", "São Mamede de Infesta", "🥙", "#e63946", 420, 226, 3600, 170, [6, 6, 5, 7], "O kebab de São Mamede, aberto até tarde e sempre cheio. A equipa vem da Índia, trabalha depressa e lembra-se do pedido de cada cliente."],
  ].forEach((x, k) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "brand", kind: "brand", r: x[2], role: "Negócio · " + x[3], bio: x[11], st: x[10], pl: x[3], br: x[4] + " " + x[1], lk: { em: x[4], col: x[5] }, bz: { bi: 67 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null } });
  });
  {
    const G = (nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "BR", r, role, bio, st, pl, br: "", lk });
      if (fem) FEM12.push(nm);
    };
    G("Rajesh do Flame", "O Mestre do Espeto", "Rara", "Dono do Flame Kebab", "Chegou da Índia há dez anos com uma mala e as receitas da mãe. Hoje o Flame Kebab está cheio todas as noites e o Rajesh lembra-se do pedido de cada cliente, mesmo dos que só vieram uma vez.", [8, 5, 5, 8], "São Mamede de Infesta", { s: 3, h: "short", hc: "#1a1a1a", b: "full", o: "#e63946", m: "smile", sp: "cerebro" });
    G("Priya do Balcão", "Fala Cinco Línguas", "Rara", "Empregada do Flame Kebab", "Fala hindi, punjabi, inglês, português e um bocadinho de tripeiro. Atende vinte pessoas ao mesmo tempo sem trocar um único pedido.", [8, 4, 4, 9], "São Mamede de Infesta", { s: 3, h: "braids", hc: "#1a1a1a", o: "#ff8c42", m: "bigsmile", a: ["stud"], sp: "disfarce" }, 1);
    G("Arjun Estafeta", "Entrega em 15 Minutos", "Comum", "Estafeta do Flame Kebab", "Faz entregas de mota por São Mamede, Matosinhos e Maia. Conhece cada atalho, cada portão de condomínio e cada código de entrada.", [6, 5, 8, 5], "São Mamede de Infesta", { s: 3, h: "crop", hc: "#1a1a1a", b: "trim", o: "#2b2d42", m: "grin", t: "cap", tc: "#e63946", sp: "fuga" });
    G("Bobo Teodoro", "O Bobo da Feira", "Comum", "Bobo da Feira Medieval", "Faz malabarismo com archotes na feira medieval de São Mamede. Enquanto toda a gente olha para o fogo, ninguém olha para mais nada.", [6, 5, 5, 8], "São Mamede de Infesta", { s: 1, h: "curly", hc: "#c46a2b", o: "#7b2cbf", p: 1, m: "bigsmile", a: ["frek"], sp: "disfarce" });
  }
  [
    [["Rajesh do Flame", "Priya do Balcão", "Arjun Estafeta"], "A equipa do Flame Kebab", 5, "Priya: “Três kebabs para a mesa quatro!” Rajesh: “Já saíram.” Arjun: “E dois para entregar na Maia. Vou!”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ================= Invicta 15.2: gangues do Porto ================= */
  /* Os Corvos crescem para 10 e chegam duas gangues novas: a Confraria das Pipas (Gaia e Ribeira)
     e os Lobos da Lota (Matosinhos, Leixões e a costa até Vila do Conde). */
  {
    const ks = Object.keys(F),
      at = ks.indexOf("BR") + 1,
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.CP = {
      n: "A Confraria das Pipas",
      e: "🍷",
      d: "Velhas famílias do vinho do Porto que trocaram as vinhas pelo contrabando. Mandam nas caves de Gaia, nos rabelos e nas noites da Ribeira. Cada carta deles que tenhas é um informador.",
      c: ["#5c1a2b", "#f6e3e8", "#2a0a14"],
      k: "#7b1e3b",
    };
    F.LL = {
      n: "Os Lobos da Lota",
      e: "🐺",
      d: "Pescadores, estivadores e mestres de traineira. Mandam na lota de Matosinhos, no porto de Leixões e na costa até Vila do Conde. Cada carta deles que tenhas é um informador.",
      c: ["#0f4c5c", "#e3f2f5", "#04212a"],
      k: "#1b7a8c",
    };
    tail.forEach((k) => (F[k] = keep[k]));
    const G = (f, nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f, r, role, bio, st, pl, br: { R: "🐦‍⬛ Os Corvos", CP: "🍷 Confraria das Pipas", LL: "🐺 Lobos da Lota" }[f], lk });
      if (fem) FEM12.push(nm);
    };
    /* mais quatro Corvos */
    G("R", "Ezequiel Corvo", "O Corvo Velho", "Épica", "Fundador dos Corvos · pai do Vítor", "Fundou os Corvos nos anos 80 com uma carrinha de fruta e muita paciência. Hoje joga à sueca no café de Campanhã e ainda é ele quem decide quem entra na família.", [9, 5, 5, 8], "Campanhã", { s: 2, h: "bald", hc: "#cfcfcf", b: "must", o: "#2a2a2a", m: "flat", t: "flat", tc: "#2a2a2a", a: ["glasses"], sp: "cerebro" });
    G("R", "Lurdes da Vandoma", "A Agiota", "Rara", "Agiota da Feira da Vandoma", "Vende tachos usados na Feira da Vandoma aos sábados e empresta dinheiro a juros de 30% o resto da semana. Nunca se esquece de uma dívida, nem de quem a deve.", [8, 3, 4, 9], "Campanhã", { s: 1, h: "curly", hc: "#5a2a14", o: "#7a1f3d", m: "smirk", a: ["pearl", "hoops"], sp: "disfarce" }, 1);
    G("R", "Nando Desmancha", "Chave Inglesa", "Épica", "Chefe do desmanche de Rio Tinto", "Desmonta um carro inteiro em quarenta minutos. As peças já estão à venda na internet antes de o dono dar pela falta.", [7, 8, 8, 4], "Rio Tinto", { s: 0, h: "buzz", hc: "#2a1a0e", b: "stub", o: "#1f3a5f", m: "grin", t: "cap", tc: "#141414", a: ["tat"], sp: "cofre" });
    G("R", "Tó Chaimite", "O Tanque", "Comum", "Motorista das carrinhas dos Corvos", "Conduz a carrinha dos Corvos pela VCI com a carga a abanar. Diz que nunca foi apanhado porque a polícia não consegue ler a matrícula, de tão suja que está.", [4, 7, 9, 4], "Gondomar", { s: 3, h: "short", hc: "#141414", b: "full", o: "#4a4a4a", m: "smile", sp: "fuga" });
    /* a Confraria das Pipas */
    G("CP", "Comendador Amável Pipa", "O Barão do Douro", "Lendária", "Chefe da Confraria das Pipas", "Herdou três caves em Gaia e uma dívida enorme. Pagou-a em dez anos a vender Porto vintage que nunca viu uma vinha. Brinda a tudo, até às próprias ameaças.", [10, 4, 5, 10], "Gaia", { s: 0, h: "slick", hc: "#d9d9d9", b: "must", o: "#5c1a2b", suit: 1, m: "smirk", a: ["rolex", "pstud"], sp: "cerebro" });
    G("CP", "Dona Generosa Lagares", "A Provadora", "Épica", "Provadora-chefe das caves de Gaia", "Prova um vinho e diz o ano, a quinta e quanta água lhe deitaram. Mistura o carrascão com o vintage com tanto jeito que os turistas pagam o triplo.", [9, 3, 4, 9], "Gaia", { s: 1, h: "bun", hc: "#8a8a8a", o: "#7b1e3b", m: "soft", a: ["pearl", "glasses"], sp: "disfarce" }, 1);
    G("CP", "Mestre Teotónio do Rabelo", "O Barqueiro", "Épica", "Mestre de barco rabelo da Confraria", "Leva pipas rio abaixo de noite, sem luzes, guiado pelas pontes. Conhece cada pedra do Douro e cada guarda do cais.", [6, 7, 10, 5], "Ribeira", { s: 2, h: "short", hc: "#4a3420", b: "full", o: "#20435c", m: "grin", t: "beanie", tc: "#1b2a4a", sp: "fuga" });
    G("CP", "Bento Tanoeiro", "Mãos de Aduela", "Rara", "Tanoeiro das caves", "Faz pipas com fundo falso onde cabem dez mil euros e um homem pequeno. Também as faz para guardar vinho, quando lhe pedem.", [7, 9, 4, 4], "Gaia", { s: 1, h: "bald", hc: "#3b2414", b: "boxed", o: "#6b4a2a", m: "flat", sp: "cofre" });
    G("CP", "Lourenço Sommelier", "O Nariz Fino", "Rara", "Sommelier do casino das caves", "Serve vinho no casino escondido debaixo das caves e lê as cartas dos jogadores no reflexo dos copos.", [8, 4, 5, 9], "Gaia", { s: 0, h: "slickfade", hc: "#1a1a1a", o: "#141414", suit: 1, m: "smirk", a: ["stud"], sp: "vigia" });
    G("CP", "Leonor das Caves", "Seis Línguas", "Rara", "Guia das visitas às caves", "Leva quarenta turistas por hora às caves e, enquanto eles provam o vinho, ela prova as carteiras. Fala seis línguas e mente em todas.", [7, 4, 6, 9], "Gaia", { s: 0, h: "pony", hc: "#d4a017", o: "#7b1e3b", m: "bigsmile", a: ["hoops"], sp: "disfarce" }, 1);
    G("CP", "Zé Lagareiro", "Pés de Uva", "Comum", "Pisador de uvas da Confraria", "Pisa uvas descalço nas vindimas e faz o trabalho pesado o resto do ano. Carrega duas pipas de uma vez pela rampa do cais.", [4, 8, 5, 5], "Avintes", { s: 2, h: "curly", hc: "#2a1a0e", o: "#5a7a2a", m: "grin", sp: "musculo" });
    G("CP", "Rosário das Pipas", "Voz de Veludo", "Comum", "Fadista da casa de fados da Confraria", "Canta fado na Ribeira enquanto os turistas choram. É a chorar que ninguém repara nos telemóveis a desaparecer das mesas.", [5, 3, 4, 9], "Ribeira", { s: 1, h: "long", hc: "#141414", o: "#141414", m: "soft", a: ["flor"], sp: "disfarce" }, 1);
    G("CP", "Albertina do Cais", "Copo a Copo", "Comum", "Vendedora de vinho a copo na Afurada", "Vende vinho a copo no cais da Afurada. Quem compra três copos fica a saber por onde anda a polícia nessa noite.", [6, 5, 5, 8], "Afurada", { s: 1, h: "bun", hc: "#3a2a20", o: "#2f6fde", m: "bigsmile", t: "wrap", tc: "#7b1e3b", sp: "vigia" }, 1);
    G("CP", "Rolhas", "Escadinhas", "Comum", "Moço de recados da Confraria", "Corre as escadas da Ribeira com encomendas embrulhadas em papel de jornal. Sobe a Rua da Bainharia em trinta segundos, com a encomenda e sem fôlego.", [5, 5, 9, 5], "Ribeira", { s: 2, h: "buzz", hc: "#141414", o: "#e3b04b", m: "grin", t: "cap", tc: "#7b1e3b", sp: "fuga" });
    /* os Lobos da Lota */
    G("LL", "Arrais Belmiro Tubarão", "O Tubarão", "Lendária", "Chefe dos Lobos da Lota", "Manda na lota de Matosinhos desde que o pai lhe deixou três traineiras e um caderno de dívidas. Ninguém vende peixe sem ele saber, e ninguém o contraria duas vezes.", [9, 9, 6, 8], "Matosinhos", { s: 2, h: "short", hc: "#9a9a9a", b: "full", o: "#0f4c5c", m: "smirk", t: "capt", a: ["chain"], sp: "cerebro" });
    G("LL", "Ti Celeste da Lota", "A Leiloeira", "Épica", "Leiloeira da lota de Matosinhos", "Leiloa o peixe às 5 da manhã a gritar números que só os Lobos entendem. Metade do peixe sai pela porta das traseiras, sem papel nenhum.", [9, 4, 4, 10], "Matosinhos", { s: 1, h: "bun", hc: "#5a5a5a", o: "#2f6fde", m: "bigsmile", t: "wrap", tc: "#0f4c5c", a: ["hoops"], sp: "disfarce" }, 1);
    G("LL", "Valentim das Gruas", "Mãos de Ferro", "Épica", "Operador de gruas de Leixões", "Mexe contentores de quarenta toneladas como se fossem peças de Lego. Às vezes um contentor muda de número a meio do caminho.", [8, 7, 7, 5], "Leixões", { s: 0, h: "buzz", hc: "#3b2414", b: "stub", o: "#f4a300", m: "flat", t: "cap", tc: "#f4a300", sp: "cofre" });
    G("LL", "Faneca da Lancha", "Vinte Minutos", "Rara", "Piloto da lancha dos Lobos", "Leva a lancha da Póvoa a Leixões em vinte minutos e sem luzes. Diz que vai à pesca, mas nunca traz peixe.", [6, 6, 10, 4], "Póvoa de Varzim", { s: 1, h: "long", hc: "#d4a017", o: "#1d4ed8", m: "grin", a: ["shades"], sp: "fuga" });
    G("LL", "Bruto do Cais", "Bruto", "Rara", "Estivador de Leixões", "Carrega sacos de cem quilos e homens de oitenta. No cais toda a gente lhe chama Bruto e ninguém lhe pergunta o nome verdadeiro.", [3, 10, 5, 4], "Leixões", { s: 3, h: "bald", hc: "#141414", b: "full", o: "#2a2a2a", m: "flat", a: ["tat"], sp: "musculo" });
    G("LL", "Graça da Conserveira", "Lata Cheia", "Rara", "Encarregada da fábrica de conservas", "Nas latas de sardinha da fábrica dela às vezes não vai sardinha. Sabe exatamente quais, e quanto valem.", [8, 5, 4, 8], "Matosinhos", { s: 0, h: "curly", hc: "#7a4a2a", o: "#c8102e", m: "smirk", t: "wrap", tc: "#f4f6f9", sp: "disfarce" }, 1);
    G("LL", "Carvalhal das Redes", "Olho de Gaivota", "Comum", "Remendador de redes do molhe", "Remenda redes no molhe de Leça e repara em todos os barcos que entram. Conta os de fora, os da polícia e os que não deviam estar ali.", [7, 5, 4, 6], "Leça da Palmeira", { s: 2, h: "short", hc: "#cfcfcf", b: "must", o: "#5a7a2a", m: "soft", t: "beanie", tc: "#0f4c5c", sp: "vigia" });
    G("LL", "Tiago Mergulhador", "Pulmão de Aço", "Comum", "Mergulhador do porto de Leixões", "Mergulha no porto para «limpar os cascos» dos navios. Volta sempre à superfície com sacos estanques que não são lixo.", [6, 7, 6, 4], "Leixões", { s: 0, h: "crop", hc: "#141414", o: "#141414", m: "flat", sp: "cofre" });
    G("LL", "Esperança Varina", "Canastra", "Comum", "Peixeira da Póvoa", "Leva a canastra à cabeça da Póvoa a Matosinhos. Debaixo do peixe, as encomendas dos Lobos viajam sem ninguém olhar.", [5, 6, 6, 8], "Póvoa de Varzim", { s: 1, h: "bun", hc: "#141414", o: "#141414", m: "bigsmile", t: "wrap", tc: "#141414", a: ["hoops"], sp: "disfarce" }, 1);
    G("LL", "Moço Pescada", "Pernas de Gaivota", "Comum", "Ajudante de traineira", "Ajudante na traineira do Tubarão. Enjoa no mar, mas em terra corre mais depressa do que qualquer polícia de Vila do Conde.", [4, 6, 9, 5], "Vila do Conde", { s: 2, h: "curly", hc: "#141414", o: "#f4a300", m: "grin", t: "beanie", tc: "#c8102e", sp: "fuga" });
  }
  [
    [["Vítor Corvo", "Ezequiel Corvo"], "Pai e filho Corvo", 4, "Ezequiel: “No meu tempo bastava uma pena.” Vítor: “Ainda basta, pai.”"],
    [["Nando Desmancha", "Tó Chaimite"], "Desmanche e entrega", 3, "Tó: “A carrinha está cheia.” Nando: “Então desmonta a carrinha também.”"],
    [["Comendador Amável Pipa", "Dona Generosa Lagares"], "O vinho da casa", 4, "Generosa: “Este tem água a mais, Comendador.” Amável: “Então é para os turistas.”"],
    [["Mestre Teotónio do Rabelo", "Rolhas"], "Rio e escadas", 3, "Rolhas: “Já está no barco!” Teotónio: “Então sobe e não olhes para trás.”"],
    [["Arrais Belmiro Tubarão", "Ti Celeste da Lota"], "A lota é nossa", 4, "Celeste: “Cento e vinte, cento e trinta…” Tubarão: “Vendido. Aos Lobos.”"],
    [["Faneca da Lancha", "Valentim das Gruas"], "Do mar ao contentor", 3, "Valentim: “O contentor 14 é teu.” Faneca: “Às duas da manhã, como sempre.”"],
    [["Comendador Amável Pipa", "Arrais Belmiro Tubarão"], "Velhos rivais do Douro", -3, "Tubarão: “O rio é meu até à barra.” Amável: “E o vinho é meu até à última gota.”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ================= Invicta 15.3: Esmoriz ================= */
  /* Praia, dunas, a Barrinha e o acampamento. Dez pessoas, quatro negócios e uma caravana. */
  {
    const G = (nm, nk, r, role, bio, st, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "BR", r, role, bio, st, pl: "Esmoriz", br: "", lk });
      if (fem) FEM12.push(nm);
    };
    G("Rita da Padaria", "Pão Quente", "Rara", "Dona da Padaria Pa Rita", "Abre a padaria às 5 da manhã e às 6 já sabe tudo o que se passou em Esmoriz durante a noite. O pão dela é tão bom que há quem venha de Espinho de pijama.", [7, 5, 5, 9], { s: 0, h: "pony", hc: "#7a4a2a", o: "#f4f6f9", m: "bigsmile", t: "wrap", tc: "#c98b3a", sp: "vigia" }, 1);
    G("Zé dos Cachorros", "Molho Secreto", "Comum", "Dono da rulote dos cachorros", "Serve cachorros até às 4 da manhã à saída das festas. O molho é segredo de família e o troco raramente bate certo.", [6, 6, 5, 8], { s: 1, h: "short", hc: "#2a1a0e", b: "stub", o: "#e63946", m: "grin", t: "cap", tc: "#e63946", sp: "disfarce" });
    G("Fernanda das Tripas", "Doce de Ovos", "Comum", "Faz tripas doces na rulote da praia", "Enrola tripas com doce de ovos ou chocolate na rulote da praia. No verão a fila chega ao paredão, e é na fila que se ouvem os melhores boatos.", [6, 4, 5, 9], { s: 1, h: "curly", hc: "#3a2a20", o: "#f4a261", m: "bigsmile", a: ["hoops"], sp: "disfarce" }, 1);
    G("Américo do Parque", "O Gerente", "Rara", "Gerente do Acampamento de Esmoriz", "Gere o parque de campismo há trinta anos. Sabe quem chegou, quem saiu sem pagar e em que caravana se joga às cartas a dinheiro.", [8, 5, 5, 8], { s: 0, h: "bald", hc: "#9a9a9a", b: "must", o: "#2a9d8f", m: "smile", a: ["glasses"], sp: "cerebro" });
    G("Joost da Caravana", "O Holandês", "Rara", "Campista holandês de todos os verões", "Vem da Holanda todos os anos na mesma caravana desde 1998. Fala português com sotaque de Esmoriz e conhece as estradas secundárias melhor do que o GPS.", [7, 4, 8, 6], { s: 0, h: "fluffy", hc: "#e8d18a", b: "full", o: "#f4a300", m: "grin", sp: "fuga" });
    G("Diogo da Barrinha", "Salva-Vidas", "Rara", "Nadador-salvador da praia de Esmoriz", "Vigia a praia do alto da cadeira e a Barrinha com os binóculos. Já tirou da água três turistas, dois cães e uma mala que ninguém reclamou.", [6, 9, 6, 6], { s: 1, h: "slickfade", hc: "#141414", o: "#e63946", m: "smirk", a: ["shades"], sp: "musculo" });
    G("Ti Joaquim das Enguias", "Enguias", "Comum", "Pescador de enguias da Barrinha", "Pesca enguias na lagoa da Barrinha antes de o sol nascer. Conhece todos os canais escondidos entre os juncos, e quem lá passa de barco à noite.", [7, 6, 6, 5], { s: 2, h: "short", hc: "#cfcfcf", b: "full", o: "#5a7a2a", m: "soft", t: "beanie", tc: "#0f4c5c", sp: "vigia" });
    G("Avó Glória do Pão de Ló", "Pão de Ló", "Épica", "Doceira do pão de ló de Ovar", "Faz o pão de ló mais húmido da costa. Nas caixas de papel pardo já viajou muita coisa que não era bolo, e ninguém se atreve a abrir uma caixa da avó Glória.", [9, 3, 4, 10], { s: 0, h: "bun", hc: "#e6e6e6", o: "#7b1e3b", m: "soft", a: ["pearl", "glasses"], sp: "disfarce" }, 1);
    G("Inês do Surf", "Onda Grande", "Comum", "Surfista e professora de surf", "Dá aulas de surf aos campistas e conhece cada corrente da praia. Quando o mar está mau, é ela quem sabe por onde se sai sem ninguém ver.", [5, 7, 8, 6], { s: 0, h: "long", hc: "#d4a017", o: "#1d4ed8", m: "grin", sp: "fuga" }, 1);
    G("Licínio da Estação", "O Revisor", "Comum", "Revisor do comboio de Esmoriz", "Pica os bilhetes na Linha do Norte entre Espinho e Ovar há vinte anos. Sabe quem viaja sem bilhete e quem viaja com malas pesadas demais.", [7, 5, 7, 6], { s: 2, h: "short", hc: "#2a1a0e", b: "must", o: "#1f3a5f", m: "flat", t: "kepi", tc: "#1f3a5f", sp: "vigia" });
  }
  [
    ["Padaria Pa Rita", "Pão quente às 5 da manhã.", "Comum", "Esmoriz", "🥖", "#c98b3a", 236, 1470, 3200, 150, [6, 6, 5, 7], "A padaria da Rita abre às 5 da manhã: pão quente, bolos de arroz e o pão de ló da avó Glória. Quem entra cedo sai a saber tudo o que se passou em Esmoriz."],
    ["Rulote dos Cachorros", "Cachorros até às 4 da manhã.", "Comum", "Esmoriz", "🌭", "#e63946", 214, 1500, 2600, 130, [6, 7, 5, 6], "Cachorros no pão torrado, com molho secreto e queijo a escorrer, até às 4 da manhã. À saída das festas, a fila dá a volta ao quarteirão."],
    ["Rulote das Tripas", "Tripas doces na areia.", "Comum", "Esmoriz", "🥞", "#f4a261", 156, 1436, 2400, 120, [7, 5, 6, 6], "Tripas doces enroladas na hora, com doce de ovos ou chocolate, mesmo em cima da areia. No verão é a rulote com mais fila da praia de Esmoriz."],
    ["Acampamento de Esmoriz", "Tendas, caravanas e pinhal.", "Rara", "Esmoriz", "⛺", "#2a9d8f", 178, 1532, 8500, 360, [6, 8, 8, 7], "O parque de campismo entre o pinhal e as dunas, cheio de tendas e caravanas de toda a Europa. Ninguém repara em quem entra e sai de uma caravana a meio da noite."],
  ].forEach((x, k) => {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: x[0], nk: x[1], f: "brand", kind: "brand", r: x[2], role: "Negócio · " + x[3], bio: x[11], st: x[10], pl: x[3], br: x[4] + " " + x[1], lk: { em: x[4], col: x[5] }, bz: { bi: 70 + k, x: x[6], y: x[7], price: x[8], inc: x[9] } });
  });
  Object.assign(REVT, { "🥖": "Pão, bolos e pão de ló", "🌭": "Cachorros e bifanas de madrugada", "🥞": "Tripas doces na praia", "⛺": "Tendas, caravanas e bungalows" });
  {
    const i = D.length;
    D.push({ i, no: String(i + 1).padStart(2, "0"), nm: "Caravana do Joost", nk: "Casa com Rodas", f: "car", kind: "car", r: "Rara", role: "Caravana", bio: "Uma caravana holandesa de 1998, branca e laranja, com cortinas aos quadrados. Anda devagar, mas cabe lá a equipa inteira e ninguém manda parar uma caravana de turistas.", st: [3, 8, 9, 9], br: "🚐 Caravana", lk: { body: "caravan", col: "#f4a300" } });
  }
  POI.push(["🏖️", "Praia de Esmoriz", 157, 1494]);
  [
    [["Rita da Padaria", "Avó Glória do Pão de Ló"], "A padaria de Esmoriz", 3, "Glória: “Rita, o pão de ló está pronto.” Rita: “Então vai na caixa de baixo. A de cima é para a encomenda.”"],
    [["Zé dos Cachorros", "Fernanda das Tripas"], "As rulotes de Esmoriz", 3, "Fernanda: “Doce ou salgado?” Zé: “Primeiro o cachorro, depois a tripa. É a lei da praia.”"],
    [["Américo do Parque", "Joost da Caravana"], "O acampamento", 3, "Joost: “O lugar de sempre, Américo?” Américo: “O de sempre. E as perguntas de sempre: nenhuma.”"],
    [["Diogo da Barrinha", "Inês do Surf"], "A praia de Esmoriz", 3, "Inês: “O mar está a puxar para sul.” Diogo: “Então hoje ninguém entra. Nem os de fora.”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ---------- Invicta 15.0: estatísticas de acordo com a raridade e o trabalho ----------
     Cada carta fica com um total que depende só da raridade (±1 para não serem todas iguais)
     e, nas pessoas, a forma dos números puxa para o que o trabalho pede. */
  {
    const TOT = { Comum: 23, Rara: 26, Épica: 29, Lendária: 32, Mítica: 38, Secreta: 31 },
      HOLO = 35,
      /* Astúcia, Músculo, Condução, Lábia */
      PRF = [
        [/hacker|cibercrime|engenh|advogad|juiz|médic|medicina|professor|planea|cofre|ourives|crupi|croupier|perit|inspetor|alfarrabista|restaurador|projecionista|controlador|colecionador|guia do mosteiro|senhori|banqueir|herdeir|livros|chaves|arrombador|explosiv|vê tudo|dona das caves/, [4, 1, 1, 2]],
        [/taxista|motorista|estafeta|carteiro|barqueir|barco|piloto|maquinista|camionista|motociclista|batedor de mota|karting|ralis|tuk-tuk|trânsito|costeiro/, [1, 2, 4, 1]],
        [/segurança|porteiro|músculo|bombeiro|mudanças|pescador|xávega|estivador|nadador|salvador|vólei|voleibol|treinador|talhante|intervenção|prisional|tratorista|sargento|coronel|super-her|duplo|trampolim|futebol|dragoeiro|corredor|escava|lavadeira|armaduras/, [1, 4, 2, 1]],
        [/peixeir|vendedor|feirante|cant[ao]|fadista|rapper|florista|barbeiro|empregad|tuno|tuna|dux|praxe|imobili|cartomante|rancho|dançarin|ator|atriz|estrela|influencer|dj |karaoke|cabaré|artista|carteirista|disfarce|distração|guia turístic|gerente|revendedor|arrumador|engraxador|gestora|bobo|músic|carnaval|janeiras/, [2, 1, 1, 4]],
      ],
      hs = (s) => {
        let h = 7;
        for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        return h;
      },
      fit = (w, T) => {
        const s = w.reduce((a, b) => a + b, 0) || 1,
          raw = w.map((x) => (x / s) * T),
          v = raw.map((x) => Math.max(1, Math.min(10, Math.floor(x))));
        let left = T - v.reduce((a, b) => a + b, 0);
        const ord = [0, 1, 2, 3].sort((a, b) => raw[b] - Math.floor(raw[b]) - (raw[a] - Math.floor(raw[a])) || raw[b] - raw[a]);
        for (let g = 0; left > 0 && g < 40; g++) {
          const k = ord[g % 4];
          if (v[k] < 10) (v[k]++, left--);
        }
        for (let g = 0; left < 0 && g < 40; g++) {
          const k = [0, 1, 2, 3].sort((a, b) => v[b] - v[a])[0];
          if (v[k] > 1) (v[k]--, left++);
        }
        return v;
      };
    D.forEach((c) => {
      const T = (c.holo ? HOLO : TOT[c.r] || 26) + ((hs(c.nm) % 3) - 1);
      let w = c.st.map((x) => Math.max(1, x));
      if (!c.kind) {
        const p = (PRF.find(([re]) => re.test(c.role.toLowerCase())) || [])[1];
        if (p) {
          const so = w.reduce((a, b) => a + b, 0);
          w = w.map((x, k) => 0.6 * (x / so) + 0.4 * (p[k] / 8));
        }
      }
      c.st = fit(w, T);
    });
  }
  /* ================= Invicta 15.5: os Alfacinhas passam a ser dez ================= */
  {
    const X = (nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "lx", r, role, bio, st, pl, br: "🚋 Os Alfacinhas", lk });
      if (fem) FEM12.push(nm);
    };
    X("Zé Tuk-Tuk", "Sete Colinas", "Comum", "Motorista de tuk-tuk de Alfama", "Trouxe o tuk-tuk de Lisboa no comboio. Faz visitas guiadas à Ribeira e, entre duas fotografias, leva encomendas da quadrilha.", [5, 5, 9, 4], "Ribeira", { s: 1, h: "short", hc: "#2a1a10", o: "#2b9348", m: "grin", t: "cap", tc: "#2b9348", sp: "fuga" });
    X("Dona Amélia dos Pastéis", "Massa Folhada", "Rara", "Pasteleira de Belém", "Abriu uma pastelaria na Baixa com pastéis «iguais aos de Belém». Nas caixas de seis às vezes vão sete coisas, e só seis são pastéis.", [8, 4, 5, 9], "Baixa", { s: 0, h: "bun", hc: "#bdbdbd", o: "#f4f1ea", m: "smile", a: ["pearl"], sp: "disfarce" }, 1);
    X("Marquês de Cascais", "O Banqueiro", "Épica", "Banqueiro da quadrilha de Lisboa", "Lava o dinheiro do Alfacinha em iates de Cascais e em jantares na Boavista. Nunca perdeu uma conta, nem a paciência.", [9, 5, 6, 9], "Boavista", { s: 0, h: "slick", hc: "#d9d9d9", o: "#1c2541", suit: 1, m: "smirk", a: ["chain"], sp: "cerebro" });
    X("Sara do Fado Vadio", "Voz de Alfama", "Rara", "Fadista de Alfama", "Canta fado numa tasca da Ribeira e, entre dois versos, passa recados da quadrilha a quem souber ouvir.", [7, 4, 6, 9], "Ribeira", { s: 1, h: "long", hc: "#141414", o: "#141414", m: "soft", a: ["hoops"], sp: "disfarce" }, 1);
    X("Tony da Mouraria", "Calçada", "Rara", "Músculo da quadrilha de Lisboa", "Aprendeu a levantar pedras de calçada na Mouraria. No Porto levanta portas de garagem, com o dono lá dentro.", [4, 10, 6, 6], "Campanhã", { s: 2, h: "buzz", hc: "#141414", o: "#3d3d3d", m: "flat", b: "full", sp: "musculo" });
    X("Carla Ginjinha", "Com Elas", "Comum", "Dona da tasca de ginjinha", "Abriu uma tasca de ginjinha ao pé dos Aliados. Quem pede o copo «com elas» fica a saber as novidades do Alfacinha.", [7, 4, 4, 8], "Baixa", { s: 1, h: "pony", hc: "#5a3b22", o: "#8e1b3a", m: "smile", sp: "vigia" }, 1);
    X("Pixel do Técnico", "Wi-Fi", "Comum", "Hacker da quadrilha de Lisboa", "Diz que veio fazer Erasmus no Porto. Na verdade entra nas câmaras da cidade a partir de uma esplanada da Boavista.", [8, 3, 5, 7], "Boavista", { s: 0, h: "curly", hc: "#3a2a20", o: "#4361ee", m: "smirk", a: ["glasses"], sp: "hacker" });
    [
      [["Duarte Pimenta", "Marquês de Cascais"], "Dinheiro de Lisboa", 4, "Marquês: “O Porto não tem iates.” Duarte: “Ainda.”"],
      [["Inês Sá", "Zé Tuk-Tuk"], "Elétrico e tuk-tuk", 3, "Zé: “Subo a Rua das Flores sem travões.” Inês: “Eu subo de marcha-atrás.”"],
      [["Sara do Fado Vadio", "Carla Ginjinha"], "Fado e ginjinha", 3, "Carla: “Mais um copo?” Sara: “Só depois do recado.”"],
    ].forEach(([ns, t, v, l]) => {
      const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
      if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
    });
    /* retratos desenhados à mão para algumas cartas (ficheiros em img/) */
    Object.entries({
      "Comendador Amável Pipa": "cp-amavel",
      "Mestre Teotónio do Rabelo": "cp-teotonio",
      "Bruto do Cais": "ll-bruto",
      Pipas: "r-pipas",
      "Vítor Corvo": "r-vitor",
      "Sandra Navalha": "r-sandra",
      "Coronel Brito": "l-brito",
      "Brás Cardoso": "l-bras",
      "Sargento Cardoso": "l-cardoso",
      "Vítor Teles": "l-teles",
      "Hugo Byte": "l-byte",
    }).forEach(([n, f]) => {
      const c = D.find((x) => x.nm === n && !x.kind);
      /* 16.13: quando o original já foi refeito no estilo novo (img/c<N>.webp), fica o novo */
      if (c && !rtList().includes(c.i)) c.lk.img = "img/" + f + ".webp";
    });
    /* 16.9.1: retratos novos, um ficheiro por carta (static/img/c<N>.webp, lista feita pelo build) */
    rtList().forEach((i) => {
      if (D[i] && !D[i].lk.img) D[i].lk.img = "img/c" + i + ".webp";
    });
  }
  /* ================= Invicta 15.4: gangues no seu próprio grupo e números certos ================= */
  {
    const keep = {};
    ["obj", "cid", "esp"].forEach((k) => {
      keep[k] = FGRP[k];
      delete FGRP[k];
    });
    FGRP.pes.f = FGRP.pes.f.filter((f) => !["R", "CP", "LL", "lx"].includes(f));
    FGRP.gq = { n: "🗡️ Gangues", f: ["R", "CP", "LL", "lx"] };
    Object.assign(FGRP, keep);
    const nb = D.filter((c) => c.kind === "brand").length;
    F.brand.d = `Os ${nb} negócios da Invicta, do Porto a Esmoriz. Com a carta, podes comprar o negócio no mapa e recolher o rendimento. O primeiro negócio que te sair fica teu sem pagar.`;
  }
  /* ================= Invicta 16.8: o Exército passa a ter dez cartas ================= */
  /* Acrescentadas sempre no fim, para os números das cartas que já estão guardadas não mudarem. */
  {
    const X = (nm, nk, r, role, bio, st, pl, lk, fem) => {
      const i = D.length;
      D.push({ i, no: String(i + 1).padStart(2, "0"), nm, nk, f: "L", r, role, bio, st, pl, br: "🪖 Exército", lk: Object.assign({ o: "#4b5320", m: "flat", t: "beret", tc: "#3f4a1e", pol: "army" }, lk) });
      if (fem) FEM12.push(nm);
    };
    X("Cabo Rebelo", "O Rádio", "Comum", "Cabo de transmissões do Exército", "Ouve todas as frequências da Invicta a partir da Serra do Pilar. Já apanhou o Bruno a encomendar francesinhas pelo rádio da polícia.", [8, 4, 5, 6], "Gaia", { s: 1, h: "buzz", hc: "#3b2414", a: ["glasses"] });
    X("Soldado Pinto", "O Recruta", "Comum", "Soldado recruta", "Chegou ao quartel na semana passada e já faz a cama em trinta segundos. Ainda não sabe onde fica a Ribeira.", [4, 8, 6, 5], "Gaia", { s: 2, h: "buzz", hc: "#141414", m: "grin" });
    X("Sargento Beatriz Lobo", "A Instrutora", "Rara", "Sargento instrutora da parada", "Põe os recrutas a correr à volta do mosteiro da Serra do Pilar às seis da manhã. Diz que a Família Venera não aguentava uma semana.", [6, 9, 6, 5], "Gaia", { s: 0, h: "bun", hc: "#5a3b22", a: ["badge"] }, 1);
    X("Cabo Fonseca", "O Mecânico", "Rara", "Mecânico das viaturas militares", "Mantém o blindado a trabalhar com peças de um Toióta. Reconhece cada carrinha da Invicta só pelo barulho do motor.", [8, 7, 8, 3], "Campanhã", { s: 1, h: "short", hc: "#3b2414", b: "stub", m: "smirk", t: "cap" });
    X("Tenente Gonçalo Leal", "Comandos", "Épica", "Tenente dos Comandos", "Desceu do helicóptero para o telhado da Alfândega sem desarrumar a boina. Quando ele chega, os golpes acabam.", [7, 10, 7, 5], "Ribeira", { s: 2, h: "buzz", hc: "#141414", o: "#3d4a24", tc: "#7a1c1c", a: ["shades"] });
    X("Capitã Joana Vilar", "A Engenheira", "Épica", "Capitã de engenharia militar", "Montou uma ponte flutuante no Douro em duas horas, só para treinar. Sabe onde fica cada cofre da Baixa por causa das plantas dos edifícios.", [10, 6, 6, 7], "Gaia", { s: 0, h: "pony", hc: "#141414", m: "smile", a: ["glasses"] }, 1);
    X("General Sá Pinheiro", "O General", "Lendária", "General do Exército no Norte", "Do gabinete na Serra do Pilar vê o Porto inteiro. Diz que as seis estrelas são um exercício. Para ele.", [10, 7, 6, 9], "Gaia", { s: 1, h: "slick", hc: "#d9d9d9", b: "must", o: "#3d4a24", t: "capt", tc: "#3d4a24", a: ["badge"] });
  }
  /* ================= Invicta 16.10: a PJI ganha o Max e uma frota descaracterizada ================= */
  /* Acrescentadas no fim, para os números das cartas guardadas não mudarem. Os carros da PJI são pretos e sem marcas. */
  {
    const no = (i) => String(i + 1).padStart(2, "0");
    let i = D.length;
    D.push({ i, no: no(i), nm: "Max", nk: "O Cão da Judiciária", f: "dog", kind: "dog", r: "Épica", role: "Pastor alemão · cão da PJI", bio: "Vive no canil da garagem da Judiciária e já farejou três cofres da Família. Dizem que, se alguém o apanhar, muda de lado por um bom osso.", st: [9, 7, 6, 8], br: "🕵️ PJI", lk: { fur: "#c27a38", fur2: "#1d1712", mask: 1, ear: "up", sn: 1.25, sz: 1.08, eye: "#5a3410", col: "#15171c", bg: ["#cfd8ea", "#1b2238"] } });
    [
      ["Vôlvo XC Noventa da PJI", "XC", "Rara", "Jipe das buscas da Judiciária", "Preto, vidros fumados e sete lugares, para levar a equipa toda às buscas das seis da manhã.", [6, 8, 7, 5], "suv"],
      ["BMV Série 5 Descaracterizado", "Série 5", "Épica", "Carro de perseguição da PJI", "Parece o carro de um gestor da Boavista. Até acender as luzes azuis escondidas na grelha.", [8, 6, 9, 6], "sedan"],
      ["Range Rôver Sombra", "Sombra", "Lendária", "Carro da inspetora-chefe", "Só sai da garagem quando o caso é grande. Se o vês parado à porta de um banco, a Família foi descoberta.", [8, 8, 9, 8], "suv"],
      ["Vôlvo Carrinha de Vigilância", "Vigia", "Rara", "Carrinha de escutas da PJI", "Por fora, um carro de família com cadeirinha de bebé. Por dentro, antenas, ecrãs e dois agentes a ouvir tudo.", [6, 6, 5, 9], "suv"],
    ].forEach((x) => {
      i = D.length;
      D.push({ i, no: no(i), nm: x[0], nk: x[1], f: "car", kind: "car", r: x[2], role: x[3], bio: x[4], st: x[5], br: "🕵️ PJI", lk: { body: x[6], col: "#15171c", law: 1, liv: "pji" } });
    });
  }
  /* ================= Invicta 16.11: os cães das forças (GNI, PSI e Exército) ================= */
  {
    const no = (i) => String(i + 1).padStart(2, "0");
    [
      ["Trovão", "O Cão da GNI", "Pastor belga · cão da GNI", "Faz a ronda do posto de Valongo e já encontrou droga escondida num pneu suplente. Só obedece ao cabo Almeida.", [8, 7, 7, 8], { fur: "#c98b47", fur2: "#2a1d12", mask: 1, ear: "up", sn: 1.2, sz: 1.02, eye: "#5a3410", col: "#2f4a2c", bg: ["#d9e8cf", "#1f3320"] }],
      ["Luna", "A Cadela da PSI", "Pastora alemã · cão da PSI", "Patrulha a Baixa com o Corpo de Intervenção. Nos jogos do Dragão, ninguém lhe passa à frente.", [7, 8, 7, 8], { fur: "#b9773a", fur2: "#16120e", mask: 1, ear: "up", sn: 1.22, sz: 1.0, eye: "#5a3410", col: "#1b2a4a", bg: ["#d5ddef", "#16213d"] }],
      ["Bóris", "O Cão do Quartel", "Pastor alemão · cão do Exército", "Saltou de um helicóptero no exercício da Serra do Pilar e aterrou primeiro do que o tenente.", [8, 8, 6, 8], { fur: "#a8743f", fur2: "#1d1712", mask: 1, ear: "up", sn: 1.25, sz: 1.1, eye: "#5a3410", col: "#4b5320", bg: ["#e1e3c8", "#2c3018"] }],
    ].forEach((x) => {
      const i = D.length;
      D.push({ i, no: no(i), nm: x[0], nk: x[1], f: "dog", kind: "dog", r: "Épica", role: x[2], bio: x[3], st: x[4], br: x[0] === "Trovão" ? "🟢 GNI" : x[0] === "Luna" ? "🔵 PSI" : "🎖️ Exército", lk: x[5] });
    });
  }
  /* ================= os retratos ligam-se no fim, depois de existirem todas as cartas ================= */
  /* (as do Exército, o Max e os cães das forças são criados depois do primeiro passo de 16.9.1) */
  {
    rtList().forEach((i) => {
      if (D[i] && !D[i].lk.img) D[i].lk.img = "img/c" + i + ".webp";
    });
  }
