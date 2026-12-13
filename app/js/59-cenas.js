  /* ================= Invicta 16.10–16.11: cenários desenhados (imagem com zonas tocáveis, e tu a andar lá dentro) ================= */
  /* Um cenário é uma imagem (static/img/sc-*.webp) com zonas em percentagem: tudo se ajusta ao tamanho do ecrã.
     Andas por uma rede de pontos (nós ligados por corredores) para não atravessares paredes. As cartas que já
     descobriste ficam no seu lugar e algumas andam pela base. Para juntar um sítio novo, basta acrescentar uma
     entrada em scDefs(). Só funções e var sem valor aqui. */
  var SCFAST; /* 1 = sem animação (testes); também quando o telemóvel pede menos movimento */
  function scDefs() {
    if (scDefs.c) return scDefs.c;
    const NP = [
        ["pji", "🏢 Secção"],
        ["pji-gar", "🚗 Garagem"],
      ],
      NG = [
        ["gni", "🏢 Posto"],
        ["gni-gar", "🚗 Garagem"],
      ],
      NS = [
        ["psi", "🏢 Esquadra"],
        ["psi-gar", "🚗 Garagem"],
      ],
      NA = [
        ["army", "🏢 Quartel"],
        ["army-gar", "🚁 Frota"],
      ],
      NF = [
        ["fam", "🐯 Piso 1"],
        ["fam-1", "🔒 Piso −1"],
        ["classic", "🗺️ Base antiga"],
      ];
    return (scDefs.c = {
      pji: {
        img: "img/sc-pji.webp",
        w: 1199,
        h: 1312,
        ti: "Secção da PJI",
        su: "Polícia Judiciária da Invicta · Bolhão",
        fq: "pji",
        boss: "Lúcia Paiva",
        nav: NP,
        start: "ent",
        from: { "pji-gar": "gar" },
        nodes: { ent: [50, 82], h1: [50, 72], h2: [50, 57], h3: [50, 45], h4: [50, 33], bd: [49, 24], tl: [22, 33], tr: [79, 33], gab: [17, 29], int: [84, 30], ll: [36, 64], lr: [64, 64], lab: [18, 80], arq: [82, 80], gar: [91, 40] },
        edges: "ent-h1 h1-h2 h2-h3 h3-h4 h4-bd h4-tl h4-tr tl-gab tr-int tr-gar h1-ll h1-lr h2-ll h2-lr ll-lab lr-arq",
        hot: [
          { id: "quadro", x: 34, y: 4, w: 34, h: 12, e: "📌", l: "Quadro", al: "r", n: "Quadro da investigação", t: "Fotografias, mapas e fios vermelhos. Cada golpe da Família acaba aqui, preso com um pionés.", fn: "suspeitos", at: "bd" },
          { id: "gab", x: 3, y: 13, w: 28, h: 21, e: "⚖️", l: "Gabinete", al: "b", n: "Gabinete da inspetora-chefe", t: "A secretária de onde se decide quando há rusga.", fn: "chefe", at: "gab" },
          { id: "int", x: 71, y: 14, w: 26, h: 21, e: "💡", l: "Interrogatório", n: "Sala de interrogatório", t: "Uma mesa, duas cadeiras, um espelho que não é espelho e uma câmara sempre a gravar.", at: "int" },
          { id: "lab", x: 3, y: 61, w: 28, h: 24, e: "🔬", al: "b", n: "Laboratório", t: "Impressões digitais, ADN e análises. Uma bifana esquecida num cofre já deu uma pista.", at: "lab" },
          { id: "arq", x: 69, y: 61, w: 28, h: 24, e: "🗄️", n: "Arquivo", t: "Caixas de processos desde os anos noventa. Há uma prateleira só para a Família Venera.", fn: "arquivo", at: "arq" },
          { id: "prova", x: 45, y: 59, w: 10, h: 14, e: "🔒", l: "Provas", n: "Vitrine das provas", t: "A pistola do último caso, à espera do tribunal. Ninguém lhe toca.", at: "h2" },
          { id: "gar", x: 93, y: 34, w: 6.5, h: 11, e: "🚗", l: "Garagem", al: "r", n: "Porta da garagem", go: "pji-gar", at: "gar" },
          { id: "rua", x: 38, y: 83, w: 24, h: 13, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair", at: "ent" },
        ],
        /* pessoas desenhadas: [x, y (por cima da cabeça), carta que lá fica] */
        ppl: [
          [16, 21, "Lúcia Paiva"],
          [48.5, 13.5, "Brás Cardoso"],
          [31.5, 36.5, "Vítor Teles"],
          [68.5, 36.5, "Hugo Byte"],
          [31.5, 50, "Helena Barros"],
          [17.5, 72, "Raul Seabra"],
          [68.5, 50, null],
          [43.5, 66.5, null],
        ],
      },
      "pji-gar": {
        img: "img/sc-pji-gar.webp",
        w: 1199,
        h: 1312,
        ti: "Garagem da PJI",
        su: "Os carros descaracterizados e o canil do Max",
        fq: "pji",
        nav: NP,
        start: "ent",
        from: { pji: "ent" },
        nodes: { ent: [50, 20], c1: [50, 35], c2: [50, 50], c3: [50, 64], ex: [50, 82], aL: [44, 28], aR: [56, 28], aL2: [44, 45], aR2: [56, 45], kn: [70, 58], vig: [26, 64], ofi: [74, 64] },
        edges: "ent-c1 c1-c2 c2-c3 c3-ex c1-aL c1-aR c2-aL2 c2-aR2 c2-kn c3-vig c3-ofi",
        hot: [
          { id: "ent", x: 40, y: 4, w: 20, h: 13, e: "🏢", l: "Secção", n: "Entrada da secção", go: "pji", at: "ent" },
          { id: "vig", x: 3, y: 66, w: 25, h: 18, e: "🖥️", l: "Vigilância", n: "Sala de vigilância", t: "Câmaras da cidade e o mapa das matrículas suspeitas. Os carros da Família estão lá todos.", fn: "suspeitos", at: "vig" },
          { id: "ofi", x: 68, y: 66, w: 29, h: 18, e: "🔧", n: "Oficina", t: "Aqui se escondem as luzes azuis atrás das grelhas e se trocam as matrículas.", at: "ofi" },
          { id: "mala", x: 44, y: 67, w: 12, h: 10, e: "🧰", l: "Equipamento", n: "Mala do equipamento", t: "Coletes, rádios e o aríete das rusgas das seis da manhã.", at: "c3" },
          { id: "agente", x: 46, y: 50, w: 8, h: 13, e: "👮", l: "Agente", n: "Agente de serviço", t: "Anda de um lado para o outro a ver se ninguém mexeu nos carros.", at: "c2" },
          { id: "rua", x: 37, y: 84, w: 26, h: 12, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair", at: "ex" },
        ],
        /* lugares com carro desenhado: [x, y, largura, altura, carta] */
        cars: [
          [8, 20, 15, 14, "Vôlvo XC Noventa da PJI"],
          [26, 20, 14, 14, "Seat Leão Descaracterizado"],
          [60, 20, 14, 14, "BMV Série 5 Descaracterizado"],
          [76, 20, 16, 14, "Range Rôver Sombra"],
          [8, 37, 15, 18, "Vôlvo Carrinha de Vigilância"],
        ],
        free: [
          [27, 37, 13, 13],
          [60, 37, 12, 13],
          [27, 53, 13, 11],
          [60, 53, 12, 11],
        ],
        /* canil: [x, y, largura, altura, x e y da bolha, carta] */
        dog: [74, 37, 22, 18, 85, 41, "Max"],
      },
      gni: {
        img: "img/sc-gni.webp",
        w: 1199,
        h: 1312,
        ti: "Posto da GNI",
        su: "Guarda Nacional da Invicta · Valongo",
        fq: "gni",
        boss: "Gaspar Leite",
        nav: NG,
        start: "ent",
        from: { "gni-gar": "fro" },
        nodes: { ent: [50, 85], c2: [50, 74], c3: [50, 59], c4: [50, 46], c5: [50, 34], mon: [50, 29], tl: [22, 35], tr: [79, 35], ml: [12, 49], mr: [88, 49], cmd: [18, 30], arm: [82, 29], bl: [37, 63], br: [63, 63], arz: [18, 75], fro: [30, 80], cipa: [84, 74], rec: [62, 74], arq: [76, 82] },
        edges: "ent-c2 c2-c3 c3-c4 c4-c5 c5-mon c5-tl c5-tr tl-ml tr-mr tl-cmd tr-arm c3-bl c3-br bl-arz c2-fro c2-rec rec-arq br-cipa c2-bl c2-br",
        hot: [
          { id: "cmd", x: 3, y: 9, w: 30, h: 24, e: "⭐", l: "Comandante", al: "b", n: "Gabinete do comandante", t: "A secretária do comandante do posto, com as taças do tiro e a bandeira por trás.", fn: "chefe", at: "cmd" },
          { id: "mon", x: 36, y: 10, w: 28, h: 14, e: "📹", l: "Câmaras", al: "r", n: "Centro de videovigilância", t: "As câmaras da A4 e da Circunvalação. Se a carrinha da Família passar, aparece aqui.", fn: "suspeitos", at: "mon" },
          { id: "arm", x: 67, y: 9, w: 30, h: 24, e: "🔫", l: "Armaria", al: "b", n: "Armaria", t: "Espingardas, coletes e capacetes, tudo com cadeado e registo.", at: "arm" },
          { id: "mapa", x: 5, y: 36, w: 15, h: 11, e: "🗺️", l: "Mapa", n: "Mapa do distrito", t: "Os alfinetes vermelhos são as operações STOP desta semana.", at: "ml" },
          { id: "quadro", x: 80, y: 36, w: 15, h: 8, e: "📌", l: "Procurados", al: "r", n: "Quadro dos procurados", t: "Fotografias de quem a GNI anda a procurar.", fn: "suspeitos", at: "mr" },
          { id: "rec", x: 53, y: 61, w: 18, h: 9, e: "🛎️", l: "Balcão", n: "Balcão de atendimento", t: "Queixas, perdidos e achados e um senhor que vem todos os dias falar do vizinho.", at: "rec" },
          { id: "arz", x: 3, y: 59, w: 28, h: 13, e: "📦", l: "Armazém", n: "Armazém", t: "Cones, coletes refletores e caixas de multas por preencher.", at: "arz" },
          { id: "cipa", x: 72, y: 59, w: 25, h: 13, e: "🌿", l: "CIPA", al: "r", n: "CIPA · proteção da natureza e canil", t: "A secção que vigia os rios e as serras, e a casa do Trovão.", fn: "cao", at: "cipa" },
          { id: "arq", x: 70, y: 75, w: 27, h: 18, e: "🗄️", n: "Arquivo", t: "Processos, autos e multas. Uma gaveta inteira só de multas da Família.", fn: "arquivo", at: "arq" },
          { id: "fro", x: 3, y: 74, w: 26, h: 22, e: "🚓", l: "Frota", n: "Portão da frota", go: "gni-gar", at: "fro" },
          { id: "rua", x: 40, y: 81, w: 20, h: 16, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair", at: "ent" },
        ],
        ppl: [
          [18, 19.5, "Gaspar Leite"],
          [49.5, 19.5, "Joaquim Rebelo"],
          [31, 37, "Nuno Almeida"],
          [69.5, 37, "Amélia Brás"],
          [31, 49.5, "Filipa Araújo"],
          [69, 49.5, "Vera Neves"],
          [62, 58, "Hélio Cunha"],
        ],
        /* cartas que andam pela base */
        walk: ["Tiago Fontes"],
        /* um cão dentro da base: [x, y da bolha, carta] */
        dogIn: [83, 62, "Trovão"],
      },
      "gni-gar": {
        img: "img/sc-gni-gar.webp",
        w: 1199,
        h: 1312,
        ti: "Garagem da GNI",
        su: "Patrulhas, motas de trânsito e a lancha do controlo costeiro",
        fq: "gni",
        nav: NG,
        start: "ent",
        from: { gni: "ent" },
        nodes: { ent: [50, 23], c1: [50, 37], c2: [50, 52], c3: [50, 66], dock: [50, 80], aL: [42, 30], aR: [57, 30], aL2: [42, 48], aR2: [57, 48], kn: [36, 66], ofi: [63, 66], boat: [40, 88] },
        edges: "ent-c1 c1-c2 c2-c3 c3-dock c1-aL c1-aR c2-aL2 c2-aR2 c3-kn c3-ofi dock-boat",
        hot: [
          { id: "ent", x: 39, y: 9, w: 22, h: 12, e: "🏢", l: "Posto", n: "Entrada do posto", go: "gni", at: "ent" },
          { id: "ofi", x: 64, y: 60, w: 32, h: 14, e: "🔧", n: "Oficina", t: "Pneus, óleo e o rádio do Hélio, que nunca está desligado.", at: "ofi" },
          { id: "cais", x: 40, y: 74, w: 20, h: 22, e: "⚓", l: "Cais", n: "Cais do controlo costeiro", t: "Daqui sai a lancha atrás de quem tenta descarregar no rio.", at: "dock" },
        ],
        cars: [
          [9, 23, 16, 15, "Nissã Patrulha da GNI"],
          [9, 40, 16, 17, "Toióta Terra-Cruzador"],
          [58, 23, 15, 15, "Mota BMV de Trânsito"],
          [4, 78, 32, 16, "Lancha Costeira da GNI"],
        ],
        /* viaturas desenhadas sem carta: [x, y, largura, altura, emoji, nome, texto] */
        gen: [
          [27, 23, 14, 15, "🚓", "Carro-patrulha", "Outro carro de patrulha da GNI, a postos para a próxima operação STOP."],
          [75, 23, 15, 15, "🏍️", "Mota de trânsito", "A segunda mota da equipa de trânsito."],
          [28, 40, 13, 17, "🛞", "Atrelado", "O atrelado da lancha, para quando ela vai ao rio Leça."],
          [59, 40, 14, 17, "🛻", "Moto-quatro", "Para as praias e os trilhos da serra."],
          [77, 40, 14, 17, "⛺", "Atrelado de apoio", "Tendas e material para as operações grandes."],
        ],
        dog: [4, 60, 22, 14, 18, 63, "Trovão"],
      },
      psi: {
        img: "img/sc-psi.webp",
        w: 1199,
        h: 1312,
        ti: "Esquadra da PSI",
        su: "Polícia de Segurança da Invicta · Aliados",
        fq: "psi",
        boss: "Artur Pinho",
        nav: NS,
        start: "ent",
        from: { "psi-gar": "gd" },
        nodes: { ent: [50, 85], c2: [50, 73], c3: [50, 58], c4: [50, 46], c5: [50, 32], mon: [50, 27], tl: [22, 33], tr: [79, 33], ml: [13, 48], mr: [88, 46], cmd: [19, 27], arm: [82, 26], lw: [24, 58], lab: [13, 73], gd: [58, 66], cel: [80, 76] },
        edges: "ent-c2 c2-c3 c3-c4 c4-c5 c5-mon c5-tl c5-tr tl-cmd tr-arm tl-ml tr-mr c3-lw lw-lab c2-gd gd-cel c3-gd",
        hot: [
          { id: "cmd", x: 3, y: 9, w: 30, h: 22, e: "⭐", l: "Comissário", al: "b", n: "Gabinete do comissário", t: "Daqui se manda na esquadra. Na estante, os louvores e uma fotografia com o presidente da câmara.", fn: "chefe", at: "cmd" },
          { id: "mon", x: 36, y: 11, w: 28, h: 12, e: "📹", l: "Câmaras", al: "r", n: "Sala das câmaras", t: "As câmaras da Ribeira, dos Aliados e de Santa Catarina.", fn: "suspeitos", at: "mon" },
          { id: "arm", x: 67, y: 9, w: 30, h: 22, e: "🛡️", l: "Armaria", al: "b", n: "Armaria", t: "Coletes, escudos e capacetes do Corpo de Intervenção.", at: "arm" },
          { id: "quadL", x: 5, y: 34, w: 17, h: 11, e: "🗺️", l: "Mapa", n: "Mapa dos crimes", t: "Os fios vermelhos ligam os golpes da semana. Há um que acaba em Campanhã.", at: "ml" },
          { id: "quadR", x: 79, y: 34, w: 16, h: 8, e: "📌", l: "Procurados", al: "r", n: "Procurados", t: "As caras que a PSI anda a procurar.", fn: "suspeitos", at: "mr" },
          { id: "atend", x: 3, y: 51, w: 17, h: 8, e: "🚨", l: "Balcão", n: "Balcão de atendimento", t: "A luz azul acende-se quando alguém entra com pressa.", at: "ml" },
          { id: "lab", x: 3, y: 61, w: 21, h: 21, e: "🔬", n: "Identificação", t: "Impressões digitais, fotografias e o microscópio do Rodrigo.", at: "lab" },
          { id: "cel", x: 64, y: 59, w: 33, h: 23, e: "🔐", l: "Celas", al: "r", n: "Celas", t: "Duas celas e um banco corrido. Por agora, nenhum Venera lá dentro.", fn: "celas", at: "cel" },
          { id: "gd", x: 59.5, y: 60, w: 4, h: 12, e: "🚗", l: "Garagem", al: "b", n: "Porta da garagem", go: "psi-gar", at: "gd" },
          { id: "rua", x: 40, y: 81, w: 20, h: 16, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair", at: "ent" },
        ],
        ppl: [
          [19, 17, "Artur Pinho"],
          [50, 18, "Mafalda Valadares"],
          [32, 36, "Rosário Pinto"],
          [69, 36, "Sofia Matos"],
          [32, 48, "Tânia Ribeiro"],
          [68, 48, "Rodrigo Lima"],
          [31, 60, null],
        ],
        walk: ["Ivo Correia"],
      },
      "psi-gar": {
        img: "img/sc-psi-gar.webp",
        w: 1199,
        h: 1312,
        ti: "Garagem da PSI",
        su: "Carros-patrulha, a mota e o Corpo de Intervenção",
        fq: "psi",
        nav: NS,
        start: "ent",
        from: { psi: "ent" },
        nodes: { ent: [50, 22], c1: [50, 38], c2: [50, 52], c3: [50, 68], ex: [50, 82], aL: [43, 30], aR: [57, 30], aL2: [43, 48], aR2: [57, 48], kn: [32, 68], ofi: [66, 68] },
        edges: "ent-c1 c1-c2 c2-c3 c3-ex c1-aL c1-aR c2-aL2 c2-aR2 c3-kn c3-ofi",
        hot: [
          { id: "ent", x: 38, y: 6, w: 24, h: 14, e: "🏢", l: "Esquadra", n: "Entrada da esquadra", go: "psi", at: "ent" },
          { id: "equip", x: 79, y: 38, w: 16, h: 19, e: "🛡️", l: "Intervenção", al: "r", n: "Material de intervenção", t: "Escudos, capacetes e coletes para os jogos e as manifestações.", at: "aR2" },
          { id: "ofi", x: 66, y: 59, w: 31, h: 19, e: "🔧", n: "Oficina", t: "Aqui se trocam as sirenes e se lavam os carros depois das perseguições.", at: "ofi" },
          { id: "rua", x: 37, y: 80, w: 26, h: 15, e: "🚪", l: "Sair", n: "Porta da rua", go: "sair", at: "ex" },
        ],
        cars: [
          [9, 21, 14, 16, "Skóda Kodiaque da PSI"],
          [9, 40, 14, 16, "Mota da PSI"],
          [60, 40, 14, 16, "Carrinha do Corpo de Intervenção"],
        ],
        gen: [
          [26, 21, 14, 16, "🚓", "Carro-patrulha", "O segundo carro de patrulha da esquadra."],
          [60, 21, 32, 16, "🛡️", "Blindado", "O blindado do Corpo de Intervenção. Só sai em dias de jogo grande."],
        ],
        free: [[28, 40, 12, 16]],
        dog: [4, 59, 24, 19, 18, 65, "Luna"],
      },
      army: {
        img: "img/sc-army.webp",
        w: 1199,
        h: 1312,
        ti: "Quartel do Exército",
        su: "Base da Serra do Pilar",
        fq: "army",
        boss: "General Sá Pinheiro",
        nav: NA,
        start: "ent",
        from: { "army-gar": "fro" },
        nodes: { ent: [50, 86], s1: [50, 75], s2L: [42, 62], s2R: [58, 62], s3L: [42, 45], s3R: [58, 45], s4: [50, 33], ops: [52, 28], wl: [27, 34], wr: [75, 35], cg: [18, 28], paol: [83, 28], mapd: [21, 53], comm: [83, 53], cam: [16, 72], fro: [70, 78] },
        edges: "ent-s1 s1-s2L s1-s2R s2L-s3L s2R-s3R s3L-s4 s3R-s4 s4-ops s4-wl s4-wr wl-cg wr-paol wl-mapd wr-comm s2L-cam s1-fro s3L-mapd s3R-comm",
        hot: [
          { id: "cg", x: 3, y: 9, w: 30, h: 24, e: "🎖️", l: "Comando", al: "r", n: "Comando-geral", t: "O gabinete do general, com o globo e a espada na parede.", fn: "chefe", at: "cg" },
          { id: "info", x: 36, y: 2, w: 32, h: 8, e: "📋", l: "Quadro", al: "r", n: "Quadro da base", t: "Efetivos, missões ativas e viaturas, sempre atualizado.", fn: "arquivo", at: "s4" },
          { id: "ops", x: 36, y: 12, w: 31, h: 14, e: "🛰️", l: "Operações", al: "b", n: "Centro de operações", t: "Mapas, satélites e o radar. Daqui se vê tudo o que voa sobre o Porto.", fn: "suspeitos", at: "ops" },
          { id: "paol", x: 70, y: 9, w: 27, h: 24, e: "🎒", l: "PAOL", al: "b", n: "PAOL · logística", t: "Coletes, mochilas e a caixa de primeiros socorros.", at: "paol" },
          { id: "mapd", x: 6, y: 36, w: 24, h: 14, e: "🗺️", l: "Cartas", n: "Mesa das cartas", t: "Mapas topográficos da serra e do rio, cheios de setas a lápis.", at: "mapd" },
          { id: "comm", x: 74, y: 38, w: 23, h: 12, e: "📡", l: "C2", al: "r", n: "Comunicações e C2", t: "Rádios, auscultadores e o mapa de todas as viaturas.", at: "comm" },
          { id: "vit", x: 46, y: 47, w: 9, h: 12, e: "🇵🇹", l: "Vitrine", al: "b", n: "Vitrine da bandeira", t: "A bandeira do regimento e a medalha da missão no estrangeiro.", at: "s2R" },
          { id: "cam", x: 3, y: 58, w: 25, h: 34, e: "🛏️", l: "Camarata", n: "Camarata", t: "Beliches feitos ao milímetro. O sargento passa revista às seis.", at: "cam" },
          { id: "fro", x: 74, y: 66, w: 23, h: 29, e: "🚁", l: "Frota", n: "Portão da frota", go: "army-gar", at: "fro" },
          { id: "rua", x: 40, y: 81, w: 20, h: 16, e: "🚪", l: "Sair", n: "Porta de armas", go: "sair", at: "ent" },
        ],
        ppl: [
          [20, 14, "General Sá Pinheiro"],
          [52, 15.5, "Coronel Brito"],
          [17, 38, "Capitã Joana Vilar"],
          [36, 34, "Sargento Beatriz Lobo"],
          [64, 34.5, "Tenente Gonçalo Leal"],
          [83, 37, "Cabo Rebelo"],
          [34, 50, "Sargento Cardoso"],
          [67, 50, "Ana Gavião"],
          [70, 65, "Cabo Fonseca"],
        ],
        walk: ["Soldado Pinto"],
      },
      "army-gar": {
        img: "img/sc-army-gar.webp",
        w: 1199,
        h: 1312,
        ti: "Frota do Exército",
        su: "Camiões, blindados e o heliporto",
        fq: "army",
        nav: NA,
        start: "ent",
        from: { army: "ent" },
        nodes: { ent: [50, 23], c1: [50, 37], c2: [50, 51], c3: [50, 65], c4: [50, 80], aL: [42, 31], aL2: [42, 47], aR: [57, 39], aR2: [57, 52], hp: [60, 24], kn: [39, 66], eq: [61, 65], bl: [33, 80], br: [64, 80] },
        edges: "ent-c1 c1-c2 c2-c3 c3-c4 c1-aL c2-aL2 c1-aR c2-aR2 ent-hp c3-kn c3-eq c4-bl c4-br",
        hot: [
          { id: "ent", x: 40, y: 8, w: 21, h: 13, e: "🏢", l: "Quartel", n: "Entrada do quartel", go: "army", at: "ent" },
          { id: "tools", x: 3, y: 3, w: 33, h: 17, e: "🔧", l: "Oficina", n: "Oficina", t: "Pneus de camião, chaves de todos os tamanhos e o cheiro a gasóleo.", at: "aL" },
          { id: "eq", x: 62, y: 59, w: 34, h: 13, e: "🪖", l: "Equipamento", al: "r", n: "Equipamento", t: "Capacetes, coletes e rações de combate para uma semana.", at: "eq" },
          { id: "rua", x: 40, y: 85, w: 20, h: 12, e: "🚪", l: "Sair", n: "Porta de armas", go: "sair", at: "c4" },
        ],
        cars: [
          [63, 4, 33, 26, "Helicóptero Militar"],
          [59, 32, 19, 13, "Blindado Pandúrio 8x8"],
        ],
        gen: [
          [7, 23, 15, 15, "🚛", "Camião de transporte", "Leva vinte soldados e as mochilas todas."],
          [24, 23, 15, 15, "🚛", "Camião de transporte", "O segundo camião, sempre pronto."],
          [7, 40, 15, 13, "🚙", "Jipe", "Jipe de reconhecimento, com a antena do rádio."],
          [24, 40, 15, 13, "🚙", "Jipe", "Outro jipe, com o guincho à frente."],
          [80, 32, 15, 13, "🛻", "Moto-quatro", "Para os trilhos da serra."],
          [59, 46, 19, 11, "🏍️", "Motas de todo-o-terreno", "Duas motas para as estafetas."],
          [5, 74, 25, 11, "🚙", "Viatura de comando", "O jipe do general."],
          [68, 73, 27, 12, "🚚", "Camião pesado", "Leva o gerador e a cozinha de campanha."],
        ],
        free: [[80, 46, 15, 11]],
        dog: [3, 59, 34, 13, 20, 61, "Bóris"],
      },
      fam: {
        img: "img/sc-fam.webp",
        w: 1254,
        h: 1254,
        ti: "Base da Família Venera",
        su: "Piso 1 · Comando e operações",
        fam: 1,
        nav: NF,
        start: "ent",
        from: { "fam-1": "sd" },
        nodes: { ent: [50, 86], bL: [35, 74], bR: [65, 74], sd: [50, 65], mL: [31, 58], mR: [69, 58], cmdT: [50, 49], tc: [50, 37], tcU: [50, 27], tL: [34, 36], tR: [66, 36], plan: [31, 30], cctv: [67, 32], com: [22, 57], brief: [77, 51], rec: [29, 76], desc: [76, 78] },
        edges: "ent-bL ent-bR bL-mL bR-mR mL-sd mR-sd mL-cmdT mR-cmdT cmdT-tc tc-tcU tc-tL tc-tR tL-plan tR-cctv mL-com mR-brief bL-rec bR-desc",
        hot: [
          { id: "plan", x: 3, y: 14, w: 34, h: 22, e: "🗺️", l: "Planeamento", n: "Sala de planeamento", t: "O mapa da cidade com os próximos alvos, ligados por fio vermelho.", fn: "plan", at: "plan" },
          { id: "tigre", x: 40, y: 14, w: 20, h: 14, e: "🐯", l: "Tigre", al: "b", n: "Corredor do tigre", t: "O emblema da Família, iluminado como num museu. Quem entra aqui já não é visita.", at: "tcU" },
          { id: "cctv", x: 64, y: 14, w: 33, h: 22, e: "📹", l: "CCTV", al: "r", n: "Centro de vigilância", t: "As câmaras à volta da base. Se alguém se aproximar, sabes primeiro.", fn: "cctv", at: "cctv" },
          { id: "com", x: 3, y: 39, w: 24, h: 21, e: "📡", l: "Comunicações", n: "Comunicações", t: "Rádios, telefones descartáveis e a linha direta para a Velha Guarda.", fn: "room:rad", at: "com" },
          { id: "cmd", x: 34, y: 39, w: 32, h: 24, e: "🖥️", l: "Comando", n: "Sala de comando", t: "A mesa onde a Família decide o próximo golpe.", fn: "room:cmd", at: "cmdT" },
          { id: "brief", x: 74, y: 39, w: 23, h: 22, e: "📋", l: "Briefing", al: "r", n: "Briefing", t: "A lista do que pode correr mal, com um visto em tudo.", fn: "brief", at: "brief" },
          { id: "rec", x: 3, y: 66, w: 27, h: 20, e: "🛎️", l: "Receção", n: "Receção e controlo", t: "Quem entra na base passa por aqui primeiro.", fn: "rec", at: "rec" },
          { id: "desc", x: 72, y: 66, w: 25, h: 20, e: "🛋️", l: "Descanso", al: "r", n: "Descanso da equipa", t: "Sofá, máquina de snacks e um alvo de dardos muito furado.", fn: "room:gym", at: "desc" },
          { id: "esc", x: 43, y: 65, w: 14, h: 11, e: "⬇️", l: "Piso −1", al: "b", n: "Escadas para o piso −1", go: "fam-1", at: "sd" },
          { id: "piso2", x: 84, y: 2, w: 14, h: 7, e: "🚧", l: "Piso 2", al: "r", n: "Piso 2", t: "Ainda em obras. O Nuno Venera diz que fica pronto para o ano.", at: "tcU" },
          { id: "rua", x: 40, y: 80, w: 20, h: 17, e: "🚪", l: "Sair", n: "Porta da base", go: "sair", at: "ent" },
        ],
        ppl: [
          [50, 53, "Wadilla Amorim"],
          [42, 53, "Wallida Amorim"],
          [21, 31, "Sónia Soares"],
          [78, 24, "Bruno Venera"],
          [14.5, 54, "António Júlio Soares"],
          [88, 54, "Carlos Fidalgo"],
          [20, 79, "Carina Venera"],
          [88, 79, "Palmira Félix"],
        ],
      },
      "fam-1": {
        img: "img/sc-fam-1.webp",
        w: 1536,
        h: 1024,
        ti: "Base da Família Venera",
        su: "Piso −1 · Arsenal, cofre e equipamento",
        fam: 1,
        nav: NF,
        start: "st",
        from: { fam: "st" },
        nodes: { st: [50, 34], c1: [50, 41], dAL: [39, 30], dAR: [61, 30], dEL: [39, 52], dER: [61, 52], c3: [50, 64], ars: [30, 31], cof: [73, 34], equ: [32, 54], ofi: [72, 61], lab: [50, 72], can: [25, 72], alm: [77, 72] },
        edges: "st-c1 c1-dAL c1-dAR c1-dEL c1-dER dAL-ars dAR-cof dEL-equ dER-ofi dEL-c3 dER-c3 c3-lab c3-can c3-alm",
        hot: [
          { id: "ars", x: 3, y: 8, w: 34, h: 27, e: "🔫", l: "Arsenal", n: "Arsenal", t: "A parede das armas e a bancada do armeiro.", fn: "room:ars", at: "ars" },
          { id: "esc", x: 42, y: 9, w: 16, h: 22, e: "⬆️", l: "Piso 1", al: "b", n: "Escadas para o piso 1", go: "fam", at: "st" },
          { id: "cof", x: 62, y: 8, w: 35, h: 27, e: "🔒", l: "Cofre", al: "r", n: "Cofre", t: "Porta blindada, código e impressão digital. Lá dentro, barras e notas.", fn: "room:cof", at: "cof" },
          { id: "equ", x: 3, y: 38, w: 34, h: 25, e: "🦺", l: "Equipamento", n: "Equipamento operacional", t: "Máscaras, coletes e kits de primeiros socorros para cada golpe.", fn: "gear", at: "equ" },
          { id: "prep", x: 41, y: 45, w: 19, h: 18, e: "🎯", l: "Preparação", al: "b", n: "Zona de preparação", t: "A mesa onde se monta o material antes de cada golpe.", fn: "plan", at: "c3" },
          { id: "ofi", x: 63, y: 38, w: 34, h: 25, e: "🔧", l: "Oficina", al: "r", n: "Oficina e manutenção", t: "Ferramentas, bancada e o elevador para os carros da Família.", fn: "room:gar", at: "ofi" },
          { id: "can", x: 3, y: 66, w: 27, h: 27, e: "🐕", l: "Canil", n: "Canil K9", t: "A casota e o cão de guarda da base.", fn: "canil", at: "can" },
          { id: "lab", x: 32, y: 66, w: 36, h: 27, e: "🛰️", l: "Laboratório", n: "Laboratório tecnológico", t: "Drones, impressora 3D e os ecrãs do Bruno. Também se imprimem cá as faturas que lavam o dinheiro.", fn: "room:lab", at: "lab" },
          { id: "alm", x: 70, y: 66, w: 27, h: 27, e: "📦", l: "Armazém", al: "r", n: "Armazém e logística", t: "Caixas, bidões e o que sobrou do último golpe.", fn: "alm", at: "alm" },
        ],
        ppl: [
          [65, 22, "Alessandra Fidalgo"],
          [91, 30, "Rafa Reis"],
          [79, 53, "Nuno Venera"],
          [56, 50, "Rúben Rainho"],
        ],
        dog: [6, 74, 20, 17, 19, 79, "@base"],
      },
    });
  }
  function scCard(nm, kind) {
    return D.find((c) => c.nm === nm && (kind ? c.kind === kind : !c.kind)) || null;
  }
  function scDog(S) {
    if (!S.dog) return null;
    if (S.dog[6] === "@base") return dogBase();
    return scCard(S.dog[6], "dog");
  }
  /* ---------- a rede de pontos por onde se anda ---------- */
  function scGraph(S) {
    if (S._g) return S._g;
    const g = {},
      d = (a, b) => Math.hypot((a[0] - b[0]) * S.w, (a[1] - b[1]) * S.h);
    Object.keys(S.nodes).forEach((n) => (g[n] = []));
    S.edges.split(/\s+/).forEach((e) => {
      const [a, b] = e.split("-");
      if (!S.nodes[a] || !S.nodes[b]) return;
      const w = d(S.nodes[a], S.nodes[b]);
      g[a].push([b, w]);
      g[b].push([a, w]);
    });
    return (S._g = g);
  }
  function scNear(S, p) {
    let best = null,
      bd = 1e18;
    Object.entries(S.nodes).forEach(([n, q]) => {
      const v = Math.hypot((p[0] - q[0]) * S.w, (p[1] - q[1]) * S.h);
      if (v < bd) {
        bd = v;
        best = n;
      }
    });
    return best;
  }
  /* caminho mais curto de nó a nó (Dijkstra; as redes são pequenas) */
  function scPath(S, a, b) {
    const g = scGraph(S),
      dist = { [a]: 0 },
      prev = {},
      todo = new Set(Object.keys(g));
    while (todo.size) {
      let u = null;
      todo.forEach((n) => {
        if (dist[n] != null && (u == null || dist[n] < dist[u])) u = n;
      });
      if (u == null || u === b) break;
      todo.delete(u);
      g[u].forEach(([v, w]) => {
        const nd = dist[u] + w;
        if (dist[v] == null || nd < dist[v]) {
          dist[v] = nd;
          prev[v] = u;
        }
      });
    }
    const out = [b];
    let x = b;
    while (prev[x]) out.unshift((x = prev[x]));
    return out[0] === a ? out : [a, b];
  }
  /* abre por cima de tudo, como as salas */
  function scDlg() {
    let d = $("dSc");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "dSc";
    d.className = "w2d scd";
    d.setAttribute("aria-labelledby", "scTi");
    d.innerHTML = `<div class="w2 sc"><header class="w2h"><button class="w2x" data-sca="sair" aria-label="Sair">‹</button><div class="w2t"><b id="scTi"></b><small id="scSu"></small></div><button class="w2x scz" data-sca="zoom" aria-label="Aproximar ou afastar" aria-pressed="false">🔍</button></header><nav class="scn" id="scNav"></nav><div class="scw" id="scW"><div class="scst" id="scSt"><img id="scImg" alt="" draggable="false"><div class="scov" id="scOv"></div></div></div><section class="scp min" id="scP"><button class="scgrab" data-sca="sheet" aria-expanded="false" aria-controls="scPc"><i aria-hidden="true"></i><span id="scGt"></span></button><div class="scpc" id="scPc" aria-live="polite"></div></section></div>`;
    document.body.appendChild(d);
    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      scClose();
    });
    d.addEventListener("click", scClick);
    /* puxar a pega para cima abre, para baixo fecha */
    const g = d.querySelector(".scgrab");
    g.addEventListener("pointerdown", (e) => (scSheet.y0 = e.clientY));
    g.addEventListener("pointerup", (e) => {
      const dy = e.clientY - (scSheet.y0 ?? e.clientY);
      scSheet.y0 = null;
      if (Math.abs(dy) > 24) {
        scSheet.skip = Date.now() + 400;
        scSheet(dy < 0);
      }
    });
    return d;
  }
  function scOpen(k) {
    const S = scDefs()[k];
    if (!S) return;
    try {
      if (typeof W2 !== "undefined" && W2 && W2.on) w2Close();
    } catch (e) {}
    const d = scDlg();
    if (!d.open) {
      try {
        d.showModal();
      } catch (e) {
        d.setAttribute("open", "");
      }
    }
    const tw = $("toasts");
    if (tw && tw.parentNode !== d) d.appendChild(tw);
    scGo.k = null;
    scGo(k);
    try {
      sfx("lock");
    } catch (e) {}
  }
  function scGo(k) {
    if (k === "classic") return scClassic();
    const S = scDefs()[k];
    if (!S) return;
    const was = scGo.k;
    scGo.k = k;
    scGo.n = (scGo.n || 0) + 1;
    cancelAnimationFrame(scWalk.raf || 0);
    $("scTi").textContent = S.ti;
    $("scSu").textContent = S.su;
    const im = $("scImg");
    if (im.getAttribute("src") !== S.img) im.src = S.img;
    im.alt = S.ti;
    $("scSt").style.setProperty("--ar", `${S.w} / ${S.h}`);
    $("scSt").style.setProperty("--rw", String(S.w / S.h));
    $("scW").classList.toggle("wide", S.w / S.h > 1.2);
    $("scNav").innerHTML = (S.nav || []).map(([v, n]) => `<button class="${v === k ? "on" : ""}" data-sca="go:${v}" ${v === k ? 'aria-current="page"' : ""}>${esc(n)}</button>`).join("");
    /* chegas pela porta certa */
    const n0 = (was && S.from && S.from[was]) || S.start;
    scWalk.p = (S.nodes[n0] || [50, 80]).slice();
    $("scOv").innerHTML = scOverlay(S);
    $("scPc").innerHTML = scHome(S);
    scSheet(false);
    scAvPut();
    setTimeout(() => scCenter(true), 30);
    scNpcStart(S);
  }
  function scClose() {
    scGo.n = (scGo.n || 0) + 1;
    cancelAnimationFrame(scWalk.raf || 0);
    const d = $("dSc"),
      tw = $("toasts");
    if (tw && d && tw.parentNode === d) document.body.appendChild(tw);
    if (d && d.open) d.close();
    try {
      hud();
    } catch (e) {}
  }
  /* a base antiga (com a defesa e as salas de antes) continua a existir */
  function scClassic() {
    scClose();
    w2Open("base", null, "classica");
  }
  /* zona em percentagem */
  function scBox(x, y, w, h) {
    return `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
  }
  function scBub(x, y, c, act, lab, cls) {
    const on = c && cnt[c.i];
    return `<button class="scb${on ? "" : " scq"}${cls ? " " + cls : ""}" style="left:${x}%;top:${y}%" data-sca="${act}" aria-label="${esc(lab)}">${on ? `<span class="scbp">${pic(c)}</span>` : "<i>❔</i>"}</button>`;
  }
  function scOverlay(S) {
    let h = "";
    (S.hot || []).forEach((z) => {
      h += `<button class="scz0${z.go ? " scgo" : ""}${z.al ? " al" + z.al : ""}" style="${scBox(z.x, z.y, z.w, z.h)}" data-sca="${z.go ? "go:" + z.go : "hot:" + z.id}" aria-label="${esc(z.n)}"><span>${z.e} ${esc(z.l || z.n)}${z.go ? " ›" : ""}</span></button>`;
    });
    (S.gen || []).forEach(([x, y, w, hh, e, n], q) => {
      h += `<button class="scfree" style="${scBox(x, y, w, hh)}" data-sca="gen:${q}" aria-label="${esc(n)}"></button>`;
    });
    (S.cars || []).forEach(([x, y, w, hh, nm], q) => {
      const c = scCard(nm, "car"),
        on = c && cnt[c.i];
      h += `<button class="sccar${on ? " on" : ""}" style="${scBox(x, y, w, hh)}" data-sca="car:${q}" aria-label="${on ? esc(c.nm) : "Viatura por descobrir"}">${on ? "" : "<i>❔</i>"}</button>`;
      if (on) h += scBub(x + w / 2, Math.max(y + 1.5, 11), c, "car:" + q, c.nm);
    });
    (S.free || []).forEach(([x, y, w, hh]) => {
      h += `<button class="scfree" style="${scBox(x, y, w, hh)}" data-sca="free" aria-label="Lugar livre"></button>`;
    });
    if (S.dog) {
      const [x, y, w, hh, bx, by] = S.dog,
        c = scDog(S);
      if (S.dog[6] !== "@base") h += `<button class="scz0" style="${scBox(x, y, w, hh)}" data-sca="dog" aria-label="Canil"><span>🐕 Canil</span></button>`;
      if (c || S.dog[6] !== "@base") h += scBub(bx, by, c, "dog", c && cnt[c.i] ? c.nm : "Cão por descobrir");
    }
    if (S.dogIn) {
      const c = scCard(S.dogIn[2], "dog");
      if (c) h += scBub(S.dogIn[0], S.dogIn[1], c, "dog2", cnt[c.i] ? c.nm : "Cão por descobrir");
    }
    scPpl(S).forEach(([x, y, c]) => (h += scBub(x, y, c, "c:" + c.i, cnt[c.i] ? c.nm : "Carta por descobrir")));
    h += `<button class="scav" id="scAv" data-sca="eu" aria-label="Tu, o Rui"><span class="scbp">${pic(D[20])}</span><b>Tu</b></button>`;
    return h;
  }
  /* quem pertence a cada sítio */
  function scWho(S) {
    if (S.fq) return fqCards(S.fq);
    if (S.fam) return D.filter((c) => !c.kind && (c.f === "V" || c.f === "VG") && c.i !== 20);
    return [];
  }
  /* cada carta no seu sítio; nas forças, as que não têm sítio marcado ocupam os que sobram */
  function scPpl(S) {
    if (!S.ppl) return [];
    const L = scWho(S).filter((c) => !(S.walk || []).includes(c.nm)),
      out = [],
      used = new Set(),
      free = [];
    S.ppl.forEach(([x, y, nm]) => {
      const c = nm && L.find((k) => k.nm === nm);
      if (c) {
        out.push([x, y, c]);
        used.add(c.i);
      } else if (S.fq) free.push([x, y]);
    });
    if (S.fq)
      L.filter((c) => !used.has(c.i)).forEach((c, q) => {
        if (free[q]) out.push([free[q][0], free[q][1], c]);
      });
    return out;
  }
  function scCards(S) {
    const out = [],
      seen = new Set(),
      add = (c) => {
        if (c && !seen.has(c.i)) {
          seen.add(c.i);
          out.push(c);
        }
      };
    scPpl(S).forEach((x) => add(x[2]));
    (S.walk || []).forEach((nm) => add(scCard(nm)));
    (S.cars || []).forEach((x) => add(scCard(x[4], "car")));
    if (S.dog) add(scDog(S));
    if (S.dogIn) add(scCard(S.dogIn[2], "dog"));
    return out;
  }
  function scList(L, empty) {
    if (!L.length) return `<p class="scsm">${esc(empty || "Ainda nada por aqui.")}</p>`;
    return `<div class="w2pl fqpl">${L.map((c) =>
      cnt[c.i] ? `<button class="w2pi" data-sca="v:${c.i}" aria-label="${esc(c.nm)}">${pic(c)}<small>${esc(c.nk || c.nm)}</small></button>` : `<span class="w2pi w2nx"><i>❔</i><small>Por descobrir</small></span>`,
    ).join("")}</div>`;
  }
  function scHome(S) {
    const L = scCards(S),
      h = L.filter((c) => cnt[c.i]).length,
      f = S.fq ? POLF[S.fq] : null;
    return `<div class="w2ph"><span class="w2pe" style="--bc:${f ? f.col : "#b8860b"}">${f ? f.e : "🐯"}</span><div><b>${esc(S.ti)}</b><small>🃏 ${h} de ${L.length} cartas descobertas daqui</small></div></div><p class="w2hint">Toca no chão para andares. Toca numa sala, numa pessoa ou numa viatura: vais lá e vês o que há. As cartas que já tens aparecem no seu lugar; as outras ficam com ❔ até te saírem num pacote.</p>${scList(L)}`;
  }
  function scPanel(h) {
    $("scPc").innerHTML = h + `<button class="w2pk" data-sca="casa" aria-label="Fechar">✕</button>`;
    scSheet(true);
  }
  /* o menu de baixo sobe e desce: fechado só mostra a pega, aberto mostra as cartas ou o que tocaste */
  function scSheet(open) {
    const p = $("scP"),
      b = p && p.querySelector(".scgrab"),
      S = scDefs()[scGo.k];
    if (!p || !S) return;
    p.classList.toggle("min", !open);
    b.setAttribute("aria-expanded", open ? "true" : "false");
    const L = scCards(S),
      h = L.filter((c) => cnt[c.i]).length;
    $("scGt").textContent = open ? "Fechar ▾" : `🃏 ${h} de ${L.length} cartas daqui · abrir ▴`;
    if (open) $("scPc").scrollTop = 0;
  }
  function scCardPanel(c, txt) {
    if (!c) return scPanel(`<p class="w2pt">${esc(txt || "")}</p>`);
    if (!cnt[c.i]) return scPanel(`<div class="w2ph"><span class="w2pe">❔</span><div><b>Por descobrir</b><small>${esc(txt || "Esta carta ainda não te saiu. Abre pacotes para a encontrares.")}</small></div></div>`);
    scPanel(`<div class="w2ph"><span class="w2pc">${pic(c)}</span><div><b>${esc(c.nm)}</b><small>${esc(c.role || "")} · ${esc(c.r)}</small></div></div>${c.bio ? `<p class="scbio">${esc(c.bio)}</p>` : ""}<div class="w2pb"><button class="bb" data-sca="v:${c.i}">🃏 Ver a carta</button></div>`);
  }
  /* ---------- salas da base da Família: nível, efeito e melhorar ---------- */
  function scRoom(k) {
    const R = BROOM[k];
    if (!R) return "";
    const v = (BS.lv || {})[k] || 0,
      nx = v < 3 ? v + 1 : 0,
      need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null,
      has = !need || cnt[need.i],
      cost = nx ? BCOST[v] : 0,
      ok = nx && has && euros >= cost,
      fx = (a) => `<ul class="scfx">${a.map(([e, t]) => `<li><em>${e}</em>${esc(t)}</li>`).join("")}</ul>`;
    return `<div class="scroom"><b>${R[0]} ${esc(R[1])} · nível ${v} de 3 <span class="scst3" aria-hidden="true">${"★".repeat(v)}${"☆".repeat(3 - v)}</span></b>${fx(bsFx(k, v))}${
      nx
        ? `<small class="scsm">No nível ${nx}:</small>${fx(bsFx(k, nx))}<small class="scsm">Custa ${eur(cost)} limpos${need ? ` e a carta ${has ? esc(need.nm) : "desta sala (sai nos pacotes)"}` : ""}.</small><div class="w2pb"><button class="bb" data-sca="up:${k}" ${ok ? "" : "disabled"}>⬆️ Melhorar para o nível ${nx}</button></div>`
        : `<small class="scsm">✅ Nível máximo.</small>`
    }</div>`;
  }
  function scNextGolpe() {
    const k = GO.findIndex((g, i) => unlocked(i) && !done[g.id]);
    if (k < 0) return `<small class="scsm">Todos os golpes feitos por agora.</small>`;
    const g = GO[k];
    let ch = 0;
    try {
      ch = chance(g, team(g));
    } catch (e) {}
    return `<small class="scsm">Próximo golpe: <b>${g.e || "🎯"} ${esc(g.n)}</b>${ch ? ` · ${ch}% de hipótese com a equipa de agora` : ""}.</small>`;
  }
  function scHot(S, id) {
    const z = (S.hot || []).find((o) => o.id === id);
    if (!z) return;
    let x = "";
    const fn = z.fn || "",
      fam = () => D.filter((c) => (c.f === "V" || c.f === "VG") && !c.kind && cnt[c.i]);
    if (fn === "chefe" && S.boss) {
      const c = scCard(S.boss);
      if (c) x = cnt[c.i] ? `<div class="w2pb"><button class="bb" data-sca="v:${c.i}">🃏 ${esc(c.nm)}</button></div>` : `<small class="scsm">Quem manda aqui ainda não te saiu num pacote.</small>`;
    }
    if (fn === "suspeitos") {
      const L = D.filter((c) => c.f === "V" && !c.kind && cnt[c.i]);
      x = L.length ? `<small class="scsm">Nos ecrãs e na parede estão ${L.length} ${L.length === 1 ? "cara" : "caras"} da Família.</small>${scList(L)}` : `<small class="scsm">Ainda não te conhecem. Por enquanto.</small>`;
    }
    if (fn === "arquivo") {
      const L = scCards(S);
      x = `<small class="scsm">Processos abertos: ${L.length - L.filter((c) => cnt[c.i]).length} cartas daqui por descobrir.</small>`;
    }
    if (fn === "cao") {
      const c = S.dogIn && scCard(S.dogIn[2], "dog");
      if (c) x = cnt[c.i] ? `<div class="w2pb"><button class="bb" data-sca="v:${c.i}">🃏 ${esc(c.nm)}</button></div>` : `<small class="scsm">O cão deles ainda não te saiu num pacote.</small>`;
    }
    if (fn === "canil") {
      const c = dogBase();
      x = (c ? `<small class="scsm">De guarda: <b>${esc(c.nm)}</b>.</small>` : `<small class="scsm">A casota está vazia. Escolhe um cão de guarda.</small>`) + scList(D.filter((d) => d.kind === "dog" && cnt[d.i]), "Ainda não tens cães.") + `<div class="w2pb"><button class="bb" data-sca="dogpick">🐕 Escolher o cão de guarda</button></div>`;
    }
    if (fn === "celas") {
      const L = D.filter((c) => c.f === "cus" && !c.kind && cnt[c.i]);
      if (L.length) x = `<small class="scsm">Conhecidos de Custoias que já passaram por aqui:</small>${scList(L)}`;
    }
    if (fn.startsWith("room:")) x = scRoom(fn.slice(5));
    if (fn === "room:rad") x += `<div class="w2pb"><button class="bb" data-sca="phone">📱 Abrir o telemóvel</button></div>`;
    if (fn === "room:cmd") x += scList(fam(), "Ainda não tens ninguém da Família.");
    if (fn === "room:gym") x += `<div class="w2pb"><button class="bb" data-sca="dardo">🎯 Atirar um dardo</button></div>${ST.drd ? `<small class="scsm">O teu melhor lançamento: ${ST.drd} pontos.</small>` : ""}`;
    if (fn === "room:ars") x += scList(D.filter((c) => c.kind === "gun" && cnt[c.i]), "Ainda não tens armas.");
    if (fn === "room:cof") x = `<div class="scmon"><span>💶 <b>${eur(euros)}</b><small>limpos</small></span><span>💵 <b>${eur(Math.floor(sujo))}</b><small>sujos</small></span></div>` + x;
    if (fn === "room:gar") x += scList(D.filter((c) => c.kind === "car" && !c.lk.law && cnt[c.i]), "Ainda não tens viaturas.") + `<div class="w2pb"><button class="bb" data-sca="garfam">🚗 Ir à garagem da Família</button></div>`;
    if (fn === "gear") x = scList(D.filter((c) => c.kind === "gear" && cnt[c.i]), "Ainda não tens equipamento.");
    if (fn === "alm") x = scList(D.filter((c) => (c.kind === "lux" || c.kind === "base") && cnt[c.i]), "O armazém está vazio.");
    if (fn === "plan" || fn === "brief") x = scNextGolpe() + `<div class="w2pb"><button class="bb" data-sca="golpes">🎯 ${fn === "plan" ? "Abrir o planeamento" : "Ir aos golpes"}</button></div>`;
    if (fn === "cctv") x = (dfBaseOn() ? `<small class="scsm">🚨 Os Corvos estão a atacar a base!</small><div class="w2pb"><button class="bb" data-sca="def">🛡️ Defender a base</button></div>` : `<small class="scsm">Tudo calmo à volta da base. 🛡️ Defesa +${dfBaseLv()}.</small>`) + `<div class="w2pb"><button class="bb" data-sca="go:classic">🗺️ Ver a base antiga e a defesa</button></div>`;
    if (fn === "rec") x = `<small class="scsm">Quem já entrou hoje:</small>` + scList(fam(), "Ainda não tens ninguém da Família.");
    scPanel(`<div class="w2ph"><span class="w2pe">${z.e}</span><div><b>${esc(z.n)}</b><small>${esc(z.t || "")}</small></div></div>${x}`);
  }
  /* ---------- andar ---------- */
  function scWalk() {}
  function scAvPut() {
    const a = $("scAv");
    if (!a || !scWalk.p) return;
    a.style.left = scWalk.p[0] + "%";
    a.style.top = scWalk.p[1] + "%";
  }
  function scFast() {
    if (SCFAST) return true;
    try {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }
  /* mantém o boneco à vista quando a imagem é maior do que o ecrã */
  function scCenter(now) {
    const w = $("scW"),
      a = $("scAv");
    if (!w || !a) return;
    if (w.scrollWidth <= w.clientWidth + 2 && w.scrollHeight <= w.clientHeight + 2) return;
    const r = a.getBoundingClientRect(),
      wr = w.getBoundingClientRect(),
      dx = r.left + r.width / 2 - (wr.left + wr.width / 2),
      dy = r.top - (wr.top + wr.height / 2);
    if (now) {
      w.scrollLeft += dx;
      w.scrollTop += dy;
      return;
    }
    if (Math.abs(dx) > wr.width * 0.22) w.scrollLeft += dx * 0.1;
    if (Math.abs(dy) > wr.height * 0.22) w.scrollTop += dy * 0.1;
  }
  /* vai até ao ponto p (em %) pelos corredores; no fim, faz "then" */
  function scWalkTo(S, p, then) {
    cancelAnimationFrame(scWalk.raf || 0);
    const a0 = scNear(S, scWalk.p),
      b = scNear(S, p),
      pts = [scWalk.p.slice()].concat(scPath(S, a0, b).map((n) => S.nodes[n])),
      last = S.nodes[b];
    /* acaba mesmo onde tocaste se for perto do corredor */
    if (Math.hypot(((p[0] - last[0]) * S.w) / 100, ((p[1] - last[1]) * S.h) / 100) < 0.1 * S.w) pts.push(p.slice());
    const av = $("scAv"),
      fin = () => {
        scWalk.p = pts[pts.length - 1].slice();
        scAvPut();
        av && av.classList.remove("walk");
        scCenter(false);
        if (then) then();
      };
    if (scFast()) return fin();
    const st = $("scSt").getBoundingClientRect(),
      W = st.width || 300,
      H = st.height || 300,
      sp = Math.max(170, W * 0.45),
      seg = [];
    let tot = 0;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(((pts[i][0] - pts[i - 1][0]) * W) / 100, ((pts[i][1] - pts[i - 1][1]) * H) / 100);
      seg.push(l);
      tot += l;
    }
    if (tot < 3) return fin();
    const t0 = performance.now(),
      gen = scGo.n;
    av && av.classList.add("walk");
    if (av) av.classList.toggle("esq", pts[pts.length - 1][0] < pts[0][0]);
    const step = (t) => {
      if (gen !== scGo.n) return;
      let d = ((t - t0) / 1000) * sp;
      if (d >= tot) return fin();
      let i = 0;
      while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
      const f = seg[i] ? Math.min(1, d / seg[i]) : 1,
        A = pts[i],
        B = pts[i + 1] || A;
      scWalk.p = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
      scAvPut();
      scCenter(false);
      scWalk.raf = requestAnimationFrame(step);
    };
    scWalk.raf = requestAnimationFrame(step);
  }
  /* sítio de cada coisa tocável (onde o boneco para) */
  function scSpot(S, a) {
    const mid = (x) => [x[0] + x[2] / 2, x[1] + x[3] / 2];
    if (a.startsWith("hot:") || a.startsWith("go:")) {
      const id = a.slice(a.indexOf(":") + 1),
        z = (S.hot || []).find((o) => (a.startsWith("hot:") ? o.id === id : o.go === id));
      if (z) return z.at && S.nodes[z.at] ? S.nodes[z.at] : mid([z.x, z.y, z.w, z.h]);
      return null;
    }
    if (a.startsWith("c:")) {
      const el = document.querySelector(`#scOv [data-sca="${a}"]`);
      if (el) return [parseFloat(el.style.left), parseFloat(el.style.top) + 7];
    }
    if (a.startsWith("car:") || a.startsWith("gen:")) {
      const x = (a.startsWith("car:") ? S.cars : S.gen || [])[+a.slice(4)];
      if (x) return mid(x);
    }
    if (a === "dog" && S.dog) return [S.dog[4], S.dog[5] + 7];
    if (a === "dog2" && S.dogIn) return [S.dogIn[0], S.dogIn[1] + 7];
    return null;
  }
  /* cartas que andam pela base, de ponto em ponto */
  function scNpcStart(S) {
    const gen = scGo.n,
      fast = scFast(),
      ws = (S.walk || []).map((nm) => scCard(nm)).filter(Boolean),
      ks = Object.keys(S.nodes),
      ov = $("scOv");
    ws.forEach((c, q) => {
      let at = ks[(q * 5 + 3) % ks.length],
        p = S.nodes[at].slice();
      ov.insertAdjacentHTML("beforeend", scBub(p[0], p[1] - 6, c, "c:" + c.i, cnt[c.i] ? c.nm : "Carta por descobrir", "scnpc"));
      const el = ov.lastElementChild;
      if (fast) return;
      const hop = () => {
        if (gen !== scGo.n || !el.isConnected) return;
        const nb = scGraph(S)[at];
        if (!nb || !nb.length) return;
        const nx = nb[Math.floor(Math.random() * nb.length)][0],
          A = p.slice(),
          B = S.nodes[nx],
          st = $("scSt").getBoundingClientRect(),
          len = Math.hypot(((B[0] - A[0]) * st.width) / 100, ((B[1] - A[1]) * st.height) / 100),
          dur = Math.max(500, (len / Math.max(50, st.width * 0.14)) * 1000),
          t0 = performance.now();
        const mv = (t) => {
          if (gen !== scGo.n || !el.isConnected) return;
          const f = Math.min(1, (t - t0) / dur);
          p = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
          el.style.left = p[0] + "%";
          el.style.top = p[1] - 6 + "%";
          if (f < 1) requestAnimationFrame(mv);
          else {
            at = nx;
            setTimeout(hop, 1200 + Math.random() * 3000);
          }
        };
        requestAnimationFrame(mv);
      };
      setTimeout(hop, 800 + q * 900);
    });
  }
  /* ---------- toques ---------- */
  function scClick(e) {
    const S = scDefs()[scGo.k];
    if (!S) return;
    /* tocar no chão: andar até lá */
    if (e.target && e.target.id === "scOv") {
      const r = $("scSt").getBoundingClientRect(),
        p = [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100],
        ov = $("scOv");
      ov.insertAdjacentHTML("beforeend", `<i class="sctg" style="left:${p[0]}%;top:${p[1]}%" aria-hidden="true"></i>`);
      const tg = ov.lastElementChild;
      setTimeout(() => tg.remove(), 700);
      return scWalkTo(S, p);
    }
    const b = e.target.closest && e.target.closest("[data-sca]");
    if (!b) return;
    const a = b.dataset.sca;
    try {
      sfx("click");
    } catch (er) {}
    if (a === "sair") return scClose();
    if (a === "eu") return scPanel(`<div class="w2ph"><span class="w2pc">${pic(D[20])}</span><div><b>Tu, o Rui</b><small>Toca no chão para andares, ou numa sala para lá ires.</small></div></div>`);
    if (a === "casa") {
      $("scPc").innerHTML = scHome(S);
      return scSheet(false);
    }
    if (a === "sheet") {
      if (Date.now() < (scSheet.skip || 0)) return;
      const open = $("scP").classList.contains("min");
      if (open && !$("scPc").querySelector(".w2pl")) $("scPc").innerHTML = scHome(S);
      return scSheet(open);
    }
    if (a === "zoom") {
      const on = $("scW").classList.toggle("zm");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      setTimeout(() => scCenter(true), 30);
      return;
    }
    if (a.startsWith("v:")) {
      const i = +a.slice(2);
      if (D[i] && cnt[i]) view(i);
      return;
    }
    /* botões dentro do painel de baixo */
    if (b.closest("#scPc")) {
      if (a.startsWith("up:")) {
        const k = a.slice(3);
        baseUp(k);
        const z = (S.hot || []).find((o) => o.fn === "room:" + k);
        return z ? scHot(S, z.id) : null;
      }
      if (a === "golpes") {
        scClose();
        go("golpes");
        return setTimeout(() => {
          try {
            gsSet("plan");
          } catch (er) {}
        }, 60);
      }
      if (a === "phone") {
        scClose();
        phone("c");
        return $("dPhone").showModal();
      }
      if (a === "def") {
        scClose();
        return dfStart("base");
      }
      if (a === "garfam") {
        scClose();
        return w2Open("gar", "fam", "porta");
      }
      if (a === "dogpick") {
        scClose();
        go("mapa");
        return setTimeout(() => {
          try {
            msSet("base");
            const el = document.querySelector("#baseBox .dogbox");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (er) {}
        }, 80);
      }
      if (a === "dardo") {
        const v = [0, 5, 10, 15, 20, 25, 40, 50, 60][Math.floor(Math.random() * 9)];
        ST.drd = Math.max(ST.drd || 0, v);
        try {
          save();
        } catch (er) {}
        toast(v ? `🎯 ${v} pontos!${v >= 50 ? " Mesmo no centro!" : ""}` : "🎯 Falhaste o alvo. A Palmira riu-se.", v >= 50 ? "ok" : "");
        return scHot(S, "desc");
      }
      if (a.startsWith("go:")) return scGo(a.slice(3));
    }
    /* a navegação de cima muda logo de sala */
    if (b.closest("#scNav") && a.startsWith("go:")) return scGo(a.slice(3));
    /* o resto: primeiro anda-se até lá */
    const p = scSpot(S, a),
      run = () => scAct(S, a);
    if (p) return scWalkTo(S, p, run);
    run();
  }
  function scAct(S, a) {
    if (a.startsWith("go:")) {
      const v = a.slice(3);
      if (v === "sair") return scClose();
      return scGo(v);
    }
    if (a.startsWith("c:")) return scCardPanel(D[+a.slice(2)], "Alguém daqui que ainda não conheces. Abre pacotes para descobrires quem é.");
    if (a.startsWith("car:")) {
      const x = (S.cars || [])[+a.slice(4)];
      return scCardPanel(x && scCard(x[4], "car"), "Uma viatura que ainda não te saiu. Abre pacotes para a descobrires.");
    }
    if (a.startsWith("gen:")) {
      const x = (S.gen || [])[+a.slice(4)];
      return x && scPanel(`<div class="w2ph"><span class="w2pe">${x[4]}</span><div><b>${esc(x[5])}</b><small>${esc(x[6])}</small></div></div>`);
    }
    if (a === "dog") {
      if (S.dog && S.dog[6] === "@base") return scHot(S, "can");
      return scCardPanel(scDog(S), "No canil está um cão a olhar para ti. Ainda não o conheces.");
    }
    if (a === "dog2") return scCardPanel(S.dogIn && scCard(S.dogIn[2], "dog"), "Um cão a olhar para ti. Ainda não o conheces.");
    if (a === "free") return scPanel(`<div class="w2ph"><span class="w2pe">🅿️</span><div><b>Lugar livre</b><small>A viatura deste lugar anda na rua. Se calhar atrás de ti.</small></div></div>`);
    if (a.startsWith("hot:")) return scHot(S, a.slice(4));
  }
