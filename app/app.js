{
  const F = {
    V: {
      n: "A Dupla Venera",
      e: "💰",
      d: "Os assaltantes de bancos mais procurados da Invicta. Nunca disparam um tiro e nunca deixam rasto.",
      c: ["#d4a017", "#ffe9a8", "#3a2a05"],
      k: "#b8860b",
    },
    B: {
      n: "Ribeira & Baixa",
      e: "🌉",
      d: "Cais, bifanas, tuk-tuks e turistas distraídos entre a ponte de ferro e os Aliados.",
      c: ["#e9845b", "#ffd08a", "#b54a2c"],
      k: "#d9573a",
    },
    Fz: {
      n: "Foz & Boavista",
      e: "💎",
      d: "Marginal, mansões, influencers e o dinheiro mais antigo da cidade.",
      c: ["#5aa9e6", "#d4ebff", "#2a6fb0"],
      k: "#3d8bd9",
    },
    M: {
      n: "Matosinhos & Leça",
      e: "⚓",
      d: "Lota, praia de surf, contentores de Leixões e o NorteChopping.",
      c: ["#2bb3a3", "#c4f2e8", "#0f7468"],
      k: "#14a08f",
    },
    G: {
      n: "Gaia & Caves",
      e: "🍷",
      d: "Caves de vinho, barcos rabelos e o teleférico sobre o Douro.",
      c: ["#a33557", "#f6c0b0", "#5c1428"],
      k: "#b0304f",
    },
    L: {
      n: "Lei & Ordem",
      e: "🚓",
      d: "Guardas, inspetores, advogados e juízes que tentam pôr ordem na Invicta e apanhar a Dupla Venera.",
      c: ["#3d4fb5", "#b4c0ff", "#1c2565"],
      k: "#4d63e0",
    },
    C: {
      n: "Campanhã & Antas",
      e: "🐉",
      d: "A estação, o estádio, o metro e as bombas de gasolina abertas toda a noite.",
      c: ["#1d4ed8", "#c7d7ff", "#0b1f66"],
      k: "#2563eb",
    },
    car: {
      n: "Garagem",
      e: "🚗",
      d: "Carros de fuga, motas, barcos e uma carrinha do pão que ninguém manda parar.",
      c: ["#141a36", "#3c4a80", "#0b0f22"],
      k: "#e67e22",
    },
    gun: {
      n: "Arsenal",
      e: "🎯",
      d: "Do martelinho de São João à granada de fumo. A Dupla Venera nunca disparou um tiro, mas gosta de estar preparada.",
      c: ["#2a0b14", "#8e1b3a", "#1a050b"],
      k: "#c0392b",
    },
    gear: {
      n: "Equipamento",
      e: "🧰",
      d: "Disfarces, ferramentas e tecnologia para abrir qualquer cofre da Invicta.",
      c: ["#0b2333", "#1f6f8b", "#06141d"],
      k: "#1f8fa8",
    },
    event: {
      n: "Eventos",
      e: "🎆",
      d: "Acontecimentos da cidade. Enquanto tiveres a carta, dão bónus aos golpes.",
      c: ["#0f1530", "#3a2a63", "#080c1c"],
      k: "#ff5d8f",
    },
    brand: {
      n: "Marcas",
      e: "🏷️",
      d: "Vinte negócios da Invicta. Com a carta, podes comprar o negócio no mapa e recolher o rendimento.",
      c: ["#3b2a63", "#f0a35e", "#1c1430"],
      k: "#c9971c",
    },
  };
  const SK = ["#f3cfb0", "#e3b088", "#c98b55", "#94603a", "#62402a", "#3f291b"];
  const STN = ["Astúcia", "Músculo", "Condução", "Lábia"];
  const D = [
    [
      "Zé Moreira",
      "Zé Tripeiro",
      "B",
      "Lendária",
      "Rei das bifanas e das apostas",
      "Vende bifanas no cais e aceita apostas em tudo: futebol, regatas e na cor do próximo barco rabelo.",
      [8, 7, 3, 10],
      "Ribeira",
      "🥩 Bifanas Tonga",
      {
        s: 1,
        h: "short",
        hc: "#bdbdbd",
        b: "must",
        o: "#f2efe8",
        m: "smile",
        t: "flat",
        tc: "#2f2f33",
        a: ["chain"],
        eye: "#4a3020",
        brow: 3.8,
      },
    ],
    [
      "Inês Pacheco",
      "Gaivota",
      "B",
      "Épica",
      "Carteirista da ponte",
      "Rouba carteiras no tabuleiro da ponte e desaparece entre os turistas como uma gaivota.",
      [9, 4, 7, 8],
      "Ribeira",
      "🚕 Bolta",
      { s: 0, h: "short", hc: "#5a3b22", o: "#4f7cac", m: "smirk", t: "band", tc: "#c0392b", a: ["hoops"], eye: "#6b4a2a" },
    ],
    [
      "Tó Ferreira",
      "O Fado",
      "B",
      "Rara",
      "Fadista do cais",
      "Canta fado para os turistas enquanto o sobrinho lhes vende passeios que ninguém pediu.",
      [8, 3, 2, 9],
      "Ribeira",
      "🍺 Súper Bóca",
      { s: 1, h: "slick", hc: "#e8e8e8", o: "#161616", m: "flat", eye: "#3e6b8a" },
    ],
    [
      "Dona Glória",
      "A Rádio do Bolhão",
      "B",
      "Comum",
      "Vendedora do mercado",
      "Sabe quem deve dinheiro a quem em toda a Baixa e cobra a informação em grelos.",
      [10, 3, 1, 9],
      "Bolhão",
      "☕ Café Majestoso",
      { s: 1, h: "curly", hc: "#cfcfcf", o: "#2c3e50", m: "smile", t: "wrap", tc: "#c0392b", a: ["hoops"] },
    ],
    [
      "Kevin Sousa",
      "Tuk-Tuk",
      "B",
      "Comum",
      "Motorista de tuk-tuk",
      "Faz tours exclusivos pela Baixa e cobra o dobro a quem não fala português.",
      [6, 4, 8, 8],
      "Baixa",
      "🚕 Bolta",
      { s: 1, h: "buzz", hc: "#3b2a1a", o: "#f1c40f", m: "grin", t: "cap", tc: "#1f4e9c", a: ["shades"] },
    ],
    [
      "Wadilla Amorim",
      "A Rainha do Golpe",
      "V",
      "Mítica",
      "Assaltante de bancos",
      "A melhor assaltante da Invicta e metade da Dupla Venera. Entra em qualquer banco como se fosse a dona, sai antes do alarme e só confia no Rui, o namorado.",
      [10, 6, 9, 10],
      "Foz",
      "🏦 Caixa Geral de Desconfiança (o alvo)",
      {
        sk: "#a86f47",
        h: "part",
        hc: "#15131a",
        tank: 1,
        o: "#141414",
        m: "soft",
        wing: 1,
        a: ["stud", "mole", "frek"],
        eye: "#2e1a10",
        brow: 3.3,
        lips: "#a65a5c",
      },
    ],
    [
      "Afonso Brandão",
      "O Comendador",
      "Fz",
      "Lendária",
      "Herdeiro têxtil",
      "Herdou três fábricas têxteis, duas casas na Foz e nenhuma pergunta respondida.",
      [10, 3, 4, 10],
      "Foz",
      "🏦 Caixa Geral de Desconfiança",
      { s: 0, h: "slick", hc: "#cfcfcf", b: "must", o: "#1f2a44", suit: 1, m: "flat", eye: "#3e6b8a" },
    ],
    [
      "Matilde Sá Couto",
      "@matilde.foz",
      "Fz",
      "Épica",
      "Influencer",
      "Tem 800 mil seguidores, um patrocínio da VÓS e um segredo para cada stories.",
      [7, 2, 6, 10],
      "Foz",
      "📶 VÓS",
      { s: 0, h: "long", hc: "#e3c07a", o: "#ff9ec7", m: "smile", a: ["shades", "hoops"] },
    ],
    [
      "Duarte Lencastre",
      "O Corretor",
      "Fz",
      "Rara",
      "Imobiliário de luxo",
      "Vende vistas de mar na Boavista em prédios que ainda não existem.",
      [9, 3, 5, 9],
      "Boavista",
      "🏦 Caixa Geral de Desconfiança",
      { s: 1, h: "slick", hc: "#5a3e2b", b: "stub", o: "#c8b49a", suit: 1, m: "grin" },
    ],
    [
      "Lourenço Vasconcelos",
      "Lolo",
      "Fz",
      "Comum",
      "Filho do Comendador",
      "Coleciona multas de estacionamento na Boavista como quem coleciona cartas.",
      [4, 4, 9, 6],
      "Boavista",
      "⛽ Gulp",
      { s: 0, h: "curly", hc: "#e8c77c", o: "#ff7eb6", m: "smirk", a: ["shades"] },
    ],
    [
      "Albano Lopes",
      "Mestre Peixe-Espada",
      "M",
      "Lendária",
      "Dono da lota",
      "O peixe chega de manhã à lota de Matosinhos. As caixas mais pesadas chegam à noite.",
      [9, 8, 6, 7],
      "Matosinhos",
      "🍺 Súper Bóca",
      { s: 2, h: "short", hc: "#dcdcdc", b: "full", o: "#1f4e9c", m: "flat", t: "beanie", tc: "#1f3d7a" },
    ],
    [
      "Sónia Rocha",
      "Leixões",
      "M",
      "Épica",
      "Estivadora",
      "Sabe que contentor de Leixões abre com que chave, e quanto custa esquecer-se disso.",
      [8, 8, 7, 6],
      "Leixões",
      "⛽ Gulp",
      { s: 2, h: "bun", hc: "#141414", o: "#ff7f11", m: "flat", a: ["hoops"] },
    ],
    [
      "Rúben Nogueira",
      "Surf",
      "M",
      "Rara",
      "Surfista e estafeta",
      "Apanha ondas em Matosinhos de manhã e entrega encomendas sem remetente à tarde.",
      [6, 7, 8, 7],
      "Matosinhos",
      "🚕 Bolta",
      { s: 2, h: "slick", hc: "#151515", b: "stub", o: "#1f8a7d", p: 1, m: "smirk", a: ["chain"] },
    ],
    [
      "Rosa da Grelha",
      "Dona Rosa",
      "M",
      "Comum",
      "Assadora de sardinhas",
      "Grelha sardinhas na mesma rua há 40 anos e não esquece uma cara nem uma dívida.",
      [7, 6, 2, 9],
      "Matosinhos",
      "🍺 Súper Bóca",
      { s: 1, h: "curly", hc: "#3b2a1a", o: "#e74c3c", m: "smile", a: ["pearl"] },
    ],
    [
      "Bruno Seixas",
      "Olho de Vidro",
      "M",
      "Comum",
      "Segurança do NorteChopping",
      "Vê tudo pelas câmaras do NorteChopping e vende os melhores momentos a quem pagar.",
      [7, 7, 4, 5],
      "NorteChopping",
      "🛍️ NorteChopping",
      { s: 3, h: "buzz", hc: "#111", o: "#1b1b1b", suit: 1, m: "flat", a: ["shades"] },
    ],
    [
      "Leonor Sandemónio",
      "A Baronesa",
      "G",
      "Lendária",
      "Dona das caves",
      "O vinho dela envelhece vinte anos nas caves de Gaia. Os segredos, ainda mais.",
      [10, 3, 3, 10],
      "Gaia",
      "🍷 Caves Sandemónio",
      { s: 0, h: "bun", hc: "#e2e2e2", o: "#5c1428", m: "smirk", a: ["pearl"] },
    ],
    [
      "Vasco Pinto",
      "Rabelo",
      "G",
      "Épica",
      "Capitão de barco rabelo",
      "Leva barris rio acima para os turistas e outras coisas rio abaixo para os amigos.",
      [7, 8, 9, 6],
      "Gaia",
      "🍷 Caves Sandemónio",
      { s: 2, h: "short", hc: "#4a3728", b: "full", o: "#23395d", m: "flat", t: "capt" },
    ],
    [
      "Catarina Lopes",
      "Teleférico",
      "G",
      "Rara",
      "Hacker",
      "Pirateia as redes da Ribeira a partir de uma cabine do teleférico de Gaia.",
      [10, 2, 4, 7],
      "Gaia",
      "📶 VÓS",
      { s: 0, h: "bun", hc: "#7a2ea8", o: "#222", m: "smile", a: ["shades"] },
    ],
    [
      "Hugo Ramalho",
      "Guia Hugo",
      "G",
      "Comum",
      "Guia das provas de vinho",
      "Explica as castas com toda a paciência até às onze. Depois disso, não explica nada.",
      [6, 3, 2, 9],
      "Gaia",
      "🍷 Caves Sandemónio",
      { s: 1, h: "slick", hc: "#6b4f3a", o: "#7b1e3a", m: "grin" },
    ],
    [
      "Fausto Meireles",
      "Senhor Contingente",
      "G",
      "Comum",
      "Gerente de supermercado",
      "Gerente do Contingente de Gaia. Faz descontos aos amigos e encurta os prazos de validade aos inimigos.",
      [7, 4, 3, 8],
      "Gaia",
      "🛒 Contingente",
      { s: 1, h: "bald", hc: "#333", o: "#d62828", m: "smirk", b: "must" },
    ],
    [
      "Rui Venera",
      "O Cofre",
      "V",
      "Mítica",
      "Assaltante de bancos",
      "O melhor arrombador da Invicta e a outra metade da Dupla Venera. Abre qualquer cofre de sorriso na cara, nunca deixa ninguém para trás e faz tudo pela Wadilla, a namorada.",
      [10, 8, 10, 9],
      "Baixa",
      "🏦 Caixa Geral de Desconfiança (o alvo)",
      {
        sk: "#dcae88",
        h: "crop",
        hc: "#17110d",
        b: "boxed",
        o: "#f3efe6",
        shirt: "open",
        m: "fullsmirk",
        eyeH: 1,
        browB: 1,
        bad: 1,
        tilt: -6,
        a: ["silver", "tat"],
        eye: "#2e1c12",
        lips: "#b4786a",
      },
    ],
    [
      "Nuno Almeida",
      "O Cabo",
      "L",
      "Épica",
      "Cabo da GNI",
      "Anda há anos atrás da Dupla Venera. Sabe de cor a lei dos fitofarmacêuticos, mas ainda não descobriu como eles abrem os cofres.",
      [9, 8, 8, 7],
      "Campanhã",
      "🥪 Café Santiaguinho",
      { s: 1, h: "buzz", hc: "#2b1d14", b: "stub", o: "#2f4f3a", m: "smile" },
    ],
    [
      "Helena Barros",
      "A Inspetora",
      "L",
      "Lendária",
      "Inspetora da Judiciária",
      "Nunca fechou um caso pela metade. O único que lhe falta é o da Dupla Venera, e tem a fotografia deles na parede.",
      [10, 6, 7, 7],
      "Baixa",
      "🥩 Bifanas Tonga",
      { s: 2, h: "braids", hc: "#1a1a1a", o: "#1f2a44", m: "flat", a: ["badge"] },
    ],
    [
      "Beatriz Valente",
      "A Doutora",
      "L",
      "Rara",
      "Advogada de defesa",
      "Tira clientes de qualquer cela, desde que paguem em notas e não façam perguntas.",
      [9, 2, 3, 10],
      "Baixa",
      "🏦 Caixa Geral de Desconfiança",
      { s: 0, h: "long", hc: "#3b1f1a", o: "#2b2d42", suit: 1, m: "smirk", a: ["pearl"] },
    ],
    [
      "Mário Teixeira",
      "Meritíssimo",
      "L",
      "Comum",
      "Juiz do tribunal",
      "Severo no tribunal de manhã e sócio do FC Dragoeiro à tarde.",
      [9, 3, 2, 8],
      "Estádio do Dragoeiro",
      "🐉 FC Dragoeiro",
      { s: 1, h: "short", hc: "#bbbbbb", o: "#111", m: "flat", b: "must" },
    ],
  ].map((x, i) => ({
    i,
    no: String(i + 1).padStart(2, "0"),
    nm: x[0],
    nk: x[1],
    f: x[2],
    r: x[3],
    role: x[4],
    bio: x[5],
    st: x[6],
    pl: x[7],
    br: x[8],
    lk: x[9],
  }));
  const IT = [
    [
      "Renô Clio Turbo",
      "Renô",
      "car",
      "Comum",
      "Utilitário",
      "O carro mais roubado do país e, por isso mesmo, o que ninguém estranha à porta de um banco.",
      [6, 5, 9, 5],
      "🚗 Renô",
      { body: "hatch", col: "#c0392b" },
    ],
    [
      "Fiat Pontapé",
      "Fiat",
      "car",
      "Comum",
      "Utilitário",
      "Pega à terceira, trava à quarta e nunca deixa ninguém ficar mal. Quase nunca.",
      [4, 4, 10, 5],
      "🚗 Fiat",
      { body: "hatch", col: "#f4d03f" },
    ],
    [
      "Seat Ibisa FR",
      "Seat",
      "car",
      "Comum",
      "Desportivo de bairro",
      "Jantes de 18, escape barulhento e um autocolante do Porto no vidro de trás.",
      [7, 4, 5, 5],
      "🚗 Seat",
      { body: "hatch", col: "#2e86de" },
    ],
    [
      "Mota Yamaro de Entregas",
      "Yamaro",
      "car",
      "Comum",
      "Mota",
      "Corta o trânsito da VCI como faca em manteiga e ainda chega com a pizza quente.",
      [8, 3, 8, 1],
      "🏍️ Yamaro",
      { body: "moto", col: "#e74c3c" },
    ],
    [
      "BMV Série 3 Tuga",
      "BMV",
      "car",
      "Rara",
      "Berlina",
      "Comprado em segunda mão a um emigrante, com luzes azuis por baixo e GPS em francês.",
      [8, 6, 6, 5],
      "🚗 BMV",
      { body: "sedan", col: "#22262e" },
    ],
    [
      "Carrinha Pão Quente",
      "Furgão",
      "car",
      "Rara",
      "Carrinha disfarçada",
      "Ninguém manda parar a carrinha do pão às seis da manhã. É esse o plano.",
      [5, 8, 10, 8],
      "🚐 Furgão",
      { body: "van", col: "#f3d9b1" },
    ],
    [
      "Carro-Patrulha",
      "Polícia",
      "car",
      "Rara",
      "Veículo da autoridade",
      "O carro da Inspetora Helena. Se o vês no retrovisor, já é tarde.",
      [8, 8, 1, 4],
      "🚓 Judiciária",
      { body: "police", col: "#f4f6f9", law: 1 },
    ],
    [
      "Mercedez Galopão",
      "Mercedez",
      "car",
      "Épica",
      "Jipe de luxo",
      "O jipe preferido da Foz. Blindado por dentro e vaidoso por fora.",
      [6, 10, 4, 5],
      "🚙 Mercedez",
      { body: "suv", col: "#2d3436" },
    ],
    [
      "Tuk-Tuk Turbo",
      "Tuk-Tuk",
      "car",
      "Épica",
      "Veículo turístico",
      "Por fora, um passeio pela Ribeira. Por dentro, um motor de mota de 600 cc.",
      [7, 4, 10, 3],
      "🛺 Tuk-Tuk",
      { body: "tuk", col: "#f1c40f" },
    ],
    [
      "Rabelo a Motor",
      "Rabelo",
      "car",
      "Épica",
      "Barco",
      "Parece um barco de vinho do Porto. Esconde um motor fora de borda e um fundo falso.",
      [5, 7, 9, 8],
      "⛵ Rabelo",
      { body: "boat", col: "#8e5a2b" },
    ],
    [
      "Porxe 911 Invicta",
      "Porxe",
      "car",
      "Lendária",
      "Superdesportivo",
      "Vai de zero a cem antes de o alarme acabar de tocar.",
      [10, 6, 3, 2],
      "🏎️ Porxe",
      { body: "sport", col: "#e67e22" },
    ],
    [
      "Lancha Leixões 900",
      "Lancha",
      "car",
      "Lendária",
      "Lancha rápida",
      "Da Ribeira a Leixões em oito minutos, com a guarda costeira a ver só a espuma.",
      [10, 6, 6, 4],
      "🚤 Lancha",
      { body: "speed", col: "#ecf0f1" },
    ],
    [
      "Martelinho de São João",
      "Brinquedo",
      "gun",
      "Comum",
      "Arma ridícula",
      "Não magoa ninguém, mas ninguém resiste a rir. Distração garantida.",
      [1, 2, 9, 3],
      "🎉 São João",
      { ic: "hammer" },
    ],
    [
      "Taco de Basebol do Lolo",
      "Taco",
      "gun",
      "Comum",
      "Arma de contacto",
      "Nunca bateu numa bola. Vive no banco de trás do descapotável.",
      [6, 2, 5, 7],
      "🏏 Foz",
      { ic: "bat" },
    ],
    [
      "Pistola de Paintball",
      "Paintball",
      "gun",
      "Comum",
      "Arma de distração",
      "Tinta cor-de-rosa nas câmaras de segurança e o problema fica resolvido.",
      [2, 6, 6, 4],
      "🎨 Paintball",
      { ic: "paint" },
    ],
    [
      "Rede do Mestre Albano",
      "Rede",
      "gun",
      "Rara",
      "Arma de captura",
      "Já apanhou sardinhas, um tubarão e um segurança do NorteChopping.",
      [4, 4, 6, 5],
      "🐟 Matosinhos",
      { ic: "net" },
    ],
    [
      "Pistola de Bolso",
      "Pistola",
      "gun",
      "Rara",
      "Arma de fogo",
      "Fica sempre no coldre. A Dupla Venera nunca disparou um tiro.",
      [7, 6, 7, 8],
      "🔒 Coldre",
      { ic: "pistol" },
    ],
    [
      "Caçadeira do Avô",
      "Caçadeira",
      "gun",
      "Rara",
      "Arma de fogo",
      "Vem de uma quinta de Trás-os-Montes e assusta mais pelo barulho do que pelo resto.",
      [8, 5, 2, 9],
      "🌾 Quinta",
      { ic: "shotgun" },
    ],
    [
      "Bastão Elétrico",
      "Bastão",
      "gun",
      "Épica",
      "Arma de neutralização",
      "Um toque e o segurança tira uma sesta de vinte minutos.",
      [7, 1, 7, 7],
      "⚡ Choque",
      { ic: "baton" },
    ],
    [
      "Granada de Fumo Nevoeiro",
      "Fumo",
      "gun",
      "Lendária",
      "Arma tática",
      "Cria um nevoeiro do Douro em três segundos. Ideal para sair pela porta da frente sem ser visto.",
      [3, 7, 10, 6],
      "🌫️ Douro",
      { ic: "smoke" },
    ],
    [
      "Máscaras de São João",
      "Disfarce",
      "gear",
      "Comum",
      "Disfarce",
      "Ninguém estranha máscaras em junho. Em dezembro já é mais complicado.",
      [5, 7, 1, 9],
      "🎭 São João",
      { ic: "mask" },
    ],
    [
      "Saco de Lona",
      "Transporte",
      "gear",
      "Comum",
      "Transporte",
      "Cabe um milhão em notas de vinte. Testado e confirmado.",
      [7, 6, 1, 3],
      "💶 Notas",
      { ic: "bag" },
    ],
    [
      "Fato de Turista",
      "Disfarce",
      "gear",
      "Comum",
      "Disfarce",
      "Chapéu, máquina fotográfica e sandálias com meias. Invisível em qualquer rua da Ribeira.",
      [5, 10, 2, 2],
      "📸 Ribeira",
      { ic: "tourist" },
    ],
    [
      "Maçarico",
      "Ferramenta",
      "gear",
      "Rara",
      "Ferramenta",
      "Corta o aço de um cofre em doze minutos. Treze se estiver a chover.",
      [9, 3, 5, 4],
      "🔥 Oficina",
      { ic: "torch" },
    ],
    [
      "Scanner de Rádio",
      "Comunicações",
      "gear",
      "Rara",
      "Comunicações",
      "Ouve as conversas da Judiciária antes de a própria Judiciária as ouvir.",
      [8, 8, 8, 3],
      "📻 Frequências",
      { ic: "radio" },
    ],
    [
      "Pen do Hacker",
      "Tecnologia",
      "gear",
      "Rara",
      "Tecnologia",
      "Feita pela Catarina Teleférico. Desliga qualquer câmara da Baixa com um clique.",
      [8, 9, 10, 5],
      "💻 Teleférico",
      { ic: "usb" },
    ],
    [
      "Plantas do Banco",
      "Informação",
      "gear",
      "Épica",
      "Informação",
      "Todas as condutas, saídas e cofres da Caixa Geral de Desconfiança, desenhados à mão.",
      [10, 8, 4, 6],
      "🏦 O alvo",
      { ic: "plans" },
    ],
    [
      "Chave-Mestra",
      "Ferramenta",
      "gear",
      "Lendária",
      "Ferramenta",
      "Ninguém sabe quem a fez. Abre todas as portas da Invicta, até as da Sé.",
      [10, 9, 6, 10],
      "🗝️ Mistério",
      { ic: "key" },
    ],
  ];
  IT.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      kind: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      br: x[7],
      lk: x[8],
    });
  });
  const STL = {
    car: ["Velocidade", "Resistência", "Discrição", "Lugares"],
    gun: ["Poder", "Alcance", "Discrição", "Intimidação"],
    gear: ["Utilidade", "Discrição", "Tecnologia", "Estilo"],
  };
  function wheel(x, y, r) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#121318"/><circle cx="${x}" cy="${y}" r="${r * 0.82}" fill="none" stroke="#2a2c33" stroke-width="${r * 0.12}"/><circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="#c9ced8"/><g stroke="#7d828f" stroke-width="${(r * 0.12).toFixed(1)}" stroke-linecap="round">${[0, 72, 144, 216, 288].map((a) => `<path d="M${x} ${y}l${(Math.cos((a * Math.PI) / 180) * r * 0.5).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r * 0.5).toFixed(1)}"/>`).join("")}</g><circle cx="${x}" cy="${y}" r="${r * 0.16}" fill="#3a3d46"/><path d="M${x - r * 0.4} ${y - r * 0.3}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.6} ${-r * 0.2}" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/>`;
  }
  function carArt(c, u) {
    const L = c.lk,
      col = L.col,
      dk = shade(col, 0.72),
      gl = "#bfe3ff",
      water = L.body === "boat" || L.body === "speed" || L.body === "jet";
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a36"/><stop offset="1" stop-color="#3c4a80"/></linearGradient><radialGradient id="${u}l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(col, 1.35)}"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, 0.58)}"/></linearGradient><linearGradient id="${u}bm" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff7c2" stop-opacity=".55"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></linearGradient></defs>
  <rect width="200" height="240" fill="url(#${u}n)"/><circle cx="40" cy="40" r="14" fill="#f4f1de" opacity=".9"/>
  <g fill="#0f1430" opacity=".9"><path d="M0 150V112h18v-10l9-7 9 7v10h14V92l10-8 10 8v58Z"/><path d="M120 150V104h14V84h6V70h4v14h6v20h16v-8l9-7 9 7v58Z"/></g>
  <circle cx="172" cy="96" r="30" fill="url(#${u}l)"/><path d="M172 98v62" stroke="#0b0f22" stroke-width="3"/><path d="M164 96h16" stroke="#0b0f22" stroke-width="4" stroke-linecap="round"/>`;
    s += water
      ? `<rect y="168" width="200" height="72" fill="#1b5b86"/><path d="M0 184q25-6 50 0t50 0 50 0 50 0M0 206q25-6 50 0t50 0 50 0 50 0" stroke="#7cc6e0" stroke-width="2" fill="none" opacity=".5"/>`
      : `<rect y="190" width="200" height="50" fill="#262a35"/><path d="M0 214h200" stroke="#f2c94c" stroke-width="3" stroke-dasharray="16 12"/><rect y="186" width="200" height="5" fill="#4a4f5e"/>`;
    s += `<ellipse cx="100" cy="${water ? 190 : 200}" rx="86" ry="6" fill="#000" opacity=".35"/>`;
    const B = {
      hatch: () =>
        `<path d="M28 196V172Q30 158 50 156L72 130Q78 124 92 124H128Q140 124 148 134L166 156Q178 158 178 172V196Z" fill="url(#${u}p)"/><path d="M78 132H104V154H62Z" fill="${gl}" opacity=".85"/><path d="M110 132H128Q136 132 142 140L152 154H110Z" fill="${gl}" opacity=".85"/><path d="M30 176H176" stroke="${dk}" stroke-width="3"/>${wheel(60, 196, 15)}${wheel(146, 196, 15)}<circle cx="172" cy="166" r="4" fill="#fff7c2"/><rect x="28" y="164" width="5" height="8" fill="#e63946"/>`,
      sedan: () =>
        `<path d="M16 196V176Q18 164 36 162L60 136Q66 130 80 130H122Q134 130 142 140L158 160L182 162Q188 164 188 176V196Z" fill="url(#${u}p)"/><path d="M66 138H98V160H50Z" fill="${gl}" opacity=".85"/><path d="M104 138H122Q130 138 136 146L146 160H104Z" fill="${gl}" opacity=".85"/><path d="M18 180H186" stroke="${dk}" stroke-width="3"/><path d="M30 194h150" stroke="#4dd0ff" stroke-width="3" opacity=".8"/>${wheel(52, 196, 15)}${wheel(158, 196, 15)}<circle cx="183" cy="170" r="4" fill="#fff7c2"/>`,
      police: () =>
        `<path d="M16 196V176Q18 164 36 162L60 136Q66 130 80 130H122Q134 130 142 140L158 160L182 162Q188 164 188 176V196Z" fill="url(#${u}p)"/><rect x="16" y="170" width="172" height="10" fill="#1f4e9c"/><rect x="78" y="122" width="22" height="8" rx="2" fill="#e63946"/><rect x="100" y="122" width="22" height="8" rx="2" fill="#3a86ff"/><path d="M66 138H98V160H50Z" fill="${gl}" opacity=".85"/><path d="M104 138H122Q130 138 136 146L146 160H104Z" fill="${gl}" opacity=".85"/>${wheel(52, 196, 15)}${wheel(158, 196, 15)}<circle cx="183" cy="168" r="4" fill="#fff7c2"/>`,
      sport: () =>
        `<path d="M12 198V186Q14 176 34 174L70 154Q80 148 96 148H126Q142 150 154 160L182 172Q192 176 192 188V198Z" fill="url(#${u}p)"/><path d="M80 156H126Q138 156 146 164L152 172H66Z" fill="${gl}" opacity=".85"/><path d="M14 188H190" stroke="${dk}" stroke-width="3"/><path d="M16 176l-8-6h18Z" fill="${dk}"/>${wheel(50, 198, 14)}${wheel(160, 198, 14)}<circle cx="186" cy="182" r="3.5" fill="#fff7c2"/>`,
      suv: () =>
        `<circle cx="22" cy="166" r="13" fill="#121318"/><path d="M26 198V146Q26 136 36 136H58L64 114H148Q156 114 160 122L168 144L176 146Q182 148 182 158V198Z" fill="url(#${u}p)"/><path d="M70 120H102V142H64Z" fill="${gl}" opacity=".8"/><path d="M108 120H146Q152 120 155 128L160 142H108Z" fill="${gl}" opacity=".8"/><path d="M28 168H180" stroke="${shade(col, 1.6)}" stroke-width="2"/>${wheel(58, 198, 17)}${wheel(152, 198, 17)}<rect x="176" y="152" width="6" height="8" fill="#fff7c2"/>`,
      van: () =>
        `<path d="M14 198V114Q14 104 24 104H148Q158 104 164 114L184 150Q190 154 190 166V198Z" fill="url(#${u}p)"/><path d="M152 112L176 150H152Z" fill="${gl}" opacity=".85"/><rect x="14" y="160" width="176" height="12" fill="#c0392b"/><text x="80" y="144" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="17" fill="#7a3b12">PÃO QUENTE</text><text x="80" y="128" text-anchor="middle" font-size="16">🥖</text>${wheel(48, 198, 16)}${wheel(158, 198, 16)}<circle cx="186" cy="176" r="4" fill="#fff7c2"/>`,
      moto: () =>
        `${wheel(52, 196, 18)}${wheel(150, 196, 18)}<path d="M52 196L86 158H126L150 196" stroke="#2d3436" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M84 156Q102 140 128 148L124 162H90Z" fill="url(#${u}p)"/><path d="M70 152h26" stroke="#111" stroke-width="8" stroke-linecap="round"/><rect x="40" y="120" width="36" height="30" rx="4" fill="#c0392b"/><text x="58" y="141" text-anchor="middle" font-size="14">🍕</text><path d="M130 146l14-16h10" stroke="#2d3436" stroke-width="4" fill="none"/><circle cx="150" cy="150" r="4" fill="#fff7c2"/>`,
      tuk: () =>
        `<path d="M42 136L52 104H138L148 136" fill="#1c1c1c"/><path d="M40 104H150" stroke="#111" stroke-width="5"/><path d="M28 198V152Q28 138 44 136H120Q140 136 150 152L168 178Q172 186 172 198Z" fill="url(#${u}p)"/><path d="M48 142H84V172H40Z" fill="${gl}" opacity=".5"/><text x="110" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#7a5a00" font-family="Inter,sans-serif">TOURS</text>${wheel(58, 198, 14)}${wheel(150, 198, 14)}<circle cx="168" cy="182" r="4" fill="#fff7c2"/>`,
      boat: () =>
        `<path d="M100 186V80" stroke="#3b2a1a" stroke-width="4"/><rect x="66" y="86" width="66" height="70" fill="#f3e9d2"/><rect x="66" y="112" width="66" height="10" fill="#8e1b3a"/><path d="M14 176Q100 204 188 176L178 196Q100 214 26 196Z" fill="url(#${u}p)"/><path d="M16 178Q100 202 186 178" stroke="${shade(col, 1.5)}" stroke-width="3" fill="none"/><g fill="#6b3f1d" stroke="#3b2a1a"><ellipse cx="50" cy="176" rx="12" ry="9"/><ellipse cx="150" cy="176" rx="12" ry="9"/></g>`,
      speed: () =>
        `<path d="M10 186L172 170Q194 170 196 180L184 196H36Z" fill="url(#${u}p)"/><path d="M14 186L190 178" stroke="#e63946" stroke-width="5"/><path d="M110 170L126 152H150L158 170Z" fill="${gl}" opacity=".8"/><g fill="#fff" opacity=".8"><circle cx="18" cy="190" r="7"/><circle cx="8" cy="182" r="5"/><circle cx="26" cy="198" r="5"/></g>`,
      tram: () =>
        `<path d="M0 94H200" stroke="#2b2f3a" stroke-width="1.5"/><path d="M100 122V96M86 96h28" stroke="#2b2f3a" stroke-width="3"/><path d="M18 128Q100 110 182 128V134H18Z" fill="${dk}"/><rect x="22" y="128" width="156" height="64" rx="8" fill="url(#${u}p)"/><rect x="22" y="164" width="156" height="9" fill="#8e1b3a"/>${[34, 62, 90, 118, 146].map((x) => `<rect x="${x}" y="138" width="22" height="20" rx="3" fill="${gl}" opacity=".85"/>`).join("")}<rect x="86" y="112" width="28" height="12" rx="2" fill="#151515"/><text x="100" y="122" text-anchor="middle" font-family="monospace" font-size="10" fill="#ffd166">22</text><rect x="22" y="186" width="156" height="6" fill="#3b2a1a"/>${wheel(54, 195, 9)}${wheel(146, 195, 9)}`,
      funi: () =>
        `<path d="M0 206L200 126V240H0Z" fill="#5b4a3a"/><path d="M0 200L200 120M0 208L200 128" stroke="#9aa3b1" stroke-width="3"/><g transform="translate(100 162) rotate(-21.8)"><rect x="-58" y="-46" width="116" height="44" rx="6" fill="url(#${u}p)"/>${[-48, -22, 4, 30].map((x) => `<rect x="${x}" y="-38" width="18" height="18" rx="2" fill="${gl}" opacity=".85"/>`).join("")}<rect x="-58" y="-10" width="116" height="6" fill="${dk}"/>${wheel(-36, 2, 7)}${wheel(36, 2, 7)}</g>`,
      scoot: () =>
        `${wheel(62, 196, 12)}${wheel(146, 196, 12)}<path d="M62 188H138" stroke="url(#${u}p)" stroke-width="9" stroke-linecap="round"/><rect x="72" y="178" width="44" height="8" rx="3" fill="#2b2f3a"/><path d="M140 190L128 108" stroke="${dk}" stroke-width="6" stroke-linecap="round"/><path d="M114 106H142" stroke="#2b2f3a" stroke-width="6" stroke-linecap="round"/><rect x="128" y="124" width="14" height="20" rx="3" fill="#f4f6f9"/><path d="M131 138h8" stroke="#e63946" stroke-width="3"/>`,
      vespa: () =>
        `${wheel(58, 198, 14)}${wheel(146, 198, 14)}<path d="M40 196Q38 160 70 156H112Q132 156 138 176L150 196Z" fill="url(#${u}p)"/><path d="M62 156Q66 140 92 140H112Q118 140 116 156Z" fill="#6b3e26"/><path d="M128 176L142 112" stroke="url(#${u}p)" stroke-width="12" stroke-linecap="round"/><path d="M130 110H156" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><circle cx="152" cy="122" r="7" fill="#fff7c2" stroke="#c9ced8" stroke-width="2"/><path d="M44 182H140" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M128 176Q150 172 160 196H138Z" fill="url(#${u}p)"/>`,
    };
    const beam = !water && !NOB.has(L.body) ? `<path d="M184 170L200 150V200Z" fill="url(#${u}bm)"/>` : "";
    const shine =
      !water && !NOB.has(L.body)
        ? `<path d="M36 ${L.body === "sport" ? 182 : 172}Q100 ${L.body === "sport" ? 172 : 160} 176 ${L.body === "sport" ? 182 : 172}" stroke="#fff" stroke-width="2.2" opacity=".35" fill="none"/>`
        : "";
    return s + (cb7(L.body, u, col, dk, gl, wheel, L) || (B[L.body] || B.hatch)()) + livery(L) + shine + beam + "</svg>";
  }
  function iconArt(c, u) {
    const g = c.kind === "gun",
      c1 = g ? "#2a0b14" : "#0b2333",
      c2 = g ? "#8e1b3a" : "#1f6f8b",
      L = c.lk;
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}r" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient><pattern id="${u}s" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v14" stroke="#fff" stroke-opacity=".05" stroke-width="6"/></pattern><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}r)"/><rect width="200" height="240" fill="url(#${u}s)"/><ellipse cx="100" cy="200" rx="64" ry="8" fill="#000" opacity=".3"/>`;
    const I = {
      hammer: `<g transform="rotate(-30 100 130)"><rect x="93" y="104" width="14" height="96" rx="6" fill="#f1c40f"/><rect x="54" y="72" width="92" height="40" rx="16" fill="#e74c3c"/><g stroke="#b8262f" stroke-width="3">${[70, 82, 94, 106, 118, 130].map((x) => `<path d="M${x} 76v32"/>`).join("")}</g><rect x="48" y="76" width="12" height="32" rx="5" fill="#3498db"/><rect x="140" y="76" width="12" height="32" rx="5" fill="#3498db"/></g>`,
      bat: `<path d="M54 204L70 212L156 66Q162 50 150 46Q138 42 132 56Z" fill="#c8893d"/><path d="M58 200l14 8M62 192l14 8M66 184l14 8" stroke="#2d2d2d" stroke-width="4"/><path d="M140 52l8 4" stroke="#fff" stroke-width="3" opacity=".5"/>`,
      paint: `<g fill="#ff5d8f"><circle cx="40" cy="70" r="12"/><circle cx="56" cy="58" r="5"/></g><g fill="#3ae0c4"><circle cx="160" cy="180" r="12"/><circle cx="176" cy="166" r="5"/></g><rect x="50" y="110" width="110" height="30" rx="8" fill="#4a4f5e"/><rect x="150" y="116" width="34" height="12" rx="4" fill="#2d3038"/><circle cx="96" cy="96" r="20" fill="#7b5cff"/><path d="M68 140l-6 40h22l8-40Z" fill="#2d3038"/>`,
      net: `<defs><clipPath id="${u}c"><path d="M30 70Q100 40 170 70Q178 140 100 200Q22 140 30 70Z"/></clipPath></defs><g clip-path="url(#${u}c)" stroke="#e9dcc0" stroke-width="2.5">${Array.from({ length: 12 }, (_, k) => `<path d="M${10 + k * 16} 30L${-40 + k * 16} 220M${10 + k * 16} 30L${60 + k * 16} 220"/>`).join("")}</g><path d="M30 70Q100 40 170 70" stroke="#c8893d" stroke-width="6" fill="none"/><g fill="#ff8c42"><circle cx="40" cy="68" r="8"/><circle cx="100" cy="56" r="8"/><circle cx="160" cy="68" r="8"/></g>`,
      pistol: `<path d="M44 96H152Q160 96 160 104V118Q160 124 152 124H112L102 166Q100 174 92 174H72Q64 174 66 166L76 124H52Q44 124 44 118Z" fill="#3d4048"/><path d="M48 102H154" stroke="#7d828f" stroke-width="3"/><path d="M96 124Q104 146 116 132" stroke="#3d4048" stroke-width="5" fill="none"/><rect x="70" y="140" width="22" height="26" rx="3" fill="#5a3b24"/>`,
      shotgun: `<g transform="rotate(-18 100 120)"><rect x="60" y="104" width="130" height="10" rx="3" fill="#6b6f7b"/><rect x="60" y="116" width="100" height="8" rx="3" fill="#565a66"/><path d="M62 102L20 126Q12 132 16 140L28 146L70 126Z" fill="#8a5a2b"/><rect x="96" y="124" width="34" height="10" rx="4" fill="#8a5a2b"/></g>`,
      baton: `<rect x="92" y="44" width="16" height="156" rx="7" fill="#1c1c1c"/><rect x="92" y="44" width="16" height="22" rx="7" fill="#5a5f6e"/><rect x="88" y="150" width="24" height="48" rx="6" fill="#333"/><path d="M60 70l16 10-10 4 18 14M140 70l-16 10 10 4-18 14M66 120l14 8-8 4 14 10" stroke="#ffe066" stroke-width="4" fill="none" stroke-linejoin="round"/>`,
      smoke: `<g fill="#d7dbe2" opacity=".85"><circle cx="70" cy="80" r="26"/><circle cx="104" cy="64" r="30"/><circle cx="140" cy="84" r="24"/><circle cx="56" cy="110" r="18"/><circle cx="152" cy="112" r="18"/></g><rect x="78" y="110" width="44" height="78" rx="10" fill="#5f6b78"/><rect x="78" y="128" width="44" height="8" fill="#f2c94c"/><rect x="90" y="100" width="20" height="14" fill="#3a434e"/><circle cx="122" cy="102" r="9" fill="none" stroke="#c0c6d0" stroke-width="3"/>`,
      mask: `<g transform="rotate(-10 100 120)"><path d="M40 116Q52 88 100 96Q148 88 160 116Q156 142 128 142Q110 142 100 128Q90 142 72 142Q44 142 40 116Z" fill="#ff5d8f"/><path d="M40 116Q52 88 100 96Q148 88 160 116" stroke="#ffd38a" stroke-width="4" fill="none"/><ellipse cx="74" cy="116" rx="14" ry="9" fill="#1c1c1c"/><ellipse cx="126" cy="116" rx="14" ry="9" fill="#1c1c1c"/><path d="M40 116q-20 10-24 30M160 116q20 10 24 30" stroke="#3ae0c4" stroke-width="4" fill="none"/></g><circle cx="150" cy="72" r="8" fill="#f2c94c"/><circle cx="52" cy="70" r="6" fill="#3ae0c4"/>`,
      bag: `<rect x="60" y="88" width="20" height="40" rx="4" fill="#3fa34d"/><rect x="74" y="80" width="20" height="44" rx="4" fill="#4cbb5a" transform="rotate(12 84 102)"/><path d="M78 110Q100 70 122 110" stroke="#3b4a21" stroke-width="8" fill="none"/><rect x="36" y="108" width="128" height="80" rx="34" fill="#556b2f"/><path d="M36 148H164" stroke="#3b4a21" stroke-width="4"/><text x="100" y="168" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="34" fill="#f2c94c">€</text>`,
      tourist: `<path d="M48 94Q52 62 100 60Q148 62 152 94L172 104Q100 116 28 104Z" fill="#f3d9b1"/><rect x="40" y="96" width="120" height="8" fill="#e76f51"/><rect x="56" y="132" width="88" height="56" rx="10" fill="#2d3436"/><circle cx="100" cy="160" r="20" fill="#636e72"/><circle cx="100" cy="160" r="12" fill="#74b9ff"/><rect x="120" y="126" width="16" height="8" rx="2" fill="#2d3436"/>`,
      torch: `<rect x="52" y="96" width="44" height="96" rx="14" fill="#e74c3c"/><rect x="62" y="84" width="24" height="14" rx="3" fill="#8a8f99"/><path d="M74 84Q74 60 110 66L140 72" stroke="#2d3436" stroke-width="6" fill="none"/><rect x="134" y="64" width="22" height="14" rx="3" fill="#8a8f99"/><path d="M156 71q22-10 34 0q-12 10-34 0Z" fill="#4dd0ff"/><path d="M156 71q12-5 20 0q-8 5-20 0Z" fill="#fff"/>`,
      radio: `<rect x="76" y="78" width="52" height="112" rx="10" fill="#2d3436"/><rect x="110" y="40" width="8" height="42" rx="3" fill="#2d3436"/><rect x="84" y="88" width="36" height="24" rx="3" fill="#55efc4"/><text x="102" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#0b3d2e">112.5</text><g fill="#636e72">${[0, 1, 2].map((r) => [0, 1, 2].map((k) => `<circle cx="${90 + k * 12}" cy="${130 + r * 14}" r="4"/>`).join("")).join("")}</g><path d="M136 60q12 10 0 24M146 52q20 18 0 40M68 60q-12 10 0 24M58 52q-20 18 0 40" stroke="#55efc4" stroke-width="3" fill="none"/>`,
      usb: `<rect x="84" y="48" width="32" height="28" rx="3" fill="#c0c6d0"/><rect x="92" y="56" width="6" height="6" fill="#636e72"/><rect x="102" y="56" width="6" height="6" fill="#636e72"/><rect x="74" y="74" width="52" height="110" rx="12" fill="#34495e"/><circle cx="100" cy="164" r="6" fill="#00e0a0"/><text x="100" y="124" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#00e0a0">1011</text><text x="100" y="140" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#00e0a0">0110</text>`,
      plans: `<rect x="34" y="62" width="132" height="128" rx="4" fill="#1e5aa8"/><g stroke="#fff" stroke-opacity=".25">${Array.from({ length: 9 }, (_, k) => `<path d="M${34 + k * 16} 62v128M34 ${62 + k * 16}h132"/>`).join("")}</g><g stroke="#fff" stroke-width="2.5" fill="none"><rect x="48" y="78" width="52" height="40"/><rect x="108" y="78" width="44" height="64"/><circle cx="74" cy="152" r="20"/><path d="M74 132v40M54 152h40"/></g><path d="M166 62v128l-16-10V72Z" fill="#164a8a"/>`,
      key: `<circle cx="64" cy="102" r="30" fill="none" stroke="url(#${u}g)" stroke-width="14"/><circle cx="64" cy="102" r="10" fill="url(#${u}g)"/><rect x="90" y="94" width="92" height="16" rx="4" fill="url(#${u}g)"/><rect x="152" y="110" width="12" height="26" fill="url(#${u}g)"/><rect x="170" y="110" width="10" height="18" fill="url(#${u}g)"/><g fill="#fff" opacity=".8"><circle cx="40" cy="70" r="3"/><circle cx="170" cy="78" r="2.5"/><circle cx="110" cy="150" r="2"/></g>`,
      sardine: `<g transform="rotate(-20 100 120)"><path d="M30 120Q70 90 140 112L168 96L162 120L168 144L140 128Q70 150 30 120Z" fill="#9fb4c7"/><path d="M30 120Q70 104 140 116" stroke="#5b7a96" stroke-width="3" fill="none"/><path d="M40 124Q80 140 138 126" fill="#e8eef3" opacity=".7"/><circle cx="46" cy="116" r="4" fill="#111"/><circle cx="47" cy="115" r="1.2" fill="#fff"/><g stroke="#5b7a96" stroke-width="1.5" opacity=".6" fill="none">${[70, 84, 98, 112].map((x) => `<path d="M${x} 108q4 6 0 14"/>`).join("")}</g></g><g fill="#dff4ff" opacity=".8"><path d="M40 70l6 10-12-2Z"/><path d="M150 170l6 10-12-2Z"/><path d="M160 64l4 8-9-1Z"/></g>`,
      spray: `<g fill="#ff7f50" opacity=".75"><circle cx="138" cy="80" r="6"/><circle cx="152" cy="72" r="8"/><circle cx="168" cy="62" r="10"/><circle cx="160" cy="88" r="6"/></g><rect x="88" y="74" width="24" height="20" rx="3" fill="#2d3436"/><rect x="108" y="78" width="18" height="8" rx="2" fill="#2d3436"/><rect x="78" y="92" width="44" height="100" rx="10" fill="#c0392b"/><rect x="78" y="122" width="44" height="28" fill="#fff"/><text x="100" y="140" text-anchor="middle" font-size="9" font-family="sans-serif" font-weight="700" fill="#c0392b">PIMENTA</text>`,
      confetti: `<g transform="rotate(-35 100 150)"><rect x="80" y="110" width="40" height="90" rx="8" fill="#7b2ff7"/><rect x="80" y="130" width="40" height="10" fill="#ffd166"/><rect x="80" y="160" width="40" height="10" fill="#3ae0c4"/><path d="M76 110h48l-6-14H82Z" fill="#ffd166"/></g>${["#ff5d8f", "#ffd166", "#3ae0c4", "#c9b6ff", "#fff"].map((col, k) => `<path d="M${104 + k * 12} ${78 - k * 8}q10-10 18 0t18 0" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}${[
        [56, 52, "#ff5d8f"],
        [150, 40, "#ffd166"],
        [172, 96, "#3ae0c4"],
        [92, 30, "#fff"],
        [132, 116, "#ff5d8f"],
        [40, 96, "#ffd166"],
      ]
        .map(([x, y, col]) => `<rect x="${x}" y="${y}" width="9" height="5" fill="${col}" transform="rotate(${x} ${x} ${y})"/>`)
        .join("")}`,
      scarf: `<path d="M54 70Q100 50 146 70Q150 96 132 104Q100 86 68 104Q50 96 54 70Z" fill="#1d4ed8"/><g fill="#fff">${[66, 86, 106, 126].map((x) => `<path d="M${x} 62l10-3 3 30-10 3Z"/>`).join("")}</g><path d="M112 96L128 200H104L98 98Z" fill="#1d4ed8"/>${[116, 136, 156, 176].map((y) => `<path d="M${101 + (y - 96) * 0.04} ${y}H${117 + (y - 96) * 0.11}V${y + 9}H${101 + (y - 96) * 0.05}Z" fill="#fff"/>`).join("")}<g stroke="#fff" stroke-width="2">${[106, 112, 118, 124].map((x) => `<path d="M${x} 200v12"/>`).join("")}</g>`,
      cape: `<path d="M60 70Q100 56 140 70L170 200Q100 214 30 200Z" fill="#111"/><path d="M60 70Q100 90 140 70" fill="none" stroke="#3a3a3a" stroke-width="4"/><path d="M90 74L100 118L110 74" fill="#f4f4f2"/><path d="M80 120Q60 160 50 196M120 120Q140 160 150 196" stroke="#2a2a2a" stroke-width="3" fill="none"/>${["#e63946", "#f1c40f", "#2e86de"].map((col, k) => `<path d="M${118 + k * 10} 128l6 50-4 2-6-50Z" fill="${col}"/>`).join("")}`,
      phone: `<rect x="70" y="56" width="60" height="124" rx="12" fill="#2d3436"/><rect x="78" y="70" width="44" height="40" rx="3" fill="#9fe6c4"/><text x="100" y="94" text-anchor="middle" font-family="monospace" font-size="8" fill="#134">PRÉ-PAGO</text><g fill="#636e72">${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${80 + c * 14}" y="${118 + r * 13}" width="11" height="9" rx="2"/>`).join("")).join("")}</g><path d="M56 198q44 18 88 0" stroke="#3f9fc0" stroke-width="4" fill="none" opacity=".6"/>`,
      drone: `<path d="M100 142L70 214H130Z" fill="#ffe9a8" opacity=".15"/><g stroke="#2d3436" stroke-width="5" stroke-linecap="round"><path d="M64 96L136 140M136 96L64 140"/></g><rect x="84" y="104" width="32" height="28" rx="8" fill="#ecf0f1"/><circle cx="100" cy="136" r="6" fill="#2d3436"/><circle cx="100" cy="136" r="2.5" fill="#3ae0c4"/>${[
        [64, 96],
        [136, 96],
        [64, 140],
        [136, 140],
      ]
        .map(
          ([x, y]) =>
            `<ellipse cx="${x}" cy="${y - 6}" rx="22" ry="4" fill="#bfe3ff" opacity=".7"/><circle cx="${x}" cy="${y}" r="5" fill="#2d3436"/>`,
        )
        .join("")}`,
    };
    return s + (I[L.ic] || (IC7[L.ic] ? IC7[L.ic](u) : IC13[L.ic] ? IC13[L.ic](u) : "")) + "</svg>";
  }

  const NC = [
    [
      "Ricardo Nunes",
      "Dragão",
      "C",
      "Lendária",
      "Capitão do FC Dragoeiro",
      "Marca golos ao domingo e aposta contra a própria equipa à segunda.",
      [7, 9, 6, 9],
      "Estádio do Dragoeiro",
      "🐉 FC Dragoeiro",
      { s: 2, h: "slick", hc: "#1b1b1b", b: "stub", o: "#1d4ed8", m: "smirk", a: ["chain"] },
    ],
    [
      "Joana Faria",
      "Gulp 24h",
      "C",
      "Épica",
      "Dona da bomba de gasolina",
      "A bomba de Campanhã nunca fecha. Lá dentro compra-se gasolina, tabaco e tudo o que foi roubado ontem.",
      [9, 6, 7, 9],
      "Campanhã",
      "⛽ Gulp",
      { s: 1, h: "long", hc: "#7a3b12", o: "#e85d04", m: "smirk", a: ["hoops"] },
    ],
    [
      "Fernando Paiva",
      "Maquinista",
      "C",
      "Rara",
      "Maquinista do Metro Tripeiro",
      "Conhece todos os túneis do metro, incluindo três que não aparecem no mapa.",
      [8, 5, 9, 6],
      "Campanhã",
      "🚇 Metro Tripeiro",
      { s: 1, h: "short", hc: "#6b4f3a", b: "must", o: "#c9a100", m: "flat", t: "cap", tc: "#1f3d7a" },
    ],
    [
      "Sandra Lemos",
      "Bilheteira",
      "C",
      "Comum",
      "Revendedora de bilhetes",
      "Tem bilhetes para todos os jogos esgotados. Ninguém pergunta de onde vêm.",
      [7, 4, 5, 9],
      "Estádio do Dragoeiro",
      "🐉 FC Dragoeiro",
      { s: 3, h: "bun", hc: "#141414", o: "#f4f6f9", m: "grin", a: ["hoops"] },
    ],
    [
      "Tiago Moura",
      "Francesinha",
      "B",
      "Rara",
      "Cozinheiro e informador",
      "Cozinha francesinhas no Santiaguinho e ouve tudo o que se diz ao balcão.",
      [8, 6, 3, 8],
      "Baixa",
      "🥪 Café Santiaguinho",
      { s: 1, h: "buzz", hc: "#2b1a10", b: "full", o: "#f4f6f9", m: "smile", t: "chef" },
    ],
    [
      "Igor Lacerda",
      "DJ Plano C",
      "B",
      "Épica",
      "DJ da noite",
      "Põe a Baixa a dançar até às seis e passa recados entre músicas.",
      [7, 4, 5, 10],
      "Baixa",
      "🪩 Discoteca Plano C",
      { s: 4, h: "curly", hc: "#111", o: "#7b2ff7", m: "grin", a: ["shades", "chain"] },
    ],
  ];
  NC.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
    });
  });
  const BZ = [
    [
      "NorteChopping",
      "Compras com sotaque do norte.",
      "Lendária",
      "NorteChopping",
      "🛍️",
      "#1f4e9c",
      336,
      224,
      20000,
      900,
      [10, 9, 8, 7],
      "O maior centro comercial do norte. Quem o controla, controla as compras de Natal da Invicta.",
    ],
    [
      "Súper Bóca",
      "A cerveja que fala por ti.",
      "Épica",
      "Leça da Palmeira",
      "🍺",
      "#c1121f",
      258,
      166,
      12000,
      520,
      [8, 8, 6, 8],
      "A fábrica de Leça enche meio país de cerveja e esconde nos barris aquilo que não paga imposto.",
    ],
    [
      "Caves Sandemónio",
      "Envelhecido em segredo.",
      "Épica",
      "Gaia",
      "🍷",
      "#5c1428",
      538,
      704,
      13000,
      580,
      [8, 10, 7, 9],
      "Caves centenárias em Gaia, com garrafas de 1863 e uma porta que só a Baronesa sabe abrir.",
    ],
    [
      "Café Santiaguinho",
      "Francesinha que pede bombeiros.",
      "Rara",
      "Baixa",
      "🥪",
      "#b5651d",
      508,
      468,
      4000,
      190,
      [5, 7, 4, 8],
      "A francesinha mais famosa da Baixa. Ao balcão fecham-se mais negócios do que no banco ao lado.",
    ],
    [
      "Café Majestoso",
      "Desde que a tua avó era nova.",
      "Rara",
      "Bolhão",
      "☕",
      "#7a5c2e",
      652,
      492,
      5000,
      230,
      [5, 9, 5, 9],
      "Café de espelhos e talha dourada onde a velha elite do Porto conspira desde 1921.",
    ],
    [
      "Contingente",
      "Desconto para quem conhece o gerente.",
      "Rara",
      "Gaia",
      "🛒",
      "#d62828",
      626,
      740,
      7000,
      320,
      [6, 4, 6, 5],
      "Supermercado com promoções agressivas e um armazém onde ninguém faz inventário.",
    ],
    [
      "VÓS",
      "A rede que vos ouve.",
      "Épica",
      "Boavista",
      "📶",
      "#2b2d42",
      444,
      460,
      14000,
      620,
      [9, 6, 9, 6],
      "Operadora de telemóveis com sede na Boavista. Ouve tudo, por razões de qualidade de serviço.",
    ],
    [
      "Caixa Geral de Desconfiança",
      "Guardamos tudo. Até o que não é teu.",
      "Lendária",
      "Baixa",
      "🏦",
      "#0b5d8a",
      518,
      548,
      60000,
      2600,
      [10, 8, 10, 4],
      "O banco mais desconfiável da Invicta. Depois do Golpe Final, pode passar a ser teu.",
    ],
    [
      "Gulp",
      "Abastece e foge.",
      "Comum",
      "Campanhã",
      "⛽",
      "#e85d04",
      764,
      548,
      5000,
      230,
      [5, 2, 3, 4],
      "Bomba de gasolina aberta 24 horas em Campanhã. Aceita dinheiro, ouro e carros sem perguntas.",
    ],
    [
      "Bolta",
      "Chega em 3 minutos. Ou em 30.",
      "Comum",
      "Matosinhos",
      "🚕",
      "#2a9d4b",
      156,
      296,
      3000,
      140,
      [4, 3, 4, 5],
      "Plataforma de transporte com motoristas rápidos e pouco curiosos.",
    ],
    [
      "Bifanas Tonga",
      "Picante desde o século passado.",
      "Comum",
      "Bolhão",
      "🥩",
      "#9d0208",
      640,
      444,
      2500,
      120,
      [3, 5, 3, 7],
      "Bifanas picantes servidas a polícias, ladrões e juízes, todos na mesma mesa.",
    ],
    [
      "FC Dragoeiro",
      "Azul e branco até ao último minuto.",
      "Lendária",
      "Estádio do Dragoeiro",
      "🐉",
      "#1d4ed8",
      828,
      448,
      40000,
      1750,
      [10, 10, 8, 9],
      "O clube da cidade. Quem manda no Dragoeiro manda no domingo de toda a gente.",
    ],
    [
      "Livraria Lelé",
      "Escadas famosas, livros nem tanto.",
      "Comum",
      "Baixa",
      "📚",
      "#6a4c93",
      496,
      512,
      3500,
      160,
      [4, 9, 5, 10],
      "A escadaria mais fotografada do mundo e um cofre atrás das enciclopédias.",
    ],
    [
      "Metro Tripeiro",
      "Linha amarela para tudo.",
      "Épica",
      "Campanhã",
      "🚇",
      "#c9a100",
      700,
      476,
      10000,
      450,
      [8, 6, 7, 6],
      "A linha amarela atravessa a ponte e passa por baixo de toda a cidade. Ideal para fugas.",
    ],
    [
      "Pastelaria Natinha",
      "Pastéis de nata com recheio de segredos.",
      "Comum",
      "Ribeira",
      "🥮",
      "#e9a23b",
      526,
      584,
      2000,
      100,
      [3, 6, 2, 8],
      "Os melhores pastéis de nata da Ribeira, com recados escondidos no papel.",
    ],
    [
      "Hotel Infanta Splendid",
      "Cinco estrelas, zero perguntas.",
      "Épica",
      "Baixa",
      "🏨",
      "#8e6c2b",
      594,
      536,
      16000,
      700,
      [9, 9, 8, 8],
      "Hotel de luxo nos Aliados, cheio de turistas ricos e de cofres de quarto.",
    ],
    [
      "Marisqueira Mar Salgado",
      "O peixe mais fresco, e o mais caro.",
      "Rara",
      "Matosinhos",
      "🐟",
      "#0f7468",
      154,
      374,
      4500,
      210,
      [5, 7, 5, 7],
      "Marisqueira de Matosinhos onde o peixe chega de manhã e as caixas pesadas à noite.",
    ],
    [
      "Ginásio Fit Tripeiro",
      "Músculo do norte, sem truques. Quase.",
      "Comum",
      "Boavista",
      "💪",
      "#e63946",
      366,
      464,
      3000,
      135,
      [4, 4, 5, 5],
      "Ginásio onde os seguranças da noite treinam e os informadores falam.",
    ],
    [
      "Discoteca Plano C",
      "Para quando o plano B falha.",
      "Rara",
      "Baixa",
      "🪩",
      "#7b2ff7",
      552,
      450,
      7500,
      340,
      [6, 6, 4, 7],
      "Discoteca aberta até de manhã. A pista é o melhor sítio para combinar golpes.",
    ],
    [
      "Rabelos Tours",
      "Passeios no Douro com vista para tudo.",
      "Rara",
      "Ribeira",
      "⛵",
      "#8e5a2b",
      610,
      606,
      6500,
      300,
      [6, 6, 4, 8],
      "Barcos rabelos para turistas, com fundo falso para mercadoria que não paga bilhete.",
    ],
  ];
  BZ.forEach((x, bi) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5] },
      bz: { bi, x: x[6], y: x[7], price: x[8], inc: x[9], req: x[0].startsWith("Caixa") ? "g6" : null },
    });
  });
  STL.brand = ["Rendimento", "Prestígio", "Segurança", "Fachada"];
  function brandArt(c, u) {
    const L = c.lk,
      col = L.col,
      nm = c.nm,
      long = nm.length > 13;
    return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a63"/><stop offset="1" stop-color="#f0a35e"/></linearGradient><pattern id="${u}a" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#eef3fb"/><path d="M8 1l7 7-7 7-7-7Z" fill="none" stroke="#2f5ea8" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="#2f5ea8"/></pattern><pattern id="${u}c" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#7d7f86"/><rect x="1" y="1" width="12" height="8" rx="2" fill="#8f9198"/></pattern></defs>
  <rect width="200" height="240" fill="url(#${u}k)"/><path d="M14 46L100 18L186 46Z" fill="#c8553d"/><rect x="18" y="44" width="164" height="160" fill="url(#${u}a)"/><path d="M18 44h164" stroke="#a8422f" stroke-width="4"/>
  <g fill="#ffd38a">${[34, 82, 130].map((x) => `<rect x="${x}" y="58" width="36" height="34" rx="3"/>`).join("")}</g><g stroke="#4a3a2a" stroke-width="2">${[52, 100, 148].map((x) => `<path d="M${x} 58v34"/>`).join("")}</g>
  <circle cx="100" cy="76" r="22" fill="#fff" stroke="${col}" stroke-width="4"/><text x="100" y="85" text-anchor="middle" font-size="24">${L.em}</text>
  <rect x="24" y="104" width="152" height="30" rx="5" fill="${col}"/><text x="100" y="125" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="${long ? 14 : 17}" fill="#fff" ${nm.length > 18 ? 'textLength="140" lengthAdjust="spacingAndGlyphs"' : ""}>${esc(nm)}</text>
  <g>${Array.from({ length: 8 }, (_, k) => `<path d="M${20 + k * 20} 136h20v14a10 10 0 0 1-20 0Z" fill="${k % 2 ? "#fff" : col}"/>`).join("")}</g>
  <rect x="30" y="158" width="64" height="46" fill="#ffe9a8" opacity=".85"/><rect x="108" y="158" width="38" height="46" fill="#4a2e1e"/><circle cx="140" cy="182" r="2.5" fill="#f2c14e"/><rect x="152" y="158" width="24" height="46" fill="#ffe9a8" opacity=".85"/>
  <rect y="204" width="200" height="36" fill="url(#${u}c)"/></svg>`;
  }

  const EV = [
    [
      "Noite de São João",
      "Martelinhos e balões",
      "Lendária",
      "Toda a cidade na rua, martelinhos na cabeça e fogo de artifício sobre o Douro. Ninguém repara em nada.",
      [10, 4, 9, 10],
      { all: 8 },
      "fireworks",
      "🎆",
      "+8% em todos os golpes",
    ],
    [
      "Nevoeiro no Douro",
      "Não se vê a ponte",
      "Épica",
      "O nevoeiro sobe do rio e engole a Ribeira e Gaia. Perfeito para quem não quer ser visto.",
      [7, 5, 6, 6],
      { zones: ["Ribeira", "Gaia"], v: 12 },
      "fog",
      "🌫️",
      "+12% em golpes na Ribeira e em Gaia",
    ],
    [
      "Noite de Clássico",
      "Polícia no estádio",
      "Épica",
      "Metade da polícia da cidade está no estádio. Os golpes bem-sucedidos não aumentam o nível de procurado.",
      [8, 3, 8, 7],
      { calm: 1 },
      "stadium",
      "⚽",
      "Golpes bem-sucedidos não dão estrelas",
    ],
    [
      "Queima das Fitas",
      "Estudantes por todo o lado",
      "Rara",
      "Cortejos, capas pretas e fitas coloridas na Baixa. Confusão garantida.",
      [6, 7, 8, 6],
      { zones: ["Baixa", "Bolhão"], v: 8 },
      "queima",
      "🎓",
      "+8% em golpes na Baixa e no Bolhão",
    ],
    [
      "Black Friday",
      "Multidões no centro comercial",
      "Rara",
      "Filas, empurrões e seguranças assoberbados no NorteChopping.",
      [7, 2, 9, 4],
      { g: "g5", v: 14 },
      "blackfriday",
      "🛍️",
      "+14% no golpe do NorteChopping",
    ],
    [
      "Greve dos Transportes",
      "A cidade parada",
      "Comum",
      "Sem metro nem autocarros, a polícia também fica presa no trânsito. Ótimo para quem tem carro de fuga.",
      [5, 4, 7, 8],
      { car: 5 },
      "strike",
      "🚧",
      "+5% em golpes com veículo",
    ],
    [
      "Regata dos Rabelos",
      "Barcos no rio",
      "Comum",
      "Dezenas de rabelos no Douro e todos os olhos postos na corrida.",
      [5, 3, 5, 5],
      { g: "g4", v: 10 },
      "regatta",
      "⛵",
      "+10% no golpe das Caves",
    ],
    [
      "Temporal em Matosinhos",
      "Chuva de lado",
      "Comum",
      "Vento, chuva e mar bravo. Ninguém fica na rua, nem a polícia do porto.",
      [6, 4, 6, 4],
      { zones: ["Matosinhos", "Leixões"], v: 8 },
      "storm",
      "🌧️",
      "+8% em golpes em Matosinhos e Leixões",
    ],
  ];
  EV.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "event",
      kind: "event",
      r: x[2],
      role: "Evento",
      bio: x[3],
      st: x[4],
      br: x[8],
      lk: { scene: x[6], em: x[7] },
      ev: x[5],
    });
  });
  STL.event = ["Impacto", "Duração", "Caos", "Alcance"];
  function evBonus(g) {
    let v = 0;
    D.forEach((c) => {
      if (c.kind !== "event" || !cnt[c.i]) return;
      const e = c.ev,
        L = lvl(c) - 1;
      if (e.all) v += e.all + L;
      if (e.zones && e.zones.includes(g.pl)) v += e.v + L;
      if (e.g === g.id) v += e.v + L;
      if (e.car && g.slots.includes("car")) v += e.car + L;
    });
    return v + D.filter((c) => (c.kind === "sec" || c.kind === "trof") && cnt[c.i]).length;
  }
  const evCalm = () => D.some((c) => c.kind === "event" && c.ev.calm && cnt[c.i]);
  function eventArt(c, u) {
    const sc = c.lk.scene;
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".7" stop-color="#3a2a63"/><stop offset="1" stop-color="#7a3b5a"/></linearGradient><radialGradient id="${u}f"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5f8b"/><stop offset="1" stop-color="#0c2238"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}n)"/>`;
    const town = `${skyline("#0a0e24")}<rect y="176" width="200" height="64" fill="url(#${u}w)"/><path d="M0 196q25-5 50 0t50 0 50 0 50 0M0 214q25-5 50 0t50 0 50 0 50 0" stroke="#7cc6e0" stroke-width="1.6" fill="none" opacity=".4"/>`;
    const burst = (x, y, r, col) =>
      `<g stroke="${col}" stroke-width="2.2" stroke-linecap="round">${Array.from({ length: 14 }, (_, k) => {
        const a = (k / 14) * Math.PI * 2;
        return `<path d="M${(x + Math.cos(a) * r * 0.35).toFixed(1)} ${(y + Math.sin(a) * r * 0.35).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}"/>`;
      }).join("")}</g><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="url(#${u}f)" opacity=".5"/>`;
    const S = {
      fireworks: () =>
        burst(60, 60, 30, "#ff5d8f") +
        burst(140, 48, 26, "#ffd166") +
        burst(110, 100, 20, "#3ae0c4") +
        town +
        `<g fill="#ff9f43">${[
          [30, 120],
          [160, 110],
          [90, 140],
        ]
          .map(
            ([x, y]) =>
              `<path d="M${x} ${y}q8-12 16 0q-2 10-8 12q-6-2-8-12Z"/><path d="M${x + 8} ${y + 12}v6" stroke="#ffd166" stroke-width="1.5"/>`,
          )
          .join(
            "",
          )}</g><g transform="rotate(-25 150 200)"><rect x="146" y="188" width="8" height="40" rx="3" fill="#f1c40f"/><rect x="128" y="172" width="44" height="22" rx="9" fill="#e74c3c"/><rect x="124" y="174" width="8" height="18" rx="3" fill="#3498db"/><rect x="168" y="174" width="8" height="18" rx="3" fill="#3498db"/></g>`,
      fog: () =>
        town +
        `<path d="M20 176C40 96 160 96 180 176" stroke="#2b2f3a" stroke-width="8" fill="none"/><path d="M14 120H186" stroke="#2b2f3a" stroke-width="6"/>${[40, 60, 80, 100, 120, 140, 160].map((x) => `<path d="M${x} 120V${176 - Math.abs(100 - x) * 0}" stroke="#2b2f3a" stroke-width="2" opacity=".7"/>`).join("")}<g fill="#e8eef5">${[
          [40, 150, 70, 18, 0.55],
          [140, 140, 80, 20, 0.5],
          [90, 170, 110, 22, 0.6],
          [60, 110, 70, 14, 0.35],
          [150, 100, 60, 12, 0.3],
        ]
          .map(([x, y, rx, ry, o]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" opacity="${o}"/>`)
          .join("")}</g>`,
      stadium: () =>
        `<g fill="#fff6c2" opacity=".18"><path d="M20 30L70 160H40Z"/><path d="M180 30L130 160H160Z"/></g><g fill="#d8dde6"><rect x="16" y="24" width="10" height="12"/><rect x="174" y="24" width="10" height="12"/></g><path d="M21 36v130M179 36v130" stroke="#55607a" stroke-width="3"/><path d="M10 176Q100 110 190 176Z" fill="#1d4ed8"/><path d="M10 176Q100 110 190 176" stroke="#fff" stroke-width="3" fill="none"/><g fill="#fff">${Array.from({ length: 40 }, (_, k) => `<circle cx="${20 + ((k * 37) % 160)}" cy="${150 + ((k * 13) % 22)}" r="1.6" opacity=".7"/>`).join("")}</g><rect y="176" width="200" height="64" fill="#2f8f46"/><path d="M0 206h200M100 176v64" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="100" cy="206" r="14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><text x="100" y="80" text-anchor="middle" font-size="40">⚽</text>`,
      queima: () =>
        town +
        `${["#e63946", "#f1c40f", "#2e86de", "#2bb673", "#9b59b6", "#ff8c42"].map((col, k) => `<path d="M${20 + k * 30} 20q14 40 -6 80t10 80" stroke="${col}" stroke-width="5" fill="none" opacity=".85"/>`).join("")}<g fill="#0d0d0d">${[50, 100, 150].map((x) => `<path d="M${x - 22} 176L${x - 12} 120Q${x} 110 ${x + 12} 120L${x + 22} 176Z"/><circle cx="${x}" cy="108" r="11" fill="#e3b088"/><path d="M${x - 12} 100h24l-3-8h-18Z"/>`).join("")}</g>`,
      blackfriday: () =>
        `<rect x="14" y="60" width="172" height="120" fill="#1f2b4a"/><rect x="14" y="60" width="172" height="20" fill="#1f4e9c"/><g fill="#ffe9a8" opacity=".85">${[24, 64, 104, 144].map((x) => `<rect x="${x}" y="92" width="32" height="40" rx="2"/>`).join("")}</g><rect x="40" y="26" width="120" height="30" rx="6" fill="#111"/><text x="100" y="48" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="20" fill="#ffd200">-70%</text><rect y="180" width="200" height="60" fill="#2b2f3a"/>${[
          [40, "#e63946"],
          [90, "#f1c40f"],
          [140, "#3ae0c4"],
        ]
          .map(
            ([x, col]) =>
              `<path d="M${x - 16} 172h32l-4 44h-24Z" fill="${col}"/><path d="M${x - 8} 172q8-14 16 0" stroke="#111" stroke-width="3" fill="none"/>`,
          )
          .join("")}`,
      strike: () =>
        town.replace(/url\(#[a-z0-9]+w\)/, "#2b2f3a") +
        `<rect x="30" y="140" width="120" height="44" rx="8" fill="#c9a100"/><g fill="#bfe3ff" opacity=".8">${[38, 62, 86, 110].map((x) => `<rect x="${x}" y="148" width="18" height="14" rx="2"/>`).join("")}</g><circle cx="56" cy="186" r="9" fill="#111"/><circle cx="126" cy="186" r="9" fill="#111"/>${[30, 90, 160].map((x) => `<path d="M${x - 12} 230L${x} 196L${x + 12} 230Z" fill="#ff7f11"/><path d="M${x - 8} 220h16M${x - 5} 210h10" stroke="#fff" stroke-width="3"/>`).join("")}<text x="160" y="80" text-anchor="middle" font-size="36">🚧</text>`,
      regatta: () =>
        town +
        `${[
          [40, 170, "#8e1b3a"],
          [100, 186, "#1f4e9c"],
          [160, 172, "#2bb673"],
        ]
          .map(
            ([x, y, col]) =>
              `<path d="M${x} ${y}V${y - 60}" stroke="#3b2a1a" stroke-width="3"/><rect x="${x - 22}" y="${y - 56}" width="44" height="40" fill="#f3e9d2"/><rect x="${x - 22}" y="${y - 40}" width="44" height="8" fill="${col}"/><path d="M${x - 34} ${y}Q${x} ${y + 14} ${x + 34} ${y}L${x + 26} ${y + 10}Q${x} ${y + 18} ${x - 26} ${y + 10}Z" fill="#8e5a2b"/>`,
          )
          .join("")}`,
      storm: () =>
        `<g fill="#3a4258" opacity=".9"><ellipse cx="60" cy="40" rx="60" ry="24"/><ellipse cx="150" cy="34" rx="64" ry="26"/></g><path d="M120 50l-14 34h12l-10 30" stroke="#ffe066" stroke-width="4" fill="none" stroke-linejoin="round"/><g stroke="#bcd7ff" stroke-width="1.6" opacity=".7">${Array.from({ length: 28 }, (_, k) => `<path d="M${((k * 29) % 210) - 10} ${((k * 47) % 180) + 40}l-8 18"/>`).join("")}</g><rect y="170" width="200" height="70" fill="url(#${u}w)"/><path d="M0 182q20-18 40 0t40 0 40 0 40 0 40 0M0 206q20-18 40 0t40 0 40 0 40 0 40 0" stroke="#e8f4ff" stroke-width="3" fill="none" opacity=".7"/><rect x="150" y="110" width="12" height="60" fill="#f4f4f4"/><rect x="150" y="122" width="12" height="8" fill="#e63946"/><path d="M146 110h20l-4-10h-12Z" fill="#e63946"/><circle cx="156" cy="104" r="16" fill="url(#${u}f)" opacity=".6"/>`,
      newyear: () =>
        burst(50, 56, 26, "#ffd166") +
        burst(150, 50, 30, "#ff5d8f") +
        burst(100, 92, 18, "#3ae0c4") +
        town +
        `<g transform="translate(100 140)"><circle r="22" fill="#f4f1ea" stroke="#3b2a1a" stroke-width="3"/><path d="M0 0V-16" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M0 0L1.5 -12" stroke="#c0392b" stroke-width="2"/><circle r="2.5" fill="#111"/></g><text x="100" y="210" text-anchor="middle" font-family="Righteous,Impact,sans-serif" font-size="18" fill="#ffe9a8">00:00</text>`,
      airrace: () =>
        town +
        `<path d="M20 176C40 120 160 120 180 176" stroke="#2b2f3a" stroke-width="6" fill="none"/><path d="M14 132H186" stroke="#2b2f3a" stroke-width="5"/>${[
          [64, 70, -10],
          [134, 48, 8],
        ]
          .map(
            ([x, y, r]) =>
              `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-70 0H-28" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/><path d="M-22 -3H22L30 0L22 4H-22Z" fill="#e63946"/><path d="M-4-2L-14-16H-6L6-2ZM-4 3L-14 16H-6L6 3Z" fill="#c0392b"/><path d="M-22 0L-28-9H-22Z" fill="#c0392b"/></g>`,
          )
          .join("")}`,
      garden: () =>
        `<path d="M0 60Q100 92 200 56" stroke="#ffd166" stroke-width="1.5" fill="none"/>${[14, 42, 70, 100, 130, 158, 186].map((x, k) => `<circle cx="${x}" cy="${(60 + Math.sin((x / 200) * Math.PI) * 30).toFixed(0)}" r="4" fill="${["#ff5d8f", "#ffd166", "#3ae0c4"][k % 3]}"/>`).join("")}<rect y="150" width="200" height="90" fill="#2e7d4f"/>${[
          [24, 142, 26],
          [176, 140, 28],
          [194, 150, 20],
          [6, 152, 22],
        ]
          .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f5f3a"/>`)
          .join(
            "",
          )}<rect x="56" y="112" width="88" height="50" fill="#f4f1ea"/><rect x="52" y="106" width="96" height="8" fill="#dcd6c8"/>${[66, 84, 102, 120].map((x) => `<rect x="${x}" y="122" width="12" height="26" fill="#9fb4c7"/>`).join("")}<g fill="#fff6c2" opacity=".85">${[
          [40, 190],
          [70, 200],
          [100, 186],
          [130, 198],
          [160, 188],
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/><rect x="${x - 3}" y="${y + 4}" width="6" height="14" rx="3"/>`)
          .join("")}</g>`,
    };
    if (EVS6[sc]) return s + EVS6[sc](town, burst, u) + "</svg>";
    return s + (S[sc] || S.fireworks)() + `</svg>`;
  }

  const BZ2 = [
    [
      "Cargas Aéreas Maia",
      "Despachamos tudo. Até o que não declaras.",
      "Épica",
      "Aeroporto",
      "✈️",
      "#34495e",
      440,
      -118,
      18000,
      800,
      [9, 6, 8, 5],
      "Armazém de carga do aeroporto, onde as caixas mudam de dono entre dois voos.",
    ],
    [
      "Ourivesaria Filigrana",
      "Ouro fino, perguntas nenhumas.",
      "Rara",
      "Gondomar",
      "💍",
      "#b8860b",
      1062,
      434,
      9000,
      400,
      [7, 9, 7, 9],
      "Filigrana de Gondomar feita à mão e vendida a quem não pergunta de onde vem o ouro.",
    ],
    [
      "Casino Espinhal",
      "A casa ganha sempre. Quase sempre.",
      "Lendária",
      "Espinho",
      "🎰",
      "#7a1c3a",
      206,
      1188,
      30000,
      1300,
      [10, 9, 9, 8],
      "Roleta, póquer e um cofre cheio de fichas. A casa ganha sempre, exceto quando chega a Dupla Venera.",
    ],
    [
      "Tasca da Afurada",
      "Peixe grelhado e conversa a meia-voz.",
      "Comum",
      "Afurada",
      "🐟",
      "#1f6f8b",
      232,
      700,
      2800,
      130,
      [4, 6, 3, 8],
      "Tasca de pescadores do lado de Gaia, com o melhor peixe grelhado e os piores segredos.",
    ],
    [
      "Biscoitos de Valongo",
      "Regueifa quente e contas frias.",
      "Comum",
      "Valongo",
      "🍪",
      "#c0813a",
      1100,
      262,
      3200,
      150,
      [4, 5, 3, 8],
      "Fábrica de biscoitos e regueifas, com farinha a mais nos sacos e contas a menos nos livros.",
    ],
  ];
  BZ2.forEach((x, k) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5] },
      bz: { bi: 20 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null },
    });
  });
  const NOB = new Set(["moto", "vespa", "scoot", "funi", "tram"]);
  /* ---------- Invicta 4.0: cartas novas, segredos e arte ---------- */
  F.sec = {
    n: "Segredos",
    e: "🔍",
    d: "Doze segredos escondidos pela cidade. Não saem em pacotes: tens de os descobrir pelo mapa, pelo telemóvel e pela app. Cada um dá +1% em todos os golpes.",
    c: ["#120b24", "#3a2a63", "#05030c"],
    k: "#5b3fa8",
  };
  STL.sec = ["Mistério", "Lenda", "Sorte", "Bairrismo"];
  const IT2 = [
    [
      "Elétrico 22",
      "Elétrico",
      "car",
      "Rara",
      "Elétrico histórico",
      "Dá a volta à Baixa devagarinho. Ninguém imagina que alguém fuja num elétrico, e é por isso que resulta.",
      [3, 9, 9, 6],
      "🚋 Linha 22",
      { body: "tram", col: "#d8b46a" },
    ],
    [
      "Funicular dos Guindais",
      "Funicular",
      "car",
      "Épica",
      "Funicular",
      "Sobe da Ribeira à Batalha em poucos minutos. Ideal para desaparecer da beira-rio sem deixar rasto.",
      [6, 8, 8, 5],
      "🚠 Guindais",
      { body: "funi", col: "#c0392b" },
    ],
    [
      "Vespa da Foz",
      "Vespa",
      "car",
      "Comum",
      "Mota clássica",
      "Cor de menta e cromados a brilhar. Ninguém desconfia de uma Vespa na marginal.",
      [7, 3, 6, 2],
      "🛵 Foz",
      { body: "vespa", col: "#7fd1c7" },
    ],
    [
      "Trotinete Partilhada",
      "Trotinete",
      "car",
      "Comum",
      "Mobilidade urbana",
      "Encontrada caída num passeio de Santa Catarina. Bateria a 12% e nenhum remorso.",
      [5, 1, 9, 1],
      "🛴 Aluguer",
      { body: "scoot", col: "#2bb673" },
    ],
    [
      "Sardinha Congelada",
      "Sardinha",
      "gun",
      "Comum",
      "Arma improvisada",
      "Saiu do congelador da Dona Rosa às seis da manhã. Às sete já tinha posto um segurança a dormir.",
      [4, 1, 7, 6],
      "🐟 Matosinhos",
      { ic: "sardine" },
    ],
    [
      "Spray de Pimenta",
      "Pimenta",
      "gun",
      "Rara",
      "Arma de defesa",
      "Pequeno, discreto e eficaz. Cabe em qualquer mala de mão da Foz.",
      [6, 3, 9, 5],
      "🌶️ Defesa",
      { ic: "spray" },
    ],
    [
      "Canhão de Serpentinas",
      "Serpentinas",
      "gun",
      "Épica",
      "Arma de distração",
      "Mil serpentinas em meio segundo. Enquanto toda a gente aplaude, a Dupla já saiu pelas traseiras.",
      [5, 7, 6, 9],
      "🎊 Festa",
      { ic: "confetti" },
    ],
    [
      "Cachecol Azul e Branco",
      "Cachecol",
      "gear",
      "Comum",
      "Disfarce",
      "Em dia de jogo és só mais um adepto entre cinquenta mil.",
      [4, 10, 1, 7],
      "🧣 Dragoeiro",
      { ic: "scarf" },
    ],
    [
      "Capa Académica",
      "Capa",
      "gear",
      "Rara",
      "Disfarce",
      "Capa preta, batina e ar de quem vai para a praxe. Na Queima, és invisível.",
      [5, 9, 2, 9],
      "🎓 Universidade",
      { ic: "cape" },
    ],
    [
      "Telemóvel Descartável",
      "Descartável",
      "gear",
      "Rara",
      "Comunicações",
      "Comprado em Campanhã, usado uma vez e atirado ao Douro.",
      [7, 9, 7, 3],
      "📱 Pré-pago",
      { ic: "phone" },
    ],
    [
      "Drone da Foz",
      "Drone",
      "gear",
      "Épica",
      "Vigilância",
      "Sobrevoa a Foz e conta os seguranças de cada mansão antes de o sol nascer.",
      [9, 7, 10, 6],
      "🛸 Vigilância",
      { ic: "drone" },
    ],
  ];
  IT2.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      kind: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      br: x[7],
      lk: x[8],
    });
  });
  const NC2 = [
    [
      "Lola Bastos",
      "Madame Lola",
      "B",
      "Rara",
      "Cartomante",
      "Lê as cartas numa sala por cima de uma loja de Santa Catarina. Já previu três assaltos e garante que o próximo é o teu.",
      [9, 2, 3, 10],
      "Bolhão",
      "🔮 Tarot",
      { s: 1, h: "curly", hc: "#2a1530", o: "#6b2d5c", m: "smirk", t: "wrap", tc: "#8e1b3a", a: ["hoops"] },
    ],
    [
      "Marta Azevedo",
      "Azulejo",
      "B",
      "Épica",
      "Restauradora de azulejos",
      "Restaura azulejos nas fachadas da Ribeira e conhece todas as portas escondidas atrás deles.",
      [9, 4, 5, 8],
      "Ribeira",
      "🎨 Azulejaria",
      { s: 0, h: "bun", hc: "#7a4a2a", o: "#2b5fa8", m: "smile", a: ["pearl"] },
    ],
    [
      "Abílio Teixeira",
      "Sr. Abílio",
      "L",
      "Comum",
      "Guarda-noturno",
      "Faz a ronda em Paranhos há trinta anos. Sabe quem chega tarde a casa e quem nem chega.",
      [6, 6, 3, 7],
      "Paranhos",
      "🔦 Ronda",
      { s: 1, h: "short", hc: "#9a9a9a", b: "must", o: "#2f3b52", m: "flat", t: "cap", tc: "#1f2a44" },
    ],
    [
      "Manuel Gomes",
      "Ti Manel",
      "G",
      "Comum",
      "Pescador da Afurada",
      "Vende peixe de manhã e informações à tarde. Ambos fresquíssimos.",
      [7, 7, 6, 8],
      "Afurada",
      "🎣 Afurada",
      { s: 2, h: "short", hc: "#cfcfcf", b: "full", o: "#2a6f95", m: "smile", t: "beanie", tc: "#c0392b" },
    ],
  ];
  NC2.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
    });
  });
  const EV2 = [
    [
      "Fim de Ano nos Aliados",
      "Contagem decrescente",
      "Épica",
      "Meia cidade nos Aliados à espera da meia-noite e a outra meia a ver o fogo do outro lado do rio.",
      [8, 3, 9, 9],
      { all: 4 },
      "newyear",
      "🎇",
      "+4% em todos os golpes",
    ],
    [
      "Corrida Aérea no Douro",
      "Aviões sobre o rio",
      "Rara",
      "Aviões a fazer piruetas sobre o Douro e toda a gente de olhos no céu.",
      [7, 4, 7, 6],
      { zones: ["Ribeira", "Gaia"], v: 10 },
      "airrace",
      "🛩️",
      "+10% em golpes na Ribeira e em Gaia",
    ],
    [
      "Jardins em Festa",
      "Festa no museu",
      "Comum",
      "Quarenta horas de festa nos jardins do museu, com gente a entrar e a sair a toda a hora.",
      [5, 6, 6, 5],
      { g: "g10", v: 12 },
      "garden",
      "🌳",
      "+12% no golpe do museu",
    ],
  ];
  EV2.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "event",
      kind: "event",
      r: x[2],
      role: "Evento",
      bio: x[3],
      st: x[4],
      br: x[8],
      lk: { scene: x[6], em: x[7] },
      ev: x[5],
    });
  });
  const BZ3 = [
    [
      "Museu Serra-Alves",
      "Arte moderna, alarmes antigos.",
      "Lendária",
      "Parque da Cidade",
      "🖼️",
      "#2f6d4f",
      286,
      490,
      35000,
      1500,
      [9, 10, 9, 10],
      "Museu de arte contemporânea no meio de um parque enorme. Depois do golpe do quadro, pode passar a ser teu.",
    ],
    [
      "Casa Guedelhas",
      "Sandes de pernil desde sempre.",
      "Comum",
      "Bolhão",
      "🥖",
      "#a0522d",
      664,
      402,
      2800,
      130,
      [4, 6, 3, 8],
      "Sandes de pernil com queijo a escorrer. A fila à porta é o melhor esconderijo da Baixa.",
    ],
    [
      "Chocolates Arcadinha",
      "Doces por fora, cofre por dentro.",
      "Rara",
      "Foz",
      "🍫",
      "#6b3e26",
      168,
      566,
      6000,
      270,
      [5, 8, 6, 9],
      "Chocolataria de família com bombons de vinho do Porto e uma cave onde se guarda mais do que cacau.",
    ],
    [
      "Galeria de Pariz",
      "Cocktails com vista para o passado.",
      "Rara",
      "Baixa",
      "🍸",
      "#b23a48",
      580,
      404,
      8000,
      360,
      [6, 8, 5, 8],
      "Bar cheio de antiguidades nas paredes. Às quatro da manhã, tudo está à venda.",
    ],
  ];
  BZ3.forEach((x, k) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5] },
      bz: { bi: 25 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: k === 0 ? "g10" : null },
    });
  });
  const SEC = [
    {
      k: "nevoeiro",
      nm: "O Rei Encoberto",
      nk: "Manhã de nevoeiro",
      role: "Lenda",
      sc: "fog",
      st: [9, 10, 8, 7],
      rw: "Apaga as estrelas de procurado",
      bio: "Diz a lenda que D. Sebastião, desaparecido em Alcácer Quibir em 1578, há de voltar numa manhã de nevoeiro. Quem marca NEVOEIRO no telemóvel desaparece nele, e a Judiciária perde-lhe o rasto.",
      hint: "Um rei perdido há de voltar numa manhã de… Marca essa palavra no telemóvel.",
    },
    {
      k: "tripeiro",
      nm: "Tripas à Moda do Porto",
      nk: "Os tripeiros",
      role: "Tradição",
      sc: "tripas",
      st: [6, 9, 7, 10],
      rw: "2 500 € limpos",
      bio: "Conta a lenda que em 1415 o Porto deu toda a carne à armada que partiu para Ceuta e ficou só com as tripas. Daí o prato e a alcunha de tripeiros.",
      hint: "Sabes porque é que nos chamam aquilo que nos chamam? Marca essa alcunha no telemóvel.",
    },
    {
      k: "invicta",
      nm: "O Cerco do Porto",
      nk: "A cidade que não caiu",
      role: "História",
      sc: "heart",
      st: [8, 10, 6, 10],
      rw: "+3 000 €",
      bio: "Entre 1832 e 1833 o Porto aguentou mais de um ano de cerco sem se render. Daí o título de Invicta, dado pela rainha D. Maria II. O coração de D. Pedro IV ficou guardado na Igreja da Lapa.",
      hint: "A cidade tem um título que nunca perdeu. Marca-o no telemóvel.",
    },
    {
      k: "saojoao",
      nm: "O Alho-Porro",
      nk: "Antes dos martelinhos",
      role: "Tradição",
      sc: "leek",
      st: [5, 9, 9, 10],
      rw: "+1 500 € e fogo de artifício",
      bio: "Antes dos martelinhos de plástico, que apareceram nos anos 60 numa fábrica de Rio Tinto, no São João batia-se com alho-porro na cabeça de quem passava. Ainda há quem não abdique.",
      hint: "Antes do plástico, na noite mais longa do Porto, batia-se com um legume. Marca o nome da festa, tudo junto.",
    },
    {
      k: "carago",
      nm: "Carago!",
      nk: "A palavra mágica",
      role: "Bairrismo",
      sc: "carago",
      st: [7, 6, 8, 10],
      rw: "+1 000 € e +250 € por dia",
      bio: "Serve para tudo: espanto, raiva, alegria e para pedir mais um fino. Em caso de aperto, marca-a no telemóvel uma vez por dia.",
      hint: "Quando um tripeiro se aflige, solta uma palavra que começa por C e acaba em AGO. Marca-a.",
    },
    {
      k: "gaivota",
      nm: "A Gaivota Ladra",
      nk: "Rainha da Ribeira",
      role: "Ladra profissional",
      sc: "gull",
      st: [10, 4, 10, 8],
      rw: "+2 000 €",
      bio: "Rouba bifanas das mãos dos turistas na Ribeira desde antes de a Dupla Venera nascer. A única ladra da cidade que a Judiciária nunca vai apanhar.",
      hint: "Às vezes atravessa o ecrã quando abres um pacote. Toca-lhe antes que fuja.",
    },
    {
      k: "queijo",
      nm: "O Castelo do Queijo",
      nk: "Forte de São Francisco Xavier",
      role: "Monumento",
      sc: "cheese",
      st: [6, 8, 6, 9],
      rw: "+1 500 €",
      bio: "Um forte do século XVII construído em cima de um penedo redondo com forma de queijo. O nome oficial é Forte de São Francisco Xavier, mas quase ninguém o usa.",
      hint: "Há um forte construído em cima de um queijo, onde a Avenida da Boavista encontra o mar. Aproxima bem o mapa.",
    },
    {
      k: "eiffel",
      nm: "O Discípulo de Eiffel",
      nk: "A ponte de ferro",
      role: "Monumento",
      sc: "bridge",
      st: [7, 9, 6, 9],
      rw: "+1 500 €",
      bio: "Toda a gente jura que a Ponte Luís I é do Eiffel. Foi desenhada por Théophile Seyrig, que tinha fundado a empresa com Eiffel e lhe ganhou o concurso. Ficou pronta em 1886.",
      hint: "Toda a gente diz que a ponte de ferro da Ribeira é de um francês famoso. Aproxima o mapa e toca-lhe.",
    },
    {
      k: "anemona",
      nm: "A Anémona",
      nk: "She Changes",
      role: "Escultura",
      sc: "anemone",
      st: [6, 8, 7, 8],
      rw: "+1 500 €",
      bio: "Uma rede gigante pendurada sobre a rotunda entre o Porto e Matosinhos, a lembrar as redes dos pescadores. Oficialmente chama-se She Changes. Para toda a gente é a Anémona.",
      hint: "Em Matosinhos há uma anémona pendurada no céu, junto à praia. Procura-a no mapa, bem de perto.",
    },
    {
      k: "clerigos",
      nm: "Os 225 Degraus",
      nk: "Torre dos Clérigos",
      role: "Monumento",
      sc: "tower",
      st: [8, 9, 6, 9],
      rw: "+1 500 €",
      bio: "A torre de Nasoni tem 75 metros e 225 degraus até ao topo. Lá de cima vê-se a cidade inteira e, em dias limpos, o mar.",
      hint: "A torre da Baixa não se sobe à primeira. Aproxima o mapa e toca-lhe três vezes.",
    },
    {
      k: "radio",
      nm: "Rádio Tripeira FM",
      nk: "Rádio pirata",
      role: "Rádio",
      sc: "radio",
      st: [7, 7, 9, 8],
      rw: "Uma música secreta",
      bio: "Emite de uma garagem em Rio Tinto e só passa música para assaltar bancos. Para a apanhar é preciso mexer muito no botão do som.",
      hint: "Carrega no botão do som cinco vezes seguidas, depressa.",
    },
    {
      k: "madrugada",
      nm: "A Bifana das 4h",
      nk: "Fome de madrugada",
      role: "Tradição",
      sc: "bifana",
      st: [6, 7, 8, 10],
      rw: "+1 000 €",
      bio: "Às quatro da manhã a Baixa só tem duas coisas abertas: a esquadra e a tasca das bifanas. A Dupla Venera já passou pelas duas.",
      hint: "As melhores bifanas comem-se de madrugada. Abre a app entre as 2h e as 5h.",
    },
  ];
  SEC.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x.nm,
      nk: x.nk,
      f: "sec",
      kind: "sec",
      r: "Secreta",
      role: x.role,
      bio: x.bio,
      st: x.st,
      br: x.rw,
      lk: { scene: x.sc },
      sec: x,
    });
  });
  function secArt(c, u) {
    const sc = c.lk.scene,
      G = `url(#${u}g)`;
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}r" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#3b2a63"/><stop offset=".6" stop-color="#1a1236"/><stop offset="1" stop-color="#07050f"/></radialGradient><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe9a8"/><stop offset="1" stop-color="#b8860b"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}r)"/>`;
    s += `<g opacity=".14" fill="#ffd38a">${Array.from({ length: 12 }, (_, k) => {
      const a = k * 30,
        p = (d) => [
          (100 + 170 * Math.cos(((a + d) * Math.PI) / 180)).toFixed(1),
          (104 + 170 * Math.sin(((a + d) * Math.PI) / 180)).toFixed(1),
        ];
      return `<path d="M100 104L${p(-4).join(" ")}L${p(4).join(" ")}Z"/>`;
    }).join("")}</g>`;
    s += `<g fill="#fff">${Array.from({ length: 18 }, (_, k) => `<circle cx="${(rnd(c.i * 7 + k) * 200).toFixed(0)}" cy="${(rnd(c.i * 11 + k * 3) * 130).toFixed(0)}" r="${(0.6 + rnd(k + c.i) * 1.2).toFixed(1)}" opacity="${(0.3 + rnd(k * 5 + c.i) * 0.6).toFixed(2)}"/>`).join("")}</g>`;
    const ay = (x) => {
      const t = (x - 18) / 164;
      return 186 - 232 * t * (1 - t);
    };
    const S = {
      fog: () =>
        `<g fill="#d7dbe2"><ellipse cx="50" cy="160" rx="80" ry="14" opacity=".22"/><ellipse cx="160" cy="176" rx="90" ry="16" opacity=".22"/></g><path d="M66 96L76 64L90 86L100 56L110 86L124 64L134 96Z" fill="${G}"/><rect x="64" y="96" width="72" height="14" rx="3" fill="${G}"/><circle cx="100" cy="103" r="4.5" fill="#c0392b"/><circle cx="80" cy="103" r="3" fill="#2e86de"/><circle cx="120" cy="103" r="3" fill="#2e86de"/><path d="M100 120V192" stroke="#cfd6e0" stroke-width="5"/><path d="M86 128H114" stroke="${G}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="120" r="4" fill="${G}"/><g fill="#eef1f6"><ellipse cx="100" cy="200" rx="120" ry="22" opacity=".45"/><ellipse cx="34" cy="146" rx="52" ry="10" opacity=".22"/><ellipse cx="172" cy="136" rx="48" ry="9" opacity=".2"/></g>`,
      tripas: () =>
        `<g stroke="#e8e8e8" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"><path d="M80 94q-8-12 0-22t0-22"/><path d="M100 90q-8-12 0-22t0-22"/><path d="M120 94q-8-12 0-22t0-22"/></g><path d="M36 122h12M152 122h12" stroke="#6b3418" stroke-width="8" stroke-linecap="round"/><path d="M42 112Q44 176 100 178Q156 176 158 112Z" fill="#a0522d" stroke="#6b3418" stroke-width="3"/><ellipse cx="100" cy="112" rx="58" ry="11" fill="#5a2e16"/><ellipse cx="100" cy="112" rx="50" ry="7.5" fill="#e3a857"/><g fill="#f4ecd8"><ellipse cx="84" cy="110" rx="4" ry="2.6"/><ellipse cx="102" cy="113" rx="4" ry="2.6"/><ellipse cx="118" cy="109" rx="4" ry="2.6"/><ellipse cx="92" cy="114" rx="3.6" ry="2.4"/></g><g fill="#e67e22"><circle cx="110" cy="114" r="3"/><circle cx="76" cy="113" r="2.6"/></g><path d="M40 196h120" stroke="${G}" stroke-width="2"/><text x="100" y="216" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#ffe9a8">1415</text>`,
      heart: () =>
        `<path d="M80 72L86 54L94 66L100 48L106 66L114 54L120 72Z" fill="${G}"/><rect x="78" y="72" width="44" height="7" rx="2" fill="${G}"/><path d="M100 174C60 146 44 122 52 100C60 80 86 78 100 98C114 78 140 80 148 100C156 122 140 146 100 174Z" fill="#c0392b" stroke="${G}" stroke-width="4"/><path d="M70 98q8-12 20-6" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/><path d="M28 186h144l-10 12 10 12H28l10-12Z" fill="#1f4e9c"/><text x="100" y="203" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="2" fill="#fff">INVICTA</text>`,
      leek: () =>
        `<g>${[
          [40, 58, "#e74c3c"],
          [162, 70, "#f1c40f"],
          [150, 28, "#3498db"],
        ]
          .map(
            ([x, y, col]) =>
              `<ellipse cx="${x}" cy="${y}" rx="12" ry="16" fill="${col}" opacity=".9"/><path d="M${x - 6} ${y + 14}h12l-3 6h-6Z" fill="#ff9f43"/>`,
          )
          .join(
            "",
          )}</g><g transform="rotate(-24 100 130)"><path d="M92 120Q70 78 62 38Q84 70 100 112Z" fill="#3fa34d"/><path d="M108 120Q130 78 140 34Q118 72 100 112Z" fill="#2e8b3e"/><path d="M97 120Q95 70 104 24Q110 70 104 120Z" fill="#4cbb5a"/><path d="M92 196V118h16v78Z" fill="#f3efe0"/><path d="M92 196q8 9 16 0" fill="#e8e2cc"/><path d="M93 198l3 7M100 199v7M107 198l-3 7" stroke="#c8c0a0" stroke-width="1.4"/><path d="M92 122h16" stroke="#9fd39a" stroke-width="6"/></g>`,
      carago: () =>
        `<path d="M28 60Q28 40 50 40H150Q172 40 172 60V122Q172 142 150 142H98L70 172L76 142H50Q28 142 28 122Z" fill="#fff" stroke="${G}" stroke-width="4"/><text x="100" y="104" text-anchor="middle" font-family="Righteous,Impact,sans-serif" font-size="30" fill="#c0392b" transform="rotate(-6 100 96)">CARAGO!</text><g stroke="#ffd38a" stroke-width="3" stroke-linecap="round"><path d="M20 38l-10-10M180 38l10-10M22 152l-12 6M178 152l12 6"/></g>`,
      gull: () =>
        `<rect y="176" width="200" height="64" fill="#1b5b86" opacity=".8"/><path d="M0 190q25-6 50 0t50 0 50 0 50 0" stroke="#7cc6e0" stroke-width="2" fill="none" opacity=".6"/><g transform="translate(96 112)"><path d="M-62-8Q-32-46 0-12Q32-46 62-8Q32-24 0 4Q-32-24-62-8Z" fill="#dfe4ea"/><path d="M-62-8Q-48-22-34-24M62-8Q48-22 34-24" stroke="#4a5568" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="8" rx="22" ry="14" fill="#fff"/><circle cx="16" cy="0" r="10" fill="#fff"/><circle cx="19" cy="-2" r="1.9" fill="#111"/><path d="M24 2l16 3-16 4Z" fill="#f1c40f"/><circle cx="34" cy="6" r="1.6" fill="#e74c3c"/><g transform="translate(38 8) rotate(12)"><rect x="-2" y="-5" width="30" height="12" rx="5" fill="#e0a75e"/><path d="M-2 1h30" stroke="#8e3b1f" stroke-width="3"/></g></g>`,
      cheese: () =>
        `<rect y="176" width="200" height="64" fill="#1b5b86"/><path d="M0 192q25-6 50 0t50 0 50 0 50 0" stroke="#7cc6e0" stroke-width="2" fill="none" opacity=".6"/><path d="M34 184Q40 132 100 128Q160 132 166 184Z" fill="#f2c14e"/><path d="M34 184Q100 198 166 184" fill="#d9a62e"/><g fill="#d9a62e"><circle cx="70" cy="162" r="7"/><circle cx="118" cy="152" r="5"/><circle cx="140" cy="172" r="6"/><circle cx="92" cy="176" r="4"/></g><g fill="#8a8f99"><rect x="62" y="98" width="76" height="38"/><rect x="56" y="88" width="14" height="14"/><rect x="130" y="88" width="14" height="14"/>${[70, 82, 94, 106, 118].map((x) => `<rect x="${x}" y="90" width="7" height="8"/>`).join("")}</g><rect x="92" y="114" width="16" height="22" rx="8" fill="#3b2a1a"/><path d="M100 88V58" stroke="#5b5f6e" stroke-width="2"/><path d="M100 58h10v14h-10Z" fill="#006600"/><path d="M110 58h14v14h-14Z" fill="#cc0000"/>`,
      bridge: () =>
        `<rect y="186" width="200" height="54" fill="#1b5b86"/><g fill="none" stroke="#9aa6bd" stroke-linecap="round"><path d="M18 186Q100 70 182 186" stroke-width="8"/><path d="M30 186Q100 92 170 186" stroke-width="3"/><path d="M8 98H192" stroke-width="7"/><path d="M46 152H154" stroke-width="5"/>${[34, 50, 66, 82, 100, 118, 134, 150, 166].map((x) => `<path d="M${x} 98V${Math.max(104, ay(x)).toFixed(0)}" stroke-width="2.4"/>`).join("")}<path d="M10 98V186M190 98V186" stroke-width="9"/></g><g transform="translate(164 30)"><path d="M0 0L-8 40H8Z" fill="${G}"/><path d="M-12 40H12L8 32H-8Z" fill="${G}"/><path d="M-5 20H5" stroke="#1a1236" stroke-width="2"/></g><text x="30" y="62" font-family="Georgia,serif" font-size="15" fill="#ffe9a8">1886</text>`,
      anemone: () =>
        `<g stroke="#cfd6e0" stroke-width="3"><path d="M30 40V202M100 20V202M170 52V202"/></g><path d="M30 46Q100 26 170 58" stroke="#cfd6e0" stroke-width="1.5" fill="none"/><path d="M36 52Q100 40 164 62Q140 110 118 152Q100 178 82 152Q60 110 36 52Z" fill="#c0392b" opacity=".78"/><g stroke="#fff" stroke-width="1" opacity=".55" fill="none">${Array.from({ length: 9 }, (_, k) => `<path d="M${40 + k * 15} ${54 + k * 1.2}Q${70 + k * 4} 110 ${92 + k * 2} 160"/>`).join("")}${Array.from({ length: 6 }, (_, k) => `<path d="M${44 + k * 6} ${70 + k * 16}Q100 ${80 + k * 16} ${156 - k * 6} ${76 + k * 16}"/>`).join("")}</g><ellipse cx="100" cy="208" rx="72" ry="10" fill="#2b2f3a" opacity=".6"/><circle cx="64" cy="206" r="3" fill="#f1c40f"/><circle cx="140" cy="210" r="3" fill="#f1c40f"/>`,
      tower: () =>
        `<g fill="#cfc4ae" stroke="#8a7f6a" stroke-width="1.5"><rect x="78" y="118" width="44" height="82"/><rect x="82" y="80" width="36" height="40"/><rect x="86" y="50" width="28" height="32"/><path d="M84 50Q100 24 116 50Z"/><rect x="96" y="16" width="8" height="12"/></g><path d="M100 4V16M95 9H105" stroke="${G}" stroke-width="2.4"/><circle cx="100" cy="98" r="9" fill="#f4f1ea" stroke="#8a7f6a" stroke-width="1.5"/><path d="M100 98V92M100 98l4 2" stroke="#2b2f3a" stroke-width="1.4"/><g fill="#3b2a1a">${[
          [90, 58],
          [104, 58],
          [88, 130],
          [106, 130],
          [88, 162],
          [106, 162],
        ]
          .map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="14" rx="3"/>`)
          .join(
            "",
          )}</g><rect x="60" y="200" width="80" height="6" fill="#8a7f6a"/><text x="100" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#ffe9a8">225</text>`,
      radio: () =>
        `<g stroke="#ffd38a" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"><path d="M40 72q-14 30 0 60M28 60q-22 42 0 84M160 72q14 30 0 60M172 60q22 42 0 84"/></g><path d="M70 80L96 52" stroke="#cfd6e0" stroke-width="3"/><rect x="50" y="78" width="100" height="70" rx="12" fill="#8e1b3a"/><rect x="58" y="86" width="50" height="54" rx="6" fill="#2b2f3a"/><g fill="#555">${[0, 1, 2, 3, 4].map((k) => `<rect x="62" y="${92 + k * 10}" width="42" height="4" rx="2"/>`).join("")}</g><rect x="114" y="88" width="30" height="16" rx="3" fill="#55efc4"/><text x="129" y="100" text-anchor="middle" font-family="monospace" font-size="9" fill="#123">FM</text><circle cx="122" cy="124" r="7" fill="#ffd38a"/><circle cx="138" cy="124" r="7" fill="#ffd38a"/><g fill="#ffe9a8" font-family="Georgia,serif" font-size="20"><text x="44" y="188">♪</text><text x="140" y="178">♫</text><text x="96" y="200">♪</text></g>`,
      bifana: () =>
        `<circle cx="156" cy="44" r="18" fill="#f4f1de"/><circle cx="165" cy="38" r="16" fill="#1a1236"/><rect x="40" y="46" width="92" height="26" rx="6" fill="none" stroke="#ff5d8f" stroke-width="3"/><text x="86" y="65" text-anchor="middle" font-family="Righteous,Impact,sans-serif" font-size="15" fill="#ff9ec7">ABERTO</text><path d="M40 150Q40 118 100 116Q160 118 160 150Z" fill="#e0a75e"/><path d="M38 150h124" stroke="#8e3b1f" stroke-width="12" stroke-linecap="round"/><path d="M44 146q12 6 24 0t24 0 24 0 24 0" stroke="#c0392b" stroke-width="3" fill="none"/><path d="M40 156Q42 178 100 180Q158 178 160 156Z" fill="#d18f45"/><g fill="#fff" opacity=".7"><ellipse cx="80" cy="126" rx="5" ry="2"/><ellipse cx="112" cy="124" rx="4" ry="1.6"/></g><text x="100" y="214" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#ffe9a8">04:00</text>`,
    };
    return (
      s +
      (S[sc] ? S[sc]() : "") +
      `<rect x="7" y="7" width="186" height="226" rx="10" fill="none" stroke="${G}" stroke-width="2" opacity=".5"/></svg>`
    );
  }

  var WELQ = false;
  /* ---------- Invicta 6.0: novas categorias e cartas ---------- */
  (() => {
    const tail = ["car", "gun", "gear", "event", "brand", "sec"],
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.H = {
      n: "Hollywood na Invicta",
      e: "🎬",
      d: "Estrelas de cinema que vieram filmar ao Porto e não querem ir embora. Algumas até alinham num golpe, se a luz for boa.",
      c: ["#b8860b", "#fff1c1", "#3a2a05"],
      k: "#d4a017",
    };
    F.S = {
      n: "Heróis da Invicta",
      e: "🦸",
      d: "Vigilantes de capa e máscara que defendem a cidade. Não entram em golpes, mas aparecem a meio deles. Se tiveres a carta de um herói, sabes como o despistar.",
      c: ["#c0392b", "#ffd0c4", "#4a0d12"],
      k: "#e74c3c",
    };
    F.A = {
      n: "Arredores",
      e: "🌲",
      d: "Maia, Valongo, Gondomar, a A1 e Santa Maria da Feira. Serra, estrada e ouro fino, quase tudo em terreno da GNI.",
      c: ["#2e7d4f", "#cdeccf", "#0f3a22"],
      k: "#2bb673",
    };
    tail.forEach((k) => {
      F[k] = keep[k];
      if (k === "gear")
        F.food = {
          n: "Comes & Bebes",
          e: "🥤",
          d: "Lanches de paródia para dar à equipa. Cada um ocupa o espaço 🥤 do equipamento e dá um bónus a uma estatística.",
          c: ["#e85d04", "#ffe0b8", "#5c2300"],
          k: "#ff8c42",
        };
    });
  })();
  STL.food = ["Sabor", "Energia", "Preço", "Vício"];
  const NC3 = [
    [
      "Wallida Amorim",
      "A Sombra",
      "V",
      "Lendária",
      "Irmã e braço-direito da Wadilla",
      "Irmã da Wadilla e o braço-direito dela. Recebe as mensagens cifradas da irmã e organiza a equipa enquanto os chefes estão fora. Ninguém da polícia sabe a cara dela.",
      [10, 6, 7, 9],
      "Baixa",
      "💰 Equipa Venera",
      {
        sk: "#b27a50",
        s: 3,
        h: "long",
        hc: "#15131a",
        o: "#141414",
        m: "smirk",
        wing: 1,
        a: ["hoops", "stud"],
        eye: "#2e1a10",
        lips: "#a65a5c",
      },
    ],
    [
      "Rúben Rainho",
      "O Motorista",
      "V",
      "Épica",
      "Piloto de fuga da Dupla Venera",
      "Conduz a carrinha do pão como se fosse um carro de corrida. É o homem de confiança do Rui enquanto ele anda por Vigo.",
      [6, 6, 10, 7],
      "Campanhã",
      "💰 Equipa Venera",
      { s: 2, h: "buzz", hc: "#1b1b1b", b: "stub", o: "#2b2d42", m: "smirk", t: "cap", tc: "#141414", a: ["chain"] },
    ],
    [
      "Sofia Matos",
      "Agente Sofia",
      "L",
      "Rara",
      "Agente da PSI",
      "Patrulha a Baixa de mota e conhece os carteiristas todos pelo nome. Alguns até pela alcunha.",
      [8, 6, 9, 8],
      "Baixa",
      "🚓 PSI",
      { s: 1, h: "bun", hc: "#3b2414", o: "#1f3d7a", m: "flat", t: "kepi", tc: "#1f3d7a", a: ["badge"], pol: "psi" },
    ],
    [
      "Artur Pinho",
      "O Comissário",
      "L",
      "Épica",
      "Comissário da PSI",
      "Comanda a esquadra dos Aliados e tem um mapa da Invicta coberto de pioneses. Os vermelhos são todos da Dupla Venera.",
      [10, 5, 6, 9],
      "Baixa",
      "🚓 PSI",
      { s: 1, h: "short", hc: "#9a9a9a", b: "must", o: "#1f3d7a", m: "flat", t: "kepi", tc: "#16285a", a: ["badge"], pol: "psi" },
    ],
    [
      "Joaquim Rebelo",
      "O Sargento",
      "L",
      "Épica",
      "Sargento da GNI",
      "Comanda o posto da serra de Valongo. Conhece cada estrada de terra, cada atalho e cada contrabandista pelo barulho do motor.",
      [9, 8, 9, 7],
      "Serra de Valongo",
      "🚙 GNI",
      { s: 2, h: "buzz", hc: "#2b1a10", b: "stub", o: "#3d5a3a", m: "flat", t: "kepi", tc: "#2e4a30", a: ["badge"], pol: "gni" },
    ],
    [
      "Filipa Araújo",
      "Radar",
      "L",
      "Rara",
      "Guarda da GNI de trânsito",
      "Patrulha a A1 de mota. Ninguém lhe escapou acima dos cento e vinte, e a equipa Venera não tenciona tentar.",
      [7, 6, 10, 6],
      "A1 · Carvalhos",
      "🚙 GNI",
      { s: 0, h: "long", hc: "#6b4a2a", o: "#3d5a3a", m: "smirk", t: "kepi", tc: "#2e4a30", pol: "gni" },
    ],
    [
      "Raul Seabra",
      "O Perito",
      "L",
      "Rara",
      "Perito da Judiciária",
      "Encontra impressões digitais numa bifana comida há três dias. Trabalha com a Inspetora Helena e nunca tira as luvas.",
      [10, 3, 4, 6],
      "Paranhos",
      "🕵️ PJI",
      { s: 1, h: "bald", hc: "#888888", b: "full", o: "#2b2d42", suit: 1, m: "flat", pol: "pji" },
    ],
    [
      "Coronel Brito",
      "O Coronel",
      "L",
      "Lendária",
      "Coronel do Exército",
      "Só sai do quartel quando a Invicta chega às seis estrelas. Quando sai, traz blindados e um helicóptero.",
      [9, 10, 9, 6],
      "Campanhã",
      "🪖 Exército",
      { s: 1, h: "buzz", hc: "#bdbdbd", b: "must", o: "#4b5320", m: "flat", t: "beret", tc: "#3f4a1e", a: ["badge"], pol: "army" },
    ],
    [
      "Brock Valiant",
      "O Herói de Ação",
      "H",
      "Lendária",
      "Estrela de cinema",
      "Veio filmar o sétimo “Velocidade na Ribeira” e faz as próprias cenas de perigo. Os duplos dele estão desempregados e furiosos.",
      [6, 10, 10, 8],
      "Ribeira",
      "🎬 Estúdios Invictawood",
      { s: 1, h: "slick", hc: "#c8a060", b: "stub", o: "#2b2b2b", m: "smirk", a: ["shades"] },
    ],
    [
      "Delphine Arceneaux",
      "A Diva",
      "H",
      "Épica",
      "Atriz premiada",
      "Tem três prémios na estante e exige água das Pedrinhas no camarim. Aceita entrar num golpe, desde que fique com o melhor ângulo.",
      [8, 3, 5, 10],
      "Foz",
      "🎬 Estúdios Invictawood",
      { s: 0, h: "long", hc: "#e8c77c", o: "#7a1c3a", m: "smirk", a: ["pearl"] },
    ],
    [
      "Marcus Hale",
      "O Duplo",
      "H",
      "Rara",
      "Duplo de cinema",
      "Já saltou da ponte de ferro onze vezes, sempre para a câmara. Conduz melhor do que qualquer piloto de fuga da Invicta.",
      [6, 8, 10, 5],
      "Ribeira",
      "🎬 Estúdios Invictawood",
      { s: 4, h: "buzz", hc: "#111111", o: "#c0392b", m: "grin" },
    ],
    [
      "Ingrid Solveig",
      "A Realizadora",
      "H",
      "Épica",
      "Realizadora",
      "Planeia cada cena ao segundo, com desenhos e cronómetro. A Wadilla quer contratá-la para planear golpes.",
      [10, 3, 5, 9],
      "Baixa",
      "🎬 Estúdios Invictawood",
      { s: 0, h: "bun", hc: "#e3c07a", o: "#1c1c1c", m: "flat", a: ["hoops"] },
    ],
    [
      "Tobias Grimsby",
      "O Vilão de Serviço",
      "H",
      "Rara",
      "Ator de vilões",
      "Faz sempre de mau nos filmes. Na vida real chora com anúncios de Natal e pede desculpa aos pombos.",
      [7, 5, 4, 9],
      "Boavista",
      "🎬 Estúdios Invictawood",
      { s: 0, h: "slick", hc: "#141414", b: "trim", o: "#2b2d42", suit: 1, m: "smirk" },
    ],
    [
      "Kiki Starling",
      "A Estrela Teen",
      "H",
      "Comum",
      "Estrela de séries",
      "Tem doze milhões de seguidores e uma série de vampiros adolescentes filmada em Gaia. Nunca viu um vampiro em Gaia.",
      [5, 3, 6, 10],
      "Gaia",
      "📶 VÓS",
      { s: 2, h: "long", hc: "#b56a2b", o: "#ff5d8f", m: "grin", a: ["hoops"] },
    ],
    [
      "Hank Redwood",
      "O Veterano",
      "H",
      "Lendária",
      "Lenda do cinema",
      "Fez setenta filmes de cowboys e jura que a francesinha é o melhor prato do mundo. Passa todos os verões na Foz.",
      [9, 6, 7, 10],
      "Foz",
      "🥪 Café Santiaguinho",
      { s: 1, h: "short", hc: "#e8e8e8", b: "full", o: "#8e5a2b", m: "smile", t: "flat", tc: "#6b4a2a" },
    ],
    [
      "Capitão Granito",
      "Granito",
      "S",
      "Lendária",
      "Super-herói",
      "É feito do granito das igrejas do Porto. Para carros de fuga com uma mão e pede desculpa com a outra.",
      [7, 10, 6, 8],
      "Baixa",
      "🦸 Heróis da Invicta",
      {
        s: 1,
        h: "crop",
        hc: "#3a3a3a",
        o: "#6c757d",
        m: "flat",
        a: ["cape", "emblem", "mask"],
        cp: "#8e1b3a",
        mk: "#2b2d42",
        ec: "#c9ced6",
        sy: "G",
        hero: 1,
      },
    ],
    [
      "Gaivota Negra",
      "Gaivota Negra",
      "S",
      "Épica",
      "Vigilante",
      "Voa sobre a Ribeira à noite e devolve aos turistas tudo o que lhes roubaram. A Inês do tabuleiro detesta-a.",
      [9, 6, 9, 7],
      "Ribeira",
      "🦸 Heróis da Invicta",
      {
        s: 2,
        h: "long",
        hc: "#141414",
        o: "#1b1b1b",
        m: "smirk",
        a: ["cape", "mask", "emblem"],
        cp: "#141414",
        mk: "#0d0d0d",
        ec: "#f4f6f9",
        sy: "gull",
        hero: 1,
      },
    ],
    [
      "Francesinha Flamejante",
      "Flamejante",
      "S",
      "Rara",
      "Super-heroína",
      "Cozinheira de dia, heroína de noite. Atira molho a ferver a quem tenta fugir sem pagar.",
      [7, 8, 6, 8],
      "Bolhão",
      "🦸 Heróis da Invicta",
      {
        s: 1,
        h: "curly",
        hc: "#c0392b",
        o: "#e85d04",
        m: "grin",
        a: ["mask", "emblem"],
        mk: "#8e1b3a",
        ec: "#ffd166",
        sy: "flame",
        hero: 1,
      },
    ],
    [
      "Trovoada do Norte",
      "Trovoada",
      "S",
      "Épica",
      "Super-herói",
      "Controla as tempestades que entram pela barra do Douro. Quando se zanga, chove de lado durante três dias.",
      [8, 9, 8, 6],
      "Matosinhos",
      "🦸 Heróis da Invicta",
      {
        s: 3,
        h: "slick",
        hc: "#e8e8e8",
        o: "#1f3d7a",
        m: "flat",
        a: ["cape", "emblem"],
        cp: "#f1c40f",
        ec: "#f1c40f",
        sy: "bolt",
        hero: 1,
      },
    ],
    [
      "Rabelo de Ferro",
      "Rabelo",
      "S",
      "Rara",
      "Super-herói",
      "Rema contra a corrente do Douro sem se cansar e levanta barcos com os braços. Ainda não percebeu que a equipa Venera usa os barcos dele.",
      [5, 10, 7, 6],
      "Gaia",
      "🦸 Heróis da Invicta",
      { s: 2, h: "short", hc: "#5a3b22", b: "full", o: "#8e5a2b", m: "smile", a: ["emblem"], ec: "#2e86de", sy: "wave", hero: 1 },
    ],
    [
      "Faiança",
      "Faiança",
      "S",
      "Comum",
      "Super-heroína",
      "Faz escudos de azulejo do nada. Os vizinhos chamam-na para remendar as fachadas.",
      [7, 6, 5, 8],
      "Ribeira",
      "🦸 Heróis da Invicta",
      { s: 0, h: "bun", hc: "#2b1a10", o: "#1f4e9c", m: "smile", a: ["mask", "emblem"], mk: "#1f4e9c", ec: "#f4f6f9", sy: "tile", hero: 1 },
    ],
    [
      "A Bruma",
      "A Bruma",
      "S",
      "Lendária",
      "Anti-heroína",
      "Desaparece no nevoeiro do mar. Ninguém sabe se trabalha para a polícia, para a Dupla Venera ou só para si. É a única heroína que entra em golpes.",
      [10, 5, 8, 9],
      "Foz",
      "🌫️ Nevoeiro",
      { s: 1, h: "part", hc: "#d9d9d9", o: "#5c6b7a", m: "smirk", a: ["mask", "cape"], cp: "#8d99ae", mk: "#2b2d42", anti: 1 },
    ],
    [
      "Paulo Ourives",
      "Mãos de Ouro",
      "A",
      "Épica",
      "Ourives de Gondomar",
      "Faz filigrana tão fina que parece renda. Também derrete ouro sem perguntar de onde veio.",
      [9, 4, 6, 8],
      "Gondomar",
      "💍 Ourivesaria Filigrana",
      { s: 1, h: "short", hc: "#4a4a4a", b: "must", o: "#f4f6f9", m: "flat", a: ["chain"] },
    ],
    [
      "Tia Regueifa",
      "Tia Regueifa",
      "A",
      "Comum",
      "Padeira de Valongo",
      "Coze regueifas desde as quatro da manhã. A carrinha dela passa por todo o lado e ninguém a manda parar.",
      [7, 6, 8, 9],
      "Valongo",
      "🍪 Biscoitos de Valongo",
      { s: 1, h: "bun", hc: "#d9d9d9", o: "#f4f6f9", m: "smile" },
    ],
    [
      "Vanessa Lopes",
      "A Crupiê",
      "A",
      "Rara",
      "Crupiê do casino",
      "Baralha cartas mais depressa do que a câmara consegue gravar. Deve um favor à Wadilla, e a Wadilla não esquece.",
      [9, 3, 6, 9],
      "Espinho",
      "🎰 Casino Espinhal",
      { s: 2, h: "long", hc: "#141414", o: "#7a1c3a", suit: 1, m: "smirk" },
    ],
    [
      "Toino Camionista",
      "Toino",
      "A",
      "Comum",
      "Camionista da A1",
      "Faz Porto–Lisboa três vezes por semana. Sabe onde estão as patrulhas da GNI e onde se come o melhor leitão.",
      [6, 8, 9, 7],
      "A1 · Carvalhos",
      "🍖 Tasco do Camionista",
      { s: 1, h: "short", hc: "#2b1a10", b: "full", o: "#2e86de", m: "grin", t: "cap", tc: "#c0392b" },
    ],
    [
      "Dom Ferrabrás",
      "O Cavaleiro",
      "A",
      "Rara",
      "Ator da feira medieval",
      "Faz de cavaleiro na Feira todos os verões. A armadura é de lata, mas a espada corta.",
      [6, 8, 5, 8],
      "Santa Maria da Feira",
      "🏰 Feira Medieval Lda.",
      { s: 1, h: "long", hc: "#6b4a2a", b: "full", o: "#8e1b3a", m: "flat" },
    ],
    [
      "Rita Sobral",
      "Serra",
      "A",
      "Épica",
      "Guia de trilhos",
      "Leva turistas pela serra de Valongo e conhece as minas romanas por dentro. O melhor sítio para esconder seja o que for.",
      [8, 7, 8, 7],
      "Serra de Valongo",
      "🌲 Trilhos da Serra",
      { s: 0, h: "braids", hc: "#5a3b22", o: "#2bb673", m: "smile", t: "cap", tc: "#2e7d4f" },
    ],
    [
      "Pedro Mendes",
      "Zé Ninguém",
      "C",
      "Comum",
      "Arrumador de carros",
      "Arruma carros à porta do estádio há vinte anos. Sabe a matrícula de toda a gente, incluindo a dos polícias à paisana.",
      [8, 5, 6, 8],
      "Estádio do Dragoeiro",
      "🐉 FC Dragoeiro",
      { s: 3, h: "short", hc: "#1b1b1b", b: "stub", o: "#f2c94c", m: "grin", t: "beanie", tc: "#1d4ed8" },
    ],
    [
      "Graça Pimenta",
      "Dona Graça",
      "Fz",
      "Rara",
      "Senhora da Foz",
      "Viúva de um armador, joga bridge às terças e financia golpes às quintas. Diz que é só para se distrair.",
      [9, 2, 4, 10],
      "Foz",
      "☕ Café Majestoso",
      { s: 0, h: "bun", hc: "#e6e6e6", o: "#5c1428", m: "smirk", a: ["pearl"] },
    ],
  ];
  NC3.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
    });
  });
  const IT3 = [
    [
      "Tripa-Cola",
      "Tripa-Cola",
      "food",
      "Comum",
      "Refrigerante de cola",
      "A cola oficial da Invicta, com mais açúcar do que devia. Dá reflexos de piloto durante vinte minutos.",
      [7, 8, 9, 9],
      "🥤 Bebida",
      { ty: "can", col: "#5c2a12", c2: "#ff8c42", lb: "TRIPA", lb2: "COLA", sb: 2 },
    ],
    [
      "Batatas Tubinho",
      "Tubinho",
      "food",
      "Comum",
      "Batatas em tubo",
      "Batatas empilhadas num tubo, todas iguais. Ninguém consegue comer só uma, nem a meio de um golpe.",
      [8, 5, 7, 10],
      "🥔 Snack",
      { ty: "tube", col: "#1f7a4f", c2: "#ffd166", lb: "TUBINHO", sb: 0 },
    ],
    [
      "Café Delito",
      "Delito",
      "food",
      "Rara",
      "Café expresso",
      "Expresso curto e forte, servido em todos os cafés da Baixa. Mantém a equipa acordada até às seis da manhã.",
      [9, 10, 10, 9],
      "☕ Bebida",
      { ty: "cup", col: "#7a1c1c", c2: "#f4f1ea", lb: "DELITO", sb: 0 },
    ],
    [
      "Súper Bóca Mini",
      "Mini",
      "food",
      "Comum",
      "Cerveja",
      "A mini da fábrica de Leça. Solta a língua de qualquer segurança ao fim de duas.",
      [8, 4, 9, 8],
      "🍺 Bebida",
      { ty: "bottle", col: "#8a5a12", c2: "#c1121f", lb: "SÚPER", lb2: "BÓCA", sb: 3 },
    ],
    [
      "Sumolinho de Laranja",
      "Sumolinho",
      "food",
      "Comum",
      "Sumo com gás",
      "Laranja com gás e bolinhas de polpa. Os pilotos de fuga juram que dá mais um cavalo ao motor.",
      [8, 7, 9, 7],
      "🍊 Bebida",
      { ty: "bottle", col: "#e67e22", c2: "#1f6f8b", lb: "SUMO", lb2: "LINHO", sb: 2 },
    ],
    [
      "Bolicão",
      "Bolicão",
      "food",
      "Comum",
      "Bolo com chocolate",
      "Pão doce com chocolate no meio, o lanche de qualquer recreio. Dá força para carregar cofres.",
      [8, 7, 8, 9],
      "🍫 Snack",
      { ty: "bun", col: "#c0813a", c2: "#4a2511", lb: "BOLICÃO", sb: 1 },
    ],
    [
      "Francesinha do Santiaguinho",
      "Francesinha",
      "food",
      "Épica",
      "Prato da casa",
      "Pão, carnes, queijo derretido, ovo e um molho que pede bombeiros. Depois disto ninguém tem medo de nada.",
      [10, 10, 5, 10],
      "🥪 Prato",
      { ty: "plate", col: "#c0392b", c2: "#ffd166", lb: "", sb: 1 },
    ],
    [
      "Pastel de Natinha",
      "Natinha",
      "food",
      "Rara",
      "Pastel de nata",
      "Massa estaladiça e creme quente com canela. Abre portas e corações em qualquer escritório da Baixa.",
      [10, 6, 8, 9],
      "🥮 Doce",
      { ty: "nata", col: "#e9a23b", c2: "#7a4a12", lb: "", sb: 3 },
    ],
    [
      "Energético Touro Loco",
      "Touro Loco",
      "food",
      "Rara",
      "Bebida energética",
      "Lata fina, sabor a rebuçado e energia para uma fuga pela VCI inteira. Não recomendado antes de dormir.",
      [6, 10, 7, 9],
      "⚡ Bebida",
      { ty: "slim", col: "#2b2d42", c2: "#e63946", lb: "TOURO", lb2: "LOCO", sb: 2 },
    ],
    [
      "Licor Beirola",
      "Beirola",
      "food",
      "Rara",
      "Licor",
      "Licor de ervas da serra, servido gelado. Uma dose e qualquer guarda-noturno conta a vida toda.",
      [9, 4, 7, 9],
      "🥃 Bebida",
      { ty: "liq", col: "#3b1f0b", c2: "#e0b84a", lb: "BEIROLA", sb: 3 },
    ],
    [
      "Tremoços da Tasca",
      "Tremoços",
      "food",
      "Comum",
      "Petisco",
      "Uma taça de tremoços salgados ao balcão. Faz pensar melhor e beber mais.",
      [7, 4, 10, 8],
      "🫘 Petisco",
      { ty: "bowl", col: "#f1c40f", c2: "#8e5a2b", lb: "", sb: 0 },
    ],
    [
      "Porto Sandemónio 1863",
      "1863",
      "food",
      "Lendária",
      "Vinho do Porto",
      "Uma das garrafas da cave da Baronesa. Um gole e qualquer pessoa assina o que for preciso.",
      [10, 5, 2, 10],
      "🍷 Vinho",
      { ty: "wine", col: "#3a0d1c", c2: "#d4a017", lb: "1863", sb: 3 },
    ],
    [
      "Gelado Adeus",
      "Adeus",
      "food",
      "Comum",
      "Gelado de cone",
      "O gelado da praia da Madalena, com cobertura de chocolate. Arrefece a cabeça antes do cofre.",
      [8, 5, 8, 8],
      "🍦 Gelado",
      { ty: "cone", col: "#f4d3e0", c2: "#5a3b22", lb: "ADEUS", sb: 0 },
    ],
    [
      "Bifana Tonga",
      "Bifana",
      "food",
      "Rara",
      "Sandes picante",
      "A bifana picante do Bolhão, servida a polícias, ladrões e juízes na mesma mesa.",
      [10, 8, 9, 9],
      "🥩 Prato",
      { ty: "sand", col: "#9d0208", c2: "#e9c46a", lb: "", sb: 1 },
    ],
    [
      "Água das Pedrinhas",
      "Pedrinhas",
      "food",
      "Comum",
      "Água com gás",
      "Água com gás numa garrafa de vidro verde. Tira a ressaca e a vontade de fazer asneiras.",
      [6, 4, 9, 5],
      "💧 Bebida",
      { ty: "water", col: "#2e7d4f", c2: "#d8eef5", lb: "PEDRINHAS", sb: 0 },
    ],
  ];
  IT3.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      kind: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      br: x[7],
      lk: x[8],
    });
  });
  const BZ4 = [
    [
      "Lavandaria Sete Saias",
      "Lavamos tudo. Mesmo tudo.",
      "Rara",
      "Campanhã",
      "🧺",
      "#4ea3c4",
      700,
      566,
      7000,
      220,
      [6, 5, 7, 10],
      "Lavandaria self-service aberta toda a noite. As máquinas lavam a roupa e o dono lava o resto. Lava o dobro do dinheiro sujo e cobra metade.",
    ],
    [
      "Stand do Toino",
      "Usados com garantia de boca.",
      "Comum",
      "Maia",
      "🚘",
      "#2e86de",
      690,
      -106,
      6000,
      260,
      [5, 4, 6, 8],
      "Stand de carros usados na Maia. Nenhum carro tem dono anterior conhecido e todos têm a quilometragem certa. Mais ou menos.",
    ],
    [
      "Estúdios Invictawood",
      "Luzes, câmara, golpe.",
      "Lendária",
      "Boavista",
      "🎬",
      "#1c1c1c",
      392,
      530,
      45000,
      1900,
      [10, 10, 7, 9],
      "Estúdio onde Hollywood filma quando vem à Invicta. Os cenários de bancos são tão bons que até têm cofres verdadeiros.",
    ],
    [
      "Trilhos da Serra",
      "Aventura com vista para tudo.",
      "Comum",
      "Serra de Valongo",
      "🌲",
      "#2e7d4f",
      1112,
      168,
      3500,
      150,
      [4, 6, 4, 7],
      "Passeios de jipe pela serra de Valongo. Os jipes sobem carregados e descem mais leves.",
    ],
    [
      "Feira Medieval Lda.",
      "Hidromel e espadas.",
      "Rara",
      "Santa Maria da Feira",
      "🏰",
      "#8e1b3a",
      804,
      1208,
      8000,
      350,
      [6, 9, 5, 8],
      "Organiza banquetes medievais no castelo da Feira. Os cofres dos comerciantes são quase tão antigos como as muralhas.",
    ],
    [
      "Tasco do Camionista",
      "Leitão, café e conversa de estrada.",
      "Comum",
      "A1 · Carvalhos",
      "🍖",
      "#a0522d",
      742,
      986,
      3000,
      140,
      [4, 6, 3, 8],
      "Paragem obrigatória na A1 para camionistas, polícias e quem foge deles. Toda a gente se senta à mesma mesa.",
    ],
  ];
  BZ4.forEach((x, k) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5], lav: k === 0 ? 1 : 0 },
      bz: { bi: 29 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null },
    });
  });
  const EV3 = [
    [
      "Rodagem de Hollywood",
      "Ruas cortadas",
      "Épica",
      "Uma superprodução fecha a Ribeira e a Baixa durante uma semana. Polícia a dirigir o trânsito, figurantes por todo o lado e ninguém estranha um assalto: parece tudo cena.",
      [8, 6, 9, 8],
      { zones: ["Ribeira", "Baixa", "Boavista"], v: 9 },
      "film",
      "🎬",
      "+9% em golpes na Ribeira, na Baixa e na Boavista",
    ],
    [
      "Viagem Medieval",
      "Feira no castelo",
      "Rara",
      "Duas semanas de cavaleiros, mercadores e hidromel em Santa Maria da Feira. Com tanta gente mascarada, um monge a mais não se nota.",
      [7, 5, 8, 6],
      { zones: ["Santa Maria da Feira", "Serra de Valongo", "A1 · Carvalhos"], v: 10 },
      "medieval",
      "🏰",
      "+10% em golpes nos arredores da GNI",
    ],
  ];
  EV3.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "event",
      kind: "event",
      r: x[2],
      role: "Evento",
      bio: x[3],
      st: x[4],
      br: x[8],
      lk: { scene: x[6], em: x[7] },
      ev: x[5],
    });
  });
  const EVS6 = {
    film: (town, burst, u) =>
      town +
      `<g fill="#fff6c2" opacity=".16"><path d="M18 40L80 176H40Z"/><path d="M182 40L120 176H160Z"/></g><g transform="translate(64 96)"><rect width="72" height="52" rx="6" fill="#1c1c1c"/><circle cx="20" cy="-10" r="14" fill="#2b2b2b" stroke="#555" stroke-width="3"/><circle cx="50" cy="-12" r="16" fill="#2b2b2b" stroke="#555" stroke-width="3"/><path d="M72 14l22-12v48l-22-12Z" fill="#2b2b2b"/><circle cx="36" cy="26" r="12" fill="#5aa9e6" opacity=".6"/></g><g transform="translate(28 176) rotate(-12)"><rect width="56" height="16" fill="#f4f6f9"/><path d="M0 0l10 16M14 0l10 16M28 0l10 16M42 0l10 16" stroke="#111" stroke-width="6"/><rect y="16" width="56" height="22" fill="#2b2b2b"/></g>`,
    medieval: (town, burst, u) =>
      `<rect y="150" width="200" height="90" fill="#3d5a3a"/><g fill="#7a6a5a"><rect x="40" y="70" width="120" height="90"/><rect x="30" y="50" width="34" height="110"/><rect x="136" y="50" width="34" height="110"/>${[30, 38, 46, 54, 136, 144, 152, 160].map((x) => `<rect x="${x}" y="42" width="6" height="10"/>`).join("")}${[44, 60, 76, 92, 108, 124, 140, 156].map((x) => `<rect x="${x}" y="62" width="8" height="10"/>`).join("")}</g><path d="M86 160v-34q14-16 28 0v34Z" fill="#2b1a10"/><path d="M47 50V20" stroke="#3b2a1a" stroke-width="2"/><path d="M47 20h22l-6 7 6 7H47Z" fill="#c0392b"/><path d="M153 50V24" stroke="#3b2a1a" stroke-width="2"/><path d="M153 24h-22l6 7-6 7h22Z" fill="#f1c40f"/>${burst(100, 30, 16, "#ffd166")}`,
  };
  const POLF = {
    psi: {
      n: "PSI",
      full: "Polícia de Segurança da Invicta",
      e: "🚓",
      col: "#1f4e9c",
      c2: "#f4f6f9",
      area: "Cidades: Porto, Gaia, Matosinhos, Maia, Gondomar e Espinho.",
      tip: "Chega depressa e em força. Muitas patrulhas no centro.",
    },
    gni: {
      n: "GNI",
      full: "Guarda Nacional Invicta",
      e: "🚙",
      col: "#2e6b3f",
      c2: "#f4f6f9",
      area: "Autoestradas, costa, serra e zonas rurais dos arredores.",
      tip: "Demora mais a chegar, mas fecha as estradas e conhece os atalhos.",
    },
    pji: {
      n: "PJI",
      full: "Polícia Judiciária da Invicta",
      e: "🕵️",
      col: "#2b2d42",
      c2: "#c9ced6",
      area: "Crimes graves em qualquer lado: bancos, arte e património, lavagem de dinheiro e tráfico.",
      tip: "Não persegue: investiga. Quando junta provas suficientes, faz uma rusga.",
    },
    army: {
      n: "Exército",
      full: "Exército",
      e: "🪖",
      col: "#4b5320",
      c2: "#d8d2a8",
      area: "Só sai à rua quando a equipa chega às seis estrelas.",
      tip: "Blindados nas pontes e um helicóptero sobre a Baixa.",
    },
  };
  const ZPOL = { Leixões: "gni", "Serra de Valongo": "gni", "A1 · Carvalhos": "gni", "Santa Maria da Feira": "gni" };
  const OPT = {
    falso: {
      n: "👜 Contrafação",
      d: "Malas, relógios e camisolas do Dragoeiro feitas em série numa cave.",
      cost: 4000,
      k: 0.45,
      h: 0.35,
      rk: 0,
    },
    contra: { n: "📦 Contrabando", d: "Tabaco, perfumes e telemóveis sem fatura, vindos de Leixões.", cost: 6000, k: 0.65, h: 0.5, rk: 0 },
    jogo: {
      n: "🃏 Jogo ilegal",
      d: "Póquer na cave, apostas em tudo e uma roleta emprestada pelo casino.",
      cost: 9000,
      k: 0.85,
      h: 0.7,
      rk: 1,
    },
    droga: {
      n: "💊 Tráfico de droga",
      d: "Distribuição pela noite da Invicta. Rende mais do que tudo e chama a Judiciária mais depressa do que tudo.",
      cost: 15000,
      k: 1.4,
      h: 1.35,
      rk: 2,
    },
  };
  const DUO = {
    20: {
      who: "Rui",
      away: "Está em Vigo a despistar a Judiciária desde o último golpe e só fala por número privado. Volta à Invicta quando encontrares a carta dele.",
      back: "Voltou de Vigo e já entra nos golpes.",
    },
    5: {
      who: "Wadilla",
      away: "Está infiltrada como crupiê no Casino Espinhal, a estudar o cofre por dentro. Não pode largar o disfarce até encontrares a carta dela.",
      back: "Largou o disfarce do casino e já entra nos golpes.",
    },
  };
  const BOSS = {
    g1: ["W", "Comecem pelo Bolhão. A fechadura da Dona Glória é dos anos 70. Nada de pressas."],
    g2: ["R", "Ponte ao fim da tarde. Carteiras e relógios, nada de heróis."],
    g3: ["W", "Contentor 47. A Sónia tem a chave. Não abram mais nenhum."],
    g4: ["R", "As garrafas de 1863 são frágeis. Tratem-nas melhor do que me tratam a mim."],
    g5: ["W", "O Bruno das câmaras vende-se, mas não é de confiança. Metade antes, metade depois."],
    g6: ["R", "Este é connosco. Ninguém começa sem nós."],
    g7: ["W", "Gondomar dorme cedo. O ourives não."],
    g8: ["W", "Conheço este cofre por dentro. Troca de turno às 3h12. Não às 3h13."],
    g9: ["R", "Relógios suíços na carrinha do pão. Ninguém manda parar a carrinha do pão."],
    g10: ["W", "A Marta sabe a porta de serviço. Levem a cópia bem seca."],
    g11: ["R", "Carruagem 6. Desengatem dentro do túnel, nunca antes."],
    g12: ["R", "O ourives vai algemado à mala. Não lhe toquem: troquem a mala."],
    g13: ["W", "A serra é da GNI. Luzes apagadas e telemóveis desligados."],
    g14: ["R", "A patrulha costeira muda de turno às duas. Têm onze minutos."],
    g15: ["W", "Quatro minutos com a cabine parada. Nem mais um segundo."],
    g16: ["W", "A Matilde entra pela porta da frente. Vocês entram pela cozinha."],
    g17: ["R", "O violino tem trezentos anos. Tratem-no como se fosse meu."],
    g18: ["R", "A GNI fecha a A1 em dez minutos. Sejam mais rápidos do que isso."],
    g19: ["W", "Mais de duzentos degraus. Treinem as pernas."],
    g20: ["R", "Saiam vestidos de mascote. Ninguém revista uma mascote."],
    g21: ["W", "Vistam-se de monges. Ninguém desconfia de monges."],
    g22: ["R", "Depois deste, a Invicta é nossa. E o exército também vem."],
  };
  const BEA = D.findIndex((c) => c.nm === "Beatriz Valente");
  /* ================= Invicta 7.0: dados ================= */
  F.trof = {
    n: "Troféus",
    e: "🏆",
    d: "Peças únicas que só se ganham a completar golpes grandes. Não saem em pacotes. Cada troféu dá +1% em todos os golpes.",
    c: ["#3a2a05", "#ffe9a8", "#140d00"],
    k: "#d4a017",
  };
  STL.trof = ["Valor", "Fama", "Raridade", "Calor"];
  const SPC = {
    cofre: ["🔓", "Cofres", "Abre a fechadura do cofre com mais margem e mais calma."],
    hacker: ["💻", "Hacker", "Encurta o código do alarme."],
    vigia: ["👁️", "Vigia", "Abranda as câmaras na entrada."],
    disfarce: ["🎭", "Disfarce", "Abranda as câmaras e ajuda nas entradas com disfarce."],
    fuga: ["🏁", "Fuga", "Mais hipóteses na fuga: +2% por nível."],
    tiro: ["🎯", "Pontaria", "+1,5% por nível na fuga. Do nível 3 para cima, tira um carro da polícia da perseguição."],
    cerebro: ["🧠", "Cérebro", "+2% por nível em todo o golpe."],
    musculo: ["💪", "Músculo", "+1,5% por nível em todo o golpe."],
  };
  const SPL = { Comum: 1, Rara: 2, Épica: 3, Lendária: 4, Mítica: 5, Secreta: 3 };
  const SPX = {
    "Rui Venera": "cerebro",
    "Wadilla Amorim": "disfarce",
    "Wallida Amorim": "cerebro",
    "Rúben Rainho": "fuga",
    "Zé Moreira": "musculo",
    "Inês Pacheco": "vigia",
    "Tó Ferreira": "disfarce",
    "Kevin Sousa": "hacker",
    "Sónia Rocha": "vigia",
    "Marcus Hale": "fuga",
    "Ingrid Solveig": "cerebro",
    "Brock Valiant": "musculo",
    "A Bruma": "vigia",
    "Paulo Ourives": "cofre",
    "Vanessa Lopes": "disfarce",
    "Toino Camionista": "fuga",
    "Rita Sobral": "vigia",
    "Igor Lacerda": "hacker",
    "Lola Bastos": "disfarce",
    "Marta Azevedo": "vigia",
    "Bruno Seixas": "vigia",
    "Catarina Lopes": "hacker",
  };
  const NC7 = [
    [
      "Rafa Reis",
      "O Cofre",
      "V",
      "Lendária",
      "Especialista em cofres",
      "Amigo de sempre do Rui, 24 anos. Encosta o ouvido a um cofre e ouve os números a cair. Nenhuma fechadura lhe resistiu mais de quatro minutos.",
      [9, 7, 6, 8],
      "Baixa",
      "💰 Equipa Venera",
      { s: 0, h: "crop", hc: "#5a3b22", b: "stub", o: "#2b2d42", m: "smirk", a: ["steth"], sp: "cofre" },
    ],
    [
      "Bruno Venera",
      "O Novato",
      "V",
      "Rara",
      "Aprendiz de hacker",
      "Irmão mais novo do Rui, 18 anos. Ainda está a aprender, mas já entrou sem querer no wi-fi da esquadra da Baixa. No ginásio, aprende o dobro dos outros.",
      [6, 4, 5, 5],
      "Baixa",
      "💰 Equipa Venera",
      { s: 0, h: "slick", hc: "#141414", o: "#3a86ff", m: "grin", a: ["glasses", "rolex"], sp: "hacker", apr: 1 },
    ],
    [
      "Carina Venera",
      "A Novata",
      "V",
      "Rara",
      "Aprendiz de disfarces",
      "Irmã mais nova do Rui, 18 anos. Ninguém desconfia de uma rapariga de óculos com um caderno na mão, e ela sabe disso. No ginásio, aprende o dobro dos outros.",
      [6, 3, 5, 7],
      "Baixa",
      "💰 Equipa Venera",
      {
        sk: "#dca27b",
        h: "part",
        hc: "#3a2316",
        o: "#e46f8f",
        scoop: 1,
        m: "soft",
        lips: "#c17d6c",
        a: ["glasses", "pstud", "heart"],
        gc: "#1b1b1b",
        eye: "#5a3b22",
        bc: "#22150f",
        brow: 3.4,
        yng: 1,
        sp: "disfarce",
        apr: 1,
      },
    ],
    [
      "Albertina Seda",
      "Dedos de Seda",
      "B",
      "Lendária",
      "Arrombadora reformada",
      "Abriu os cofres de meio Porto nos anos 80 e nunca foi apanhada. Hoje faz renda no Bolhão e dá aulas particulares ao Rafa.",
      [10, 4, 5, 8],
      "Bolhão",
      "🧶 Rendas do Bolhão",
      { s: 1, h: "bun", hc: "#d9d9d9", o: "#5c1428", m: "smirk", a: ["pearl"], sp: "cofre" },
    ],
    [
      "Vasco Falcão",
      "Olho de Falcão",
      "C",
      "Épica",
      "Campeão da barraca de tiro",
      "Ganha todos os peluches da barraca de tiro do São João. Acerta num martelinho a cem metros.",
      [8, 7, 6, 5],
      "Campanhã",
      "🎯 Feira Popular",
      { s: 1, h: "short", hc: "#3b2414", b: "trim", o: "#556b2f", m: "flat", t: "cap", tc: "#2b2d42", sp: "tiro" },
    ],
    [
      "Diana Rocha",
      "Piloto Dourado",
      "A",
      "Lendária",
      "Ex-piloto de ralis",
      "Correu ralis pelo norte todo e nunca deixou ninguém passar. Agora conduz para quem paga melhor.",
      [7, 6, 10, 7],
      "Baltar",
      "🏁 Kartódromo de Baltar",
      { s: 0, h: "braids", hc: "#e3c07a", o: "#e63946", m: "smirk", a: ["shades"], sp: "fuga" },
    ],
    [
      "Tomás Zero",
      "Zero",
      "C",
      "Lendária",
      "Hacker",
      "Estudante de informática em Paranhos que nunca vai às aulas e sabe sempre a matéria. Entra em qualquer sistema da Invicta em menos de um minuto.",
      [10, 3, 6, 6],
      "Paranhos",
      "💻 Faculdade",
      { s: 1, h: "curly", hc: "#2b1a10", o: "#141414", m: "flat", a: ["glasses"], sp: "hacker" },
    ],
    [
      "Hélder Camaleão",
      "Camaleão",
      "B",
      "Épica",
      "Mestre dos disfarces",
      "Já foi padre, bombeiro, cozinheiro e turista alemão, tudo na mesma semana. Ninguém sabe a cara verdadeira dele.",
      [8, 4, 6, 10],
      "Baixa",
      "🎭 Teatro da Baixa",
      { s: 1, h: "slick", hc: "#7a5230", b: "must", o: "#8e44ad", m: "smirk", sp: "disfarce" },
    ],
    [
      "Anselmo Quintas",
      "O Professor",
      "C",
      "Lendária",
      "Planeador",
      "Professor de matemática reformado. Calcula rotas de fuga, turnos de polícia e trocos de bifana de cabeça.",
      [10, 3, 4, 9],
      "Paranhos",
      "📐 Explicações",
      { s: 1, h: "bald", hc: "#cfcfcf", b: "full", o: "#6b4a2a", suit: 1, m: "flat", a: ["glasses"], sp: "cerebro" },
    ],
    [
      "Teresa Faísca",
      "Faísca",
      "M",
      "Épica",
      "Engenheira de explosivos",
      "Trabalhava nas pedreiras do norte. Faz um buraco numa parede de granito sem partir um copo do outro lado.",
      [9, 6, 5, 6],
      "Leixões",
      "🧨 Pedreira",
      { s: 2, h: "bun", hc: "#3b2414", o: "#f39c12", m: "grin", t: "cap", tc: "#f1c40f", sp: "cofre" },
    ],
    [
      "Mila Telhados",
      "Gata",
      "B",
      "Rara",
      "Vigia dos telhados",
      "Anda pelos telhados da Ribeira melhor do que pelas ruas. Vê tudo lá de cima e avisa por assobio.",
      [8, 5, 7, 6],
      "Ribeira",
      "🐈 Telhados",
      { s: 1, h: "bun", hc: "#141414", o: "#141414", m: "smirk", sp: "vigia" },
    ],
    [
      "Tó Bigorna",
      "Bigorna",
      "C",
      "Rara",
      "Segurança de discoteca",
      "Ergue portas de cofre como quem levanta grades de cerveja. Fala pouco e sorri ainda menos.",
      [4, 10, 6, 5],
      "Campanhã",
      "🪩 Discoteca Plano C",
      { s: 4, h: "buzz", hc: "#141414", b: "full", o: "#141414", m: "flat", a: ["chain"], sp: "musculo" },
    ],
    [
      "Lurdes do Peixe",
      "A Lota",
      "M",
      "Comum",
      "Vendedora de peixe",
      "Grita os preços do carapau tão alto que se ouve em Leça. Sabe quem comprou o quê, a que horas e com que dinheiro.",
      [7, 7, 5, 9],
      "Matosinhos",
      "🐟 Mercado de Matosinhos",
      { s: 1, h: "bun", hc: "#6b4a2a", o: "#2e86de", m: "grin", sp: "disfarce" },
    ],
    [
      "Tiago Salta",
      "Mola",
      "M",
      "Comum",
      "Monitor de trampolins",
      "Dá mortais em trampolins o dia inteiro no Saltyard. Salta muros como se fossem degraus.",
      [5, 7, 8, 7],
      "Matosinhos",
      "🤸 Saltyard Matosinhos",
      { s: 1, h: "short", hc: "#c8a060", o: "#ff6b00", m: "grin", sp: "vigia" },
    ],
    [
      "Kika Onda",
      "Onda",
      "M",
      "Rara",
      "Surfista",
      "Apanha ondas em Matosinhos ao nascer do sol. Conhece cada corrente e cada rocha da costa.",
      [6, 7, 9, 7],
      "Matosinhos",
      "🏄 Escola de Surf Onda Norte",
      { s: 2, h: "long", hc: "#e8c77c", o: "#1abc9c", m: "smile", sp: "fuga" },
    ],
    [
      "Zé da Barraca",
      "Barraca",
      "M",
      "Comum",
      "Dono da barraca de praia",
      "Vende bolas de Berlim e cerveja na praia de Matosinhos desde 1994. Ouve todas as conversas das espreguiçadeiras.",
      [7, 5, 4, 9],
      "Matosinhos",
      "⛱️ Barraca do Zé",
      { s: 1, h: "short", hc: "#9a9a9a", b: "must", o: "#f4f1de", m: "smile", t: "flat", tc: "#e9c46a", sp: "vigia" },
    ],
    [
      "Fábio Boia",
      "Boia",
      "M",
      "Comum",
      "Nadador-salvador",
      "Vigia a praia de cima da cadeira alta. Também vigia quem estaciona carros esquisitos no paredão.",
      [6, 9, 7, 6],
      "Matosinhos",
      "🛟 Praia",
      { s: 2, h: "crop", hc: "#3b2414", o: "#e63946", m: "smile", sp: "musculo" },
    ],
    [
      "Patrícia Strike",
      "Strike",
      "M",
      "Rara",
      "Campeã de bowling",
      "Faz strikes de olhos fechados no bowling do NorteChopping. Com aquela pontaria, ninguém se ri dela.",
      [7, 6, 6, 8],
      "NorteChopping",
      "🎳 Strike! Bowling",
      { s: 0, h: "bun", hc: "#c0392b", o: "#8e44ad", m: "smirk", sp: "tiro" },
    ],
    [
      "Alfredo Bobine",
      "Bobine",
      "M",
      "Comum",
      "Projecionista de cinema",
      "Projeta filmes há quarenta anos e mexe em qualquer máquina, de projetores a alarmes.",
      [8, 3, 4, 7],
      "NorteChopping",
      "🎬 Cinemas VÓS",
      { s: 1, h: "bald", hc: "#bdbdbd", b: "must", o: "#2b2d42", m: "flat", a: ["glasses"], sp: "hacker" },
    ],
    [
      "Armando Porta",
      "Porta",
      "M",
      "Comum",
      "Segurança do centro comercial",
      "Guarda a porta do NorteChopping há quinze anos. Por dez euros, vira-se para o outro lado.",
      [5, 9, 5, 6],
      "NorteChopping",
      "🛍️ NorteChopping",
      { s: 4, h: "buzz", hc: "#141414", o: "#141414", suit: 1, m: "flat", sp: "musculo" },
    ],
    [
      "Mestre Sigla",
      "Sigla",
      "A",
      "Rara",
      "Pescador da Póvoa",
      "Pescador poveiro que ainda marca o barco com a sigla da família. Conhece o mar como as palmas da mão.",
      [7, 8, 9, 6],
      "Póvoa de Varzim",
      "🐟 Lota da Póvoa",
      { s: 1, h: "short", hc: "#bdbdbd", b: "full", o: "#1f3d7a", m: "flat", t: "beanie", tc: "#c0392b", sp: "fuga" },
    ],
    [
      "Arminda Bilros",
      "A Rendilheira",
      "A",
      "Comum",
      "Rendilheira de Vila do Conde",
      "Faz renda de bilros com uma paciência infinita. Desenha plantas de edifícios com a mesma paciência.",
      [8, 3, 4, 8],
      "Vila do Conde",
      "🧵 Rendas de Bilros",
      { s: 1, h: "bun", hc: "#e6e6e6", o: "#141414", m: "smile", sp: "cerebro" },
    ],
    [
      "Capitão Fernão",
      "O Capitão",
      "A",
      "Rara",
      "Guia da nau",
      "Faz de capitão na réplica da nau de Vila do Conde. Sabe navegar à vela, à moda antiga.",
      [7, 7, 8, 8],
      "Vila do Conde",
      "⛵ Estaleiro Naval",
      { s: 1, h: "long", hc: "#4a2c17", b: "full", o: "#8e1b3a", m: "grin", t: "capt", tc: "#141414", sp: "fuga" },
    ],
    [
      "Joana Leão",
      "A Tratadora",
      "A",
      "Comum",
      "Tratadora do zoo",
      "Dá de comer aos leões do zoo da Maia. Depois disso, nenhum segurança a assusta.",
      [6, 8, 6, 7],
      "Maia",
      "🦁 Zoo Maiato",
      { s: 2, h: "braids", hc: "#141414", o: "#6b8e23", m: "smile", t: "cap", tc: "#556b2f", sp: "musculo" },
    ],
    [
      "Sara Torre",
      "Torre",
      "A",
      "Rara",
      "Controladora aérea",
      "Trabalha na torre do aeroporto e sabe onde está cada avião, cada carrinha e cada contentor.",
      [9, 4, 5, 7],
      "Aeroporto",
      "✈️ Aeroporto",
      { s: 1, h: "part", hc: "#6b4a2a", o: "#1f3d7a", m: "flat", sp: "hacker" },
    ],
    [
      "Dani Kart",
      "Kart",
      "A",
      "Rara",
      "Piloto de karting",
      "Campeão de karting em Baltar. Faz curvas em sítios onde outros travam.",
      [5, 6, 10, 6],
      "Baltar",
      "🏁 Kartódromo de Baltar",
      { s: 1, h: "short", hc: "#141414", o: "#f1c40f", m: "grin", sp: "fuga" },
    ],
    [
      "MC Gaia",
      "MC",
      "G",
      "Comum",
      "Rapper de Gaia",
      "Rima sobre a margem sul do Douro e tem fãs em todos os bairros. Ninguém repara nele quando há público à volta.",
      [6, 6, 6, 9],
      "Gaia",
      "🎤 Marés Altas",
      { s: 4, h: "braids", hc: "#141414", o: "#e74c3c", m: "grin", t: "cap", tc: "#141414", a: ["chain"], sp: "disfarce" },
    ],
    [
      "Dona Celeste",
      "A Barqueira",
      "G",
      "Comum",
      "Barqueira do Douro",
      "Atravessa o rio entre a Ribeira e Gaia desde menina. O barco dela nunca foi revistado.",
      [6, 7, 8, 7],
      "Ribeira",
      "⛵ Rabelos Tours",
      { s: 1, h: "bun", hc: "#d9d9d9", o: "#1f3d7a", m: "smile", sp: "fuga" },
    ],
    [
      "Fernando Táxi",
      "Táxi",
      "C",
      "Comum",
      "Taxista de Campanhã",
      "Faz o percurso da estação ao aeroporto vinte vezes por dia. Conhece todos os atalhos e todos os radares.",
      [6, 5, 9, 8],
      "Campanhã",
      "🚕 Bolta",
      { s: 1, h: "short", hc: "#4a4a4a", b: "must", o: "#f2c94c", m: "smile", sp: "fuga" },
    ],
    [
      "Gonçalo Tuno",
      "Tuno",
      "B",
      "Comum",
      "Estudante de tuna",
      "Canta serenatas de capa pela Baixa. Com a capa académica, entra em qualquer edifício antigo.",
      [6, 5, 5, 9],
      "Baixa",
      "🎓 Tuna",
      { s: 0, h: "slick", hc: "#3b2414", o: "#141414", m: "grin", sp: "disfarce" },
    ],
    [
      "Sr. Américo",
      "Castanhas",
      "B",
      "Comum",
      "Vendedor de castanhas",
      "Assa castanhas nos Aliados desde os anos 70. Vê toda a gente que entra e sai dos bancos da avenida.",
      [7, 5, 4, 8],
      "Baixa",
      "🌰 Castanhas Quentes",
      { s: 1, h: "short", hc: "#d9d9d9", b: "full", o: "#5a3b22", m: "smile", t: "beanie", tc: "#5a3b22", sp: "vigia" },
    ],
    [
      "Clara Roteiro",
      "Roteiro",
      "B",
      "Comum",
      "Guia turística",
      "Leva turistas pela Ribeira em sete línguas. Sabe todas as entradas laterais dos monumentos.",
      [8, 4, 5, 9],
      "Ribeira",
      "🗺️ Visitas Guiadas",
      { s: 0, h: "long", hc: "#c8a060", o: "#2bb673", m: "smile", sp: "cerebro" },
    ],
    [
      "Sr. Navalha",
      "Navalha",
      "Fz",
      "Rara",
      "Barbeiro da Boavista",
      "Corta o cabelo a juízes, banqueiros e polícias. Ouve tudo e não esquece nada.",
      [8, 5, 4, 9],
      "Boavista",
      "💈 Barbearia Navalha",
      { s: 1, h: "slickfade", hc: "#141414", b: "boxed", o: "#f4f6f9", m: "smirk", sp: "disfarce" },
    ],
    [
      "Sandro Ferro",
      "Coach",
      "Fz",
      "Rara",
      "Treinador do ginásio",
      "Treinador do Fit Tripeiro. Se tiveres a carta dele, o ginásio treina mais depressa.",
      [5, 10, 7, 8],
      "Boavista",
      "💪 Ginásio Fit Tripeiro",
      { s: 2, h: "buzz", hc: "#141414", b: "trim", o: "#e63946", m: "grin", sp: "musculo" },
    ],
    [
      "Quim Graxa",
      "Graxa",
      "A",
      "Rara",
      "Mecânico",
      "Mecânico do stand da Maia. Troca matrículas, pinta carros e afina motores numa noite.",
      [6, 8, 8, 6],
      "Maia",
      "🔧 Stand do Toino",
      { s: 1, h: "short", hc: "#2b1a10", b: "stub", o: "#2d3436", m: "grin", t: "cap", tc: "#e63946", sp: "fuga" },
    ],
    [
      "Rodrigo Lima",
      "Agente Lima",
      "L",
      "Comum",
      "Agente da PSI",
      "Faz dupla com a Agente Sofia na Baixa. Come uma bifana a cada ronda e nunca perde um pormenor.",
      [7, 7, 7, 6],
      "Baixa",
      "🚓 PSI",
      { s: 1, h: "short", hc: "#3b2414", o: "#1f3d7a", m: "flat", t: "kepi", tc: "#1f3d7a", pol: "psi" },
    ],
    [
      "Rosário Pinto",
      "Chefe Rosário",
      "L",
      "Rara",
      "Chefe da PSI",
      "Chefe de esquadra em Matosinhos. Conhece todas as famílias da lota e todos os segredos do porto.",
      [8, 6, 6, 8],
      "Matosinhos",
      "🚓 PSI",
      { s: 1, h: "bun", hc: "#6b4a2a", o: "#1f3d7a", m: "flat", t: "kepi", tc: "#16285a", a: ["badge"], pol: "psi" },
    ],
    [
      "Ivo Correia",
      "Agente Mota",
      "L",
      "Comum",
      "Motociclista da PSI",
      "Patrulha a Boavista de mota. Chega a qualquer lado antes do carro-patrulha.",
      [6, 7, 9, 5],
      "Boavista",
      "🚓 PSI",
      { s: 2, h: "buzz", hc: "#141414", o: "#1f3d7a", m: "smirk", pol: "psi" },
    ],
    [
      "Mafalda Valadares",
      "A Subcomissária",
      "L",
      "Épica",
      "Subcomissária da PSI",
      "Coordena as patrulhas do Porto ocidental. Já desconfia que a equipa Venera usa a Marginal para fugir.",
      [9, 5, 7, 8],
      "Matosinhos",
      "🚓 PSI",
      { s: 0, h: "part", hc: "#c8a060", o: "#1f3d7a", m: "flat", t: "kepi", tc: "#16285a", a: ["badge"], pol: "psi" },
    ],
    [
      "Tânia Ribeiro",
      "Intervenção",
      "L",
      "Rara",
      "Agente do Corpo de Intervenção",
      "Chega em carrinha com escudo e capacete quando as coisas aquecem. Ninguém passa por ela.",
      [6, 10, 6, 5],
      "Boavista",
      "🚓 PSI",
      { s: 3, h: "bun", hc: "#141414", o: "#1c2340", m: "flat", pol: "psi" },
    ],
    [
      "Tiago Fontes",
      "Guarda Fontes",
      "L",
      "Comum",
      "Guarda da GNI",
      "Faz dupla com o Cabo Nuno. Conhece cada caminho de terra entre Valongo e Paredes.",
      [7, 8, 8, 6],
      "Serra de Valongo",
      "🚙 GNI",
      { s: 1, h: "crop", hc: "#3b2414", o: "#3d5a3a", m: "flat", t: "kepi", tc: "#2e4a30", pol: "gni" },
    ],
    [
      "Amélia Brás",
      "Cabo Brás",
      "L",
      "Rara",
      "Cabo-chefe da GNI de trânsito",
      "Faz dupla com a Radar na A1. Mede velocidades a olho e acerta sempre.",
      [8, 6, 9, 7],
      "A1 · Carvalhos",
      "🚙 GNI",
      { s: 1, h: "bun", hc: "#4a2c17", o: "#3d5a3a", m: "flat", t: "kepi", tc: "#2e4a30", pol: "gni" },
    ],
    [
      "Hélio Cunha",
      "Guarda Costeiro",
      "L",
      "Rara",
      "Guarda da GNI de controlo costeiro",
      "Patrulha a costa de lancha, de Espinho à Póvoa. Vê uma mota de água a dois quilómetros.",
      [7, 8, 9, 6],
      "Leixões",
      "🚤 GNI",
      { s: 2, h: "buzz", hc: "#141414", b: "stub", o: "#3d5a3a", m: "flat", t: "beanie", tc: "#2e4a30", pol: "gni" },
    ],
    [
      "Vera Neves",
      "Guarda Vera",
      "L",
      "Rara",
      "Guarda da GNI",
      "Faz dupla com o Guarda Hélio na lancha. Mergulha melhor do que nada, e nada muito bem.",
      [7, 7, 8, 7],
      "Leixões",
      "🚤 GNI",
      { s: 0, h: "braids", hc: "#6b4a2a", o: "#3d5a3a", m: "flat", pol: "gni" },
    ],
    [
      "Gaspar Leite",
      "O Tenente",
      "L",
      "Épica",
      "Tenente da GNI",
      "Comanda o destacamento dos arredores. Monta operações stop onde ninguém espera.",
      [9, 7, 7, 8],
      "Baltar",
      "🚙 GNI",
      { s: 1, h: "short", hc: "#9a9a9a", b: "must", o: "#3d5a3a", m: "flat", t: "kepi", tc: "#2e4a30", a: ["badge"], pol: "gni" },
    ],
    [
      "Vítor Teles",
      "Inspetor Teles",
      "L",
      "Rara",
      "Inspetor da Judiciária",
      "Faz dupla com a Inspetora Helena. Fotografa tudo e cruza fotografias até de madrugada.",
      [9, 5, 6, 7],
      "Ribeira",
      "🕵️ PJI",
      { s: 1, h: "slick", hc: "#141414", o: "#2b2d42", suit: 1, m: "flat", pol: "pji" },
    ],
    [
      "Lúcia Paiva",
      "A Inspetora-Chefe",
      "L",
      "Lendária",
      "Inspetora-chefe da Judiciária",
      "Chefia a brigada contra o crime organizado. Tem um quadro com a cara de toda a equipa Venera, menos a da Wallida.",
      [10, 5, 6, 9],
      "Baixa",
      "🕵️ PJI",
      { s: 3, h: "part", hc: "#141414", o: "#2b2d42", suit: 1, m: "flat", a: ["pearl"], pol: "pji" },
    ],
    [
      "Hugo Byte",
      "O Especialista",
      "L",
      "Épica",
      "Especialista de cibercrime da PJI",
      "Segue rastos digitais como outros seguem pegadas. É o pesadelo do Bruno Venera.",
      [10, 3, 5, 6],
      "Paranhos",
      "🕵️ PJI",
      { s: 1, h: "curly", hc: "#141414", o: "#2b2d42", m: "flat", a: ["glasses"], pol: "pji" },
    ],
    [
      "Sargento Cardoso",
      "Blindado",
      "L",
      "Rara",
      "Sargento do Exército",
      "Comanda o blindado das pontes quando a Invicta chega às seis estrelas.",
      [7, 9, 8, 5],
      "Campanhã",
      "🪖 Exército",
      { s: 1, h: "buzz", hc: "#3b2414", o: "#4b5320", m: "flat", t: "beret", tc: "#3f4a1e", pol: "army" },
    ],
    [
      "Ana Gavião",
      "A Piloto",
      "L",
      "Épica",
      "Piloto de helicóptero militar",
      "Voa sobre a Baixa a três metros dos telhados. Com ela no ar, ninguém foge pela Ribeira.",
      [8, 6, 10, 6],
      "Aeroporto",
      "🪖 Exército",
      { s: 0, h: "bun", hc: "#3b2414", o: "#4b5320", m: "flat", a: ["shades"], pol: "army" },
    ],
    [
      "O Fantasma da Alfândega",
      "Fantasma",
      "B",
      "Lendária",
      "Ladrão lendário",
      "Ninguém o vê há vinte anos. Só aparece a quem rouba a Coroa dos Clérigos, para dar os parabéns.",
      [10, 6, 8, 8],
      "Ribeira",
      "👻 Por descobrir",
      { s: 0, h: "slick", hc: "#d9d9d9", o: "#141414", suit: 1, m: "smirk", a: ["mask"], mk: "#141414", sp: "vigia", hx: 1 },
    ],
    [
      "Madame Roleta",
      "Roleta",
      "A",
      "Lendária",
      "Crupiê lendária",
      "Comanda a mesa principal do Casino Poveiro. Só se junta a quem lhe esvazia o cofre com estilo.",
      [9, 4, 6, 10],
      "Póvoa de Varzim",
      "🎰 Por descobrir",
      { s: 3, h: "long", hc: "#7a1c1c", o: "#141414", suit: 1, m: "smirk", a: ["pearl"], sp: "disfarce", hx: 1 },
    ],
    [
      "O Barão do Ouro",
      "O Barão",
      "Fz",
      "Lendária",
      "Banqueiro caído",
      "Guardava o ouro do Banco Central. Depois do golpe, mudou de lado e trouxe a chave do outro cofre.",
      [10, 5, 6, 10],
      "Foz",
      "🪙 Por descobrir",
      { s: 0, h: "slick", hc: "#e6e6e6", b: "full", o: "#141414", suit: 1, m: "smirk", a: ["chain"], sp: "cerebro", hx: 1 },
    ],
  ];
  NC7.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
      hx: x[9].hx ? 1 : 0,
    });
  });
  const IT7 = [
    [
      "Opal Corça 2000",
      "Corça",
      "car",
      "Comum",
      "Utilitário",
      "Branco, com quilómetros que já não cabem no conta-quilómetros. Ninguém olha duas vezes para um Corça de 2000.",
      [5, 7, 10, 5],
      "🚗 Opal",
      { body: "hatch", col: "#e9e4d8" },
    ],
    [
      "Renô Megano 2015",
      "Megano",
      "car",
      "Comum",
      "Carro familiar",
      "Cinzento, diesel, cadeirinha de bebé atrás. O disfarce perfeito para um carro de fuga.",
      [6, 7, 9, 5],
      "🚗 Renô",
      { body: "sedan", col: "#7d8590" },
    ],
    [
      "BMV M Turbo Coupé",
      "M Turbo",
      "car",
      "Lendária",
      "Desportivo alemão",
      "Azul elétrico e trezentos cavalos. Ouve-se a chegar e já desapareceu.",
      [10, 7, 3, 4],
      "🏎️ BMV",
      { body: "sport", col: "#1d4ed8" },
    ],
    [
      "Iamaro R6 Desportiva",
      "R6",
      "car",
      "Épica",
      "Mota desportiva",
      "Passa entre os carros da VCI como se estivessem parados. E muitas vezes estão.",
      [10, 4, 7, 2],
      "🏍️ Iamaro",
      { body: "bike", col: "#1f3d7a" },
    ],
    [
      "Hondo 125 do Estafeta",
      "Hondo",
      "car",
      "Comum",
      "Mota pequena",
      "A mota de todos os estafetas da cidade. Com uma mochila de comida às costas, é invisível.",
      [6, 5, 10, 1],
      "🛵 Hondo",
      { body: "moto", col: "#e63946" },
    ],
    [
      "Quad da Serra",
      "Quad",
      "car",
      "Rara",
      "Moto-quatro",
      "Sobe a serra de Valongo por caminhos onde os jipes da GNI não passam.",
      [7, 9, 7, 2],
      "🌲 Trilhos da Serra",
      { body: "quad", col: "#2e7d4f" },
    ],
    [
      "Helicóptero Ventania",
      "Ventania",
      "car",
      "Lendária",
      "Helicóptero privado",
      "Aterra no telhado, carrega o saque e desaparece sobre o mar. Ninguém o segue lá em cima.",
      [10, 6, 4, 4],
      "🚁 Ventania",
      { body: "heli", col: "#141414" },
    ],
    [
      "Mota de Água Poveira",
      "Mota de Água",
      "car",
      "Rara",
      "Mota de água",
      "Da Póvoa a Leixões pela costa, com o saque num saco estanque.",
      [9, 5, 8, 2],
      "🌊 Póvoa",
      { body: "jet", col: "#ffd166" },
    ],
    [
      "Volksvagão Pão de Forma",
      "Pão de Forma",
      "car",
      "Épica",
      "Carrinha de surfista",
      "Amarela, com pranchas no tejadilho. Ninguém revista a carrinha de um surfista.",
      [5, 7, 9, 8],
      "🏄 Onda Norte",
      { body: "vanp", col: "#f2c94c", surf: 1 },
    ],
    [
      "Nissã Patrulha da GNI",
      "Patrulha",
      "car",
      "Rara",
      "Todo-o-terreno da GNI",
      "O jipe da GNI para a serra e os caminhos de terra. Onde ele não sobe, ninguém sobe.",
      [6, 10, 2, 5],
      "🚙 GNI",
      { body: "suv", col: "#f4f6f9", law: 1, liv: "gni" },
    ],
    [
      "Toióta Terra-Cruzador",
      "Terra-Cruzador",
      "car",
      "Rara",
      "Jipe da GNI",
      "Jipe grande da GNI para os arredores. Aguenta a A1, a serra e a praia na mesma noite.",
      [7, 10, 2, 6],
      "🚙 GNI",
      { body: "suv", col: "#e9ecef", law: 1, liv: "gni" },
    ],
    [
      "Mota BMV de Trânsito",
      "Mota de Trânsito",
      "car",
      "Rara",
      "Mota da GNI de trânsito",
      "A mota da patrulha da A1. Ultrapassa qualquer carro de fuga numa reta.",
      [10, 6, 3, 2],
      "🚙 GNI",
      { body: "bike", col: "#f4f6f9", law: 1, liv: "gni" },
    ],
    [
      "Lancha Costeira da GNI",
      "Lancha da GNI",
      "car",
      "Épica",
      "Lancha de controlo costeiro",
      "Patrulha a costa e a foz do Douro. Com mar calmo, apanha qualquer mota de água.",
      [9, 8, 2, 6],
      "🚤 GNI",
      { body: "speed", col: "#f4f6f9", law: 1, liv: "gni" },
    ],
    [
      "Skóda Kodiaque da PSI",
      "Kodiaque",
      "car",
      "Rara",
      "Carro-patrulha da PSI",
      "O carro-patrulha novo da PSI. Grande, rápido e cheio de luzes.",
      [8, 8, 2, 5],
      "🚓 PSI",
      { body: "suv", col: "#f4f6f9", law: 1, liv: "psi" },
    ],
    [
      "Carrinha do Corpo de Intervenção",
      "Intervenção",
      "car",
      "Épica",
      "Carrinha da PSI",
      "Traz oito agentes com escudos e capacetes. Quando para à porta, o golpe acabou.",
      [6, 10, 1, 9],
      "🚓 PSI",
      { body: "vanp", col: "#f4f6f9", law: 1, liv: "psi" },
    ],
    [
      "Mota da PSI",
      "Mota da PSI",
      "car",
      "Comum",
      "Mota de patrulha da PSI",
      "Mota de patrulha da Baixa. Sobe as ruas estreitas da Sé sem problema.",
      [9, 5, 4, 2],
      "🚓 PSI",
      { body: "bike", col: "#f4f6f9", law: 1, liv: "psi" },
    ],
    [
      "Seat Leão Descaracterizado",
      "Leão",
      "car",
      "Épica",
      "Carro da Judiciária",
      "Cinzento, sem marcas, com uma luz azul escondida no tablier. Se o vês duas vezes no mesmo dia, foge.",
      [8, 7, 9, 5],
      "🕵️ PJI",
      { body: "sedan", col: "#4a4f5e", law: 1, liv: "pji" },
    ],
    [
      "Blindado Pandúrio 8x8",
      "Pandúrio",
      "car",
      "Lendária",
      "Blindado do exército",
      "Oito rodas e uma blindagem que não deixa passar nada. Só sai do quartel às seis estrelas.",
      [5, 10, 1, 10],
      "🪖 Exército",
      { body: "apc", col: "#4b5320", law: 1 },
    ],
    [
      "Helicóptero Militar",
      "Heli Militar",
      "car",
      "Lendária",
      "Helicóptero do exército",
      "Voa sobre a cidade com um holofote. Às seis estrelas, nunca está longe.",
      [10, 8, 1, 6],
      "🪖 Exército",
      { body: "heli", col: "#4b5320", law: 1, liv: "army" },
    ],
    [
      "Pino de Bowling",
      "Pino",
      "gun",
      "Comum",
      "Arma improvisada",
      "Roubado da pista 7 do Strike! Bowling. Pesa o suficiente para convencer qualquer um.",
      [5, 2, 7, 8],
      "🎳 Strike! Bowling",
      { ic: "pin" },
    ],
    [
      "Bisnaga de Molho Picante",
      "Molho",
      "gun",
      "Comum",
      "Arma de cozinha",
      "Molho de francesinha a ferver numa bisnaga de pressão. Cega qualquer segurança durante um minuto.",
      [6, 4, 8, 9],
      "🥪 Café Santiaguinho",
      { ic: "sauce" },
    ],
    [
      "Fisga de Tremoços",
      "Fisga",
      "gun",
      "Comum",
      "Arma de tasca",
      "Dispara tremoços salgados a vinte metros. Não magoa, mas distrai.",
      [3, 7, 9, 7],
      "🫘 Tasca",
      { ic: "sling" },
    ],
    [
      "Guarda-Chuva Taser",
      "Guarda-Chuva",
      "gun",
      "Rara",
      "Arma disfarçada",
      "Parece um guarda-chuva preto de senhor da Boavista. Abre-se e dá choque.",
      [7, 3, 10, 7],
      "☂️ Boavista",
      { ic: "umbrella" },
    ],
    [
      "Pistola de Água Turbo",
      "Água",
      "gun",
      "Rara",
      "Arma de verão",
      "Cinco litros de água gelada a dez metros. Molha câmaras, guardas e ego.",
      [4, 6, 8, 8],
      "⛱️ Barraca do Zé",
      { ic: "water" },
    ],
    [
      "Boia de Arremesso",
      "Boia",
      "gun",
      "Comum",
      "Equipamento de praia",
      "A boia do nadador-salvador. Lançada com força, apanha qualquer perseguidor pelas pernas.",
      [4, 6, 7, 6],
      "🛟 Praia",
      { ic: "buoy" },
    ],
    [
      "Raquete de Padel",
      "Padel",
      "gun",
      "Rara",
      "Arma desportiva",
      "Da Padel Gaia Club. Devolve tudo o que lhe atirarem, incluindo granadas de fumo.",
      [6, 3, 8, 7],
      "🎾 Padel Gaia",
      { ic: "padel" },
    ],
    [
      "Megafone Ensurdecedor",
      "Megafone",
      "gun",
      "Épica",
      "Arma sonora",
      "Um grito da Lurdes do Peixe gravado em loop. Ninguém aguenta mais de trinta segundos.",
      [8, 8, 3, 9],
      "🐟 Mercado de Matosinhos",
      { ic: "mega" },
    ],
    [
      "Laço de Rodeo do Hank",
      "Laço",
      "gun",
      "Lendária",
      "Laço de cowboy",
      "O laço do Hank Redwood. Apanha um segurança a fugir a quinze metros. Com o Hank na equipa, rende mais.",
      [8, 8, 7, 10],
      "🤠 Hank Redwood",
      { ic: "lasso" },
    ],
    [
      "Estetoscópio de Cofre",
      "Estetoscópio",
      "gear",
      "Rara",
      "Ferramenta de arrombador",
      "Para ouvir os números a cair dentro da fechadura. O Rafa tem um igual.",
      [8, 6, 9, 8],
      "🔓 Cofres",
      { ic: "steth" },
    ],
    [
      "Kit de Gazuas",
      "Gazuas",
      "gear",
      "Comum",
      "Ferramenta",
      "Vinte gazuas num estojo de pele. Abrem portas de serviço, cacifos e caixas de fusíveis.",
      [6, 8, 10, 6],
      "🔧 Ferramentas",
      { ic: "picks" },
    ],
    [
      "Bloqueador de Sinal",
      "Bloqueador",
      "gear",
      "Épica",
      "Tecnologia",
      "Corta o sinal de rádio e telemóvel num raio de cem metros. A polícia fica a falar sozinha.",
      [9, 6, 7, 8],
      "📡 Tecnologia",
      { ic: "jammer" },
    ],
    [
      "Óculos de Visão Noturna",
      "Visão Noturna",
      "gear",
      "Rara",
      "Tecnologia",
      "Veem tudo às escuras, incluindo os lasers do cofre.",
      [7, 7, 8, 7],
      "🌙 Tecnologia",
      { ic: "nvg" },
    ],
    [
      "Fato de Neopreno",
      "Neopreno",
      "gear",
      "Comum",
      "Equipamento de mergulho",
      "Para entrar pelo rio ou sair pelo mar. Aquece, mas não aquece muito.",
      [5, 8, 8, 6],
      "🌊 Mar",
      { ic: "wetsuit" },
    ],
    [
      "Gancho e Corda",
      "Gancho",
      "gear",
      "Rara",
      "Equipamento de escalada",
      "Sobe a Torre dos Clérigos por fora em dez minutos.",
      [7, 9, 7, 8],
      "🧗 Escalada",
      { ic: "grapple" },
    ],
    [
      "Pó de Talco Antilaser",
      "Talco",
      "gear",
      "Comum",
      "Equipamento",
      "Um sopro e os lasers do cofre ficam todos à vista.",
      [6, 5, 9, 7],
      "✨ Tecnologia",
      { ic: "talc" },
    ],
    [
      "Gel de Corte",
      "Gel",
      "gear",
      "Épica",
      "Explosivo de precisão",
      "Abre uma porta de cofre com um estalo seco. Precisa de mão firme.",
      [10, 6, 3, 9],
      "🧨 Pedreira",
      { ic: "gel" },
    ],
    [
      "Farda de Segurança",
      "Farda",
      "gear",
      "Rara",
      "Disfarce",
      "Farda completa de segurança privada, com crachá e rádio. Abre portas sem perguntas.",
      [6, 6, 9, 8],
      "🎭 Disfarces",
      { ic: "uniform" },
    ],
    [
      "Portátil Blindado",
      "Portátil",
      "gear",
      "Lendária",
      "Tecnologia",
      "Portátil com programas que ninguém devia ter. Com ele, o código do alarme encolhe.",
      [10, 7, 8, 10],
      "💻 Zero",
      { ic: "laptop" },
    ],
    [
      "Bola de Berlim da Praia",
      "Berlim",
      "food",
      "Comum",
      "Bolo de praia",
      "Com creme, comprada ao vendedor que passa a gritar na areia. Dá forças para o paredão inteiro.",
      [9, 8, 8, 9],
      "⛱️ Praia",
      { ty: "bun", col: "#d89a3a", c2: "#f6d36b", lb: "BERLIM", sb: 1 },
    ],
    [
      "Pipocas do Cinema",
      "Pipocas",
      "food",
      "Comum",
      "Snack",
      "Balde grande de pipocas doces do Cinemas VÓS. Ajudam a pensar no escuro.",
      [7, 5, 6, 9],
      "🎬 Cinemas VÓS",
      { ty: "tube", col: "#c0392b", c2: "#f4f1de", lb: "PIPOCAS", sb: 0 },
    ],
    [
      "Sardinha Assada",
      "Sardinha",
      "food",
      "Rara",
      "Prato de São João",
      "Sardinha no pão, pingada, na noite de São João. Ninguém foge de barriga vazia.",
      [10, 8, 9, 9],
      "🐟 São João",
      { ty: "sand", col: "#7d8590", c2: "#e9c46a", lb: "", sb: 2 },
    ],
    [
      "Caldo Verde",
      "Caldo",
      "food",
      "Comum",
      "Sopa",
      "Com uma rodela de chouriço por cima. Aquece antes de uma noite fria na serra.",
      [9, 7, 10, 8],
      "🥣 Tasca",
      { ty: "bowl", col: "#4caf50", c2: "#5a3b22", lb: "", sb: 1 },
    ],
    [
      "Cachorrinho Picante",
      "Cachorrinho",
      "food",
      "Rara",
      "Sandes da Baixa",
      "Estaladiço, com queijo e molho picante. Desaparece em quatro dentadas.",
      [10, 7, 8, 10],
      "🌭 Baixa",
      { ty: "sand", col: "#c0392b", c2: "#f4a261", lb: "", sb: 3 },
    ],
    [
      "Granizado de Limão",
      "Granizado",
      "food",
      "Comum",
      "Bebida gelada",
      "Gelo picado com limão, vendido na marginal de Gaia. Arrefece a cabeça.",
      [8, 6, 9, 8],
      "🍋 Gaia",
      { ty: "cup", col: "#f1c40f", c2: "#e9f5db", lb: "GRANIZADO", sb: 0 },
    ],
  ];
  IT7.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      kind: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      br: x[7],
      lk: x[8],
    });
  });
  const BZ7 = [
    [
      "Saltyard Matosinhos",
      "Salta até ao teto.",
      "Rara",
      "Matosinhos",
      "🤸",
      "#ff6b00",
      226,
      362,
      8000,
      330,
      [6, 7, 6, 8],
      "Parque de trampolins com paredes de escalada e piscinas de espuma. As festas de anos pagam em dinheiro vivo.",
    ],
    [
      "Strike! Bowling",
      "Pinos, pizzas e apostas.",
      "Comum",
      "NorteChopping",
      "🎳",
      "#8e44ad",
      376,
      286,
      5000,
      220,
      [5, 6, 5, 7],
      "Bowling com dezasseis pistas. Às sextas há apostas a dinheiro na pista 7.",
    ],
    [
      "Cinemas VÓS",
      "Pipocas e silêncio.",
      "Épica",
      "NorteChopping",
      "🎬",
      "#c0392b",
      300,
      286,
      16000,
      700,
      [8, 8, 6, 9],
      "Doze salas de cinema. As bilheteiras enchem nas estreias e esvaziam para o cofre às duas da manhã.",
    ],
    [
      "Barraca do Zé",
      "Bolas de Berlim desde 1994.",
      "Comum",
      "Matosinhos",
      "⛱️",
      "#e9c46a",
      142,
      350,
      2500,
      120,
      [4, 4, 3, 9],
      "Barraca de praia com cerveja fresca e bolas de Berlim. Ótima para lavar dinheiro em notas de cinco.",
    ],
    [
      "Casino Poveiro",
      "Sorte grande à beira-mar.",
      "Lendária",
      "Póvoa de Varzim",
      "🎰",
      "#7a1c1c",
      258,
      -946,
      34000,
      1500,
      [10, 9, 9, 8],
      "O casino da Póvoa, com roletas antigas e uma sala privada onde se joga a sério.",
    ],
    [
      "Lota da Póvoa",
      "Peixe fresco, dinheiro fresco.",
      "Rara",
      "Póvoa de Varzim",
      "🐟",
      "#1f6f8b",
      196,
      -892,
      7000,
      300,
      [6, 7, 5, 8],
      "Leilão de peixe ao amanhecer. Pagamentos em dinheiro e muitas caixas sem etiqueta.",
    ],
    [
      "Estaleiro Naval",
      "Barcos à moda antiga.",
      "Épica",
      "Vila do Conde",
      "⛵",
      "#8e5a2b",
      262,
      -702,
      15000,
      650,
      [8, 8, 7, 7],
      "Estaleiro de Vila do Conde que constrói barcos de madeira. Também esconde barcos que não constrói.",
    ],
    [
      "Zoo Maiato",
      "Leões, lémures e cofres.",
      "Rara",
      "Maia",
      "🦁",
      "#6b8e23",
      606,
      -196,
      9000,
      380,
      [6, 7, 7, 8],
      "Jardim zoológico na Maia. A bilheteira de domingo dá mais do que muitas lojas.",
    ],
    [
      "Kartódromo de Baltar",
      "Curvas e apostas.",
      "Épica",
      "Baltar",
      "🏁",
      "#f1c40f",
      1122,
      388,
      14000,
      600,
      [8, 8, 7, 7],
      "Pista de karting com corridas de resistência ao fim de semana e apostas na bancada.",
    ],
    [
      "Escola de Surf Onda Norte",
      "Ondas para todos.",
      "Comum",
      "Matosinhos",
      "🏄",
      "#1abc9c",
      160,
      394,
      3500,
      150,
      [5, 5, 5, 8],
      "Escola de surf na praia de Matosinhos. As pranchas têm fundo falso.",
    ],
    [
      "Padel Gaia Club",
      "Raquetes e reuniões.",
      "Comum",
      "Gaia",
      "🎾",
      "#16a085",
      634,
      760,
      4500,
      190,
      [5, 6, 6, 8],
      "Clube de padel onde os empresários de Gaia fecham negócios entre sets.",
    ],
    [
      "Feira da Vandoma",
      "Tudo em segunda mão.",
      "Comum",
      "Campanhã",
      "🧺",
      "#a0522d",
      760,
      500,
      4000,
      170,
      [5, 5, 4, 10],
      "Feira de velharias ao sábado de manhã. Ninguém pergunta de onde vem nada, e lava-se tudo em moedas.",
    ],
  ];
  BZ7.forEach((x, k) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5], lav: k === 11 ? 1 : 0 },
      bz: { bi: 35 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null },
    });
  });
  const EV7 = [
    [
      "Festival Marés Altas",
      "Música no Cabedelo",
      "Épica",
      "Três noites de concertos em Gaia, com cinquenta mil pessoas e o trânsito parado. Ninguém ouve um alarme.",
      [8, 5, 9, 8],
      { zones: ["Gaia", "Afurada", "Praia da Madalena"], v: 11 },
      "fireworks",
      "🎶",
      "+11% em golpes em Gaia, na Afurada e na Madalena",
    ],
    [
      "Campeonato de Surf",
      "Ondas grandes",
      "Rara",
      "Ondas de três metros em Matosinhos e na Póvoa. A polícia está toda na praia a ver.",
      [7, 6, 8, 6],
      { zones: ["Matosinhos", "Leça da Palmeira", "Póvoa de Varzim", "Vila do Conde"], v: 10 },
      "fog",
      "🏄",
      "+10% em golpes na costa norte",
    ],
    [
      "Estreia de Hollywood",
      "Passadeira vermelha",
      "Lendária",
      "O Brock Valiant estreia o filme novo no NorteChopping. Fotógrafos, fãs e seguranças a olhar todos para o mesmo lado.",
      [9, 6, 9, 10],
      { zones: ["NorteChopping", "Boavista", "Matosinhos"], v: 13 },
      "film",
      "🎬",
      "+13% em golpes no NorteChopping, na Boavista e em Matosinhos",
    ],
  ];
  EV7.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "event",
      kind: "event",
      r: x[2],
      role: "Evento",
      bio: x[3],
      st: x[4],
      br: x[8],
      lk: { scene: x[6], em: x[7] },
      ev: x[5],
    });
  });
  const TRO7 = [
    ["O Quadro de Serra-Alves", "Quadro", "Lendária", "A tela roubada do museu, ainda com a etiqueta do leilão.", "🖼️", "#8e1b3a", "g10"],
    ["O Bilhete Dourado", "Bilhete", "Épica", "O bilhete de comboio de ouro maciço da carruagem 6, em Campanhã.", "🎫", "#d4a017", "g11"],
    [
      "O Mapa das Minas Romanas",
      "Mapa",
      "Rara",
      "Um mapa antigo das minas da serra de Valongo, com um X que ninguém sabe o que marca.",
      "🗺️",
      "#8e5a2b",
      "g13",
    ],
    [
      "O Diamante Azul da Bolsa",
      "Diamante",
      "Lendária",
      "O maior diamante do jantar de gala, do tamanho de uma noz.",
      "💎",
      "#1f6f8b",
      "g16",
    ],
    [
      "O Violino de 300 Anos",
      "Violino",
      "Lendária",
      "Feito em Itália há três séculos. Ainda soa melhor do que qualquer cópia.",
      "🎻",
      "#7a4a12",
      "g17",
    ],
    [
      "O Malote do Blindado",
      "Malote",
      "Épica",
      "O saco de lona do carro blindado da A1, ainda com o selo partido.",
      "💼",
      "#2b2d42",
      "g18",
    ],
    ["A Coroa dos Clérigos", "Coroa", "Lendária", "A coroa barroca do alto da torre, cravejada de pedras.", "👑", "#d4a017", "g19"],
    [
      "O Lingote do Banco Central",
      "Lingote",
      "Mítica",
      "Uma barra de ouro da reserva, com o número de série raspado.",
      "🪙",
      "#d4a017",
      "g22",
    ],
    ["A Ficha de Ouro", "Ficha", "Lendária", "A ficha de mil euros da sala privada do Casino Poveiro.", "🎰", "#7a1c1c", "g23"],
    ["O Astrolábio da Nau", "Astrolábio", "Épica", "O instrumento de navegação da nau de Vila do Conde.", "🧭", "#8e5a2b", "g24"],
    [
      "A Taça do Karting",
      "Taça",
      "Rara",
      "A taça da corrida de resistência de Baltar, com as apostas todas lá dentro.",
      "🏆",
      "#f1c40f",
      "g28",
    ],
    [
      "A Bobine da Estreia",
      "Bobine",
      "Rara",
      "A cópia única do filme do Brock Valiant, roubada na noite da estreia.",
      "🎞️",
      "#c0392b",
      "g25",
    ],
  ];
  TRO7.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "trof",
      kind: "trof",
      r: x[2],
      role: "Troféu de golpe",
      bio: x[3],
      st: [10, 9, 10, 8],
      br: "🏆 Só em golpes",
      lk: { em: x[4], col: x[5], g: x[6] },
      hx: 1,
    });
  });
  const HXP = { g19: "O Fantasma da Alfândega", g23: "Madame Roleta", g22: "O Barão do Ouro" };
  const LACOS = [
    [["Rui Venera", "Wadilla Amorim"], "A Dupla Venera", 8, "Rui: “Tu entras, eu abro.” Wadilla: “E saímos juntos. Como sempre.”"],
    [["Rui Venera", "Rafa Reis"], "Amigos de sempre", 5, "Rafa: “Dá-me quatro minutos com o cofre, Rui. Só quatro.”"],
    [
      ["Rui Venera", "Bruno Venera", "Carina Venera"],
      "Os irmãos Venera",
      7,
      "Rui: “Fiquem atrás de mim e não toquem em nada.” Carina: “Já toquei.”",
    ],
    [
      ["Bruno Venera", "Carina Venera"],
      "Primeiro golpe",
      4,
      "Bruno: “Estás nervosa?” Carina: “Eu não. Tu é que tens os óculos embaciados.”",
    ],
    [["Wadilla Amorim", "Carina Venera"], "Cunhadas", 3, "Wadilla: “Sorri e acena. Ninguém revista quem sorri.”"],
    [["Wadilla Amorim", "Wallida Amorim"], "Mensagens cifradas", 4, "Wallida: “Recebi a tua mensagem, mana. Já queimei o papel.”"],
    [["Rafa Reis", "Albertina Seda"], "Escola do cofre", 5, "Albertina: “Mais devagar, Rafa. O cofre fala baixinho.”"],
    [["Rafa Reis", "Estetoscópio de Cofre"], "Ouvido de ouro", 4, "Rafa: “Ouviste isto? É o terceiro número a cair.”"],
    [["Rafa Reis", "Teresa Faísca"], "Fogo e silêncio", 4, "Teresa: “Se não abrir em quatro minutos, abro eu em quatro segundos.”"],
    [["Bruno Venera", "Tomás Zero"], "Mentor digital", 4, "Zero: “Não carregues nesse botão.” Bruno: “Que botão?”"],
    [["Bruno Venera", "Portátil Blindado"], "Novato equipado", 3, "Bruno: “Com isto até eu pareço profissional.”"],
    [["Carina Venera", "Hélder Camaleão"], "Escola de disfarces", 4, "Camaleão: “Hoje és uma turista sueca. Amanhã, freira.”"],
    [["Anselmo Quintas", "Ingrid Solveig"], "Plano ao segundo", 5, "Ingrid: “Ação às 3h12.” Professor: “E 40 segundos.”"],
    [["Rúben Rainho", "Diana Rocha"], "Pé no fundo", 4, "Diana: “Eu conduzo à ida, tu à volta.” Rúben: “Eu conduzo sempre.”"],
    [["Brock Valiant", "Marcus Hale"], "Ator e duplo", 4, "Marcus: “Eu salto, tu ficas com os aplausos. Como sempre.”"],
    [["Hank Redwood", "Laço de Rodeo do Hank"], "O laço do cowboy", 4, "Hank: “Ninguém foge ao meu laço, nem no Texas nem em Gaia.”"],
    [["Kika Onda", "Mestre Sigla"], "Gente do mar", 3, "Sigla: “O mar hoje está do nosso lado.”"],
    [["Vanessa Lopes", "Madame Roleta"], "Mesa de jogo", 4, "Roleta: “A casa ganha sempre, querida. Hoje, a casa somos nós.”"],
    [["Toino Camionista", "Tia Regueifa"], "Estrada nacional", 3, "Tia Regueifa: “Leva regueifas para a viagem, Toino.”"],
    [["Tó Bigorna", "Mila Telhados"], "Força e telhados", 3, "Mila: “Eu vejo, tu carregas.”"],
    [["Rúben Rainho", "Carrinha Pão Quente"], "A carrinha do pão", 3, "Rúben: “Ninguém manda parar a carrinha do pão.”"],
    [["Zé Moreira", "Inês Pacheco"], "Ribeira de sempre", 3, "Inês: “Tu falas, eu tiro as carteiras.”"],
    [["Inês Pacheco", "Mila Telhados"], "Rivais dos telhados", -3, "Inês: “Os telhados da Ribeira são meus.” Mila: “Eram.”"],
    [["Brock Valiant", "Tobias Grimsby"], "Ego de estrela", -3, "Tobias: “Porque é que ele fica sempre com o melhor plano?”"],
    [["Delphine Arceneaux", "Kiki Starling"], "Quem é a estrela?", -3, "Kiki: “Tem cuidado com o meu ângulo.” Delphine: “O teu quê?”"],
  ];
  const TAC = {
    h: {
      t: "⏰ Hora",
      o: {
        mad: ["🌙 Madrugada", "Menos polícia na rua: +4%. O alarme começa mais sensível."],
        pon: ["🚦 Hora de ponta", "A multidão esconde a equipa: +3%. O piquete da zona conta metade."],
        evt: ["🎉 Durante um evento", "Só com um evento ativo nesta zona: o bónus do evento conta a dobrar."],
      },
    },
    e: {
      t: "🚪 Entrada",
      o: {
        fur: ["🤫 Furtiva", "Câmaras mais lentas. Usa a Astúcia."],
        dis: ["🎭 Disfarce", "Entrada mais curta. Usa a Lábia e +2% por nível do especialista em disfarce."],
        for: ["💪 À bruta", "Mais 25% de saque, mas mais alerta. Usa o Músculo."],
      },
    },
    v: {
      t: "🔓 Cofre",
      o: {
        arr: ["🔓 Arrombar", "+3% por nível do especialista em cofres."],
        exp: ["🧨 Explosivos", "+8%, mas o alerta começa nos 20%. Precisa de equipamento na equipa."],
        int: ["🤝 Alguém de dentro", "+10% se alguém da equipa for desta zona. Se não, −5%."],
      },
    },
    f: {
      t: "🚗 Fuga",
      o: {
        rap: ["🏎️ Carro rápido", "Bónus igual a metade da Velocidade do veículo."],
        tro: ["🔁 Troca de carro", "+4% e menos um carro da polícia na perseguição."],
        esp: ["🚁 Por água ou pelo ar", "+10% com lancha, barco, mota de água ou helicóptero. Sem isso, −6%."],
      },
    },
  };
  const DUOS = [
    { f: "psi", a: "Sofia Matos", b: "Rodrigo Lima", z: "Baixa", v: "Skóda Kodiaque da PSI" },
    { f: "psi", a: "Ivo Correia", b: "Tânia Ribeiro", z: "Boavista", v: "Mota da PSI" },
    { f: "psi", a: "Rosário Pinto", b: "Mafalda Valadares", z: "Matosinhos", v: "Carrinha do Corpo de Intervenção" },
    { f: "psi", a: "Artur Pinho", b: "Sofia Matos", z: "Ribeira", v: "Skóda Kodiaque da PSI" },
    { f: "gni", a: "Nuno Almeida", b: "Tiago Fontes", z: "Serra de Valongo", v: "Nissã Patrulha da GNI" },
    { f: "gni", a: "Filipa Araújo", b: "Amélia Brás", z: "A1 · Carvalhos", v: "Mota BMV de Trânsito" },
    { f: "gni", a: "Hélio Cunha", b: "Vera Neves", z: "Leixões", v: "Lancha Costeira da GNI" },
    { f: "gni", a: "Joaquim Rebelo", b: "Gaspar Leite", z: "Baltar", v: "Toióta Terra-Cruzador" },
    { f: "pji", a: "Helena Barros", b: "Vítor Teles", z: "Baixa", v: "Seat Leão Descaracterizado" },
    { f: "pji", a: "Raul Seabra", b: "Hugo Byte", z: "Paranhos", v: "Seat Leão Descaracterizado" },
  ];
  const IC7 = {
    pin: (u) =>
      `<g transform="rotate(-14 100 130)"><path d="M88 60Q100 46 112 60Q118 74 110 90Q124 120 120 160Q118 196 100 198Q82 196 80 160Q76 120 90 90Q82 74 88 60Z" fill="#f4f6f9" stroke="#c9ced6" stroke-width="2"/><path d="M92 92h16M90 100h20" stroke="#e63946" stroke-width="5"/></g>`,
    sauce: (u) =>
      `<rect x="78" y="78" width="44" height="120" rx="14" fill="#e63946"/><path d="M88 78L96 40h8l8 38Z" fill="#c1121f"/><path d="M100 40V22" stroke="#c1121f" stroke-width="5"/><path d="M100 22q30-20 60 4" stroke="#ff8c42" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="2 9"/><rect x="82" y="120" width="36" height="34" rx="4" fill="#f4f1de"/><text x="100" y="142" text-anchor="middle" font-size="9" font-family="Righteous,Inter" fill="#c1121f">MOLHO</text>`,
    sling: (u) =>
      `<path d="M100 200V124M100 124L70 64M100 124L130 64" stroke="#8e5a2b" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M70 64Q100 96 130 64" stroke="#e63946" stroke-width="4" fill="none"/><ellipse cx="100" cy="82" rx="9" ry="7" fill="#f1c40f"/>`,
    umbrella: (u) =>
      `<path d="M30 110Q100 20 170 110Q152 98 135 110Q118 98 100 110Q82 98 65 110Q48 98 30 110Z" fill="#1b1b1b"/><path d="M100 110V190q0 14 -14 14t-14-10" stroke="#5a3b22" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M100 46l-8 20h10l-6 22 16-28h-10l6-14Z" fill="#ffd166"/>`,
    water: (u) =>
      `<rect x="44" y="96" width="110" height="36" rx="16" fill="#2e86de"/><rect x="60" y="66" width="56" height="34" rx="14" fill="#f1c40f"/><path d="M84 132l-10 58h26l6-58Z" fill="#2e86de"/><path d="M154 112h24" stroke="#1f3d7a" stroke-width="8" stroke-linecap="round"/><g fill="#bfe3ff">${[0, 1, 2, 3].map((k) => `<circle cx="${186 + k * 4}" cy="${112 - k * 6}" r="${4 - k * 0.6}"/>`).join("")}</g>`,
    buoy: (u) =>
      `<circle cx="100" cy="120" r="58" fill="#e63946"/><circle cx="100" cy="120" r="28" fill="#0b2333"/><g fill="#f4f6f9">${[0, 90, 180, 270].map((a) => `<path d="M100 62a58 58 0 0 1 22 4L112 94a28 28 0 0 0-12-2Z" transform="rotate(${a} 100 120)"/>`).join("")}</g>`,
    padel: (u) =>
      `<g transform="rotate(-24 100 120)"><ellipse cx="100" cy="92" rx="44" ry="52" fill="#16a085"/><g fill="#0b2333">${Array.from({ length: 15 }, (_, k) => `<circle cx="${80 + (k % 5) * 10}" cy="${70 + Math.floor(k / 5) * 16}" r="3.2"/>`).join("")}</g><rect x="92" y="140" width="16" height="60" rx="6" fill="#1b1b1b"/></g><circle cx="150" cy="170" r="12" fill="#d4f04a"/>`,
    mega: (u) =>
      `<path d="M50 100h26l60-34v108l-60-34H50Z" fill="#f1c40f"/><rect x="50" y="100" width="26" height="40" fill="#e67e22"/><path d="M72 140l10 40h14l-6-40Z" fill="#2d3436"/><g stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"><path d="M150 96q12 24 0 48"/><path d="M164 84q20 36 0 72"/></g>`,
    lasso: (u) =>
      `<ellipse cx="100" cy="104" rx="54" ry="40" fill="none" stroke="#c98f1c" stroke-width="7"/><path d="M60 128Q40 170 80 196Q120 214 150 190" stroke="#c98f1c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M146 120l14 14" stroke="#8a5a12" stroke-width="10" stroke-linecap="round"/>`,
    steth: (u) =>
      `<path d="M70 50v50q0 34 30 34t30-34V50" stroke="#2d3436" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M100 134v26q0 26 30 26" stroke="#2d3436" stroke-width="7" fill="none"/><circle cx="140" cy="186" r="16" fill="#c9ced6" stroke="#2d3436" stroke-width="5"/><circle cx="70" cy="48" r="6" fill="#2d3436"/><circle cx="130" cy="48" r="6" fill="#2d3436"/>`,
    picks: (u) =>
      `<rect x="40" y="86" width="120" height="96" rx="12" fill="#5a3b22"/><rect x="48" y="94" width="104" height="80" rx="8" fill="#8e5a2b"/><g stroke="#c9ced6" stroke-width="4" stroke-linecap="round">${[60, 74, 88, 102, 116, 130, 144].map((x, k) => `<path d="M${x} 166V${108 + (k % 3) * 6}l${k % 2 ? 6 : -6} -6"/>`).join("")}</g>`,
    jammer: (u) =>
      `<rect x="58" y="96" width="84" height="100" rx="12" fill="#2d3436"/><g stroke="#2d3436" stroke-width="6" stroke-linecap="round"><path d="M74 96V54M100 96V40M126 96V54"/></g><circle cx="100" cy="132" r="18" fill="#e63946"/><path d="M90 132h20" stroke="#fff" stroke-width="5"/><g stroke="#e63946" stroke-width="3" fill="none" opacity=".7"><path d="M60 40q-20 20 0 40"/><path d="M140 40q20 20 0 40"/></g>`,
    nvg: (u) =>
      `<rect x="40" y="96" width="120" height="44" rx="18" fill="#2d3436"/><circle cx="72" cy="118" r="20" fill="#2bb673" stroke="#111" stroke-width="6"/><circle cx="128" cy="118" r="20" fill="#2bb673" stroke="#111" stroke-width="6"/><path d="M100 96V60" stroke="#2d3436" stroke-width="10"/><circle cx="66" cy="112" r="5" fill="#d9ffe8"/><circle cx="122" cy="112" r="5" fill="#d9ffe8"/>`,
    wetsuit: (u) =>
      `<path d="M72 50h56l22 40-18 10v100H68V100L50 90Z" fill="#141414"/><path d="M100 50v80" stroke="#1abc9c" stroke-width="5"/><path d="M68 140h64" stroke="#1abc9c" stroke-width="4"/>`,
    grapple: (u) =>
      `<path d="M100 200V100" stroke="#c98f1c" stroke-width="5" stroke-dasharray="8 4"/><g fill="none" stroke="#9aa3ad" stroke-width="8" stroke-linecap="round"><path d="M100 104V60"/><path d="M100 70Q72 66 66 44"/><path d="M100 70Q128 66 134 44"/><path d="M100 64Q100 40 100 36"/></g>`,
    talc: (u) =>
      `<rect x="72" y="70" width="56" height="128" rx="14" fill="#f4f6f9"/><rect x="80" y="50" width="40" height="24" rx="6" fill="#ff9fb2"/><g fill="#fff" opacity=".8">${[0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${110 + k * 8}" cy="${44 - k * 5}" r="${5 - k * 0.5}"/>`).join("")}</g><path d="M30 180L170 120" stroke="#e63946" stroke-width="2.5" opacity=".8"/><path d="M30 150L170 160" stroke="#e63946" stroke-width="2.5" opacity=".8"/>`,
    gel: (u) =>
      `<rect x="66" y="80" width="68" height="110" rx="10" fill="#2d3436"/><rect x="74" y="92" width="52" height="40" rx="4" fill="#2bb673"/><text x="100" y="118" text-anchor="middle" font-size="16" font-family="Righteous,Inter" fill="#0b2333">00:04</text><path d="M84 150h32M84 164h32" stroke="#e63946" stroke-width="6"/><path d="M100 80Q110 50 140 52" stroke="#e63946" stroke-width="3" fill="none"/>`,
    uniform: (u) =>
      `<path d="M60 70l26-14h28l26 14 22 40-22 10v86H60v-86l-22-10Z" fill="#1c2340"/><path d="M86 56l14 30 14-30" fill="#f4f6f9"/><rect x="112" y="104" width="22" height="16" rx="3" fill="#ffd166"/><text x="100" y="170" text-anchor="middle" font-size="12" font-family="Righteous,Inter" fill="#f4f6f9">SEGURANÇA</text>`,
    laptop: (u) =>
      `<rect x="46" y="70" width="108" height="76" rx="8" fill="#2d3436"/><rect x="54" y="78" width="92" height="60" fill="#0b2333"/><g fill="#2bb673" font-family="monospace" font-size="9">${["$ ./abrir", "acesso: OK", "alarme: off"].map((l, k) => `<text x="60" y="${94 + k * 14}">${l}</text>`).join("")}</g><path d="M36 146h128l-10 16H46Z" fill="#636e72"/>`,
  };
  const TRN = { s: 3 };
  const LIDX = LACOS.map(([ns, tt, v, l]) => ({ ids: ns.map((n) => D.findIndex((c) => c.nm === n)), t: tt, v, l })).filter((b) =>
    b.ids.every((i) => i >= 0),
  );
  const POLX = { "Nuno Almeida": "gni", "Helena Barros": "pji" };
  const COACH = D.findIndex((c) => c.nm === "Sandro Ferro"),
    SCAN = D.findIndex((c) => c.nm === "Scanner de Rádio"),
    GYMB = D.findIndex((c) => c.nm === "Ginásio Fit Tripeiro");
  ["heli", "apc", "jet", "quad", "bike"].forEach((b) => NOB.add(b));
  const PQH = 3 * 3.6e6;
  const RPOS = {
    vigia: [13, 22],
    disfarce: [25, 55],
    hacker: [47, 24],
    cofre: [80, 30],
    cerebro: [8, 82],
    musculo: [52, 60],
    tiro: [68, 14],
    fuga: [88, 84],
    car: [88, 84],
    gun: [66, 40],
    gear: [78, 52],
  };
  const GST = [
    ["🧠", "Sala de xadrez", 0, "Astúcia"],
    ["🏋️", "Sala de pesos", 1, "Músculo"],
    ["🏎️", "Simulador de condução", 2, "Condução"],
    ["🎭", "Aula de teatro", 3, "Lábia"],
  ];
  const GENL = {
    cofre: ["Hoje ouvi um cofre a suspirar. É bom sinal.", "Quem precisa de chave quando tem paciência?"],
    hacker: ["Entrei outra vez no wi-fi da esquadra. Sem querer.", "A password do alarme do Bolhão continua a ser 1234."],
    vigia: ["Do telhado vejo a Ribeira inteira. Está calma, por agora.", "Há um carro cinzento parado há duas horas na mesma esquina."],
    disfarce: ["Hoje fui padre durante a manhã e turista à tarde.", "Arranjei uma farda de segurança. Fica-me a matar."],
    fuga: ["Descobri um atalho novo pela VCI. Ninguém o conhece.", "O carro está atestado e com matrícula nova."],
    tiro: ["Ganhei mais um peluche na barraca de tiro.", "Acertei num martelinho a cem metros. Outra vez."],
    cerebro: ["Já tenho o próximo golpe planeado até ao minuto.", "Se a polícia muda de turno às três, nós entramos às três e um."],
    musculo: ["Levantei o cofre do treino com uma mão só.", "Alguém precisa que eu abra uma porta? À moda antiga?"],
  };
  const PATR = [
    ["psi", "🚓", "M470 430C520 420 610 430 640 470C660 520 640 590 600 610C560 618 520 612 480 600C450 560 440 470 470 430Z", 50],
    ["psi", "🚓", "M440 452C300 480 200 488 128 480C140 420 170 360 186 334C230 300 300 270 336 262C380 300 420 380 440 452Z", 70],
    ["gni", "🚙", "M640 700C660 800 690 880 700 948C720 1050 740 1120 752 1160C740 1100 720 1000 700 948C690 860 660 780 640 700Z", 60],
    ["gni", "🚙", "M960 120C1000 80 1080 90 1120 140C1130 200 1090 260 1040 240C990 220 950 170 960 120Z", 45],
    [
      "gni",
      "🚤",
      "M40 -1000C60 -700 80 -400 70 -100C60 200 50 500 40 800C30 1000 30 1200 40 1340C30 1200 30 1000 40 800C50 500 60 200 70 -100C80 -400 60 -700 40 -1000Z",
      150,
    ],
    ["gni", "🚤", "M170 656C250 650 340 640 430 650C500 634 570 620 640 610C570 620 500 634 430 650C340 640 250 650 170 656Z", 60],
    ["pji", "🕵️", "M552 500C560 420 580 360 600 330C640 360 640 440 604 470C580 500 560 510 552 500Z", 55],
  ];
  /* ================= Invicta 8.0: mais cartas ================= */
  (() => {
    const ks = Object.keys(F),
      at = ks.indexOf("car"),
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.N = {
      n: "Noite da Invicta",
      e: "🪩",
      d: "Discotecas, bares das Galerias e roulottes de bifanas às quatro da manhã. A noite ouve tudo e lava muito.",
      c: ["#3a0d5c", "#e9d5ff", "#14031f"],
      k: "#9b5de5",
    };
    F.U = {
      n: "Académicos",
      e: "🎓",
      d: "Capas negras, tunas e a Queima das Fitas. Ninguém estranha um grupo de estudantes a correr pela Baixa às três da manhã.",
      c: ["#141414", "#e8e8e8", "#000000"],
      k: "#4a4a4a",
    };
    tail.forEach((k) => (F[k] = keep[k]));
  })();
  const NC9 = [
    [
      "DJ Vinil",
      "Vinil",
      "N",
      "Rara",
      "DJ da Plano C",
      "Passa música até às seis da manhã. Quando a pista está cheia, ninguém ouve um cofre a abrir na cave.",
      [7, 4, 6, 9],
      "Baixa",
      "🪩 Discoteca Plano C",
      { s: 2, h: "slick", hc: "#141414", o: "#3a0d5c", m: "grin", a: ["shades", "chain"], sp: "disfarce" },
    ],
    [
      "Bárbara Shot",
      "Shot",
      "N",
      "Comum",
      "Empregada de bar",
      "Serve shots nas Galerias e decora tudo o que ouve ao balcão. A Wadilla paga-lhe em gorjetas.",
      [7, 4, 6, 9],
      "Baixa",
      "🍸 Galerias",
      { s: 1, h: "bun", hc: "#c0392b", o: "#141414", m: "smirk", a: ["hoops"], sp: "vigia" },
    ],
    [
      "Marco Porteiro",
      "Porteiro",
      "N",
      "Comum",
      "Porteiro de discoteca",
      "Decide quem entra e quem fica na rua. Por um bom preço, também decide quem nunca esteve lá.",
      [5, 9, 5, 6],
      "Baixa",
      "🪩 Discoteca Plano C",
      { s: 3, h: "buzz", hc: "#141414", b: "full", o: "#141414", suit: 1, m: "flat", sp: "musculo" },
    ],
    [
      "Rainha Purpurina",
      "Purpurina",
      "N",
      "Épica",
      "Artista de cabaré",
      "Apresenta o espetáculo mais concorrido da Baixa. Troca de roupa em vinte segundos e de identidade em trinta.",
      [8, 5, 6, 10],
      "Baixa",
      "✨ Cabaré da Baixa",
      { s: 1, h: "long", hc: "#ff5d8f", o: "#9b5de5", m: "grin", a: ["pearl", "hoops"], sp: "disfarce" },
    ],
    [
      "Sr. Neon",
      "Neon",
      "N",
      "Lendária",
      "Dono da noite",
      "Tem metade das discotecas do Porto e lava dinheiro em cada uma. Nunca dança.",
      [10, 5, 5, 9],
      "Boavista",
      "🪩 Noite da Invicta",
      { s: 1, h: "slickfade", hc: "#d9d9d9", b: "trim", o: "#141414", suit: 1, m: "smirk", a: ["chain"], sp: "cerebro" },
    ],
    [
      "Dona Fátima",
      "Roulotte",
      "N",
      "Comum",
      "Dona da roulotte das bifanas",
      "Vende bifanas às quatro da manhã à saída das discotecas. Conhece toda a gente que sai a cambalear.",
      [7, 6, 5, 9],
      "Campanhã",
      "🥩 Roulotte das Bifanas",
      { s: 1, h: "bun", hc: "#6b4a2a", o: "#f4f1de", m: "smile", sp: "vigia" },
    ],
    [
      "Leo Flash",
      "Flash",
      "N",
      "Rara",
      "Fotógrafo da noite",
      "Fotografa famosos à saída das discotecas. Tem fotografias que valem mais do que qualquer cofre.",
      [8, 4, 7, 7],
      "Baixa",
      "📸 Revista Cor-de-Rosa",
      { s: 0, h: "curly", hc: "#3b2414", o: "#2b2d42", m: "smirk", sp: "vigia" },
    ],
    [
      "Gigi Karaoke",
      "Gigi",
      "N",
      "Comum",
      "Rainha do karaoke",
      "Canta todas as quintas no bar das Galerias. Quando ela canta, ninguém olha para mais nada.",
      [6, 4, 5, 9],
      "Baixa",
      "🎤 Karaoke",
      { s: 2, h: "long", hc: "#e3c07a", o: "#ff006e", m: "grin", a: ["hoops"], sp: "disfarce" },
    ],
    [
      "Henrique Dux",
      "O Dux",
      "U",
      "Lendária",
      "Dux da academia",
      "Está no curso há doze anos e manda em todas as praxes. Conhece cada túnel da universidade.",
      [9, 6, 5, 10],
      "Parque da Cidade",
      "🎓 Académicos",
      { s: 0, h: "slick", hc: "#141414", b: "full", o: "#141414", suit: 1, m: "smirk", sp: "cerebro" },
    ],
    [
      "Mariana Caloira",
      "Caloira",
      "U",
      "Comum",
      "Caloira de engenharia",
      "Chegou há um mês e já sabe todas as entradas de serviço da faculdade. Ninguém repara numa caloira.",
      [7, 4, 5, 7],
      "Paranhos",
      "🎓 Académicos",
      { s: 0, h: "braids", hc: "#c8a060", o: "#f4f6f9", m: "smile", sp: "vigia" },
    ],
    [
      "Diogo Bandolim",
      "Bandolim",
      "U",
      "Rara",
      "Tuno de bandolim",
      "Toca bandolim na tuna e serenatas à janela. Com a capa, entra em qualquer edifício antigo da Baixa.",
      [6, 5, 6, 9],
      "Baixa",
      "🎓 Tuna",
      { s: 1, h: "short", hc: "#3b2414", b: "stub", o: "#141414", m: "grin", sp: "disfarce" },
    ],
    [
      "Íris Feupiana",
      "A Engenhoca",
      "U",
      "Épica",
      "Estudante de engenharia",
      "Constrói drones, abre fechaduras eletrónicas e arranja o micro-ondas da residência. Tudo na mesma tarde.",
      [10, 3, 6, 6],
      "Paranhos",
      "🎓 Faculdade",
      { s: 2, h: "bun", hc: "#141414", o: "#1d4ed8", m: "flat", a: ["glasses"], sp: "hacker" },
    ],
    [
      "Vicente Bisturi",
      "Bisturi",
      "U",
      "Rara",
      "Estudante de medicina",
      "Tem as mãos mais firmes do curso. O Rafa diz que daria um ótimo arrombador.",
      [8, 5, 5, 7],
      "Paranhos",
      "🎓 Medicina",
      { s: 0, h: "short", hc: "#7a5230", o: "#f4f6f9", m: "flat", sp: "cofre" },
    ],
    [
      "Klaus Erasmus",
      "Erasmus",
      "U",
      "Comum",
      "Estudante de Erasmus",
      "Veio de Munique por seis meses e ficou três anos. Faz de turista perdido melhor do que ninguém.",
      [6, 6, 5, 8],
      "Ribeira",
      "🎓 Erasmus",
      { s: 0, h: "short", hc: "#e8c77c", o: "#2bb673", m: "grin", sp: "disfarce" },
    ],
    [
      "Professora Clotilde",
      "A Professora",
      "U",
      "Épica",
      "Professora catedrática",
      "Dá aulas de história de arte e sabe o valor de cada peça de cada museu do Porto. Ao cêntimo.",
      [10, 2, 3, 9],
      "Boavista",
      "🎓 Faculdade de Letras",
      { s: 0, h: "bun", hc: "#d9d9d9", o: "#5c1428", m: "flat", a: ["glasses", "pearl"], sp: "cerebro" },
    ],
    [
      "Zé Cartola",
      "Cartola",
      "U",
      "Comum",
      "Finalista da Queima",
      "Desfila no cortejo da Queima com cartola e bengala. É o mais barulhento e o mais fácil de esquecer.",
      [5, 8, 6, 7],
      "Baixa",
      "🎓 Queima das Fitas",
      { s: 1, h: "crop", hc: "#3b2414", o: "#141414", m: "grin", t: "flat", tc: "#141414", sp: "musculo" },
    ],
    [
      "Sr. Abel do Talho",
      "Talho",
      "A",
      "Comum",
      "Talhante de Rio Tinto",
      "Corta carne desde os doze anos. Tem uma câmara frigorífica onde cabe muita coisa.",
      [5, 9, 5, 7],
      "Gondomar",
      "🥩 Talho Abel",
      { s: 1, h: "bald", hc: "#bdbdbd", b: "must", o: "#f4f6f9", m: "smile", sp: "musculo" },
    ],
    [
      "Luísa Filigrana",
      "Filigrana",
      "A",
      "Rara",
      "Aprendiz de ourives",
      "Aprende filigrana com o Paulo Ourives em Gondomar. Já sabe derreter ouro sem deixar rasto.",
      [8, 4, 6, 7],
      "Gondomar",
      "💍 Ourivesaria Filigrana",
      { s: 1, h: "long", hc: "#3b2414", o: "#d4a017", m: "smile", sp: "cofre" },
    ],
    [
      "Sérgio Vólei",
      "Vólei",
      "A",
      "Comum",
      "Jogador de vólei de praia",
      "Joga vólei na praia de Espinho o verão inteiro. Salta mais alto do que qualquer muro.",
      [5, 8, 7, 7],
      "Espinho",
      "🏐 Praia de Espinho",
      { s: 2, h: "short", hc: "#e8c77c", o: "#1abc9c", m: "grin", sp: "musculo" },
    ],
    [
      "Sr. Camilo",
      "Afurada",
      "G",
      "Comum",
      "Pescador da Afurada",
      "Grelha sardinhas na rua e atravessa o rio de barco. Conhece cada recanto da margem sul.",
      [6, 7, 8, 7],
      "Gaia",
      "🐟 Tasca da Afurada",
      { s: 1, h: "short", hc: "#9a9a9a", b: "full", o: "#1f3d7a", m: "smile", t: "beanie", tc: "#1f3d7a", sp: "fuga" },
    ],
    [
      "Kátia Bronze",
      "Bronze",
      "G",
      "Comum",
      "Rainha da praia",
      "Passa o verão inteiro na praia da Madalena. Vê tudo o que se passa no areal e no paredão.",
      [6, 4, 5, 9],
      "Gaia",
      "⛱️ Praia",
      { s: 2, h: "long", hc: "#c8a060", o: "#ff8c42", m: "smile", a: ["shades"], sp: "vigia" },
    ],
    [
      "Bernardo Prancha",
      "Prancha",
      "M",
      "Rara",
      "Surfista de Leça",
      "Surfa em Leça desde os seis anos. Leva qualquer coisa de um lado ao outro do porto a nadar.",
      [6, 7, 9, 7],
      "Matosinhos",
      "🏄 Escola de Surf Onda Norte",
      { s: 1, h: "liso", hc: "#e8c77c", o: "#1abc9c", m: "grin", sp: "fuga" },
    ],
    [
      "Comandante Asas",
      "Asas",
      "A",
      "Épica",
      "Piloto de aviões",
      "Pilota aviões de carga para o aeroporto da Maia. Sabe exatamente o que vem em cada contentor.",
      [8, 5, 10, 7],
      "Aeroporto",
      "✈️ Cargas Aéreas Maia",
      { s: 1, h: "short", hc: "#9a9a9a", b: "trim", o: "#1f3d7a", m: "smirk", t: "capt", tc: "#141414", a: ["shades"], sp: "fuga" },
    ],
    [
      "Lucas Maratona",
      "Maratona",
      "Fz",
      "Comum",
      "Corredor do Parque da Cidade",
      "Corre dez quilómetros todas as manhãs no Parque da Cidade. Ninguém foge mais depressa a pé.",
      [5, 7, 9, 6],
      "Parque da Cidade",
      "🏃 Parque da Cidade",
      { s: 3, h: "buzz", hc: "#141414", o: "#e63946", m: "grin", sp: "fuga" },
    ],
    [
      "Dona Hortense",
      "Hortense",
      "Fz",
      "Comum",
      "Jardineira do Palácio",
      "Trata dos jardins do Palácio de Cristal há trinta anos. Sabe onde cada pavão esconde as penas e onde cada ladrão esconde o resto.",
      [7, 5, 4, 8],
      "Boavista",
      "🌸 Jardins",
      { s: 1, h: "bun", hc: "#d9d9d9", o: "#2e7d4f", m: "smile", t: "flat", tc: "#e9c46a", sp: "vigia" },
    ],
    [
      "Mestre Fogaça",
      "Fogaça",
      "A",
      "Comum",
      "Padeiro da Feira",
      "Coze fogaças com a forma do castelo da Feira. Dentro de uma ou outra vai mais do que massa.",
      [6, 6, 5, 8],
      "Santa Maria da Feira",
      "🏰 Feira Medieval Lda.",
      { s: 1, h: "short", hc: "#bdbdbd", b: "must", o: "#f4f6f9", m: "smile", t: "chef", tc: "#f4f6f9", sp: "disfarce" },
    ],
    [
      "Martim Poveiro",
      "Martim",
      "A",
      "Comum",
      "Aprendiz de pescador",
      "Sai para o mar com o Mestre Sigla antes de nascer o sol. Já guia o barco sozinho.",
      [5, 7, 8, 6],
      "Póvoa de Varzim",
      "🐟 Lota da Póvoa",
      { s: 1, h: "curly", hc: "#3b2414", o: "#c0392b", m: "grin", sp: "fuga" },
    ],
    [
      "Irmã Benedita",
      "A Irmã",
      "A",
      "Rara",
      "Doceira do convento",
      "Faz doces conventuais em Vila do Conde. Ninguém revista o cesto de uma freira.",
      [8, 3, 4, 9],
      "Vila do Conde",
      "🍮 Doces Conventuais",
      { s: 1, h: "bald", hc: "#141414", o: "#141414", m: "smile", t: "wrap", tc: "#141414", sp: "cerebro" },
    ],
    [
      "Sílvia Pneu",
      "Pneu",
      "A",
      "Comum",
      "Mecânica do kartódromo",
      "Troca quatro pneus em onze segundos em Baltar. Num carro de fuga, faz ainda melhor.",
      [6, 7, 8, 6],
      "Baltar",
      "🏁 Kartódromo de Baltar",
      { s: 0, h: "braids", hc: "#3b2414", o: "#f1c40f", m: "grin", t: "cap", tc: "#141414", sp: "fuga" },
    ],
  ];
  NC9.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
    });
  });
  const IT9 = [
    [
      "Mini Clássico 1979",
      "Mini",
      "car",
      "Rara",
      "Clássico britânico",
      "Pequeno, verde e com quarenta anos. Entra em ruas da Sé onde nenhum carro-patrulha cabe.",
      [7, 6, 9, 3],
      "🚗 Clássicos",
      { body: "hatch", col: "#2e7d4f" },
    ],
    [
      "Táxi Mercedez Antigo",
      "Táxi Antigo",
      "car",
      "Comum",
      "Táxi preto e verde",
      "Um táxi antigo do Porto, preto e verde. Ninguém manda parar um táxi com passageiro.",
      [6, 8, 9, 5],
      "🚕 Praça de Táxis",
      { body: "sedan", col: "#1b1b1b" },
    ],
    [
      "Renô 4L do Avô",
      "Quatro Latas",
      "car",
      "Comum",
      "Clássico de família",
      "O Quatro Latas do avô, com mais de trinta anos. Arranca à segunda tentativa e nunca deixou ninguém a pé.",
      [5, 7, 9, 4],
      "🚗 Renô",
      { body: "hatch", col: "#5aa9e6" },
    ],
    [
      "Carrinha de Gelados",
      "Gelados",
      "car",
      "Rara",
      "Carrinha de gelados",
      "Toca uma música alegre por todo o lado. Lá dentro cabem gelados e um cofre pequeno.",
      [5, 7, 9, 6],
      "🍦 Gelado Adeus",
      { body: "vanp", col: "#ff9fb2" },
    ],
    [
      "Barco da Afurada",
      "Barco",
      "car",
      "Comum",
      "Barco de pesca",
      "Barco de madeira da Afurada. Atravessa o Douro de noite sem luzes.",
      [5, 7, 9, 5],
      "🐟 Afurada",
      { body: "boat", col: "#1f6f8b" },
    ],
    [
      "Bengala do Dux",
      "Bengala",
      "gun",
      "Rara",
      "Bengala académica",
      "A bengala do cortejo da Queima. Bate em grades, portas e polícias com estilo.",
      [6, 4, 8, 9],
      "🎓 Académicos",
      { ic: "cane" },
    ],
    [
      "Guitarra Portuguesa",
      "Guitarra",
      "gun",
      "Épica",
      "Arma musical",
      "Uma guitarra de doze cordas. Uma serenata e qualquer segurança fica a chorar.",
      [7, 6, 9, 10],
      "🎸 Fado",
      { ic: "guitar" },
    ],
    [
      "Flash do Paparazzo",
      "Flash",
      "gun",
      "Comum",
      "Flash fotográfico",
      "Cega qualquer guarda durante cinco segundos. O Leo usa-o todas as noites.",
      [5, 6, 9, 7],
      "📸 Revista Cor-de-Rosa",
      { ic: "flash" },
    ],
    [
      "Microfone de Karaoke",
      "Microfone",
      "gun",
      "Comum",
      "Arma sonora",
      "Ligado a duas colunas, um grito da Gigi parte copos e alarmes.",
      [6, 5, 7, 8],
      "🎤 Karaoke",
      { ic: "mic" },
    ],
    [
      "Pulseira VIP",
      "VIP",
      "gear",
      "Rara",
      "Acesso total",
      "Abre todas as portas das discotecas do Sr. Neon, incluindo a do escritório.",
      [7, 5, 9, 8],
      "🪩 Noite da Invicta",
      { ic: "vip" },
    ],
    [
      "Mapa do Metro",
      "Metro",
      "gear",
      "Comum",
      "Informação",
      "O mapa dos túneis do metro com as portas de serviço marcadas a caneta.",
      [7, 6, 8, 6],
      "🚇 Metro Tripeiro",
      { ic: "metro" },
    ],
    [
      "Fato de Mascote",
      "Mascote",
      "gear",
      "Épica",
      "Disfarce",
      "Um dragão de peluche gigante. Ninguém revista uma mascote, nem a meio de um assalto.",
      [6, 8, 10, 9],
      "🐉 FC Dragoeiro",
      { ic: "mascot" },
    ],
    [
      "Fogaça da Feira",
      "Fogaça",
      "food",
      "Comum",
      "Pão doce",
      "A fogaça com quatro torres, como o castelo. Dá energia para a viagem toda.",
      [8, 7, 8, 8],
      "🏰 Feira",
      { ty: "bun", col: "#d89a3a", c2: "#7a4a12", lb: "FOGAÇA", sb: 1 },
    ],
    [
      "Bacalhau à Gomes de Sá",
      "Gomes de Sá",
      "food",
      "Épica",
      "Prato do Porto",
      "Inventado por um comerciante da Baixa no século XIX. Quem janta isto aguenta uma noite inteira de vigia.",
      [10, 9, 8, 10],
      "🍲 Invicta",
      { ty: "bowl", col: "#f1d58a", c2: "#2e7d4f", lb: "", sb: 1 },
    ],
    [
      "Bolo-Rei",
      "Bolo-Rei",
      "food",
      "Rara",
      "Bolo de Natal",
      "Com frutas cristalizadas e uma fava escondida. Quem encontra a fava paga o próximo golpe.",
      [9, 6, 7, 9],
      "🎄 Confeitaria",
      { ty: "nata", col: "#e9a23b", c2: "#c0392b", lb: "", sb: 3 },
    ],
    [
      "Cerveja da Queima",
      "Queima",
      "food",
      "Comum",
      "Cerveja",
      "Servida em copos de plástico no Queimódromo. Solta a língua e a coragem.",
      [7, 5, 9, 8],
      "🎓 Queima das Fitas",
      { ty: "bottle", col: "#c98f1c", c2: "#141414", lb: "QUEIMA", lb2: "FITAS", sb: 3 },
    ],
  ];
  IT9.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      kind: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      br: x[7],
      lk: x[8],
    });
  });
  const EV9 = [
    [
      "Maratona do Porto",
      "Ruas cortadas",
      "Rara",
      "Quinze mil corredores e metade das ruas da cidade cortadas. A polícia passa a manhã inteira nos cruzamentos.",
      [7, 6, 8, 7],
      { zones: ["Ribeira", "Gaia", "Matosinhos", "Parque da Cidade", "Paranhos"], v: 10 },
      "strike",
      "🏃",
      "+10% em golpes na Ribeira, em Gaia, em Matosinhos, no Parque da Cidade e em Paranhos",
    ],
    [
      "Serralves em Festa",
      "Quarenta horas de festa",
      "Rara",
      "Concertos e espetáculos dia e noite. A segurança dos museus anda toda distraída.",
      [7, 5, 8, 7],
      { zones: ["Boavista", "Foz", "Parque da Cidade"], v: 9 },
      "film",
      "🎪",
      "+9% em golpes na Boavista, na Foz e no Parque da Cidade",
    ],
    [
      "Natal na Invicta",
      "Mercado de Natal",
      "Lendária",
      "A árvore gigante nos Aliados, o mercado de Natal e a Baixa cheia de gente com sacos de compras. Ninguém repara em mais um saco.",
      [10, 5, 9, 10],
      { all: 6 },
      "newyear",
      "🎄",
      "+6% em todos os golpes",
    ],
  ];
  EV9.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "event",
      kind: "event",
      r: x[2],
      role: "Evento",
      bio: x[3],
      st: x[4],
      br: x[8],
      lk: { scene: x[6], em: x[7] },
      ev: x[5],
    });
  });
  const BZ9 = [
    [
      "Bar das Galerias",
      "Copos até ao amanhecer.",
      "Rara",
      "Baixa",
      "🍸",
      "#9b5de5",
      572,
      372,
      8500,
      360,
      [7, 6, 5, 9],
      "Bar nas Galerias de Paris, cheio todas as noites. As contas pagam-se em dinheiro e as conversas não se repetem.",
    ],
    [
      "Queimódromo",
      "Uma semana por ano, a cidade inteira.",
      "Épica",
      "Parque da Cidade",
      "🎓",
      "#141414",
      236,
      446,
      17000,
      720,
      [8, 8, 6, 9],
      "Recinto de concertos da Queima. Uma semana de bilheteiras cheias e muita gente a pagar em notas.",
    ],
    [
      "Roulotte das Bifanas",
      "Bifanas às quatro da manhã.",
      "Comum",
      "Campanhã",
      "🥩",
      "#a0522d",
      806,
      524,
      2500,
      130,
      [4, 5, 3, 9],
      "Roulotte à porta das discotecas. Vende bifanas e lava moedas a noite inteira.",
    ],
  ];
  BZ9.forEach((x, k) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "brand",
      kind: "brand",
      r: x[2],
      role: "Negócio · " + x[3],
      bio: x[11],
      st: x[10],
      pl: x[3],
      br: x[4] + " " + x[1],
      lk: { em: x[4], col: x[5], lav: k === 2 ? 1 : 0 },
      bz: { bi: 47 + k, x: x[6], y: x[7], price: x[8], inc: x[9], req: null },
    });
  });
  [
    [["Wadilla Amorim", "Wallida Amorim"], "Irmãs Amorim", 6, "Wallida: “Eu trato da equipa, mana.” Wadilla: “E eu trato do cofre.”"],
    [["Rui Venera", "Rúben Rainho"], "Motorista de confiança", 4, "Rúben: “Entra, Rui. O motor nunca desligou.”"],
    [["Sr. Neon", "DJ Vinil"], "A noite é nossa", 3, "DJ Vinil: “Subo o volume quando me deres sinal.”"],
    [["Henrique Dux", "Mariana Caloira"], "Praxe de golpe", 3, "Dux: “Caloira, vai à frente e não faças perguntas.”"],
    [["Gonçalo Tuno", "Diogo Bandolim"], "A tuna", 3, "Diogo: “Uma serenata e o segurança abre-nos a porta.”"],
    [["Luísa Filigrana", "Paulo Ourives"], "Aprendiz de ourives", 3, "Paulo: “Mais fino, Luísa. O ouro não gosta de pressas.”"],
    [["Íris Feupiana", "Tomás Zero"], "Engenharia e código", 4, "Zero: “Tu fazes o drone, eu faço o resto.”"],
    [["Leo Flash", "Brock Valiant"], "Paparazzo à perna", -2, "Brock: “Outra vez tu e esse flash?”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  Object.assign(IC7, {
    cane: (u) =>
      `<path d="M104 200V78q0-30 26-30t26 26" stroke="#141414" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="104" cy="200" r="6" fill="#c9ced6"/><path d="M104 90h-2" stroke="#d4a017" stroke-width="12"/>`,
    guitar: (u) =>
      `<g transform="rotate(-30 100 130)"><circle cx="100" cy="160" r="40" fill="#c98f1c"/><circle cx="100" cy="160" r="12" fill="#3b2414"/><rect x="94" y="40" width="12" height="90" fill="#5a3b22"/><ellipse cx="100" cy="36" rx="16" ry="14" fill="#5a3b22"/><g stroke="#e8e8e8" stroke-width="1">${[96, 99, 101, 104].map((x) => `<path d="M${x} 40V180"/>`).join("")}</g></g>`,
    flash: (u) =>
      `<rect x="56" y="100" width="88" height="60" rx="10" fill="#2d3436"/><circle cx="100" cy="130" r="20" fill="#5aa9e6" stroke="#111" stroke-width="6"/><rect x="74" y="72" width="40" height="28" rx="4" fill="#c9ced6"/><g stroke="#fff6c2" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M94 40v20M66 52l12 14M122 52l-12 14M54 80h16M134 80h-16"/></g>`,
    mic: (u) =>
      `<rect x="86" y="56" width="28" height="52" rx="14" fill="#c9ced6"/><g stroke="#8d96a1" stroke-width="2">${[66, 74, 82, 90, 98].map((y) => `<path d="M88 ${y}h24"/>`).join("")}</g><path d="M100 108v60" stroke="#141414" stroke-width="8"/><path d="M76 96q0 30 24 30t24-30" stroke="#141414" stroke-width="5" fill="none"/><ellipse cx="100" cy="176" rx="28" ry="8" fill="#141414"/>`,
    vip: (u) =>
      `<path d="M40 120q60-40 120 0q-60 40-120 0Z" fill="none" stroke="#9b5de5" stroke-width="14"/><rect x="74" y="104" width="52" height="32" rx="6" fill="#ffd166"/><text x="100" y="127" text-anchor="middle" font-size="16" font-family="Righteous,Inter" fill="#3a0d5c">VIP</text>`,
    metro: (u) =>
      `<rect x="40" y="56" width="120" height="140" rx="10" fill="#f4f1de"/><g stroke-width="6" fill="none" stroke-linecap="round"><path d="M56 80L100 120L144 180" stroke="#1d4ed8"/><path d="M56 170L100 120L144 70" stroke="#e63946"/><path d="M100 64V184" stroke="#f1c40f"/></g><circle cx="100" cy="120" r="9" fill="#fff" stroke="#141414" stroke-width="4"/>`,
    mascot: (u) =>
      `<circle cx="100" cy="96" r="44" fill="#1d4ed8"/><path d="M68 64l-12-26 26 14M132 64l12-26-26 14" fill="#1d4ed8"/><circle cx="84" cy="90" r="10" fill="#fff"/><circle cx="116" cy="90" r="10" fill="#fff"/><circle cx="86" cy="92" r="5" fill="#141414"/><circle cx="114" cy="92" r="5" fill="#141414"/><path d="M80 116q20 14 40 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M60 140h80l10 60H50Z" fill="#1d4ed8"/>`,
  });
  const FGRP = {
    pes: { n: "👥 Pessoas", f: [] },
    obj: { n: "🧰 Objetos", f: ["car", "gun", "gear", "food"] },
    cid: { n: "🏙️ Cidade", f: ["brand", "event"] },
    esp: { n: "✨ Especiais", f: ["sec", "trof"] },
  };
  /* ================= Invicta 8.1: rivais ================= */
  (() => {
    const ks = Object.keys(F),
      at = ks.indexOf("car"),
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.R = {
      n: "Os Corvos",
      e: "🐦‍⬛",
      d: "O gangue rival da Dupla Venera. Querem os negócios da Invicta e não pedem licença. Cada carta deles que tenhas é um informador lá dentro: +3% para defender e contra-atacar.",
      c: ["#1b1b22", "#d6d6e0", "#050508"],
      k: "#3a3a48",
    };
    tail.forEach((k) => (F[k] = keep[k]));
  })();
  const NC10 = [
    [
      "Vítor Corvo",
      "O Corvo",
      "R",
      "Lendária",
      "Chefe dos Corvos",
      "Cresceu em Campanhã a ver a Dupla Venera nos jornais e jurou que um dia ficava com a cidade. Nunca levanta a voz: deixa uma pena preta em cada negócio que ataca.",
      [9, 8, 7, 8],
      "Campanhã",
      "🐦‍⬛ Os Corvos",
      { s: 2, h: "slick", hc: "#0d0d0d", b: "trim", o: "#141414", suit: 1, m: "smirk", a: ["chain", "shades"], sp: "cerebro" },
    ],
    [
      "Sandra Navalha",
      "Navalha",
      "R",
      "Épica",
      "Braço-direito do Corvo",
      "É ela quem escolhe que negócio atacar e a que horas. Corta conversas, cordas e acordos a meio.",
      [8, 7, 8, 6],
      "Campanhã",
      "🐦‍⬛ Os Corvos",
      { s: 1, h: "bun", hc: "#141414", o: "#2b2d42", m: "flat", a: ["hoops", "stud"], sp: "tiro" },
    ],
    [
      "Gordo Ferro",
      "Ferro",
      "R",
      "Rara",
      "Músculo dos Corvos",
      "Dobra grades com as mãos e porta-bagagens com o resto. Fala pouco e come muito.",
      [4, 10, 5, 4],
      "Campanhã",
      "🐦‍⬛ Os Corvos",
      { s: 3, h: "bald", hc: "#141414", b: "full", o: "#141414", m: "flat", a: ["chain"], sp: "musculo" },
    ],
    [
      "Rita Fusível",
      "Fusível",
      "R",
      "Rara",
      "Hacker dos Corvos",
      "Corta a luz de um quarteirão inteiro com um telemóvel velho. Já tentou entrar no portátil do Zero e saiu a perder.",
      [9, 3, 5, 6],
      "Paranhos",
      "🐦‍⬛ Os Corvos",
      { s: 0, h: "braids", hc: "#7b2ff7", o: "#141414", m: "smirk", a: ["glasses"], sp: "hacker" },
    ],
    [
      "Pipas",
      "Pipas",
      "R",
      "Comum",
      "Batedor de mota",
      "Tem dezassete motas na garagem e nenhuma tem matrícula. Anda à frente dos Corvos a ver se há polícia.",
      [6, 5, 9, 6],
      "Gondomar",
      "🐦‍⬛ Os Corvos",
      { s: 1, h: "buzz", hc: "#3b2414", o: "#e63946", m: "grin", t: "cap", tc: "#141414", sp: "fuga" },
    ],
    [
      "Mano Grelhas",
      "Grelhas",
      "R",
      "Comum",
      "Vigia dos Corvos",
      "Grelha frangos numa churrasqueira de Campanhã e vê tudo o que passa na rua. Os Corvos pagam-lhe em frangos.",
      [6, 6, 4, 8],
      "Campanhã",
      "🐦‍⬛ Os Corvos",
      { s: 2, h: "short", hc: "#141414", b: "stub", o: "#f4f6f9", m: "smile", sp: "vigia" },
    ],
  ];
  NC10.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: x[2],
      r: x[3],
      role: x[4],
      bio: x[5],
      st: x[6],
      pl: x[7],
      br: x[8],
      lk: x[9],
    });
  });
  {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: "Bandeira dos Corvos",
      nk: "A pena preta",
      f: "trof",
      kind: "trof",
      r: "Lendária",
      role: "Troféu de golpe",
      bio: "A bandeira preta do esconderijo dos Corvos, arrancada no contra-ataque. Está pendurada na garagem da Dupla Venera, ao lado das chaves da carrinha do pão.",
      st: [10, 9, 10, 8],
      br: "🏆 Só no contra-ataque",
      lk: { em: "🏴", col: "#3a3a48", g: "rival" },
      hx: 1,
    });
  }
  [
    [["Vítor Corvo", "Sandra Navalha"], "Os Corvos", 4, "Navalha: “Já escolhi o próximo, chefe.” Corvo: “Deixa-lhe uma pena.”"],
    [["Gordo Ferro", "Pipas"], "Mota e músculo", 2, "Pipas: “Eu vejo se há polícia, tu levas o cofre.”"],
    [["Rui Venera", "Vítor Corvo"], "Velhos inimigos", -4, "Corvo: “Um dia a Invicta é minha, Venera.” Rui: “Sonha.”"],
    [["Rita Fusível", "Tomás Zero"], "Rivais do teclado", -2, "Zero: “Outra vez tu na minha rede?”"],
    [["Wallida Amorim", "Sandra Navalha"], "Sombra contra navalha", -2, "Wallida: “Sei sempre onde estás, Sandra.”"],
  ].forEach(([ns, t, v, l]) => {
    const ids = ns.map((n) => D.findIndex((c) => c.nm === n));
    if (ids.every((i) => i >= 0)) LIDX.push({ ids, t, v, l });
  });
  /* ================= Invicta 9.0: dados ================= */
  const LRANK = [
    [0, "Guarda"],
    [100, "Cabo"],
    [250, "Cabo-chefe"],
    [450, "Sargento"],
    [700, "Sargento-ajudante"],
    [1000, "Alferes"],
    [1400, "Tenente"],
    [2000, "Capitão"],
  ];
  const LCRIME = [
    "Assalto à mão armada",
    "Furto de carteiras",
    "Contrabando de tabaco",
    "Roubo de arte",
    "Furto de viatura",
    "Assalto a uma ourivesaria",
    "Burla a turistas",
    "Roubo de cobre",
    "Tráfico de relógios falsos",
    "Assalto a uma caixa multibanco",
  ];
  const MISP = {
    golpe: { e: "🎯", t: () => `Conclui o golpe da semana com sucesso`, n: [1], rw: 2500 },
    zona: { e: "📍", t: (n, z) => `Conclui um golpe em ${z}`, n: [1], rw: 1200 },
    plano: { e: "📋", t: () => `Conclui o golpe da semana com um plano da sala de planeamento`, n: [1], rw: 2000 },
    defesa: { e: "🛡️", t: (n) => `Defende ${n} ataques dos Corvos`, n: [2, 3], rw: 1500 },
    pacote: { e: "🎴", t: (n) => `Abre ${n} pacotes`, n: [5, 6, 8], rw: 800 },
    nova: { e: "🆕", t: (n) => `Junta ${n} cartas novas`, n: [3, 4, 5], rw: 1200 },
    lavar: { e: "🧺", t: (n) => `Lava ${n.toLocaleString("pt-PT")} € de dinheiro sujo`, n: [5000, 8000, 12000], rw: 1000 },
    treino: { e: "🏋️", t: (n) => `Completa ${n} treinos no ginásio`, n: [2, 3], rw: 1000 },
    operacao: { e: "🚔", t: (n) => `Fecha ${n} casos no Modo Lei`, n: [2, 3], rw: 1500 },
    roleta: { e: "🎰", t: () => `Acerta na roleta da entrada`, n: [1], rw: 1000 },
    recolher: { e: "💶", t: (n) => `Recolhe ${n.toLocaleString("pt-PT")} € dos teus negócios`, n: [3000, 6000, 10000], rw: 800 },
    rotina: { e: "⚡", t: (n) => `Ganha ${n} pacotes na Rotina`, n: [5, 8, 10], rw: 1500 },
  };
  const COS = {
    th: [
      ["", "Clássico", "☀️", "Sempre disponível"],
      ["noite", "Noite na Ribeira", "🌃", "Ganha 10 conquistas"],
      ["azulejo", "Azulejo", "🔷", "Completa 3 fações"],
      ["vinho", "Vinho do Porto", "🍷", "Conclui 10 golpes diferentes"],
      ["neon", "Néon da Plano C", "🪩", "Junta todas as cartas da Noite da Invicta"],
    ],
    bk: [
      ["", "Clássicas", "🎴", "Sempre disponível"],
      ["azulejo", "Azulejo", "🔷", "Completa 5 missões semanais"],
      ["dourada", "Douradas", "✨", "Junta 5 cartas brilhantes"],
      ["corvo", "Corvo", "🐦‍⬛", "Faz um contra-ataque aos Corvos"],
      ["gni", "Patrulha", "🚓", "Chega a Cabo no Modo Lei"],
    ],
    fr: [
      ["", "Sem moldura", "⬜", "Sempre disponível"],
      ["granito", "Granito", "🪨", "Defende 3 ataques dos Corvos"],
      ["ouro", "Ouro", "🥇", "Ganha 20 conquistas"],
      ["azul", "Azul Invicta", "💙", "Abre o baú da semana 3 vezes"],
      ["neon", "Néon", "💡", "Chega a Sargento no Modo Lei"],
    ],
  };
  const CALP = [
    {
      id: "natal",
      e: "🎄",
      n: "Época de Natal",
      on: (d) => d.getMonth() === 11 && d.getDate() <= 24,
      v: 4,
      z: ["Baixa", "Bolhão", "Ribeira"],
      x: "Multidões nas compras de Natal",
    },
    {
      id: "ano",
      e: "🎇",
      n: "Passagem de ano",
      on: (d) => (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1),
      v: 6,
      x: "A cidade inteira está na rua",
    },
    {
      id: "queima",
      e: "🎓",
      n: "Queima das Fitas",
      on: (d) => d.getMonth() === 4 && d.getDate() <= 10,
      v: 5,
      z: ["Parque da Cidade", "Baixa", "Paranhos"],
      x: "Capas negras por todo o lado",
    },
    {
      id: "sjoao",
      e: "🔨",
      n: "São João",
      on: (d) => d.getMonth() === 5 && (d.getDate() === 23 || d.getDate() === 24),
      v: 8,
      x: "Martelinhos e fogo de artifício",
    },
    {
      id: "verao",
      e: "⛱️",
      n: "Verão na costa",
      on: (d) => d.getMonth() === 6 || d.getMonth() === 7,
      v: 3,
      z: ["Matosinhos", "Póvoa de Varzim", "Vila do Conde", "Espinho", "Gaia"],
      x: "Praias cheias de turistas",
    },
    {
      id: "bf",
      e: "🛍️",
      n: "Black Friday",
      on: (d) => {
        if (d.getMonth() !== 10 || d.getDay() !== 5) return false;
        const n = new Date(d);
        n.setDate(d.getDate() + 7);
        return n.getMonth() !== 10;
      },
      v: 6,
      z: ["NorteChopping"],
      x: "O centro comercial a abarrotar",
    },
    { id: "hallo", e: "🎃", n: "Halloween", on: (d) => d.getMonth() === 9 && d.getDate() === 31, v: 3, x: "Toda a gente de máscara" },
  ];
  const WXT = {
    sol: ["☀️", "Sol"],
    nuvem: ["⛅", "Nublado"],
    nevoeiro: ["🌫️", "Nevoeiro"],
    chuvisco: ["🌦️", "Chuvisco"],
    chuva: ["🌧️", "Chuva"],
    trovoada: ["⛈️", "Trovoada"],
    neve: ["🌨️", "Neve"],
  };
  const WXZT = ["Ribeira", "Baixa", "Gaia", "Matosinhos", "Póvoa de Varzim", "Vila do Conde", "Bolhão"],
    WXZC = ["Leixões", "Póvoa de Varzim", "Vila do Conde", "Matosinhos", "Espinho"];
  /* ================= Invicta 10.0: dados ================= */
  (() => {
    const ks = Object.keys(F),
      at = ks.indexOf("event"),
      tail = ks.slice(at),
      keep = {};
    tail.forEach((k) => {
      keep[k] = F[k];
      delete F[k];
    });
    F.lux = {
      n: "Luxo",
      e: "💎",
      d: "Relógios, malas e óculos de marcas que imitam as verdadeiras. Equipam-se nas personagens: dão estatísticas e, no caso dos relógios, ajudam a sair a tempo do golpe.",
      c: ["#2a1f05", "#ffe9a8", "#0d0902"],
      k: "#c9a227",
    };
    F.base = {
      n: "Base",
      e: "🏠",
      d: "Peças para a base de planeamento da Dupla Venera. Cada uma abre um nível novo numa sala da base.",
      c: ["#0b2333", "#bfe3ff", "#04121c"],
      k: "#2f8fb0",
    };
    F.cave = {
      n: "Caves",
      e: "🕳️",
      d: "Melhorias para as caves dos negócios: tapam janelas, abafam barulho e escondem operações da Judiciária.",
      c: ["#1b1410", "#e0cfc0", "#070504"],
      k: "#6b4a2a",
    };
    tail.forEach((k) => (F[k] = keep[k]));
  })();
  STL.lux = ["Estilo", "Valor", "Discrição", "Fama"];
  STL.base = ["Utilidade", "Robustez", "Tecnologia", "Valor"];
  STL.cave = ["Discrição", "Produção", "Segurança", "Valor"];
  FGRP.obj.f.push("lux", "base", "cave");
  {
    const c = D.find((x) => x.nm === "Opal Corça 2000");
    if (c) {
      c.r = "Lendária";
      c.st = [8, 9, 10, 6];
      c.role = "Clássico lendário";
      c.bio =
        "Branco, de 2000, com quilómetros que já não cabem no conta-quilómetros. A lenda da Invicta: ninguém olha duas vezes para um Corça, e é por isso que nunca foi apanhado.";
    }
  }
  const CORSA = D.findIndex((x) => x.nm === "Opal Corça 2000");
  GST.forEach((g, k) => (g[4] = ["Tabuleiro disponível.", "Banco de pesos livre.", "Simulador disponível.", "Palco livre."][k]));
  const LUX = [
    [
      "Polex Submarino",
      "Polex",
      "Lendária",
      "Relógio de mergulho",
      "O Rolex do Porto. Mostra as horas ao segundo e a equipa sai sempre a tempo do golpe.",
      [10, 10, 6, 9],
      "⌚ Polex",
      { ic: "watch", col: "#0f5132", c2: "#c9ced6", sb: 0, fx: "tempo" },
    ],
    [
      "Polex Dourado",
      "Polex Ouro",
      "Épica",
      "Relógio de ouro",
      "Todo em ouro de Gondomar. Brilha tanto que os seguranças olham para o pulso e não para a cara.",
      [9, 9, 4, 10],
      "⌚ Polex",
      { ic: "watch", col: "#0b2a4a", c2: "#d4a017", sb: 3, fx: "tempo" },
    ],
    [
      "Pateque Filipe",
      "Pateque",
      "Lendária",
      "Relógio de colecionador",
      "Não se compra: guarda-se para a próxima geração. Quem o usa nunca chega atrasado a um cofre.",
      [10, 10, 8, 8],
      "⌚ Pateque Filipe",
      { ic: "watch", col: "#f4f1de", c2: "#c9a227", sb: 0, fx: "tempo" },
    ],
    [
      "Cássio de Plástico",
      "Cássio",
      "Comum",
      "Relógio digital",
      "Custou nove euros na Feira da Vandoma e nunca falhou um alarme.",
      [4, 4, 9, 3],
      "⌚ Cássio",
      { ic: "watch", col: "#2d3436", c2: "#636e72", sb: 2, fx: "tempo" },
    ],
    [
      "Óculos Rei-Bão",
      "Rei-Bão",
      "Rara",
      "Óculos escuros",
      "Com estes óculos, ninguém sabe para onde estás a olhar.",
      [7, 5, 8, 8],
      "🕶️ Rei-Bão",
      { ic: "sunglass", col: "#141414", c2: "#d4a017", sb: 3 },
    ],
    [
      "Cinto Guci",
      "Guci",
      "Rara",
      "Cinto de marca",
      "Fivela dourada com dois G. Segura as calças e a autoridade.",
      [8, 6, 5, 9],
      "🪢 Guci",
      { ic: "belt", col: "#3b2414", c2: "#d4a017", sb: 3 },
    ],
    [
      "Mala Luís Vuitão",
      "Vuitão",
      "Épica",
      "Mala de luxo",
      "Cabe o saque inteiro de uma ourivesaria e ainda sobra espaço para o almoço.",
      [9, 8, 6, 10],
      "👜 Luís Vuitão",
      { ic: "lbag", col: "#7a4a12", c2: "#e9c46a", sb: 0 },
    ],
    [
      "Ténis Balenciágua",
      "Balenciágua",
      "Rara",
      "Ténis de marca",
      "Feios, caros e muito confortáveis. Ninguém corre mais depressa num beco da Ribeira.",
      [7, 7, 7, 8],
      "👟 Balenciágua",
      { ic: "shoe", col: "#f4f6f9", c2: "#141414", sb: 2 },
    ],
    [
      "Perfume Xanel n.º 5",
      "Xanel",
      "Comum",
      "Perfume",
      "Uma borrifadela e o segurança esquece-se do que ia perguntar.",
      [6, 3, 7, 7],
      "🧴 Xanel",
      { ic: "perf", col: "#e9c46a", c2: "#141414", sb: 3 },
    ],
    [
      "Casaco Moncléu",
      "Moncléu",
      "Rara",
      "Casaco de penas",
      "Quente no inverno e com bolsos interiores onde cabe muita coisa.",
      [7, 7, 6, 8],
      "🧥 Moncléu",
      { ic: "jacket", col: "#1f3d7a", c2: "#f4f6f9", sb: 0 },
    ],
    [
      "Fio de Ouro de Gondomar",
      "Fio de Ouro",
      "Épica",
      "Fio de ouro",
      "Filigrana de Gondomar, grossa como uma corrente de bicicleta.",
      [8, 8, 4, 10],
      "📿 Gondomar",
      { ic: "chain2", col: "#d4a017", c2: "#9c7514", sb: 3 },
    ],
    [
      "Caneta Montebranco",
      "Montebranco",
      "Rara",
      "Caneta de luxo",
      "Assina contratos falsos com uma letra que convence qualquer notário.",
      [8, 4, 8, 7],
      "🖋️ Montebranco",
      { ic: "pen", col: "#141414", c2: "#f4f6f9", sb: 0 },
    ],
  ];
  LUX.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "lux",
      kind: "lux",
      r: x[2],
      role: x[3],
      bio: x[4],
      st: x[5],
      br: x[6],
      lk: x[7],
    });
  });
  const BROOM = {
    cmd: ["🖥️", "Sala de comando", "+1% em todos os golpes por nível."],
    ars: ["🔫", "Arsenal", "+2% por nível nos golpes com arma na equipa."],
    gar: ["🚗", "Garagem", "+2% por nível nos golpes com veículo na equipa."],
    gym: ["🏋️", "Ginásio da base", "Treinos 15% mais rápidos por nível."],
    cof: ["🔒", "Cofre", "Protege 25% do dinheiro sujo por nível contra os Corvos e as rusgas."],
    rad: ["📡", "Sala de rádio", "−5 de alerta no início de cada golpe por nível."],
    lab: ["🖨️", "Gráfica", "−2% na taxa de lavagem de todos os negócios por nível."],
  };
  const BCOST = [3000, 9000, 20000];
  const BASEC = [
    [
      "Mesa de Planeamento Iluminada",
      "Mesa de Luz",
      "Rara",
      "Abre o nível 2 da sala de comando",
      "Um mapa da Invicta iluminado por baixo, com alfinetes para cada câmara da cidade.",
      [8, 6, 7, 7],
      { ic: "🗺️", room: "cmd", lv: 2 },
    ],
    [
      "Parede de Ecrãs",
      "Ecrãs",
      "Épica",
      "Abre o nível 3 da sala de comando",
      "Vinte e quatro ecrãs com as câmaras de trânsito da cidade. O Zero diz que não perguntes como.",
      [9, 6, 10, 9],
      { ic: "🖥️", room: "cmd", lv: 3 },
    ],
    [
      "Bancada de Armeiro",
      "Bancada",
      "Rara",
      "Abre o nível 2 do arsenal",
      "Ferramentas, óleo e um torno que já viu de tudo.",
      [8, 8, 6, 7],
      { ic: "🛠️", room: "ars", lv: 2 },
    ],
    [
      "Cofre de Armas Blindado",
      "Armário Blindado",
      "Épica",
      "Abre o nível 3 do arsenal",
      "Um armário de aço com fechadura biométrica. Só abre com o polegar do Rui.",
      [8, 10, 8, 8],
      { ic: "🗄️", room: "ars", lv: 3 },
    ],
    [
      "Elevador Hidráulico",
      "Elevador",
      "Rara",
      "Abre o nível 2 da garagem",
      "Levanta uma carrinha em trinta segundos. Troca-se um pneu antes de a polícia virar a esquina.",
      [8, 9, 7, 7],
      { ic: "🏗️", room: "gar", lv: 2 },
    ],
    [
      "Oficina de Matrículas",
      "Matrículas",
      "Épica",
      "Abre o nível 3 da garagem",
      "Uma prensa e chapas virgens. Cada carro sai com uma matrícula nova por golpe.",
      [9, 7, 8, 9],
      { ic: "🔢", room: "gar", lv: 3 },
    ],
    [
      "Ringue de Boxe",
      "Ringue",
      "Rara",
      "Abre o nível 2 do ginásio da base",
      "Cordas vermelhas, chão de lona e o cheiro a suor da Sala Ferro.",
      [7, 9, 5, 7],
      { ic: "🥊", room: "gym", lv: 2 },
    ],
    [
      "Sauna da Base",
      "Sauna",
      "Épica",
      "Abre o nível 3 do ginásio da base",
      "Recupera-se num quarto de hora o que se treina numa tarde.",
      [8, 7, 7, 9],
      { ic: "🧖", room: "gym", lv: 3 },
    ],
    [
      "Cofre de Parede Suíço",
      "Cofre Suíço",
      "Rara",
      "Abre o nível 2 do cofre",
      "Atrás de um quadro feio na parede. Ninguém mexe num quadro feio.",
      [8, 10, 7, 8],
      { ic: "🔐", room: "cof", lv: 2 },
    ],
    [
      "Sistema de Lasers",
      "Lasers",
      "Épica",
      "Abre o nível 3 do cofre",
      "Feixes vermelhos por todo o corredor do cofre. O Rafa passa a dançar.",
      [9, 9, 10, 9],
      { ic: "🚨", room: "cof", lv: 3 },
    ],
    [
      "Antena Pirata",
      "Antena",
      "Rara",
      "Abre o nível 2 da sala de rádio",
      "Apanha as frequências da PSI, da GNI e o relato do Dragoeiro.",
      [8, 6, 9, 6],
      { ic: "📡", room: "rad", lv: 2 },
    ],
    [
      "Mesa de Escuta",
      "Escuta",
      "Épica",
      "Abre o nível 3 da sala de rádio",
      "Auscultadores, gravadores e uma lista de números que nunca deviam estar na lista.",
      [9, 6, 10, 8],
      { ic: "🎧", room: "rad", lv: 3 },
    ],
    [
      "Impressora Offset",
      "Offset",
      "Rara",
      "Abre o nível 2 da gráfica",
      "Imprime faturas, recibos e menus de restaurantes que nunca existiram.",
      [8, 8, 8, 7],
      { ic: "🖨️", room: "lab", lv: 2 },
    ],
    [
      "Detetor de Notas Falsas",
      "Detetor",
      "Épica",
      "Abre o nível 3 da gráfica",
      "Para separar o dinheiro bom do mau antes de o lavar.",
      [9, 6, 9, 8],
      { ic: "💡", room: "lab", lv: 3 },
    ],
  ];
  BASEC.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "base",
      kind: "base",
      r: x[2],
      role: x[3],
      bio: x[4],
      st: x[5],
      br: "🏠 Base Venera",
      lk: x[6],
    });
  });
  const CAVEC = [
    [
      "Lona Preta nas Janelas",
      "Lona",
      "Comum",
      "−20% de investigação",
      "Ninguém vê o que se passa lá dentro. Nem o vizinho do terceiro esquerdo.",
      [9, 3, 6, 4],
      { ic: "🪟", cx: { h: 0.8 } },
    ],
    [
      "Porta Blindada",
      "Porta",
      "Rara",
      "−20% de investigação",
      "Três fechaduras e uma tranca de aço. A PJI precisa de um aríete e de paciência.",
      [7, 4, 10, 7],
      { ic: "🚪", cx: { h: 0.8 } },
    ],
    [
      "Ventilação Industrial",
      "Ventilação",
      "Rara",
      "+20% de produção",
      "Ninguém na rua sente o cheiro. A cave trabalha o dobro sem sufocar.",
      [6, 9, 5, 6],
      { ic: "🌀", cx: { k: 1.2 } },
    ],
    [
      "Contador de Notas",
      "Contador",
      "Rara",
      "+25% de lavagem neste negócio",
      "Conta mil notas por minuto e separa as de cinquenta.",
      [6, 7, 6, 8],
      { ic: "💵", cx: { l: 1.25 } },
    ],
    [
      "Cão de Guarda Rex",
      "Rex",
      "Comum",
      "−15% de investigação",
      "Um pastor alemão que só obedece ao Tó Bigorna e ladra a fardas.",
      [7, 6, 9, 5],
      { ic: "🐕", cx: { h: 0.85 } },
    ],
    [
      "Vigia na Esquina",
      "Vigia",
      "Comum",
      "−10% de investigação e +5% de produção",
      "Um miúdo de bicicleta que assobia quando passa um carro da PSI.",
      [8, 5, 7, 4],
      { ic: "👀", cx: { h: 0.9, k: 1.05 } },
    ],
    [
      "Máquina de Embalar a Vácuo",
      "Embaladora",
      "Épica",
      "+25% de produção",
      "Embala tudo sem deixar cheiro nem ar. Os cães da GNI ficam confusos.",
      [7, 10, 7, 8],
      { ic: "📦", cx: { k: 1.25 } },
    ],
    [
      "Gerador Silencioso",
      "Gerador",
      "Rara",
      "+10% de produção e −10% de investigação",
      "A conta da luz do prédio deixa de denunciar a cave.",
      [7, 8, 7, 7],
      { ic: "🔋", cx: { k: 1.1, h: 0.9 } },
    ],
    [
      "Túnel para o Esgoto",
      "Túnel",
      "Lendária",
      "−30% de investigação e as rusgas fecham a cave metade do tempo",
      "Uma saída por baixo da cidade, do tempo dos contrabandistas do século XIX.",
      [10, 6, 10, 9],
      { ic: "🕳️", cx: { h: 0.7, rs: 0.5 } },
    ],
    [
      "Câmaras Escondidas",
      "Câmaras",
      "Rara",
      "−10% de investigação e +10% de lavagem",
      "Vês quem entra antes de entrar.",
      [8, 5, 9, 7],
      { ic: "📹", cx: { h: 0.9, l: 1.1 } },
    ],
  ];
  CAVEC.forEach((x) => {
    const i = D.length;
    D.push({
      i,
      no: String(i + 1).padStart(2, "0"),
      nm: x[0],
      nk: x[1],
      f: "cave",
      kind: "cave",
      r: x[2],
      role: x[3],
      bio: x[4],
      st: x[5],
      br: "🕳️ Caves",
      lk: x[6],
    });
  });
  Object.assign(OPT, {
    zvinho: {
      n: "🍷 Vinho do Porto falsificado",
      d: "Garrafas velhas com rótulos novos, vendidas a turistas como reservas de 1963.",
      cost: 7000,
      k: 0.8,
      h: 0.55,
      rk: 0,
      z: ["Ribeira", "Gaia", "Afurada"],
    },
    zcasino: {
      n: "🎰 Casino clandestino",
      d: "Roleta e póquer numa cave com porta falsa, a dois passos dos Aliados.",
      cost: 12000,
      k: 1.1,
      h: 0.9,
      rk: 1,
      z: ["Baixa", "Bolhão", "Espinho", "Póvoa de Varzim"],
    },
    zagiota: {
      n: "💸 Agiotagem",
      d: "Empréstimos rápidos a juros que nenhum banco aceitaria cobrar.",
      cost: 8000,
      k: 0.9,
      h: 0.6,
      rk: 0,
      z: ["Bolhão", "Campanhã", "Paranhos"],
    },
    zdesmanche: {
      n: "🔧 Desmanche de carros",
      d: "Carros roubados entram inteiros e saem às peças em três horas.",
      cost: 10000,
      k: 1,
      h: 0.8,
      rk: 1,
      z: ["Campanhã", "Maia", "A1 · Carvalhos", "Baltar", "Estádio do Dragoeiro"],
    },
    zporto: {
      n: "🚢 Contentores sem fatura",
      d: "Mercadoria que chega a Leixões e nunca passa pela alfândega.",
      cost: 11000,
      k: 1.05,
      h: 0.85,
      rk: 1,
      z: ["Matosinhos", "Leixões", "Leça da Palmeira"],
    },
    zarte: {
      n: "🖼️ Falsificação de arte",
      d: "Cópias tão boas que até o museu ficou na dúvida.",
      cost: 13000,
      k: 1.15,
      h: 0.75,
      rk: 1,
      z: ["Boavista", "Parque da Cidade", "Foz"],
    },
    zhaxixe: {
      n: "🚤 Lancha do haxixe",
      d: "Uma lancha rápida que chega de madrugada à praia. Rende muito e a GNI anda sempre de olho.",
      cost: 16000,
      k: 1.5,
      h: 1.4,
      rk: 2,
      z: ["Póvoa de Varzim", "Vila do Conde", "Espinho", "Matosinhos"],
    },
    zestufa: {
      n: "🌿 Estufa na serra",
      d: "Uma estufa escondida no meio dos eucaliptos, com lâmpadas a trabalhar dia e noite.",
      cost: 14000,
      k: 1.35,
      h: 1.2,
      rk: 2,
      z: ["Serra de Valongo", "Baltar", "Gondomar", "Maia"],
    },
    zouro: {
      n: "💍 Ouro derretido",
      d: "Fios e anéis roubados entram por uma porta e saem em barras pela outra.",
      cost: 12000,
      k: 1.1,
      h: 0.8,
      rk: 1,
      z: ["Gondomar"],
    },
    zmalas: {
      n: "✈️ Malas trocadas",
      d: "Malas que aterram no aeroporto e mudam de dono antes do tapete.",
      cost: 15000,
      k: 1.3,
      h: 1.1,
      rk: 2,
      z: ["Aeroporto", "Maia"],
    },
    znoite: {
      n: "🪩 Pó branco na pista",
      d: "Distribuição pelas discotecas da noite da Invicta. O dinheiro é rápido e a Judiciária também.",
      cost: 15000,
      k: 1.45,
      h: 1.35,
      rk: 2,
      z: ["Baixa", "Boavista", "NorteChopping"],
    },
  });
  const REVT = {
    "🎬": "Bilheteira e pipocas",
    "🎳": "Pistas, pizzas e apostas",
    "🎰": "Fichas e mesas de jogo",
    "🐟": "Leilão de peixe",
    "⛵": "Construção de barcos",
    "🦁": "Bilheteira do zoo",
    "🏁": "Corridas e apostas",
    "🏄": "Aulas e aluguer de pranchas",
    "🎾": "Campos e quotas",
    "🧺": "Bancas de sábado",
    "🤸": "Festas de anos",
    "⛱️": "Cervejas e bolas de Berlim",
    "☕": "Cafés e pastéis",
    "🍷": "Provas e garrafas",
    "🏪": "Vendas ao balcão",
    "🛒": "Caixas registadoras",
    "🥪": "Francesinhas ao balcão",
    "💍": "Ouro ao grama",
    "🏨": "Quartos e suites",
    "🍸": "Copos até de manhã",
    "🎓": "Bilhetes da Queima",
    "🥩": "Bifanas às quatro da manhã",
    "🚇": "Bilhetes e publicidade",
    "🐉": "Bilheteira dos jogos",
    "📚": "Livros e turistas na fila",
    "🥐": "Pastelaria e encomendas",
    "🚤": "Passeios no rio",
    "🏋️": "Mensalidades",
    "🎨": "Galeria e leilões",
    "🚗": "Carros usados",
    "🍫": "Bombons e caixas de oferta",
    "🧼": "Máquinas de lavar",
    "🎪": "Bilhetes e barracas",
  };
  const POI = [
    ["⛪", "Torre dos Clérigos", 536, 486],
    ["🌉", "Ponte Luís I", 578, 632],
    ["🌉", "Ponte da Arrábida", 302, 654],
    ["🌉", "Ponte do Infante", 640, 640],
    ["🌉", "Ponte do Freixo", 800, 640],
    ["🎼", "Casa da Música", 404, 436],
    ["🏛️", "Aliados", 566, 470],
    ["🌳", "Serralves", 270, 500],
    ["🏰", "Castelo do Queijo", 130, 440],
    ["🗼", "Farol de Leça", 196, 164],
    ["🏥", "Hospital de São João", 612, 300],
    ["⛪", "Serra do Pilar", 608, 668],
    ["🚉", "São Bento", 574, 548],
    ["🛒", "Mercado do Bolhão", 622, 452],
    ["🏖️", "Praia de Matosinhos", 150, 360],
    ["🏟️", "Estádio do Bessa", 340, 404],
    ["🏰", "Castelo da Feira", 820, 1160],
    ["⚓", "Porto de Leixões", 120, 292],
    ["🛫", "Sá Carneiro", 380, -250],
  ];
  const LUXI = {
    watch: (L) =>
      `<rect x="82" y="34" width="36" height="172" rx="10" fill="${L.c2}"/><g stroke="#000" stroke-opacity=".2" stroke-width="2">${[50, 64, 78, 162, 176, 190].map((y) => `<path d="M82 ${y}h36"/>`).join("")}</g><circle cx="100" cy="120" r="42" fill="${L.c2}" stroke="#000" stroke-opacity=".25" stroke-width="2"/><circle cx="100" cy="120" r="33" fill="${L.col}"/><g stroke="#fff" stroke-width="2.4" stroke-linecap="round">${[
        ...Array(12),
      ]
        .map((_, h) => {
          const a = (h * Math.PI) / 6;
          return `<path d="M${(100 + 26 * Math.sin(a)).toFixed(1)} ${(120 - 26 * Math.cos(a)).toFixed(1)}L${(100 + 30 * Math.sin(a)).toFixed(1)} ${(120 - 30 * Math.cos(a)).toFixed(1)}"/>`;
        })
        .join(
          "",
        )}</g><path d="M100 120V97M100 120l15 7" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M100 120l-19-11" stroke="#e63946" stroke-width="1.4"/><circle cx="100" cy="120" r="3" fill="#ffe38a"/><rect x="141" y="114" width="7" height="12" rx="2" fill="${L.c2}"/><circle cx="86" cy="104" r="9" fill="#fff" opacity=".12"/>`,
    sunglass: (L) =>
      `<path d="M30 104h140" stroke="${L.c2}" stroke-width="6" stroke-linecap="round"/><path d="M36 104q0 46 30 46q30 0 30-46Z" fill="${L.col}" stroke="${L.c2}" stroke-width="5"/><path d="M104 104q0 46 30 46q30 0 30-46Z" fill="${L.col}" stroke="${L.c2}" stroke-width="5"/><path d="M48 112q8 20 20 26M116 112q8 20 20 26" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/><path d="M30 104L14 92M170 104l16-12" stroke="${L.c2}" stroke-width="5" stroke-linecap="round"/>`,
    belt: (L) =>
      `<path d="M10 132q90-22 180 0v24q-90-22-180 0Z" fill="${L.col}"/><g fill="#000" opacity=".25">${[30, 50, 150, 170].map((x) => `<circle cx="${x}" cy="138" r="3"/>`).join("")}</g><rect x="70" y="106" width="60" height="58" rx="12" fill="none" stroke="${L.c2}" stroke-width="10"/><rect x="92" y="126" width="16" height="18" rx="3" fill="${L.c2}"/>`,
    lbag: (L) =>
      `<path d="M60 92q0-40 40-40t40 40" stroke="${L.c2}" stroke-width="9" fill="none"/><path d="M36 92h128l-10 110H46Z" fill="${L.col}"/><g fill="${L.c2}" opacity=".55">${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((k) => `<path d="M${52 + k * 20 + (r % 2) * 10} ${108 + r * 20}l4 6-4 6-4-6Z"/>`).join("")).join("")}</g><rect x="88" y="100" width="24" height="14" rx="3" fill="${L.c2}"/>`,
    shoe: (L) =>
      `<path d="M24 160q4-40 40-48l40-6q18-3 28 12l26 22q16 4 18 20H24Z" fill="${L.col}" stroke="#9aa3ad" stroke-width="3"/><path d="M20 160h160v20q-80 10-160 0Z" fill="${L.c2}"/><g stroke="#9aa3ad" stroke-width="3">${[70, 82, 94, 106].map((x) => `<path d="M${x} 120l10 10"/>`).join("")}</g>`,
    perf: (L) =>
      `<rect x="84" y="46" width="32" height="26" rx="4" fill="${L.c2}"/><rect x="56" y="72" width="88" height="120" rx="14" fill="${L.col}" opacity=".9" stroke="#fff" stroke-opacity=".4" stroke-width="3"/><rect x="72" y="112" width="56" height="36" rx="3" fill="#fff"/><text x="100" y="135" text-anchor="middle" font-size="12" font-family="Righteous,Inter" fill="#141414">XANEL</text><rect x="64" y="80" width="10" height="100" rx="5" fill="#fff" opacity=".25"/>`,
    jacket: (L) =>
      `<path d="M58 54l42 12 42-12 30 40-14 104H42L28 94Z" fill="${L.col}"/><g stroke="#000" stroke-opacity=".22" stroke-width="3">${[84, 108, 132, 156, 180].map((y) => `<path d="M40 ${y}h120"/>`).join("")}</g><path d="M100 66v132" stroke="${L.c2}" stroke-width="4"/><path d="M80 58q20 18 40 0" stroke="${L.c2}" stroke-width="6" fill="none"/>`,
    chain2: (L) =>
      `<g fill="none" stroke="${L.col}" stroke-width="7">${[...Array(13)]
        .map((_, k) => {
          const a = Math.PI * (0.1 + k * 0.065),
            x = 100 + 70 * Math.cos(a),
            y = 70 + 80 * Math.sin(a);
          return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="6" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        })
        .join(
          "",
        )}</g><circle cx="100" cy="158" r="16" fill="${L.col}" stroke="${L.c2}" stroke-width="4"/><path d="M100 146v24M88 158h24" stroke="${L.c2}" stroke-width="3"/>`,
    pen: (L) =>
      `<g transform="rotate(-35 100 120)"><rect x="88" y="30" width="24" height="150" rx="12" fill="${L.col}"/><rect x="88" y="96" width="24" height="8" fill="#d4a017"/><path d="M88 180h24l-12 30Z" fill="#d4a017"/><path d="M98 182h4v20h-4Z" fill="#141414"/><rect x="106" y="40" width="5" height="54" rx="2" fill="#d4a017"/><circle cx="100" cy="36" r="6" fill="${L.c2}"/></g>`,
  };
  const PREP = {
    inf: ["🕵️", "Pagar a um infiltrado", 800, "+6%"],
    rot: ["🧭", "Estudar as rotas de fuga", 500, "+3%"],
    ens: ["🧪", "Ensaio geral na base", 1000, "+4% e −10 de alerta"],
  };
  let CVP = null,
    PEQ = null,
    TMP = null;
  Object.assign(TAC, {
    c: {
      t: "📡 Comunicações",
      o: {
        rad: ["📻 Rádios encriptados", "+2%, e +3% por nível do especialista hacker."],
        blq: ["📵 Bloqueador de sinal", "+5% e −10 de alerta, se tiveres a carta Bloqueador de Sinal. Sem ela, −2%."],
        sil: ["🤐 Silêncio total", "+3% com equipas de até 2 pessoas. Com mais, −3%."],
      },
    },
    d: {
      t: "🎭 Distração",
      o: {
        alm: ["🚨 Falso alarme noutro sítio", "+4%, mas o alerta começa mais alto (+10)."],
        fes: ["🎉 Festa na rua", "+5% ao fim de semana. Nos outros dias, +1%."],
        nen: ["😶 Sem distração", "Nada muda."],
      },
    },
    s: {
      t: "💰 Saque",
      o: {
        tud: ["💰 Levar tudo", "+20% de saque, mas −4% de hipótese."],
        ess: ["⏱️ Só o essencial", "+5% de hipótese, mas −20% de saque."],
        eq: ["⚖️ Equilibrado", "Nada muda."],
      },
    },
  });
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
    if (c.lk && c.lk.xm) return xmasArt(c, "a" + uid++);
    if (c.kind) {
      const u = "a" + uid++;
      if (c.kind === "dog") return dogArt(c, u);
      if (c.kind === "cat") return catArt(c, u);
      return c.kind === "car"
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
                    : iconArt(c, u);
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
  </defs><rect width="200" height="240" fill="url(#${u}g)"/>${bokeh(u, f, c.i * 13 + 5)}${skyline(shade(f.c[2], 0.55))}<rect y="174" width="200" height="66" fill="${shade(f.c[2], 0.5)}" opacity=".6"/>`;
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
    // head
    if (L.tilt) s += `<g transform="rotate(${L.tilt} 100 152)">`;
    s += `<ellipse cx="64" cy="113" rx="7.5" ry="11" fill="${skD}"/><ellipse cx="136" cy="113" rx="7.5" ry="11" fill="${skD}"/><path d="M62 108q3-4 4 2q-1 6-3 2M138 108q-3-4-4 2q1 6 3 2" stroke="${skDD}" stroke-width="1.4" fill="none"/>`;
    s += `<path d="${L.round ? "M62 104C60 70 82 60 100 60C118 60 140 70 138 104C138 133 124 154 100 156C76 154 62 133 62 104Z" : L.yng ? "M64 104C62 70 82 60 100 60C118 60 138 70 136 104C136 128 123 150 100 152C77 150 64 128 64 104Z" : "M64 104C62 70 82 60 100 60C118 60 138 70 136 104C135 132 122 156 100 158C78 156 65 132 64 104Z"}" fill="url(#${u}s)"/>`;
    s += `<path d="M118 70C132 80 138 96 136 112C134 136 120 154 100 158C114 148 124 128 124 104C124 88 122 76 118 70Z" fill="${skDD}" opacity=".35"/>${L.h === "part" ? "" : `<path d="M66 96C66 120 74 140 88 152" stroke="${acc}" stroke-width="2" fill="none" opacity=".5"/>`}`;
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
      if (L.eyeH) {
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
      bw = L.brow || (fem ? 2.4 : 3.4);
    if (L.browB && L.bad)
      s += `<path d="M96 99C90 96.4 86 94.6 81 94.6C77 94.6 73.5 96.2 71.2 98.2C75 97.4 78.5 97.4 82 97.9C86.5 98.6 91 100.4 95.6 103Z" fill="${brow}"/><path d="M104.2 98.6C110 95.4 114 92.4 119 92C123 91.8 126.5 93.4 128.8 95.8C125 95 121.5 95.2 118 95.8C113.5 96.6 109 98.8 104.6 102.8Z" fill="${brow}"/><path d="M78.6 94.2l-.9 4.6M81.6 94.1l-.9 4.6" stroke="url(#${u}sf)" stroke-width="1.15"/><path d="M90 97.6l-4-1.8M110 96.4l4-2.2M116 94.6l4-.4" stroke="${shade(brow, 2.4)}" stroke-width=".6" opacity=".35"/><path d="M96.5 102.5q1.6 2.6 1.2 5.2M103.5 102.6q-1.6 2.6-1.2 5" stroke="${skDD}" stroke-width=".9" fill="none" opacity=".5"/>`;
    else if (L.browB)
      s += `<path d="M95.5 97C90 95 86 93.8 81 94C77 94.2 73.5 96 71.2 98.2C75 97.2 78.5 97.1 82 97.5C86.5 98 91 99.4 95.2 101.8Z" fill="${brow}"/><path d="M104.5 97C110 95 114 93.8 119 94C123 94.2 126.5 96 128.8 98.2C125 97.2 121.5 97.1 118 97.5C113.5 98 109 99.4 104.8 101.8Z" fill="${brow}"/><path d="M90 96.4l-4-1.6M84 95.4l-4 .2M110 96.4l4-1.6M116 95.4l4 .2" stroke="${shade(brow, 2.4)}" stroke-width=".6" opacity=".35"/>`;
    else
      s += `<path d="M73 ${97 + raise}Q83 ${90 + raise} 95 ${95 + raise}" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/><path d="M105 95Q117 90 127 97" stroke="${brow}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
    // hair front
    const hs = `stroke="${shade(hc, 1.6)}" stroke-width="1.3" fill="none" opacity=".45"`;
    s +=
      {
        short: `<path d="M62 106C58 70 74 54 100 54C126 54 142 70 138 106C134 88 124 78 112 76C100 74 86 76 78 82C70 88 66 96 62 106Z" fill="url(#${u}h)"/><path d="M76 66Q96 58 122 66M70 78Q92 68 128 76" ${hs}/>`,
        slick: `<path d="M62 102C58 66 78 52 102 52C128 52 142 70 138 100C132 82 118 72 100 72C86 72 72 80 62 102Z" fill="url(#${u}h)"/><path d="M70 84Q92 60 132 74M76 74Q100 56 128 64M66 94Q84 70 112 66" ${hs}/>`,
        buzz: `<path d="M64 100C62 70 78 60 100 60C122 60 138 70 136 100C130 82 116 74 100 74C84 74 70 82 64 100Z" fill="url(#${u}h)" opacity=".92"/>`,
        long: `<path d="M60 114C58 66 80 52 100 52C120 52 142 66 140 114C134 88 120 70 100 70C88 74 72 86 60 114Z" fill="url(#${u}h)"/><path d="M98 54Q84 66 72 96M104 56Q122 70 132 100" ${hs}/>`,
        braids: `<path d="M63 102C60 62 140 62 137 102C132 84 118 76 100 76C82 76 68 84 63 102Z" fill="url(#${u}h)"/><g ${hs}>${[80, 92, 104, 116].map((x) => `<path d="M${x} 66q2 14 -4 30"/>`).join("")}</g>`,
        pony: `<path d="M63 100C60 66 78 56 100 56C122 56 140 66 137 100C131 84 119 75 100 75C81 75 69 84 63 100Z" fill="url(#${u}h)"/><path d="M96 57Q90 66 84 78M104 57Q114 64 122 76M80 64Q72 76 68 92" stroke="${shade(hc, 1.25)}" stroke-width="1.3" fill="none" opacity=".55"/>`,
        bun: `<circle cx="100" cy="52" r="16" fill="url(#${u}h)"/><path d="M90 46q10-6 20 0" ${hs}/><path d="M63 100C60 68 78 58 100 58C122 58 140 68 137 100C130 84 118 76 100 76C82 76 70 84 63 100Z" fill="url(#${u}h)"/><path d="M74 72Q100 62 126 72" ${hs}/>`,
        fluffy: `<g fill="url(#${u}h)">${Array.from({ length: 11 }, (_, k) => {
          const a = Math.PI * (1.02 + k * 0.096),
            x = 100 + 44 * Math.cos(a),
            y = 96 + 42 * Math.sin(a);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17"/>`;
        }).join(
          "",
        )}<ellipse cx="100" cy="64" rx="42" ry="24"/><path d="M62 104C62 70 138 70 138 104C126 84 74 84 62 104Z"/></g><g ${hs} opacity=".55">${[76, 90, 104, 118].map((x) => `<path d="M${x} 48q8 10 2 24"/>`).join("")}</g>`,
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
    return s + (L.tilt ? "</g>" : "") + `<rect width="200" height="240" fill="url(#${u}v)"/></svg>`;
  }

  function pic(c) {
    return PH.has(c.i) ? `<img src="${PH.get(c.i)}" alt="">` : c.lk.img ? `<img src="${c.lk.img}" alt="" loading="lazy">` : art(c);
  }
  function front(c, cls = "") {
    if (c.kind === "sec" && !cnt[c.i]) return mystery(c);
    const f = F[c.f],
      n = cnt[c.i] || 0;
    return `<button class="card r-${c.r} ${cls}${SH[c.i] && n ? " shiny" : ""}${c.holo ? " holo" : ""}${c.ed ? " ed" : ""}${n ? "" : " lock"}" data-i="${c.i}" style="--fc:${f.k}" aria-label="${esc(c.nm)}, ${esc(c.r)}"><span class="cin"><span class="ctop"><span>${f.e} ${esc(f.n)}</span>${lvl(c) > 1 ? `<i class="lvb">Nv ${lvl(c)}</i>` : ""}<b>${c.no}</b></span><span class="cart">${pic(c)}</span><span class="cnp"><strong>${esc(c.nm)}</strong><small>${esc(c.role)}</small></span></span><span class="rb">${c.holo ? "Holográfica" : esc(c.r)}${c.r === "Mítica" ? " ✨" : ""}</span>${c.ed ? `<span class="edb" title="Edição de Natal">🎄</span>` : ""}${!c.kind ? eqBadge(c) + spBadge(c) : ""}${SH[c.i] && n ? `<span class="shb" title="Brilhante">✨</span>` : ""}${n ? `<span class="own">${n > 1 ? "×" + n : "✓"}</span>` : ""}</button>`;
  }
  function back(c) {
    const f = F[c.f];
    return `<div class="card r-${c.r}" style="--fc:${f.k}"><div class="back"><h3>${esc(c.nm)}</h3><div class="nick">“${esc(c.nk)}” · ${esc(c.role)}</div><p>${esc(c.bio)}</p><div class="tags">${
      c.kind === "event"
        ? `<span>🎯 ${esc(c.br)}</span>`
        : c.kind === "sec"
          ? `<span>🔍 Segredo</span><span>🎁 ${esc(c.br)}</span>`
          : c.kind
            ? `<span>🏷️ ${esc(c.br)}</span><span>🧩 ${esc(c.role)}</span>`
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
  try {
    const r = JSON.parse(localStorage.getItem("invictaCartas") || "null");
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
    { nm: "Sónia Soares", e: "📋", fx: "+4 segundos nos minijogos com tempo e +3% nos golpes com plano.", p: { k: "gift", t: "Prenda de boas-vindas: a mãe chega sempre primeiro." } },
    { nm: "Nuno Venera", e: "🔧", fx: "No alarme de fios, risca um fio errado. +2% em cada escolha da fuga.", p: { k: "wires", t: "Prova do mecânico: corta o fio certo três vezes seguidas." } },
    { nm: "Alessandra Fidalgo", e: "🔐", fx: "No cofre, a zona verde fica maior e o disco de combinação aceita um número ao lado.", p: { k: "combo", t: "Prova da especialista: abre um disco de três números sem errar nenhum." } },
    { nm: "Carlos Fidalgo", e: "😂", fx: "Nos imprevistos, conta uma anedota: resulta sempre e dá +8%.", p: { k: "rol", n: 1, t: "Acerta na roleta da entrada. O Carlos só entra na equipa de quem tem sorte." } },
    { nm: "Palmira Félix", e: "💶", fx: "+10% de lucro em todos os golpes ganhos.", p: { k: "lav", n: 20000, t: "Lava 20 000 € de dinheiro sujo. A Madrinha quer as contas em ordem." } },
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
    ["pl", "🏛️", "Postais do Porto", (c) => c.kind === "plc", "+2% em todos os golpes"],
    ["cs", "⛓️", "Malta de Custoias", (c) => c.f === "cus", "Fuga de Custoias muito mais fácil"],
    ["vgs", "👑", "A Velha Guarda", (c) => c.f === "VG", "+3% em todos os golpes"],
    ["nts", "🎄", "Natal na Invicta", (c) => c.f === "NT", "+2% em todos os golpes, para sempre"],
    ["hv", "🔫", "Arsenal pesado", (c) => ["Espingarda G3 da Tropa", "Pistola Glok 17", "Caçadeira do Avô", "Pistola de Bolso"].includes(c.nm), "+2% em todos os golpes"],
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
  /* ---------- cópia de segurança na nuvem ---------- */
  const BKAPI = /workers\.dev$/.test(location.hostname) ? "" : "https://invicta-cartas.ruivenera18.workers.dev";
  const BKAB = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let BK = null,
    bkDirty = false,
    bkBusy = false,
    bkErr = "",
    bkFound = null;
  try {
    BK = JSON.parse(localStorage.getItem("invictaBk") || "null");
  } catch (e) {}
  const bkFmt = (c) => (c || "").replace(/(.{4})(?=.)/g, "$1-");
  const bkClean = (c) => (c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "0").replace(/I/g, "1");
  function bkNew() {
    const a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return [...a].map((x) => BKAB[x % 32]).join("");
  }
  function bkStore() {
    try {
      localStorage.setItem("invictaBk", JSON.stringify(BK));
    } catch (e) {}
  }
  function bkEnsure() {
    if (!BK || !BK.code) {
      BK = { code: bkNew(), t: 0, auto: true, seen: false, fs: "" };
      bkStore();
    }
    return BK;
  }
  function bkData() {
    const o = {};
    try {
      for (let j = 0; j < localStorage.length; j++) {
        const k = localStorage.key(j);
        if (k && k.startsWith("invicta") && k !== "invictaBk" && k !== "invictaWx") o[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return o;
  }
  function bkSum() {
    return { n: D.filter((c) => cnt[c.i]).length, tot: D.length, e: Math.round(euros), g: Object.keys(done).length, b: Object.keys(biz).length };
  }
  function bkMark() {
    bkDirty = true;
    if (BK && BK.auto && BK.code && !bkBusy && Date.now() - (BK.t || 0) > 600000) setTimeout(() => bkPush(false), 1500);
  }
  async function bkFotos() {
    if (typeof db === "undefined" || !db) return { sig: "", f: {} };
    const f = {};
    let sig = "";
    try {
      const rows = await new Promise((ok, no) => {
        const out = [],
          q = db.transaction("f").objectStore("f").openCursor();
        q.onsuccess = () => {
          const r = q.result;
          if (r) {
            out.push([r.key, r.value]);
            r.continue();
          } else ok(out);
        };
        q.onerror = () => no(q.error);
      });
      for (const [k, b] of rows) {
        sig += k + ":" + (b && b.size) + ";";
        f[k] = await new Promise((ok) => {
          const fr = new FileReader();
          fr.onload = () => ok(fr.result);
          fr.onerror = () => ok("");
          fr.readAsDataURL(b);
        });
      }
    } catch (e) {}
    return { sig, f };
  }
  async function bkPush(manual, keep) {
    bkEnsure();
    if (bkBusy) return false;
    bkBusy = true;
    bkErr = "";
    try {
      const body = { code: BK.code, data: bkData(), sum: bkSum() };
      const ph = await bkFotos();
      if (ph.sig !== (BK.fs || "") || (manual && ph.sig)) body.fotos = ph.f;
      const txt = JSON.stringify(body);
      const r = await fetch(BKAPI + "/api/backup", { method: "POST", headers: { "content-type": "application/json" }, body: txt, keepalive: !!keep && txt.length < 60000 });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.err || "O servidor recusou a cópia (" + r.status + ").");
      BK.t = j.t || Date.now();
      if (body.fotos && j.fotos !== false) BK.fs = ph.sig;
      bkStore();
      bkDirty = false;
      if (!BK.seen && !manual) toast("☁️ Cópia na nuvem feita. Vê o teu código em ⚙️ Definições e guarda-o.", "ok");
      return true;
    } catch (e) {
      bkErr = e && e.message && !/fetch|network|load/i.test(e.message) ? e.message : "Sem ligação ao servidor da cópia.";
      return false;
    } finally {
      bkBusy = false;
      if (typeof cfgUI === "function" && ISUB === "cfg") cfgBkUI();
    }
  }
  setInterval(() => {
    if (bkDirty && BK && BK.auto && !document.hidden && Date.now() - (BK.t || 0) > 600000) bkPush(false);
  }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && bkDirty && BK && BK.auto && Date.now() - (BK.t || 0) > 120000) bkPush(false, true);
  });
  if (/workers\.dev$/.test(location.hostname)) bkEnsure();
  const save = () => {
    try {
      localStorage.setItem(
        "invictaCartas",
        JSON.stringify({
          c: cnt,
          p: packs,
          e: euros,
          w: wanted,
          d: done,
          mw: maxW,
          b: biz,
          st: ST,
          dy: DY,
          lv: LV,
          mn: MN,
          eg: EG,
          eq: EQ,
          pb: PB,
          sj: Math.round(sujo),
          bx: BX,
          pol: POL,
          wt: WT,
          in: IN,
          pln: PLN,
          tr: TR,
          gy: GY,
          sh: SH,
          rv: RV,
          us: US,
          ms: MS,
          tm: TM,
          cs: CS,
          le: LE,
          bs: BS,
          po: PO,
          mb: MB,
          fp: FP,
          lim: LIM,
          ob: OB,
          dg: DG,
          dt: DT,
          jg: JG,
          pr: PR,
          au: AU,
          cts: CTS,
          ins: INS,
          lx: LX,
          jt: JT,
          xm: XM,
          vg: VG,
        }),
      );
    } catch (e) {}
    bkMark();
  };
  function stats() {
    hud();
  }

  let cur = -1;
  function view(i) {
    const c = D[i];
    if (cnt[i] && !FP.ok.view) {
      FP.ok.view = 1;
      save();
    }
    if (c.kind === "sec" && !cnt[i]) {
      toast("🔍 Segredo por descobrir. Liga aos contactos no 📱 Telemóvel para ouvires rumores.");
      return;
    }
    cur = i;
    $("phX").hidden = !PH.has(i);
    $("upg").innerHTML = upgUI(c);
    $("eqp").innerHTML = eqUI(c) + cardX(c);
    $("fi").className = "fi";
    $("fi").innerHTML = `<div>${front(c)}</div><div>${back(c)}</div>`;
    if (!$("dView").open) $("dView").showModal();
  }
  const W = { Comum: 55, Rara: 26, Épica: 12, Lendária: 5.5, Mítica: 1.5, Secreta: 0 },
    WG = { Comum: 0, Rara: 30, Épica: 16, Lendária: 8, Mítica: 6, Secreta: 0 };
  function draw(gold) {
    const w = gold && gold !== true ? gold : gold ? WG : W,
      wf = (c) => (c.hx || c.ed ? 0 : w[c.r]),
      tot = D.reduce((a, c) => a + wf(c), 0);
    let x = Math.random() * tot;
    for (const c of D) {
      x -= wf(c);
      if (x < 0) return c;
    }
    return D[0];
  }
  function openPack(gold) {
    const legend = gold === "legend";
    gold = gold === true || legend;
    const got = [draw(gold), draw(gold), legend ? draw(WL) : draw(gold)];
    packs++;
    const isNew = got.map((c) => {
        const n = !cnt[c.i];
        cnt[c.i] = (cnt[c.i] || 0) + 1;
        return n;
      }),
      shy = got.map((c) => {
        const y = !SH[c.i] && !c.hx && c.kind !== "sec" && Math.random() < (gold ? 0.08 : 0.05);
        if (y) {
          SH[c.i] = 1;
          ST.shiny = (ST.shiny || 0) + 1;
        }
        return y;
      });
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    ficha();
    packStage(got, gold);
    PK.isNew = isNew;
    PK.shy = shy;
    mEv("pacote", 1);
    mEv("nova", isNew.filter(Boolean).length);
    gullMaybe();
    if (legend) $("pT").textContent = "🌟 Pacote Lendário";
    if (!$("dPack").open) $("dPack").showModal();
  }
  document.addEventListener("click", (e) => {
    const cl = e.target.closest("[data-close]");
    if (cl) {
      cl.closest("dialog").close();
      return;
    }
    const ch = e.target.closest(".chipb");
    if (ch) {
      ff = ch.dataset.f;
      chips();
      album();
      return;
    }
    const cd = e.target.closest(".card[data-i]");
    if (cd && !cd.closest("#fi")) {
      view(+cd.dataset.i);
    }
  });
  document.querySelectorAll("dialog").forEach((d) =>
    d.addEventListener("click", (e) => {
      if (e.target.classList.contains("dv")) d.close();
    }),
  );
  $("flipB").addEventListener("click", () => $("fi").classList.toggle("b"));
  $("fi").addEventListener("click", () => $("fi").classList.toggle("b"));
  $("openBtn").addEventListener("click", useNormal);
  $("again").addEventListener("click", () => (PK && PK.xm ? xmBuy() : useNormal()));
  let armed = false;
  $("reset").addEventListener("click", () => {
    if (!armed) {
      armed = true;
      $("reset").textContent = "Toca outra vez para apagar tudo";
      setTimeout(() => {
        armed = false;
        $("reset").textContent = "Recomeçar coleção";
      }, 3000);
      return;
    }
    cnt = {};
    packs = 0;
    euros = 1000;
    wanted = 0;
    done = {};
    maxW = 0;
    biz = {};
    ST = { att: 0, win: 0, loot: 0, best: 0, rep: 0, perfect: 0 };
    DY = { d: "", s: 0 };
    LV = {};
    MN = { d: "", b: [] };
    EG = {};
    EQ = {};
    PB = { n: 3, g: 0, day: { d: "", c: {}, n: 0, b: false }, st: { d: "", s: 0 }, tm: null, log: [], tot: 0, cnt: {} };
    sujo = 0;
    BX = {};
    POL = { psi: 0, gni: 0, pj: 0, t: 0 };
    WT = 0;
    PLN = {};
    TR = {};
    GY = { s: [null, null, null, null] };
    SH = {};
    RV = { lv: 1, w: 0, l: 0, p: 0, cw: 0, cd: 0, a: null, next: 0, log: [], sel: [], last: null };
    US = {};
    MS = { w: "", l: [], ch: 0 };
    TM = [null, null, null];
    CS = { th: "", bk: "", fr: "" };
    LE = { xp: 0, ok: 0, fail: 0, d: "", n: 0, c: null, sel: [] };
    BS = { lv: {} };
    PO = 0;
    MB = { first: false, last: "", om: "", of: [] };
    FP = { ok: {}, done: false };
    LIM = { g: "", gn: 0, l: "", ln: 0 };
    OB = { ev: [], et: 0, mo: null, mt: 0, cr: null, ct: 0, rt: [], rc: {}, vc: {}, lk: {}, log: [], s: {} };
    DG = { base: null, g: null, cv: {} };
    DT = { tr: {}, cur: null };
    JG = null;
    PR = { on: 0 };
    AU = { wk: "" };
    CTS = { on: null };
    INS = { lv: 0, t: 0, fk: 0 };
    LX = { wk: "" };
    JT = { f: null };
    XM = { free: 0, g25: 0, d: "", n: 0, op: 0 };
    VG = { c: { wires: 0, combo: 0, rol: 0, lav: 0 } };
    csApply();
    pbUI();
    ficha();
    duoUI();
    polUI();
    dailyBtn();
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    armed = false;
    $("reset").textContent = "Coleção apagada";
  });
  const BKP = "INVICTA1:";
  let bkMode = "out";
  function bkOpen(m) {
    bkMode = m;
    const out = m === "out";
    $("bkT").textContent = out ? "Copiar progresso" : "Restaurar progresso";
    $("bkP").textContent = out
      ? "Este código tem as tuas cartas, euros, golpes, negócios e nível. Copia-o e cola-o em “Restaurar progresso” na app ou noutro telemóvel."
      : "Cola aqui o código que copiaste. O progresso que tens agora neste aparelho é substituído.";
    $("bkM").textContent = "";
    $("bkGo").textContent = out ? "Copiar" : "Restaurar";
    if (out) {
      let s = "";
      try {
        s = localStorage.getItem("invictaCartas") || "{}";
      } catch (e) {
        s = "{}";
      }
      $("bkTx").value = BKP + btoa(unescape(encodeURIComponent(s)));
      $("bkTx").readOnly = true;
    } else {
      $("bkTx").value = "";
      $("bkTx").readOnly = false;
    }
    $("dBk").showModal();
    if (!out) setTimeout(() => $("bkTx").focus(), 50);
  }
  $("bkOut").addEventListener("click", () => bkOpen("out"));
  $("bkIn").addEventListener("click", () => bkOpen("in"));
  $("bkX").addEventListener("click", () => $("dBk").close());
  $("bkGo").addEventListener("click", async () => {
    const tx = $("bkTx"),
      m = $("bkM");
    if (bkMode === "out") {
      let ok = false;
      try {
        await navigator.clipboard.writeText(tx.value);
        ok = true;
      } catch (e) {}
      if (!ok) {
        tx.focus();
        tx.select();
        tx.setSelectionRange(0, tx.value.length);
        try {
          ok = document.execCommand("copy");
        } catch (e) {}
      }
      m.textContent = ok
        ? "✅ Copiado. Agora abre o outro lado e escolhe “Restaurar progresso”."
        : "Seleciona o texto todo e copia-o à mão.";
      return;
    }
    let v = tx.value.trim().replace(/\s+/g, "");
    if (v.startsWith(BKP)) v = v.slice(BKP.length);
    let o = null;
    try {
      o = JSON.parse(decodeURIComponent(escape(atob(v))));
    } catch (e) {}
    if (!o || typeof o !== "object" || typeof o.c !== "object") {
      m.textContent = "❌ Esse código não é válido. Confirma que copiaste tudo.";
      return;
    }
    try {
      localStorage.setItem("invictaCartas", JSON.stringify(o));
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {
      m.textContent = "❌ Não foi possível guardar.";
      return;
    }
    m.textContent = "✅ Progresso restaurado. A abrir…";
    setTimeout(() => location.reload(), 700);
  });
  function idb() {
    return new Promise((ok, no) => {
      try {
        const r = indexedDB.open("invictaFotos", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("f");
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      } catch (e) {
        no(e);
      }
    });
  }
  function tx(m, fn) {
    return new Promise((ok, no) => {
      const x = db.transaction("f", m);
      fn(x.objectStore("f"));
      x.oncomplete = ok;
      x.onerror = () => no(x.error);
    });
  }
  async function loadPH() {
    try {
      db = await idb();
      await new Promise((ok, no) => {
        const q = db.transaction("f").objectStore("f").openCursor();
        q.onsuccess = () => {
          const r = q.result;
          if (r) {
            PH.set(+r.key, URL.createObjectURL(r.value));
            r.continue();
          } else ok();
        };
        q.onerror = () => no(q.error);
      });
    } catch (e) {
      db = null;
    }
  }
  function shrink(file) {
    return new Promise((ok, no) => {
      const u = URL.createObjectURL(file),
        im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1000 / Math.max(im.width, im.height)),
          cv = document.createElement("canvas");
        cv.width = Math.round(im.width * k);
        cv.height = Math.round(im.height * k);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(u);
        cv.toBlob((b) => (b ? ok(b) : no(0)), "image/jpeg", 0.86);
      };
      im.onerror = () => {
        URL.revokeObjectURL(u);
        no(0);
      };
      im.src = u;
    });
  }
  const fin = document.createElement("input");
  fin.type = "file";
  fin.accept = "image/*";
  fin.hidden = true;
  document.body.appendChild(fin);
  $("phB").addEventListener("click", () => {
    if (cur > -1) fin.click();
  });
  fin.addEventListener("change", async () => {
    const f = fin.files && fin.files[0];
    fin.value = "";
    if (!f || cur < 0) return;
    try {
      const b = await shrink(f);
      if (db) await tx("readwrite", (s) => s.put(b, cur));
      if (PH.has(cur)) URL.revokeObjectURL(PH.get(cur));
      PH.set(cur, URL.createObjectURL(b));
      refresh();
    } catch (e) {
      $("phB").textContent = "Imagem inválida";
    }
  });
  $("phX").addEventListener("click", async () => {
    if (cur < 0) return;
    try {
      if (db) await tx("readwrite", (s) => s.delete(cur));
    } catch (e) {}
    if (PH.has(cur)) {
      URL.revokeObjectURL(PH.get(cur));
      PH.delete(cur);
    }
    refresh();
  });
  function refresh() {
    const fl = $("fi").classList.contains("b");
    view(cur);
    if (fl) $("fi").classList.add("b");
    album();
    zone();
    golpes();
  }
  const Z = [
    ["Leça da Palmeira", 214, 192, "l", "🏭", "Praia, refinaria e a fábrica da Súper Bóca, onde os barris nem sempre levam cerveja."],
    ["Leixões", 150, 256, "l", "⚓", "Porto de contentores, gruas e cargas que nem sempre constam do manifesto."],
    ["Matosinhos", 186, 334, "r", "🐟", "A lota, a praia de surf e a rua onde se grelha o melhor peixe do país."],
    ["NorteChopping", 336, 262, "r", "🛍️", "O maior centro comercial do norte, com câmaras em cada esquina."],
    ["Foz", 116, 598, "r", "🌊", "Marginal, farol, esplanadas caras e as casas do dinheiro mais antigo do Porto."],
    ["Boavista", 404, 492, "b", "🎵", "Avenidas largas, a Casa da Música e torres de escritórios com vista."],
    ["Baixa", 552, 500, "l", "🏛️", "Aliados, tribunais, esquadras, hotéis e os cafés onde se fecham negócios."],
    ["Bolhão", 604, 470, "r", "🥬", "O mercado onde se sabe tudo antes de toda a gente."],
    ["Ribeira", 566, 596, "l", "🌉", "Casas coloridas, o cais, a ponte de ferro e turistas distraídos."],
    ["Gaia", 580, 700, "r", "🍷", "Caves de vinho do Porto, barcos rabelos e o teleférico sobre o rio."],
    ["Campanhã", 722, 520, "r", "🚆", "A estação onde toda a gente chega e algumas pessoas desaparecem."],
    ["Estádio do Dragoeiro", 780, 412, "t", "🐉", "A casa do FC Dragoeiro, cheia aos domingos e vazia o resto da semana."],
    ["Aeroporto", 400, -150, "b", "✈️", "O aeroporto da cidade. Malas que trocam de dono e cargas que nunca passam pela alfândega."],
    ["Maia", 640, -150, "r", "🏭", "Zona industrial, armazéns sem nome e camiões que só circulam de noite."],
    ["Paranhos", 600, 330, "r", "🏥", "Hospital, universidades e estudantes que fazem tudo por umas propinas pagas."],
    ["Rio Tinto", 905, 325, "r", "🏘️", "Bairros dormitório, cafés de esquina e muita gente que vê sem ver."],
    ["Valongo", 1060, 230, "b", "🍪", "Biscoitos, regueifas e a serra onde ninguém procura nada."],
    ["Gondomar", 1030, 470, "b", "💍", "Terra de ourives. A filigrana mais fina do país e o ouro de origem mais duvidosa."],
    ["Parque da Cidade", 188, 470, "r", "🌳", "O maior parque urbano do país. Bom para encontros discretos ao pôr do sol."],
    ["Palácio de Cristal", 470, 575, "l", "🦚", "Jardins com pavões e a melhor vista sobre o Douro. Ideal para vigiar a Ribeira."],
    ["Afurada", 196, 710, "b", "🛶", "Aldeia de pescadores do lado de Gaia, com roupa a secar e segredos ao sol."],
    ["Praia da Madalena", 150, 900, "r", "🏖️", "Praias de Gaia, bares de verão e uma estrada costeira perfeita para fugas."],
    ["Espinho", 150, 1240, "r", "🎰", "Cidade de praia com casino, onde o dinheiro muda de mãos depressa."],
  ];
  const GPOS = {
    g1: [606, 438],
    g2: [566, 632],
    g3: [92, 306],
    g4: [574, 668],
    g5: [296, 236],
    g6: [478, 546],
    g7: [1098, 482],
    g8: [206, 1300],
    g9: [440, -190],
    g10: [300, 534],
    g11: [688, 552],
  };
  const BIZ = D.filter((c) => c.kind === "brand");
  let zSel = "Baixa",
    sel = { t: "z", v: "Baixa" },
    layers = { z: true, b: true, g: true, p: false },
    zoom = 1;
  const HMAX = 12;
  function pend(c) {
    const t = biz[c.i];
    if (!t) return 0;
    return Math.min(HMAX, (Date.now() - t) / 3.6e6) * bInc(c) * (PR.on ? 0.5 : 1);
  }
  const pendAll = () => BIZ.reduce((a, c) => a + pend(c), 0);
  const incAll = () => BIZ.filter((c) => biz[c.i]).reduce((a, c) => a + bInc(c), 0);
  function bstate(c) {
    if (biz[c.i]) return "own";
    if (!cnt[c.i]) return "nocard";
    if (c.bz.req && !done[c.bz.req]) return "req";
    return euros >= c.bz.price ? "buy" : "poor";
  }
  function bAction(c) {
    const s = bstate(c),
      p = Math.floor(pend(c));
    if (s === "own") {
      const o = Math.floor(opPend(c));
      return `<div class="bact"><button class="bb col" data-col="${c.i}" ${p < 1 && o < 1 ? "disabled" : ""}>💶 ${eur(p)}${o ? ` + 💵 ${eur(o)}` : ""}</button><button class="bb" data-gerir="${c.i}">⚙️ Gerir</button></div>`;
    }
    if (s === "nocard") return `<button class="bb" disabled>🎴 Precisas da carta</button>`;
    if (s === "req") return `<button class="bb" disabled>🔒 Só depois do Golpe Final</button>`;
    return `<button class="bb buy" data-buy="${c.i}" ${s === "poor" ? "disabled" : ""}>🏪 Comprar · ${eur(c.bz.price)}</button>`;
  }
  function bRow(c) {
    return `<div class="brow s-${bstate(c)}"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>${eur(bInc(c))}/h · ${esc(c.r)}${biz[c.i] ? " · ✅ É teu" + (mgrC(c) ? " · 👔" : "") + (opOn(c) ? " · ☠️" : "") : ""}</small></div>${bAction(c)}</div>`;
  }
  function markers() {
    const svg = $("msvg"),
      w = svg.getBoundingClientRect().width || 1300,
      k = (1300 / w).toFixed(3);
    let s = "";
    if (layers.p) s += Z.map(([n, x, y]) => `<circle class="ph ${ZPOL[n] || "psi"}" cx="${x}" cy="${y}" r="74"/>`).join("");
    if (layers.b)
      s += BIZ.map((c) => {
        const st = bstate(c),
          on = sel.t === "b" && sel.v === c.i;
        return `<g class="bm s-${st} ${on ? "on" : ""}" data-b="${c.i}" transform="translate(${c.bz.x} ${c.bz.y}) scale(${k})" tabindex="0" role="button" aria-label="${esc(c.nm)}"><rect x="-15" y="-15" width="30" height="30" rx="9" style="--bc:${c.lk.col}"/><text y="6" text-anchor="middle" font-size="16">${c.lk.em}</text>${st === "own" && pend(c) >= 1 ? `<circle cx="13" cy="-13" r="6" fill="#2bb673" stroke="#fff" stroke-width="2"/>` : ""}</g>`;
      }).join("");
    if (layers.z)
      s += Z.map(([n, x, y, sd]) => {
        const on = sel.t === "z" && sel.v === n;
        let tx = 13,
          ty = 4,
          an = "start";
        if (sd === "l") {
          tx = -13;
          an = "end";
        } else if (sd === "t") {
          tx = 0;
          ty = -14;
          an = "middle";
        } else if (sd === "b") {
          tx = 0;
          ty = 24;
          an = "middle";
        }
        return `<g class="pin ${on ? "on" : ""}" data-z="${esc(n)}" transform="translate(${x} ${y}) scale(${k})" tabindex="0" role="button" aria-label="${esc(n)}"><circle class="o" r="${on ? 10 : 8}"/><circle class="c" r="3"/><text class="zl" x="${tx}" y="${ty}" text-anchor="${an}">${esc(n)}</text></g>`;
      }).join("");
    if (layers.g)
      s += GO.map((g, gk) => {
        const p = GPOS[g.id],
          lk = !unlocked(gk),
          dn = !!done[g.id],
          on = sel.t === "g" && sel.v === gk;
        return `<g class="gm ${lk ? "lock" : dn ? "done" : "open"} ${on ? "on" : ""}" data-gk="${gk}" transform="translate(${p[0]} ${p[1]}) scale(${k})" tabindex="0" role="button" aria-label="${esc(g.n)}"><circle r="14"/><text y="5" text-anchor="middle" font-size="14">${lk ? "🔒" : dn ? "✓" : "🎯"}</text></g>`;
      }).join("");
    $("mk").innerHTML = eggMk(k) + (layers.l !== false ? poiSVG(k) : "") + obMapSVG(k) + s + patrolSVG(k);
  }
  function panel() {
    let h = "";
    if (sel.t === "z") {
      const z = Z.find((x) => x[0] === sel.v),
        ch = D.filter((c) => !c.kind && c.pl === z[0]),
        bs = BIZ.filter((c) => c.pl === z[0]),
        gs = GO.map((g, k) => [g, k]).filter(([g]) => g.pl === z[0]);
      const zp = POLF[ZPOL[z[0]] || "psi"];
      h = `<div class="pk">Zona</div><h3>${z[4]} ${esc(z[0])}</h3><p class="zd">${esc(z[5])}</p><p class="zpol" style="--pc:${zp.col}">${zp.e} Policiamento: ${zp.full}</p>`;
      if (bs.length) h += `<h4>🏪 Negócios</h4>${bs.map(bRow).join("")}`;
      if (gs.length)
        h += `<h4>🎯 Golpes</h4>${gs.map(([g, k]) => `<button class="glink" data-gsel="${k}">${g.e} ${esc(g.n)} <span>${done[g.id] ? "✅" : unlocked(k) ? "Disponível" : "🔒"}</span></button>`).join("")}`;
      h += `<h4>👤 Quem anda por cá</h4>${ch.length ? `<div class="zc">${ch.map((c) => front(c)).join("")}</div>` : `<p class="zd">Ninguém desta série vive aqui.</p>`}`;
    } else if (sel.t === "b") {
      const c = D[sel.v];
      h = `<div class="pk">Negócio · ${esc(c.pl)}</div><div class="bp"><div class="bcard">${front(c)}</div><div><h3>${esc(c.nm)}</h3><p class="zd">“${esc(c.nk)}”</p><p>${esc(c.bio)}</p><ul class="bfacts"><li><span>Preço</span><b>${eur(c.bz.price)}</b></li><li><span>Rendimento</span><b>${eur(bInc(c))}/h</b></li><li><span>Acumula até</span><b>${HMAX} h</b></li><li><span>Lavagem</span><b>${eur(lavCap(c))}/h · ${lavFee(c)}%</b></li></ul>${bAction(c)}</div></div>`;
    } else {
      h = `<div class="pk">Golpe · ${esc(GO[sel.v].pl)}</div>` + gCard(sel.v);
    }
    $("mpanel").innerHTML = h;
  }
  function select(t, v) {
    sel = { t, v };
    if (t === "z") zSel = v;
    markers();
    panel();
    if (innerWidth < 860) $("mpanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function zone() {
    markers();
    panel();
    bizList();
  }
  function setZoom(z, cx, cy) {
    const box = $("mbox"),
      svg = $("msvg");
    const r0 = svg.getBoundingClientRect();
    const fx = cx != null ? (cx + 150) / 1300 : (box.scrollLeft + box.clientWidth / 2) / r0.width,
      fy = cy != null ? (cy + 1050) / 2400 : (box.scrollTop + box.clientHeight / 2) / r0.height;
    zoom = Math.max(1, Math.min(5, z));
    svg.style.width = zoom * 100 + "%";
    const r = svg.getBoundingClientRect();
    box.scrollLeft = fx * r.width - box.clientWidth / 2;
    box.scrollTop = fy * r.height - box.clientHeight / 2;
    $("zv").textContent = Math.round(zoom * 100) + "%";
    markers();
  }
  function bizList() {
    $("bizInc").textContent =
      eur(incAll()) + "/h" + (BIZ.some(opOn) ? " + " + eur(BIZ.reduce((a, c) => a + (opOn(c) ? opInc(c) : 0), 0)) + " sujos/h" : "");
    $("bizN").textContent = BIZ.filter((c) => biz[c.i]).length + "/" + BIZ.length;
    $("bizl").innerHTML = BIZ.slice()
      .sort((a, b) => a.bz.price - b.bz.price)
      .map(
        (c) =>
          `<div class="btile s-${bstate(c)}"><div class="bt"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)} · ${esc(c.r)}</small></div></div><p>${esc(c.nk)}</p><div class="bf"><span>${eur(c.bz.price)}</span><span>${eur(bInc(c))}/h</span></div>${bAction(c)}<button class="bmap" data-bsel="${c.i}">🗺️ Ver no mapa</button></div>`,
      )
      .join("");
  }
  function buy(i) {
    const c = D[i];
    if (bstate(c) !== "buy") return;
    euros -= c.bz.price;
    biz[i] = Date.now();
    save();
    hud();
    zone();
    ach();
    note(`${c.lk.em} ${c.nm} é agora teu. Rende ${eur(bInc(c))} por hora.`);
  }
  function collect(i) {
    const list = i == null ? BIZ.filter((c) => biz[c.i]) : [D[i]];
    let v = 0,
      w = 0;
    list.forEach((c) => {
      v += Math.floor(pend(c));
      biz[c.i] = Date.now();
      const o = Math.floor(opPend(c));
      if (o > 0) {
        w += o;
        BX[c.i].ot = Date.now();
      }
    });
    if (v < 1 && w < 1) {
      note("Ainda não há rendimento para recolher.");
      return;
    }
    euros += v;
    sujo += w;
    mEv("recolher", v + w);
    save();
    hud();
    zone();
    ach();
    sfx("coin");
    note(`Recolheste ${eur(v)} limpos${w ? ` e ${eur(w)} sujos` : ""} dos teus negócios.`);
    if ($("dBiz").open && bzCur > -1 && !bzMode) bizDlg(bzCur);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const z = t.closest("#mk .pin");
    if (z) {
      select("z", z.dataset.z);
      return;
    }
    const b = t.closest("#mk .bm");
    if (b) {
      select("b", +b.dataset.b);
      return;
    }
    const g = t.closest("#mk .gm");
    if (g) {
      select("g", +g.dataset.gk);
      return;
    }
    const gs = t.closest("[data-gsel]");
    if (gs) {
      select("g", +gs.dataset.gsel);
      return;
    }
    const bs = t.closest("[data-bsel]");
    if (bs) {
      const c = D[+bs.dataset.bsel];
      route.map = 1;
      MSUB = "mapa";
      go("mapa");
      setTimeout(() => {
        select("b", c.i);
        setZoom(Math.max(zoom, 2.4), c.bz.x, c.bz.y);
      }, 80);
      return;
    }
    const by = t.closest("[data-buy]");
    if (by) {
      buy(+by.dataset.buy);
      return;
    }
    const co = t.closest("[data-col]");
    if (co) {
      collect(+co.dataset.col);
      return;
    }
    const ly = t.closest("[data-ly]");
    if (ly) {
      const k = ly.dataset.ly;
      layers[k] = !layers[k];
      ly.setAttribute("aria-pressed", layers[k]);
      markers();
      return;
    }
  });
  $("mk").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const el = e.target.closest("g");
      if (el) {
        e.preventDefault();
        el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    }
  });
  $("zin").addEventListener("click", () => setZoom(zoom * 1.4));
  $("zout").addEventListener("click", () => setZoom(zoom / 1.4));
  $("colAll").addEventListener("click", () => collect());
  const mro = new ResizeObserver(() => markers());
  mro.observe($("msvg"));
  setInterval(() => {
    if (incAll()) {
      hud();
      markers();
    }
  }, 30000);

  const GO = [
    {
      id: "g1",
      n: "O Ensaio no Bolhão",
      e: "🥬",
      pl: "Bolhão",
      diff: 28,
      slots: ["p", "gear"],
      rw: 800,
      intro:
        "Antes dos bancos, a dupla precisa de rodagem. O cofre da Dona Glória guarda as poupanças de meio Bolhão e tem uma fechadura dos anos 70.",
      win: "Saíram com o cofre num carrinho de compras do Contingente. Ninguém reparou, exceto a Dona Glória, que agora quer comissão.",
      lose: "A Dona Glória apanhou-os com um molho de grelos. Fugiram, mas a Baixa inteira já sabe quem são.",
    },
    {
      id: "g2",
      n: "Carteiras na Ponte",
      e: "🌉",
      pl: "Ribeira",
      diff: 40,
      slots: ["p", "p", "car"],
      rw: 1600,
      intro: "Um cruzeiro de turistas ricos atraca na Ribeira ao fim da tarde. A Inês conhece o tabuleiro da ponte melhor do que ninguém.",
      win: "Quarenta carteiras, três relógios e uma dentadura de ouro. A fuga pela marginal correu na perfeição.",
      lose: "Um dos turistas era polícia de folga. A equipa teve de fugir a nado até Gaia.",
    },
    {
      id: "g3",
      n: "O Contentor 47",
      e: "⚓",
      pl: "Leixões",
      diff: 52,
      slots: ["p", "p", "car", "gear"],
      rw: 3200,
      intro: "Há um contentor em Leixões que não aparece em nenhum manifesto. A Sónia sabe que chave o abre.",
      win: "O contentor 47 estava cheio de relógios de luxo falsos... e de um verdadeiro, que pagou a noite toda.",
      lose: "As gruas acenderam-se todas ao mesmo tempo. Alguém avisou a Judiciária.",
    },
    {
      id: "g4",
      n: "As Caves Sandemónio",
      e: "🍷",
      pl: "Gaia",
      diff: 64,
      slots: ["p", "p", "car", "gun", "gear"],
      rw: 5500,
      intro: "A Baronesa guarda nas caves garrafas de 1863 que valem mais do que um apartamento na Foz.",
      win: "Doze garrafas centenárias subiram o rio escondidas num rabelo cheio de turistas. A Baronesa ainda não deu pela falta.",
      lose: "O Guia Hugo acordou da sesta no pior momento. Foram precisas três garrafas para o calar.",
    },
    {
      id: "g5",
      n: "NorteChopping à Meia-Noite",
      e: "🛍️",
      pl: "NorteChopping",
      diff: 76,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 9000,
      intro: "A joalharia do NorteChopping recebe a coleção de Natal. O Bruno das câmaras aceita olhar para o lado, por um preço.",
      win: "As câmaras mostraram um centro comercial vazio a noite inteira. De manhã, só restavam as montras.",
      lose: "O Bruno vendeu a gravação à Judiciária e ao Zé Tripeiro ao mesmo tempo.",
    },
    {
      id: "g7",
      n: "A Filigrana de Gondomar",
      e: "💍",
      pl: "Gondomar",
      diff: 58,
      req: "g3",
      slots: ["p", "p", "car", "gear"],
      rw: 4200,
      intro: "Uma ourivesaria de Gondomar recebeu ouro para a coleção de Natal. O dono fecha às sete e o alarme é dos anos 90.",
      win: "Saíram com dois quilos de filigrana escondidos em caixas de biscoitos de Valongo. Ninguém desconfiou.",
      lose: "O ourives dormia na loja. Acordou, gritou e meio Gondomar veio à janela.",
    },
    {
      id: "g10",
      n: "O Quadro de Serra-Alves",
      e: "🖼️",
      pl: "Parque da Cidade",
      diff: 60,
      req: "g2",
      slots: ["p", "p", "car", "gear", "gear"],
      rw: 6000,
      intro:
        "O museu do parque recebe um quadro emprestado que vale mais do que a Foz inteira. A Marta do azulejo conhece uma porta de serviço que não vem nas plantas.",
      win: "Trocaram o quadro por uma cópia pintada numa noite pelo sobrinho do Tó. Três meses depois, ainda ninguém reparou.",
      lose: "O alarme do museu é moderno. Mais moderno do que o quadro. A equipa saiu a correr pelos jardins.",
    },
    {
      id: "g9",
      n: "Carga Aérea",
      e: "✈️",
      pl: "Aeroporto",
      diff: 70,
      req: "g4",
      slots: ["p", "p", "car", "gun", "gear"],
      rw: 7500,
      intro: "Um contentor de relógios suíços passa uma noite no armazém de carga do aeroporto antes de seguir para Madrid.",
      win: "O contentor seguiu para Madrid, mas vazio. Os relógios ficaram na Maia, numa carrinha do pão.",
      lose: "A segurança do aeroporto fez uma ronda extra. A equipa fugiu pela pista, a pé.",
    },
    {
      id: "g11",
      n: "O Comboio de Campanhã",
      e: "🚆",
      pl: "Campanhã",
      diff: 78,
      req: "g9",
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 12000,
      intro:
        "Todas as sextas, um comboio de mercadorias sai de Campanhã com as receitas dos casinos do norte. O Fernando maquinista sabe em que carruagem.",
      win: "Desengataram a carruagem certa dentro de um túnel e deixaram o resto do comboio seguir para sul. Chegou bem mais leve.",
      lose: "Pela primeira vez na história, o comboio vinha adiantado. A equipa ficou a vê-lo passar.",
    },
    {
      id: "g8",
      n: "O Cofre do Casino",
      e: "🎰",
      pl: "Espinho",
      diff: 82,
      req: "g5",
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 15000,
      intro: "Noite de torneio de póquer no Casino Espinhal. O cofre das fichas fica aberto durante a troca de turno.",
      win: "Trocaram as fichas verdadeiras por fichas de chocolate. Quando deram por isso, a Dupla já estava a jantar na Madalena.",
      lose: "Um crupiê reconheceu o Tó do Fado. O plano acabou ali mesmo, entre duas roletas.",
    },
    {
      id: "g6",
      n: "O Golpe Final: Caixa Geral de Desconfiança",
      e: "🏦",
      pl: "Baixa",
      diff: 88,
      slots: ["myth", "myth", "car", "gun", "gear", "gear"],
      rw: 50000,
      intro: "O cofre central da Caixa Geral de Desconfiança, nos Aliados. Só a Dupla Venera junta tem cabeça para isto.",
      win: "Entraram pela porta da frente e saíram pela porta da frente. O cofre ficou vazio e a Inspetora Helena ganhou mais uma fotografia para a parede. A Dupla Venera é oficialmente a lenda da Invicta.",
      lose: "O alarme tocou um segundo antes do previsto. A dupla escapou pelos telhados da Baixa, mas o cofre fica para outra noite.",
    },
  ];
  /* ---------- Invicta 6.0: novos sítios e golpes ---------- */
  Z.push(
    [
      "Serra de Valongo",
      1074,
      116,
      "l",
      "🌲",
      "Serra, trilhos, minas romanas e estradas de terra onde, de noite, só anda a GNI e quem foge dela.",
    ],
    ["A1 · Carvalhos", 700, 948, "r", "🛣️", "A autoestrada para sul, com camiões, obras e patrulhas da GNI a toda a hora."],
    [
      "Santa Maria da Feira",
      760,
      1244,
      "t",
      "🏰",
      "Castelo medieval, feira de verão e estradas secundárias para quem precisa de desaparecer.",
    ],
  );
  Object.assign(GPOS, {
    g12: [586, 512],
    g13: [1046, 168],
    g14: [110, 214],
    g15: [626, 646],
    g16: [548, 560],
    g17: [430, 514],
    g18: [666, 926],
    g19: [530, 486],
    g20: [754, 382],
    g21: [726, 1206],
    g22: [574, 472],
  });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g12",
      n: "O Ouro de São Bento",
      e: "🚉",
      pl: "Baixa",
      diff: 46,
      req: "g2",
      slots: ["p", "p", "car"],
      rw: 2400,
      intro:
        "Um ourives de Gondomar apanha o comboio das sete em São Bento com uma mala de ouro presa ao pulso. Entre os azulejos do átrio e a multidão de turistas, há um minuto em que ninguém olha.",
      win: "Trocaram a mala por uma igual, cheia de regueifas de Valongo. O ourives só deu pela troca em Aveiro.",
      lose: "A mala tinha um localizador. A PSI estava à espera à saída da estação.",
    },
    {
      id: "g13",
      n: "Contrabando na Serra",
      e: "🌲",
      pl: "Serra de Valongo",
      diff: 50,
      req: "g3",
      slots: ["p", "p", "car", "gun"],
      rw: 3000,
      intro:
        "Um camião de tabaco de contrabando atravessa a serra de Valongo à meia-noite, por uma estrada de terra que não vem no GPS. A Rita dos trilhos sabe onde a estrada aperta.",
      win: "Atravessaram um tronco na estrada e o camião mudou de dono. A GNI só encontrou o tronco.",
      lose: "O Sargento Rebelo conhecia o atalho melhor do que eles. A equipa fugiu a pé pelas minas romanas.",
    },
    {
      id: "g14",
      n: "A Lancha de Leixões",
      e: "🚤",
      pl: "Leixões",
      diff: 56,
      req: "g3",
      slots: ["p", "p", "car", "gear"],
      rw: 3800,
      intro:
        "Uma lancha rápida espera ao largo de Leixões para levar uma carga de relógios para Vigo. A Sónia sabe a hora a que a patrulha da costa muda de turno.",
      win: "Chegaram primeiro à lancha, de mota de água. A carga foi para Gaia e a lancha seguiu vazia para Vigo.",
      lose: "A patrulha costeira da GNI estava escondida atrás de um cargueiro. Foi um banho de água fria.",
    },
    {
      id: "g15",
      n: "O Teleférico de Gaia",
      e: "🚡",
      pl: "Gaia",
      diff: 54,
      req: "g4",
      slots: ["p", "p", "gear"],
      rw: 3400,
      intro:
        "Ao fim do dia, as receitas das caves sobem no teleférico até ao banco lá de cima. A Catarina consegue parar a cabine a meio do rio durante quatro minutos.",
      win: "A cabine parou sobre o Douro, a mala desceu por uma corda até um rabelo e o teleférico voltou a andar como se nada fosse.",
      lose: "A corda era curta. A mala ficou pendurada sobre o rio, com meio cais a filmar.",
    },
    {
      id: "g16",
      n: "Os Diamantes da Bolsa",
      e: "💎",
      pl: "Ribeira",
      diff: 66,
      req: "g4",
      pj: 1,
      slots: ["p", "p", "p", "car", "gear"],
      rw: 7000,
      intro:
        "Jantar de gala no Salão Árabe do Palácio da Bolsa. Os convidados trazem mais diamantes do que a joalharia do NorteChopping, e a Matilde da Foz tem convite.",
      win: "Entre o peixe e a sobremesa, trocaram os colares por cópias do Bolhão. Ninguém notou até ao baile.",
      lose: "Um dos convidados era o Comissário Pinho. Reconheceu o Tó do Fado pela gravata.",
    },
    {
      id: "g17",
      n: "O Violino da Casa da Música",
      e: "🎻",
      pl: "Boavista",
      diff: 68,
      req: "g10",
      pj: 1,
      slots: ["p", "p", "car", "gear", "gear"],
      rw: 8000,
      intro:
        "Um violino com trezentos anos toca uma única noite na Casa da Música. Entre o ensaio e o concerto, fica guardado numa sala sem janelas.",
      win: "No concerto tocou uma cópia. O público aplaudiu de pé e o verdadeiro já ia a caminho de Gaia.",
      lose: "O violinista não larga o violino nem para ir à casa de banho. Literalmente.",
    },
    {
      id: "g18",
      n: "O Blindado da A1",
      e: "🚚",
      pl: "A1 · Carvalhos",
      diff: 72,
      req: "g5",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 10000,
      intro:
        "Um carro blindado com o dinheiro dos centros comerciais desce a A1 todas as segundas. O Toino Camionista sabe onde a autoestrada estreita por causa das obras.",
      win: "Um camião de regueifas atravessado, um desvio pelas obras e o blindado seguiu viagem mais leve. A GNI fechou a A1 tarde demais.",
      lose: "A GNI tinha uma operação stop dois quilómetros à frente. O azar não avisa.",
    },
    {
      id: "g19",
      n: "A Coroa dos Clérigos",
      e: "👑",
      pl: "Baixa",
      diff: 76,
      req: "g16",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 12000,
      intro:
        "Uma coroa barroca cravejada de pedras fica uma semana em exposição no alto da Torre dos Clérigos. São mais de duzentos degraus e uma única porta.",
      win: "Desceram a coroa pela fachada da torre com uma corda de alpinismo. Quando os guardas chegaram lá acima, a equipa já comia uma bifana.",
      lose: "Mais de duzentos degraus para cima, mais de duzentos para baixo, e a PSI à espera à porta.",
    },
    {
      id: "g20",
      n: "A Bilheteira do Dragoeiro",
      e: "⚽",
      pl: "Estádio do Dragoeiro",
      diff: 62,
      req: "g11",
      slots: ["p", "p", "car", "gun"],
      rw: 6000,
      intro:
        "Noite de clássico, estádio esgotado e a bilheteira cheia de dinheiro vivo. A Sandra dos bilhetes sabe a que horas o cofre sai para a carrinha.",
      win: "Saíram vestidos de mascote no meio de cinquenta mil adeptos. Ninguém pergunta nada a uma mascote.",
      lose: "O jogo foi a prolongamento e a carrinha saiu mais tarde. O corpo de intervenção da PSI já estava à porta.",
    },
    {
      id: "g21",
      n: "O Tesouro da Feira",
      e: "🏰",
      pl: "Santa Maria da Feira",
      diff: 60,
      req: "g7",
      slots: ["p", "p", "car", "gear"],
      rw: 5000,
      intro:
        "Na feira medieval, os comerciantes guardam a receita de duas semanas no castelo. O Dom Ferrabrás tem a chave da porta da torre.",
      win: "Saíram do castelo num carro de bois, vestidos de monges. A GNI ainda está a revistar os cavaleiros.",
      lose: "O hidromel era mais forte do que parecia. A equipa adormeceu na torre.",
    },
  );
  GO.push({
    id: "g22",
    n: "O Ouro do Banco Central",
    e: "🪙",
    pl: "Baixa",
    diff: 96,
    req: "g6",
    pj: 1,
    army: 1,
    slots: ["myth", "myth", "p", "p", "car", "gun", "gear"],
    rw: 120000,
    intro:
      "Depois da Caixa Geral de Desconfiança, só falta o cofre do Banco Central da Invicta, nos Aliados, com as barras de ouro da reserva. Corra bem ou mal, o exército vem a seguir.",
    win: "Levaram as barras pelo túnel do metro e deixaram no cofre um postal da Ribeira. A Invicta chegou às seis estrelas e o exército saiu à rua. Valeu a pena.",
    lose: "O cofre central fecha sozinho quando sente movimento. A equipa escapou por um triz, e o exército saiu à rua na mesma.",
  });
  GO.forEach((g) => {
    g.ag = ZPOL[g.pl] || "psi";
    if (["g6", "g8", "g9", "g10", "g11"].includes(g.id)) g.pj = 1;
  });
  (() => {
    const f = (g) => {
      const x = GO.find((y) => y.id === g);
      return x;
    };
    f("g1").intro =
      "Antes dos bancos, a equipa da Dupla Venera precisa de rodagem. O cofre da Dona Glória guarda as poupanças de meio Bolhão e tem uma fechadura dos anos 70.";
    f("g8").win = "Trocaram as fichas verdadeiras por fichas de chocolate. Quando deram por isso, a equipa já estava a jantar na Madalena.";
    f("g6").intro =
      "O cofre central da Caixa Geral de Desconfiança, nos Aliados. Só a Dupla Venera junta tem cabeça para isto: o Rui e a Wadilla têm de estar os dois na equipa.";
  })();
  /* ---------- Invicta 7.0: mapa e golpes novos ---------- */
  Z.push(
    [
      "Póvoa de Varzim",
      214,
      -932,
      "r",
      "⚓",
      "Praia, casino, lota e pescadores com siglas nos barcos. A PSI guarda a cidade e a GNI guarda o mar.",
    ],
    ["Vila do Conde", 228, -684, "r", "⛵", "Rendas de bilros, estaleiros e uma nau à moda antiga na foz do rio Ave."],
    ["Baltar", 1104, 326, "l", "🏁", "Kartódromo, armazéns e estradas nacionais. Terreno da GNI."],
  );
  ZPOL["Baltar"] = "gni";
  Object.assign(GPOS, { g23: [286, -918], g24: [206, -652], g25: [352, 302], g26: [238, 318], g27: [398, 252], g28: [1082, 362] });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g26",
      n: "Os Trampolins de Matosinhos",
      e: "🤸",
      pl: "Matosinhos",
      diff: 34,
      req: "g1",
      slots: ["p", "p", "car"],
      rw: 1200,
      intro:
        "Sábado de festas de anos no Saltyard: trinta crianças, quarenta pais e uma caixa registadora a abarrotar. O Tiago Salta deixa a porta das traseiras aberta.",
      win: "Saíram pela piscina de espuma com o cofre às costas. Os pais acharam que era uma atividade nova.",
      lose: "Um miúdo de sete anos viu tudo e contou à Chefe Rosário. Com pormenores.",
    },
    {
      id: "g27",
      n: "Strike no Bowling",
      e: "🎳",
      pl: "NorteChopping",
      diff: 42,
      req: "g26",
      slots: ["p", "p", "gun"],
      rw: 1800,
      intro: "Sexta à noite, apostas na pista 7 do Strike! Bowling. O dinheiro das apostas fica numa lata de bolas debaixo do balcão.",
      win: "A Patrícia fez um strike perfeito, toda a gente aplaudiu e ninguém viu a lata a sair.",
      lose: "O segurança Armando reconheceu a Patrícia. Ela nunca falha um strike, mas falhou a saída.",
    },
    {
      id: "g25",
      n: "A Estreia no Cinema",
      e: "🎬",
      pl: "NorteChopping",
      diff: 52,
      req: "g5",
      slots: ["p", "p", "car", "gear"],
      rw: 3800,
      intro:
        "O Brock Valiant estreia o filme novo nos Cinemas VÓS. Passadeira vermelha, joias emprestadas e uma bobine única do filme na cabine do projecionista.",
      win: "O Alfredo trocou a bobine por um filme de férias da família dele. O público aplaudiu na mesma.",
      lose: "Os fotógrafos apanharam a equipa em todas as fotografias da estreia.",
    },
    {
      id: "g24",
      n: "A Nau de Vila do Conde",
      e: "⛵",
      pl: "Vila do Conde",
      diff: 58,
      req: "g14",
      slots: ["p", "p", "car", "gear"],
      rw: 4800,
      intro:
        "A réplica da nau quinhentista em Vila do Conde recebe uma exposição de instrumentos de navegação antigos. O Capitão Fernão sabe onde está o astrolábio.",
      win: "Saíram pelo rio Ave à vela, como há quinhentos anos. A lancha da GNI procurou um barco a motor.",
      lose: "A maré estava vazia e o barco ficou encalhado no lodo à frente de toda a gente.",
    },
    {
      id: "g28",
      n: "O Kartódromo de Baltar",
      e: "🏁",
      pl: "Baltar",
      diff: 64,
      req: "g13",
      slots: ["p", "p", "car", "gear"],
      rw: 6200,
      intro:
        "Vinte e quatro horas de corrida de resistência em Baltar, com as apostas guardadas na torre de controlo. A Diana conhece a pista de olhos fechados.",
      win: "Ganharam a corrida e as apostas ao mesmo tempo. A GNI ainda está a contar as voltas.",
      lose: "O Tenente Leite montou uma operação stop à saída do parque. Esperou que acabasse a corrida.",
    },
    {
      id: "g23",
      n: "A Noite do Casino Poveiro",
      e: "🎰",
      pl: "Póvoa de Varzim",
      diff: 80,
      req: "g8",
      pj: 1,
      slots: ["p", "p", "p", "car", "gun", "gear"],
      rw: 15000,
      intro:
        "A sala privada do Casino Poveiro joga uma noite inteira com fichas de mil euros. A Vanessa conhece a Madame Roleta e a Madame Roleta conhece o cofre.",
      win: "Saíram pelo areal com as fichas num balde de praia e um barco à espera. A Madame Roleta piscou o olho.",
      lose: "A Madame Roleta não piscou o olho. Carregou no botão.",
    },
  );
  GO.forEach((g) => {
    if (!g.ag) g.ag = ZPOL[g.pl] || "psi";
  });
  GO.find((g) => g.id === "g24").ag = "gni";
  /* ---------- Invicta 8.0: golpes novos ---------- */
  ZPOL["Paranhos"] = ZPOL["Paranhos"] || "psi";
  Object.assign(GPOS, { g29: [528, 430], g30: [612, 304] });
  GO.splice(
    GO.findIndex((g) => g.id === "g6"),
    0,
    {
      id: "g30",
      n: "As Propinas da Reitoria",
      e: "🎓",
      pl: "Paranhos",
      diff: 38,
      req: "g2",
      slots: ["p", "p", "gear"],
      rw: 1500,
      ag: "psi",
      intro:
        "Último dia do prazo das propinas: a tesouraria da universidade em Paranhos fecha o mês com o cofre cheio. A Mariana Caloira sabe qual é a porta de serviço que nunca fecha.",
      win: "Saíram de capa e batina no meio de uma serenata da tuna. Ninguém reparou em mais quatro estudantes a cantar.",
      lose: "O Sr. Abílio fez a ronda mais cedo nessa noite. Trinta anos de Paranhos e nunca se enganou numa cara.",
    },
    {
      id: "g29",
      n: "A Noite da Plano C",
      e: "🪩",
      pl: "Baixa",
      diff: 50,
      req: "g27",
      slots: ["p", "p", "p", "gear"],
      rw: 3200,
      ag: "psi",
      intro:
        "Sábado, quatro da manhã, a Plano C está a rebentar pelas costuras. O Sr. Neon guarda a receita da semana num cofre por trás da cabine do DJ.",
      win: "O DJ Vinil pôs o volume no máximo e ninguém ouviu o cofre a abrir. Saíram pela roulotte das bifanas da Dona Fátima.",
      lose: "O Marco Porteiro fechou a porta e chamou a PSI. Ninguém sai antes das seis.",
    },
  );
  /* ---------- Invicta 10.0: zonas novas ---------- */
  Z.push(
    ["Senhora da Hora", 292, 318, "l", "🏘️", "Bairros, metro e o caminho para o NorteChopping."],
    ["Ermesinde", 870, 145, "r", "🚉", "A estação de comboios e a porta para a serra."],
    ["Avintes", 830, 770, "r", "🍞", "Broa de Avintes, quintas e o Parque Biológico ali ao lado."],
    ["Leça do Balio", 520, 170, "r", "⛪", "O mosteiro antigo e as quintas a caminho da Maia."],
  );
  Object.assign(ZPOL, { Ermesinde: "psi", "Senhora da Hora": "psi", Avintes: "gni", "Leça do Balio": "gni" });
  /* Invicta 11: golpes mais difíceis, com equipas maiores */
  const GOADD = {};
  GO.forEach((g) => {
    if (g.id === "g1") return;
    const ppl = g.slots.filter((x) => x === "p" || x === "myth").length,
      want = g.diff >= 85 ? 6 : g.diff >= 75 ? 5 : g.diff >= 62 ? 4 : g.diff >= 48 ? 3 : 2,
      add = Math.max(0, want - ppl);
    g.diff += g.diff >= 60 ? 6 : 4;
    if (!add) return;
    let at = 0;
    g.slots.forEach((x, k) => {
      if (x === "p" || x === "myth") at = k + 1;
    });
    g.slots.splice(at, 0, ...Array(add).fill("p"));
    GOADD[g.id] = [at, add];
  });
  if (!ST.v11) {
    Object.entries(GOADD).forEach(([id, [at, add]]) => {
      const pl = PLN[id];
      if (!pl) return;
      if (pl.c) pl.c.splice(at, 0, ...Array(add).fill(null));
      if (pl.r) pl.r.splice(at, 0, ...Array(add).fill(null));
    });
    ST.v11 = 1;
  }
  const SLN = { p: "Membro", myth: "Mítica", car: "Veículo", gun: "Arma", gear: "Equipamento" };
  const SELL = { Comum: 60, Rara: 180, Épica: 450, Lendária: 1200, Mítica: 10000, Secreta: 0 };
  const GOLD = 2500,
    HIDE = 400;
  const score = (c) => (est(c).reduce((a, b) => a + b, 0) / 4) * 10;
  function elig(c, sl) {
    if (!cnt[c.i]) return false;
    if (sl === "p") return !c.kind && c.f !== "L" && (c.f !== "S" || !!c.lk.anti);
    if (sl === "myth") return c.r === "Mítica" && !c.kind;
    if (sl === "car") return c.kind === "car" && !c.lk.law;
    return c.kind === sl;
  }
  function team(g) {
    const used = new Set(),
      out = g.slots.map((sl) => ({ sl, c: null })),
      isP = (x) => x.sl === "p" || x.sl === "myth",
      best = (l) => l.sort((a, b) => score(b) - score(a))[0];
    out.forEach((x) => {
      if (!isP(x)) return;
      const o = best(D.filter((c) => elig(c, x.sl) && !used.has(c.i)));
      if (o) {
        used.add(o.i);
        x.c = o;
      }
    });
    out.forEach((x) => {
      if (isP(x)) return;
      const eq = out
        .filter((y) => y.c && isP(y))
        .map((y) => (EQ[y.c.i] || {})[x.sl])
        .filter((i) => i != null && D[i] && elig(D[i], x.sl) && !used.has(i))
        .map((i) => D[i]);
      const o = best(eq) || best(D.filter((c) => elig(c, x.sl) && !used.has(c.i)));
      if (o) {
        used.add(o.i);
        x.c = o;
      }
    });
    return out;
  }
  function chance(g, t) {
    if (t.some((x) => !x.c)) return 0;
    const sc = t.reduce((a, x) => a + score(x.c), 0) / t.length;
    return Math.round(
      Math.max(
        5,
        Math.min(
          95,
          55 +
            (sc - g.diff) * 2.2 -
            wanted * 6 -
            polPen(g) +
            bossB(t) +
            bondB(t) +
            localB(g, t) -
            pqPen(g) +
            wxB(g) +
            baseB(g, t) +
            luxB(t) +
            dogB() +
            x12B(g, t),
        ),
      ),
    );
  }
  const MAINQ = ["g1", "g2", "g3", "g4", "g5", "g6"];
  const unlocked = (k) => {
    const g = GO[k];
    if (g.req) return !!done[g.req];
    const q = MAINQ.indexOf(g.id);
    return q <= 0 || !!done[MAINQ[q - 1]];
  };
  const eur = (v) => v.toLocaleString("pt-PT") + " €";
  const stars = (n) => {
    const k = Math.min(5, n);
    return "★".repeat(k) + "☆".repeat(5 - k) + (n >= 6 ? " 🪖" : "");
  };
  function golpes() {
    $("gl").innerHTML = prBanner() + hxBanner() + insLine() + GO.map((g, k) => gCard(k)).join("");
  }
  function gCard(k) {
    {
      const g = GO[k];
      const lk = !unlocked(k),
        t = planTeam(g) || team(g),
        ch = chance(g, t),
        ok = !lk && t.every((x) => x.c),
        dn = !!done[g.id];
      return `<article class="gp ${lk ? "lock" : ""} ${dn ? "done" : ""}"><div class="gh"><span class="ge">${g.e}</span><div><h3>${esc(g.n)}</h3><div class="gmeta">${wxTag(g)}<span>📍 ${esc(g.pl)}</span><span class="pfc2" style="--pc:${POLF[g.ag].col}">${POLF[g.ag].e} ${POLF[g.ag].n}</span>${g.pj ? `<span class="pfc2" style="--pc:${POLF.pji.col}">🕵️ PJI</span>` : ""}${g.army ? `<span class="pfc2" style="--pc:${POLF.army.col}">🪖 Exército</span>` : ""}<span>Dificuldade ${g.diff}</span><span>💵 ${eur(dn ? Math.round(g.rw * 0.4) : g.rw)}</span>${evBonus(g) ? `<span class="ok">✨ +${evBonus(g)}% bónus</span>` : ""}${dn ? `<span class="ok">✅ Concluído</span>` : ""}${planTeam(g) ? `<span class="ok">📋 Plano pronto</span>` : ""}</div></div></div>
    <p>${lk ? "🔒 Completa o golpe anterior para desbloquear." : esc(g.intro)}</p>
    <div class="slots">${t.map((x) => (x.c ? `<div class="slot2" title="${esc(x.c.nm)}"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b></div>` : `<div class="slot2 miss">Falta: ${SLN[x.sl]}</div>`)).join("")}</div>
    <div class="prob"><i><b style="width:${lk ? 0 : ch}%"></b></i><span>${lk ? "🔒 Bloqueado" : ok ? ch + "% de sucesso" : "Equipa incompleta"}</span></div>
    <div class="gbtn">${lk ? "" : `<button class="bb plb" data-plan="${g.id}">📋 Planear</button>`}<button class="go ${ok && hxLeft(dn) > 0 ? "hxw" : ""}" data-g="${k}" ${ok ? "" : "disabled"}>${ok && hxLeft(dn) > 0 ? `🚨 Daqui a ${hxShort(dn)}` : dn ? `🔁 Repetir · restam ${Math.max(0, HXR - hxRep().length)}` : "🎯 Executar golpe"}</button></div></article>`;
    }
  }
  function run(k) {
    const g = GO[k],
      t = team(g),
      ch = chance(g, t);
    if (!ch) return;
    const win = Math.random() * 100 < ch,
      first = !done[g.id];
    let txt, head, delta;
    useAdd(t, win);
    if (win) {
      mEv("golpe", 1);
      mEv("zona", 1, g.pl);
    }
    if (win) {
      const r = first ? g.rw : Math.round(g.rw * 0.4);
      sujo += r;
      done[g.id] = true;
      wanted = wUp(wanted + 1);
      head = "✅ Golpe bem-sucedido!";
      txt = g.win;
      delta = `+${eur(r)}`;
    } else {
      const fine = Math.round(euros * 0.1);
      euros -= fine;
      wanted = wUp(wanted + 2);
      head = "🚨 Correu mal!";
      txt = g.lose;
      delta = fine ? `Fiança: −${eur(fine)}` : "Escaparam sem perder nada";
    }
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    golpes();
    ach();
    zone();
    $("rT").textContent = head;
    $("rG").textContent = g.e + " " + g.n;
    $("rX").textContent = txt;
    $("rD").textContent = delta + " · Procurado: " + stars(wanted);
    $("rTeam").innerHTML = t.map((x) => `<div class="slot2"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b></div>`).join("");
    $("dGolpe").showModal();
  }
  function sell() {
    let v = 0,
      n = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) {
        v += (k - 1) * SELL[c.r];
        n += k - 1;
        cnt[c.i] = 1;
      }
    });
    euros += v;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    note(n ? `Vendeste ${n} repetida${n > 1 ? "s" : ""} por ${eur(v)}.` : "Não tens cartas repetidas para vender.");
  }
  function hide() {
    if (!wanted) {
      note("Ninguém anda atrás de vocês. Por agora.");
      return;
    }
    if (!canPay(HIDE)) {
      note(`Precisas de ${eur(HIDE)} para ficares na sombra.`);
      return;
    }
    pay(HIDE);
    wanted--;
    WT = Date.now();
    save();
    hud();
    golpes();
    note("Uns dias escondidos na Foz baixaram uma estrela.");
  }
  function note(m) {
    toast(m);
  }
  function hud() {
    const own = D.filter((c) => cnt[c.i]).length;
    $("hN").textContent = own;
    $("hT").textContent = N;
    $("hE").textContent = eur(euros);
    $("hW").textContent = stars(wanted);
    $("hS").textContent = eur(Math.floor(sujo));
    $("tS").textContent = "💵 " + eur(Math.floor(sujo));
    document.body.classList.toggle("army", wanted >= 6);
    pbUI();
    $("hideBtn").disabled = !wanted;
    $("hInc").textContent = eur(incAll()) + "/h";
    const pp = Math.floor(pendAll()),
      po = Math.floor(opAll());
    $("hPend").textContent = eur(pp + po);
    $("hCol").disabled = pp + po < 1;
    $("tE").textContent = eur(euros);
    $("tW").textContent = stars(wanted);
    if (document.body.dataset.v === "inicio") dash();
    if (document.body.dataset.v === "loja") shop();
    if (document.body.dataset.v === "negocios") negRefresh();
    if ($("dView").open && cur > -1) $("upg").innerHTML = upgUI(D[cur]);
  }
  function ach() {
    const has = (k) => D.filter((c) => c.kind === k).every((c) => cnt[c.i]);
    const A = [
      ["🎴", "Primeiro pacote", "Abre o teu primeiro pacote.", packs > 0],
      ["💸", "Primeiro golpe", "Conclui um golpe com sucesso.", Object.keys(done).length > 0],
      ["🚗", "Garagem cheia", "Junta todos os veículos.", has("car")],
      ["🎯", "Arsenal completo", "Junta todas as armas.", has("gun")],
      ["🧰", "Caixa de ferramentas", "Junta todo o equipamento.", has("gear")],
      ["✨", "Mítico", "Tira uma carta Mítica.", D.some((c) => c.r === "Mítica" && cnt[c.i])],
      ["💰", "A Dupla Venera", "Junta o Rui e a Wadilla.", D.filter((c) => c.r === "Mítica").every((c) => cnt[c.i])],
      ["⭐", "Mais procurado", "Chega às cinco estrelas.", maxW >= 5],
      ["🤑", "Milionário", "Junta 100 000 € de uma vez.", euros >= 100000],
      ["🏦", "Lendas da Invicta", "Conclui o Golpe Final.", !!done.g6],
      ["🏪", "Primeiro negócio", "Compra o teu primeiro negócio.", Object.keys(biz).length > 0],
      ["🏙️", "Magnata", "Tem 10 negócios ao mesmo tempo.", Object.keys(biz).length >= 10],
      ["👑", "Dono da Invicta", "Compra todos os negócios.", BIZ.every((c) => biz[c.i])],
      ["🗺️", "Grande Porto", "Conclui todos os golpes.", GO.every((g) => done[g.id])],
      ["🎆", "Festa na cidade", "Junta todos os eventos.", has("event")],
      ["🔓", "Mão de seda", "Abre um cofre na perfeição.", (ST.perfect || 0) > 0],
      ["👑", "Lenda da Invicta", "Chega ao nível máximo de reputação.", rank() >= 5],
      ["🔍", "Caçador de segredos", "Descobre o teu primeiro segredo.", D.some((c) => c.kind === "sec" && cnt[c.i])],
      ["🕵️", "Detetive da Invicta", "Descobre os doze segredos.", D.filter((c) => c.kind === "sec").every((c) => cnt[c.i])],
      ["⚡", "Produtivo", "Ganha 10 pacotes na Rotina.", (PB.tot || 0) >= 10],
      ["📖", "Rato de biblioteca", "Regista 10 sessões de leitura.", ((PB.cnt || {}).ler || 0) >= 10],
      ["🔥", "Semana produtiva", "Sê produtivo sete dias seguidos.", ((PB.st && PB.st.s) || 0) >= 7],
      [
        "🎒",
        "Bem armado",
        "Dá arma, veículo e equipamento à mesma personagem.",
        Object.values(EQ).some((e) => e && e.gun != null && e.car != null && e.gear != null),
      ],
      ["🧺", "Lavandaria", "Lava 50 000 € de dinheiro sujo.", (ST.lav || 0) >= 50000],
      [
        "👔",
        "Patrão",
        "Tem três negócios com gerente.",
        Object.keys(BX).filter((k) => biz[k] && BX[k].m != null && cnt[BX[k].m]).length >= 3,
      ],
      ["☠️", "Império da cave", "Tem duas operações ilegais a funcionar.", BIZ.filter((c) => opOn(c)).length >= 2],
      ["🪖", "Estado de sítio", "Chega às seis estrelas.", maxW >= 6],
      ["🎬", "Invictawood", "Junta todas as estrelas de cinema.", D.filter((c) => c.f === "H").every((c) => cnt[c.i])],
      ["🦸", "Liga da Invicta", "Junta todos os heróis.", D.filter((c) => c.f === "S").every((c) => cnt[c.i])],
      ["🥤", "Lancheira cheia", "Junta todos os comes e bebes.", has("food")],
      ["🏆", "Colecionador de troféus", "Ganha cinco troféus em golpes.", D.filter((c) => c.kind === "trof" && cnt[c.i]).length >= 5],
      ["📋", "Mestre do plano", "Executa cinco golpes com plano.", (ST.plans || 0) >= 5],
      ["🏋️", "Rato de ginásio", "Completa dez treinos.", (ST.gym || 0) >= 10],
      ["🤝", "Laços fortes", "Faz um golpe com três laços ativos.", !!ST.bond3],
      [
        "👮",
        "Conhece o inimigo",
        "Junta todas as cartas da polícia.",
        D.filter((c) => !c.kind && (c.lk.pol || POLX[c.nm])).every((c) => cnt[c.i]),
      ],
      [
        "👨‍👩‍👧",
        "Família Venera",
        "Junta o Rui, o Bruno e a Carina.",
        ["Rui Venera", "Bruno Venera", "Carina Venera"].every((n) => {
          const c = D.find((x) => x.nm === n);
          return c && cnt[c.i];
        }),
      ],
      ["✨", "Brilho da Invicta", "Junta cinco cartas brilhantes.", Object.keys(SH).filter((i) => cnt[i]).length >= 5],
      ["🎯", "Mão firme", "Acerta três vezes na roleta da entrada.", (ST.rlt || 0) >= 3],
      ["🪩", "Rei da noite", "Junta todas as cartas da Noite da Invicta.", D.filter((c) => c.f === "N").every((c) => cnt[c.i])],
      ["🎓", "Doutor em golpes", "Junta todos os Académicos.", D.filter((c) => c.f === "U").every((c) => cnt[c.i])],
      [
        "👭",
        "Irmãs Amorim",
        "Junta a Wadilla e a Wallida.",
        ["Wadilla Amorim", "Wallida Amorim"].every((n) => {
          const c = D.find((x) => x.nm === n);
          return c && cnt[c.i];
        }),
      ],
      ["🛡️", "Ninguém toca no que é nosso", "Defende cinco ataques dos Corvos.", RV.w >= 5],
      ["🏴", "Bandeira negra", "Faz um contra-ataque bem-sucedido aos Corvos.", RV.cd >= 1],
      ["🐦‍⬛", "Rede de informadores", "Junta as seis cartas dos Corvos.", D.filter((c) => c.f === "R").every((c) => cnt[c.i])],
      ["🚔", "Do lado da lei", "Fecha o primeiro caso no Modo Lei.", (LE.ok || 0) >= 1],
      ["🎖️", "Sargento", "Chega a Sargento no Modo Lei.", leiRank() >= 3],
      ["🗓️", "Semana cumprida", "Abre o baú da semana.", (ST.chest || 0) >= 1],
      ["🎨", "Com estilo", "Desbloqueia um tema novo para a app.", COS.th.slice(1).some((x) => cosOk("th", x[0]))],
      [
        "💎",
        "Vida de luxo",
        "Equipa um relógio de luxo numa personagem.",
        Object.values(EQ).some((e) => e && e.lux != null && cnt[e.lux] && D[e.lux].lk.fx === "tempo"),
      ],
      ["🏠", "Base de operações", "Põe todas as salas da base no nível 1.", Object.keys(BROOM).every((k) => ((BS.lv || {})[k] || 0) >= 1)],
      ["🏗️", "Quartel-general", "Põe uma sala da base no nível 3.", Object.values(BS.lv || {}).some((v) => v >= 3)],
      ["🕳️", "Cave à prova de rusga", "Põe duas melhorias na mesma cave.", BIZ.some((c) => cvList(c).length >= 2)],
      ...obAch(),
      ["📚", "Álbum completo", "Junta todas as cartas (as de Natal não contam).", D.every((c) => cnt[c.i] || c.ed)],
      ["🌈", "Holográfica", "Ganha a primeira carta da Velha Guarda.", D.some((c) => c.f === "VG" && cnt[c.i])],
      ["👑", "A Velha Guarda", "Junta os seis mestres da Velha Guarda.", D.filter((c) => c.f === "VG").every((c) => cnt[c.i])],
      ["🎄", "Feliz Natal", "Abre o primeiro Pacote de Natal.", (XM.op || 0) >= 1],
      ["🎅", "Natal completo", "Junta todas as cartas de Natal.", D.filter((c) => c.ed === "natal").every((c) => cnt[c.i])],
    ];
    $("ach").innerHTML = A.map(
      (a) =>
        `<div class="ac ${a[3] ? "on" : ""}"><em>${a[3] ? a[0] : "🔒"}</em><strong>${esc(a[1])}</strong><span>${esc(a[2])}</span></div>`,
    ).join("");
    ACHN = A.filter((a) => a[3]).length;
    $("achN").textContent = ACHN + "/" + A.length;
    estUI();
    if (leiOn() && !ST.lei) {
      ST.lei = 1;
      save();
      setTimeout(() => toast("🚔 Modo Lei desbloqueado! Vai ao separador 🚓 Polícia.", "ok"), 1500);
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".go");
    if (b && !b.disabled) startHeist(+b.dataset.g);
  });
  $("sellBtn").addEventListener("click", sell);
  $("hideBtn").addEventListener("click", hide);
  $("goldBtn").addEventListener("click", useGold);

  /* ---------- som ---------- */
  let AC = null,
    acOld = false,
    sndOn = true;
  try {
    sndOn = localStorage.getItem("invictaSom") !== "0";
  } catch (e) {}
  function ac() {
    if (AC && (acOld || AC.state === "closed")) {
      try {
        if (AC.state !== "closed") AC.close();
      } catch (e) {}
      AC = null;
    }
    acOld = false;
    if (!AC) {
      try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        AC = null;
      }
    }
    if (AC && AC.state !== "running") AC.resume().catch(() => {});
    return AC;
  }
  /* no iPhone, o som fica preso quando a app vai para segundo plano: no toque seguinte, o som volta a ligar */
  function acUnlock() {
    if (!sndOn) return;
    const a = ac();
    if (!a) return;
    try {
      const b = a.createBuffer(1, 1, 22050),
        src = a.createBufferSource();
      src.buffer = b;
      src.connect(a.destination);
      src.start(0);
    } catch (e) {}
  }
  ["touchend", "click", "keydown"].forEach((k) =>
    document.addEventListener(
      k,
      () => {
        if (sndOn && (!AC || acOld || AC.state !== "running")) acUnlock();
      },
      { capture: true, passive: true },
    ),
  );
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && AC) acOld = true;
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && AC) acOld = true;
  });
  function tone(f, d, type, v, w) {
    const a = sndOn && ac();
    if (!a) return;
    const t0 = a.currentTime + (w || 0),
      o = a.createOscillator(),
      g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(v || 0.07, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + d + 0.03);
  }
  function noise(d, v) {
    const a = sndOn && ac();
    if (!a) return;
    const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
    const s = a.createBufferSource(),
      g = a.createGain(),
      fl = a.createBiquadFilter();
    fl.type = "highpass";
    fl.frequency.value = 1800;
    s.buffer = b;
    g.gain.value = v || 0.12;
    s.connect(fl).connect(g).connect(a.destination);
    s.start();
  }
  const SFX = {
    flip: () => tone(740, 0.07, "triangle", 0.05),
    tear: () => noise(0.28, 0.14),
    Rara: () => [587, 880].forEach((f, k) => tone(f, 0.2, "triangle", 0.06, k * 0.07)),
    Épica: () => [523, 659, 784, 1046].forEach((f, k) => tone(f, 0.25, "triangle", 0.07, k * 0.07)),
    Lendária: () => [392, 523, 659, 784, 1046, 1318].forEach((f, k) => tone(f, 0.35, "triangle", 0.07, k * 0.07)),
    Mítica: () => {
      [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, k) => tone(f, 0.5, "triangle", 0.07, k * 0.08));
      tone(130, 1.2, "sine", 0.12);
    },
    coin: () => {
      tone(988, 0.08, "square", 0.035);
      tone(1318, 0.22, "square", 0.035, 0.08);
    },
    click: () => tone(1200, 0.04, "square", 0.03),
    lock: () => {
      tone(220, 0.06, "square", 0.06);
      tone(440, 0.12, "triangle", 0.06, 0.05);
    },
    bad: () => {
      tone(180, 0.25, "sawtooth", 0.06);
    },
    alarm: () => {
      for (let k = 0; k < 4; k++) {
        tone(880, 0.18, "square", 0.04, k * 0.36);
        tone(660, 0.18, "square", 0.04, k * 0.36 + 0.18);
      }
    },
    win: () => [523, 659, 784, 1046, 784, 1046].forEach((f, k) => tone(f, 0.28, "triangle", 0.07, k * 0.12)),
    lose: () => [392, 330, 262, 196].forEach((f, k) => tone(f, 0.35, "sawtooth", 0.05, k * 0.18)),
  };
  function sfx(k) {
    try {
      SFX[k] && SFX[k]();
    } catch (e) {}
  }
  function sndBtn() {
    const b = $("sndBtn");
    if (b) {
      b.textContent = sndOn ? "🔊" : "🔇";
      b.setAttribute("aria-label", sndOn ? "Som ligado" : "Som desligado");
      b.setAttribute("aria-pressed", sndOn);
    }
  }
  /* ---------- inclinação 3D e brilho ---------- */
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tiltSet(el, px, py, on) {
    el.style.setProperty("--ry", ((px - 0.5) * 26).toFixed(1) + "deg");
    el.style.setProperty("--rx", ((0.5 - py) * 22).toFixed(1) + "deg");
    el.style.setProperty("--mx", (px * 100).toFixed(0) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(0) + "%");
    el.style.setProperty("--go", on ? "1" : "0");
  }
  function tiltReset(el) {
    ["--rx", "--ry"].forEach((p) => el.style.setProperty(p, "0deg"));
    el.style.setProperty("--go", "0");
  }
  if (!RM) {
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const c = e.target.closest("#album .card,#fan .card,.zc .card,.bcard .card");
      document.querySelectorAll(".card.tilt").forEach((x) => {
        if (x !== c) {
          x.classList.remove("tilt");
          tiltReset(x);
        }
      });
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.classList.add("tilt");
      tiltSet(c, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, true);
    });
    const fl = document.querySelector("#dView .flip");
    fl.addEventListener("pointermove", (e) => {
      const r = fl.getBoundingClientRect();
      tiltSet(
        $("fi"),
        Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
        Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
        true,
      );
    });
    fl.addEventListener("pointerleave", () => tiltReset($("fi")));
    fl.addEventListener("pointerup", (e) => {
      if (e.pointerType !== "mouse") setTimeout(() => tiltReset($("fi")), 600);
    });
  }
  /* ---------- abertura de pacotes ---------- */
  const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#141a3a" stroke="#ffd38a" stroke-width="3"/><path d="M12 44C16 24 48 24 52 44" fill="none" stroke="#ffd38a" stroke-width="3.2"/><path d="M10 44h44M18 44v-8M24 44v-12M32 44v-14M40 44v-12M46 44v-8" stroke="#ffd38a" stroke-width="2"/><path d="M32 10l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z" fill="#ff5d7a"/><path d="M12 50q20 6 40 0" stroke="#2f8fb0" stroke-width="3" fill="none"/></svg>`;
  const cardBack = () =>
    `<div class="cback${CS.bk ? " bk-" + CS.bk : ""}"><div class="cbi">${LOGO}<b>INVICTA</b><small>Cartas Colecionáveis</small></div></div>`;
  let PK = null;
  function packStage(got, gold) {
    PK = { got, gold, rev: [false, false, false] };
    $("pT").textContent = gold ? "🏆 Pacote Dourado" : "🎴 Pacote Invicta";
    $("pack").innerHTML =
      `<button class="foil ${gold ? "gold" : ""}" id="foil" aria-label="Abrir pacote"><span class="ftop"></span><span class="fbody">${LOGO}<b>INVICTA</b><small>3 cartas · Série 1</small><em>Toca para rasgar</em></span></button>`;
    $("again").hidden = true;
    $("revAll").hidden = true;
    $("packClose").hidden = true;
    $("foil").addEventListener("click", tear, { once: true });
  }
  function tear() {
    sfx("tear");
    $("foil").classList.add("torn");
    setTimeout(
      () => {
        $("pack").innerHTML = PK.got
          .map(
            (c, k) =>
              `<div class="slot"><div class="f3" data-k="${k}" role="button" tabindex="0" aria-label="Revelar carta ${k + 1}"><div class="f3i"><div class="f3b">${cardBack()}</div><div class="f3f">${front(c)}</div></div></div><span class="new" id="nw${k}"></span></div>`,
          )
          .join("");
        $("revAll").hidden = false;
      },
      RM ? 0 : 420,
    );
  }
  function reveal(k) {
    if (!PK || PK.rev[k]) return;
    PK.rev[k] = true;
    const c = PK.got[k],
      b = document.querySelector(`.f3[data-k="${k}"]`);
    b.classList.add("on", "fx-" + c.r);
    b.closest(".slot").classList.add("fx-" + c.r);
    $("nw" + k).textContent = (PK.shy && PK.shy[k] ? "✨ Brilhante! " : "") + (PK.isNew[k] ? "🆕 Nova!" : "Repetida");
    if (PK.shy && PK.shy[k]) {
      b.closest(".slot").classList.add("shy");
      confetti(false);
    }
    sfx(c.r === "Comum" ? "flip" : c.r);
    if (c.r === "Lendária" || c.r === "Mítica") confetti(c.r === "Mítica");
    if (c.r === "Mítica") {
      $("pT").textContent = "✨ Saiu uma Mítica! ✨";
      flash();
    }
    if (PK.rev.every(Boolean)) {
      $("revAll").hidden = true;
      $("again").hidden = PK.xm ? !xmCan() : PB.n < 1;
      $("again").textContent = PK.xm ? (XM.free > 0 ? `🎁 Abrir outro de Natal (${XM.free})` : `🎄 Abrir outro · ${eur(XMP)}`) : "🎴 Abrir outro (" + PB.n + ")";
      $("packClose").hidden = false;
    }
  }
  function confetti(big) {
    if (RM) return;
    const box = $("dPack"),
      cols = big ? ["#ff3cac", "#784ba0", "#2b86c5", "#00e0a0", "#ffd200"] : ["#ffd200", "#ffe38a", "#b98a1c", "#fff"];
    for (let k = 0; k < (big ? 90 : 50); k++) {
      const d = document.createElement("i");
      d.className = "cf";
      d.style.cssText = `left:${50 + (Math.random() - 0.5) * 20}%;top:45%;background:${cols[k % cols.length]};--dx:${((Math.random() - 0.5) * 120).toFixed(0)}vw;--dy:${(-30 - Math.random() * 60).toFixed(0)}vh;--r:${(Math.random() * 720).toFixed(0)}deg;animation-delay:${(Math.random() * 0.15).toFixed(2)}s`;
      box.appendChild(d);
      setTimeout(() => d.remove(), 2200);
    }
  }
  function flash() {
    if (RM) return;
    const d = document.createElement("div");
    d.className = "flash";
    $("dPack").appendChild(d);
    setTimeout(() => d.remove(), 900);
  }
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest(".f3:not(.on)");
      if (b) {
        e.stopPropagation();
        reveal(+b.dataset.k);
      }
    },
    true,
  );
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest && e.target.closest(".f3:not(.on)");
    if (b && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      reveal(+b.dataset.k);
    }
  });
  /* ---------- ficha criminal e níveis ---------- */
  const RANKS = [
    [0, "Carteirista"],
    [500, "Batedor"],
    [1500, "Assaltante"],
    [3500, "Profissional"],
    [7000, "Mestre do Cofre"],
    [12000, "Lenda da Invicta"],
  ];
  function rank() {
    let k = 0;
    RANKS.forEach((r, i) => {
      if (ST.rep >= r[0]) k = i;
    });
    return k;
  }
  function ficha() {
    const k = rank(),
      nx = RANKS[k + 1],
      pr = nx ? Math.round(((ST.rep - RANKS[k][0]) / (nx[0] - RANKS[k][0])) * 100) : 100,
      rate = ST.att ? Math.round((ST.win / ST.att) * 100) : 0,
      rw = 25000 + ST.rep * 8 + ST.loot * 0.1;
    $("fRank").textContent = RANKS[k][1];
    if (!ficha.p) {
      ficha.p = 1;
      $("pRui").innerHTML = art(D.find((c) => c.nm === "Rui Venera"));
      $("pWad").innerHTML = art(D.find((c) => c.nm === "Wadilla Amorim"));
    }
    document.querySelectorAll("[data-rk]").forEach((s) => s.classList.toggle("on", +s.dataset.rk <= k));
    $("fNext").textContent = nx
      ? `${ST.rep.toLocaleString("pt-PT")} / ${nx[0].toLocaleString("pt-PT")} de reputação para ${nx[1]}`
      : "Nível máximo atingido";
    $("fBar").style.width = pr + "%";
    $("fReward").textContent = eur(Math.round(rw / 100) * 100);
    $("fStars").textContent = stars(wanted);
    $("fStats").innerHTML = [
      ["🎯", "Golpes tentados", ST.att],
      ["✅", "Golpes bem-sucedidos", ST.win],
      ["📈", "Taxa de sucesso", rate + "%"],
      ["💰", "Total roubado", eur(ST.loot)],
      ["🏆", "Maior golpe", eur(ST.best)],
      ["🔓", "Cofres perfeitos", ST.perfect || 0],
      ["🎴", "Pacotes abertos", packs],
      ["🗓️", "Dias seguidos", DY.s || 0],
    ]
      .map((x) => `<div><em>${x[0]}</em><b>${typeof x[2] === "number" ? x[2].toLocaleString("pt-PT") : x[2]}</b><span>${x[1]}</span></div>`)
      .join("");
  }
  /* ---------- prémio diário ---------- */
  const today = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  const yest = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  function dailyBtn() {
    const b = $("dayBtn"),
      ok = DY.d !== today();
    b.disabled = !ok;
    b.textContent = ok ? "🎁 Prémio diário" : "🎁 Volta amanhã";
  }
  function daily() {
    if (DY.d === today()) return;
    DY.s = DY.d === yest() ? (DY.s || 0) + 1 : 1;
    DY.d = today();
    const v = 250 * Math.min(DY.s, 7);
    euros += v;
    PB.n++;
    save();
    hud();
    dailyBtn();
    todayUI();
    note(`Dia ${DY.s} seguido: o pacote grátis de hoje (3 cartas) e +${eur(v)}.`);
    sfx("coin");
    useNormal();
  }
  /* ---------- golpe jogável: seis fases, minijogos e animação ---------- */
  const APP = {
    stealth: {
      n: "🤫 Silencioso",
      d: "Câmaras mais lentas. Se correr bem, não ganhas estrelas.",
      idx: { p: 0, myth: 0, car: 2, gun: 2, gear: 1 },
      st: 0,
      loot: 1,
    },
    fast: {
      n: "⚡ Rápido",
      d: "Entrada mais curta e melhor fuga. Ganhas uma estrela se correr bem.",
      idx: { p: 2, myth: 2, car: 0, gun: 1, gear: 2 },
      st: 1,
      loot: 1,
    },
    force: {
      n: "💪 À bruta",
      d: "Mais 25% de lucro, mas câmaras mais rápidas e duas estrelas.",
      idx: { p: 1, myth: 1, car: 1, gun: 0, gear: 0 },
      st: 2,
      loot: 1.25,
    },
  };
  let H = null,
    dial = null,
    cam = null,
    hk = null;
  const later = (fn, ms) => {
    const id = H && H.id;
    setTimeout(() => {
      if (H && H.id === id && !H.done && $("dHeist").open) fn();
    }, ms);
  };
  function appMod(a) {
    const id = APP[a].idx,
      v = H.t.map((x) => est(x.c)[id[x.sl]]),
      avg = v.reduce((s, y) => s + y, 0) / v.length;
    return Math.max(-12, Math.min(12, Math.round((avg - 6) * 3)));
  }
  const STEPS = [
    ["📋", "Plano"],
    ["🕶️", "Entrada"],
    ["💻", "Alarme"],
    ["🔓", "Cofre"],
    ["⚠️", "Imprevisto"],
    ["🚗", "Fuga"],
  ];
  const crewOf = () => H.t.filter((x) => x.c && (x.sl === "p" || x.sl === "myth"));
  function bestOf(idx) {
    let b = null;
    crewOf().forEach((x) => {
      const v = est(x.c)[idx];
      if (!b || v > b.v) b = { v, c: x.c };
    });
    return b || { v: 5, c: H.t[0].c };
  }
  const carOf = () => (H.t.find((x) => x.sl === "car") || {}).c;
  function finalChance() {
    const al = Math.min(20, Math.round(H.alert / 5));
    return Math.round(Math.max(5, Math.min(95, H.base + H.mod + H.ib + H.hb + H.lb + H.eb + H.rb + H.ev + (H.sb || 0) + (H.tb || 0) - al)));
  }
  function startHeist(k) {
    if (PR.on) {
      toast("⛓️ A Dupla está presa em Custoias. Foge ou cumpre a pena primeiro.");
      prOpen();
      return;
    }
    const rep = !!done[GO[k].id];
    if (hxLeft(rep) > 0) {
      hxBlock(rep);
      return;
    }
    const g = GO[k],
      pt = planTeam(g),
      t = pt || team(g),
      base = chance(g, t);
    if (!base) return;
    sfx("click");
    H = {
      id: Date.now() + Math.random(),
      k,
      g,
      t,
      base,
      app: null,
      mod: 0,
      lk: 0,
      locks: g.id === "g6" ? 3 : k >= 3 ? 2 : 1,
      lb: 0,
      ib: 0,
      hb: 0,
      eb: 0,
      rb: 0,
      alert: 0,
      ev: evBonus(g),
      perfect: 0,
      clean: true,
      quick: false,
      log: [],
      fk: 0,
    };
    H.pl = pt ? PLN[g.id] : null;
    H.rep = rep;
    H.sb = specB(t);
    H.tac = pt ? tacB(g, PLN[g.id], t) : null;
    H.tb = H.tac ? H.tac.b : 0;
    if (H.tac) H.alert += H.tac.al;
    if (pqNow().z === g.pl) H.alert += 10;
    H.alert = Math.max(0, H.alert - 5 * ((BS.lv || {}).rad || 0));
    H.lm = (H.tac && H.tac.lm) || 1;
    H.am = Math.random() < 0.5 ? "fios" : "codigo";
    H.vm = Array.from({ length: H.locks }, () => (Math.random() < 0.5 ? "combo" : "dial"));
    if (vgIn("António Júlio Soares")) H.alert = Math.max(0, H.alert - 10);
    if (pt && vgIn("Sónia Soares")) H.tb += 3;
    if (pt) ST.plans = (ST.plans || 0) + 1;
    if (bondsIn(t).filter((b) => b.v > 0).length >= 3) ST.bond3 = 1;
    hIntro();
    $("dHeist").showModal();
  }
  const teamStrip = () =>
    `<div class="slots hs">${H.t.map((x) => `<div class="slot2"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b></div>`).join("")}</div>`;
  const hHead = (ph) =>
    `<div class="hsteps">${STEPS.map(([e, s], i) => `<span class="${i < ph ? "done" : i === ph ? "on" : ""}"><em>${e}</em><small>${s}</small></span>`).join("")}</div><div class="hmeta"><h2 class="hti">${H.g.e} ${esc(H.g.n)}</h2>${ph > 0 && ph < 5 ? `<button class="hab" data-habandon aria-label="Abandonar o golpe">🏳️</button>` : ""}${ph > 0 ? `<div class="hlive"><span>Hipótese</span><b>${finalChance()}%</b></div>` : ""}</div>${ph > 0 ? `<div class="halert ${H.alert >= 60 ? "hot" : ""}"><span>🚨 Alerta</span><i><b style="width:${Math.min(100, H.alert)}%"></b></i></div>` : ""}`;
  function vanSVG() {
    return `<rect x="0" y="-25" width="60" height="19" rx="5" fill="#f3d9b1"/><rect x="2" y="-15" width="56" height="5" fill="#c0392b"/><path d="M40-25h12q6 0 8 8v2H40Z" fill="#bfe3ff"/><circle cx="14" cy="-5" r="5.5" fill="#111"/><circle cx="48" cy="-5" r="5.5" fill="#111"/><circle cx="14" cy="-5" r="2" fill="#888"/><circle cx="48" cy="-5" r="2" fill="#888"/>`;
  }
  function copSVG(ag) {
    ag = ag || "psi";
    if (ag === "army") return `<g transform="translate(27 0) scale(.62)">${tankSVG()}</g>`;
    const C = { psi: ["#f4f6f9", "#1f4e9c"], gni: ["#f4f6f9", "#2e6b3f"], pji: ["#2b2d42", "#3a3f4b"] }[ag] || ["#f4f6f9", "#1f4e9c"];
    return `<rect x="0" y="-21" width="54" height="16" rx="5" fill="${C[0]}"/><rect x="0" y="-12" width="54" height="4" fill="${C[1]}"/><path d="M14-21l4-8h18l5 8Z" fill="#bfe3ff"/>${ag === "pji" ? `<rect class="lb2" x="30" y="-26" width="6" height="3" rx="1"/>` : `<rect class="lr" x="20" y="-33" width="7" height="4" rx="1"/><rect class="lb2" x="28" y="-33" width="7" height="4" rx="1"/><text x="27" y="-14.2" text-anchor="middle" font-size="5.2" font-weight="700" font-family="Inter,sans-serif" fill="${C[1]}">${POLF[ag].n}</text>`}<circle cx="12" cy="-4" r="5" fill="#111"/><circle cx="42" cy="-4" r="5" fill="#111"/>`;
  }
  function sceneSVG(mode) {
    const u = "hs" + uid++,
      g = H.g;
    const win = [...Array(18)]
      .map(
        (_, k) =>
          `<rect class="wd" x="${140 + (k % 6) * 14}" y="${94 + Math.floor(k / 6) * 13}" width="8" height="8" fill="#ffd38a" style="animation-delay:${((k * 0.37) % 3).toFixed(2)}s"/>`,
      )
      .join("");
    let s = `<svg class="scn ${mode}" viewBox="0 0 360 170" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1f"/><stop offset="1" stop-color="#3a2a63"/></linearGradient></defs><rect width="360" height="170" fill="url(#${u})"/><circle cx="306" cy="32" r="15" fill="#f4f1de"/><circle cx="312" cy="27" r="13" fill="#0d1130" opacity=".9"/>${[...Array(22)].map((_, k) => `<circle cx="${(rnd(k * 3 + 7) * 360).toFixed(0)}" cy="${(rnd(k * 5 + 1) * 80).toFixed(0)}" r="${(rnd(k) + 0.4).toFixed(1)}" fill="#fff" opacity=".6"/>`).join("")}<path class="spot" d="M40 170L0 0H60Z" fill="#fff6c2" opacity=".07"/><g fill="#0d1230"><path d="M0 150V96h22V80h14v70ZM40 150V110h20V70l10-10 10 10v80ZM250 150V88h18V64h8v86ZM282 150V100h30v-12h12v62ZM330 150V84h30v66Z"/></g><path d="M126 86L180 56L234 86Z" fill="#26305a"/><rect x="132" y="86" width="96" height="64" fill="#1c2346" stroke="#2e3a6b"/>${win}<rect x="156" y="66" width="48" height="16" rx="4" fill="#ffd38a"/><text x="180" y="79" text-anchor="middle" font-size="12">${g.e}</text><rect x="171" y="128" width="18" height="22" fill="#0b0d18"/><rect y="150" width="360" height="20" fill="#151a2c"/><path d="M0 160H360" stroke="#f2c94c" stroke-dasharray="12 12" stroke-width="2" opacity=".6"/>`;
    if (mode === "intro")
      s += `<g class="crewsil">${crewOf()
        .map(
          (x, k) =>
            `<g transform="translate(${84 + k * 16} 150)"><circle cy="-23" r="5" fill="#05060d"/><path d="M-6-18h12l2 18h-16Z" fill="#05060d"/></g>`,
        )
        .join("")}</g>`;
    if (mode === "win")
      s += `<g class="van">${vanSVG()}</g>${[...Array(9)].map((_, k) => `<text class="note" x="${150 + k * 11}" y="140" font-size="12" style="animation-delay:${(k * 0.14).toFixed(2)}s">💶</text>`).join("")}`;
    if (mode === "lose")
      s += `<g transform="translate(70 152)">${copSVG(g.ag)}</g><g transform="translate(236 152)">${copSVG(g.pj ? "pji" : g.ag)}</g><rect class="siren" width="360" height="170"/>`;
    return s + `</svg>`;
  }
  function chaseSVG(nc) {
    const bld = [...Array(8)]
      .map((_, k) => {
        const h = (30 + rnd(k * 7 + 3) * 40).toFixed(0);
        return `<rect x="${k * 60}" y="${76 - h}" width="44" height="${h}" fill="#151b38"/>${[0, 1, 2].map((j) => `<rect x="${k * 60 + 8 + j * 12}" y="${84 - h}" width="6" height="6" fill="#ffd38a" opacity=".5"/>`).join("")}`;
      })
      .join("");
    return `<svg class="chase" id="chase" viewBox="0 0 360 120" aria-hidden="true"><rect width="360" height="120" fill="#0b0f26"/><g class="bg">${bld}</g><rect y="76" width="360" height="44" fill="#22273a"/><g class="ln">${[...Array(12)].map((_, k) => `<rect x="${k * 40}" y="97" width="22" height="3" fill="#f2c94c" opacity=".7"/>`).join("")}</g>${chaseCars(
      nc,
    )
      .map((ag, k) => `<g transform="translate(${14 + k * 42} ${k % 2 ? 114 : 106})"><g class="cp">${copSVG(ag)}</g></g>`)
      .join(
        "",
      )}${wanted >= 6 || H.g.army ? `<g class="heli" transform="translate(110 26)">${heliSVG()}</g>` : ""}<g transform="translate(196 110)"><g class="you">${vanSVG()}</g></g><rect class="siren" width="360" height="120"/></svg>`;
  }
  function hIntro() {
    const g = H.g,
      lab = (x) => {
        if (x.sl === "p" || x.sl === "myth") return SLN[x.sl];
        const o = typeof owner === "function" ? owner(x.c.i) : null;
        return o && crewOf().some((y) => y.c.i === o.i) ? `🎒 ${o.nk}` : SLN[x.sl];
      };
    $("hbox").innerHTML =
      `<div class="cine"><div class="lbx t"></div>${sceneSVG("intro")}<div class="lbx b"></div><div class="ctit"><small>🎬 ${esc(g.pl)} · Dificuldade ${g.diff}</small><strong>${g.e} ${esc(g.n)}</strong></div></div><div class="crew">${H.t.map((x, j) => `<div class="cm" style="animation-delay:${(0.3 + j * 0.15).toFixed(2)}s"><span class="im">${pic(x.c)}</span><b>${esc(x.c.nm)}</b><i>${esc(lab(x))}</i></div>`).join("")}</div>${bossMsg(g)}${bondTalk(H.t)}<p class="hp">${esc(g.intro)}</p>${polLine(g)}<div class="hrow"><button class="hgo" data-hs="plan">📋 Preparar o plano</button>${done[g.id] ? `<button class="hx2" data-hquick>⏩ Execução rápida<small>sem minijogos · 70% do lucro</small></button>` : ""}</div><button class="hx" data-hclose>Cancelar</button>`;
    sfx("Rara");
  }
  function hPlan() {
    if (H.pl && H.tac) {
      hPlanP();
      return;
    }
    $("hbox").innerHTML =
      hHead(0) +
      `<p class="hp">Escolhe a equipa e a forma de entrar. A abordagem muda os minijogos que vêm a seguir.</p>${teamEdit()}<h3 class="hq">Como querem entrar?</h3><div class="apps">${Object.entries(
        APP,
      )
        .map(([k, a]) => {
          const m = appMod(k);
          return `<button class="app" data-app="${k}"><strong>${a.n}</strong><span>${a.d}</span><b class="${m >= 0 ? "pos" : "neg"}">${m >= 0 ? "+" : ""}${m}%</b></button>`;
        })
        .join(
          "",
        )}</div><p class="hbase">Probabilidade base: <b>${H.base}%</b>${H.ev ? ` · Bónus: <b class="pos">+${H.ev}%</b>` : ""}</p><button class="hx" data-hclose>Cancelar</button>`;
  }
  /* fase 1: câmaras */
  function hInfil() {
    hxCommit();
    const g = H.g,
      n = H.app === "fast" ? 2 : 3,
      T =
        Math.max(1.25, 2.9 - g.diff * 0.013) *
        (H.app === "stealth" ? 1.3 : H.app === "force" ? 0.85 : 1) *
        (1 + 0.08 * spLv("vigia") + 0.05 * spLv("disfarce")),
      xs = n === 3 ? [36, 112, 190, 268] : [36, 150, 268];
    cam = { i: 0, n, xs, T, t0: performance.now(), run: true, busy: false, th: 0, ok: 0 };
    $("hbox").innerHTML =
      hHead(1) +
      `<p class="hp">Atravessa o corredor sem que a câmara te veja. Carrega em “Avançar” quando o feixe estiver longe da próxima marca.</p><svg class="cor" id="cor" viewBox="0 0 320 170" role="img" aria-label="Corredor com uma câmara de vigilância"><rect width="320" height="170" fill="#121729"/><rect width="320" height="18" fill="#0b0f1e"/><g stroke="#1c2340" stroke-width="2">${[60, 120, 180, 240, 300].map((x) => `<path d="M${x} 18V140"/>`).join("")}</g><path d="M0 140H320V170H0Z" fill="#1d2440"/><path id="cone" d="M160 22L160 140Z" fill="#ffe066" opacity=".26"/>${xs
        .slice(1)
        .map(
          (x, k) =>
            `<g class="mk" id="mk${k + 1}"><ellipse cx="${x}" cy="148" rx="13" ry="4" fill="none" stroke="#7dffb5" stroke-dasharray="3 3"/></g>`,
        )
        .join(
          "",
        )}<rect x="298" y="70" width="20" height="70" fill="#6b4f2a"/><circle cx="302" cy="106" r="2" fill="#f2c14e"/><rect x="151" y="6" width="18" height="12" rx="3" fill="#8a93a8"/><circle class="rec" cx="160" cy="22" r="4" fill="#ff5d7a"/><g id="thief" style="transform:translate(${xs[0]}px,140px)"><circle cy="-36" r="7" fill="#05060d"/><path d="M-8-29h16l3 22h-7l-2 7h-4l-2-7h-7Z" fill="#05060d"/><path d="M-5-38h10" stroke="#ff5d7a" stroke-width="2"/></g></svg><div class="vres" id="cres" aria-live="polite">Marca 1 de ${n}</div><button class="hgo" id="cGo">🕶️ Avançar</button>`;
    const cone = $("cone"),
      r = (a) => (160 + 118 * Math.tan((a * Math.PI) / 180)).toFixed(1),
      tick = (now) => {
        if (!cam || !cam.run) return;
        const th = 52 * Math.sin(((now - cam.t0) / 1000 / cam.T) * 2 * Math.PI);
        cam.th = th;
        cone.setAttribute("d", `M160 22L${r(th - 13)} 140L${r(th + 13)} 140Z`);
        requestAnimationFrame(tick);
      };
    requestAnimationFrame(tick);
    $("cGo").addEventListener("click", camStep);
  }
  function camStep() {
    if (!cam || cam.busy || cam.i >= cam.n) return;
    cam.busy = true;
    const x = cam.xs[cam.i + 1],
      ang = (Math.atan((x - 160) / 118) * 180) / Math.PI,
      seen = Math.abs(ang - cam.th) < 15;
    $("thief").style.transform = `translate(${x}px,140px)`;
    cam.i++;
    const res = $("cres");
    if (seen) {
      H.ib -= 6;
      H.alert += 25;
      H.clean = false;
      res.textContent = "🚨 A câmara apanhou-te! −6% e o alerta subiu.";
      res.className = "vres neg";
      sfx("alarm");
      $("cor").classList.add("caught");
      setTimeout(() => {
        const c = $("cor");
        if (c) c.classList.remove("caught");
      }, 700);
    } else {
      H.ib += 4;
      cam.ok++;
      res.textContent = "✅ Passaste sem ser visto. +4%";
      res.className = "vres pos";
      sfx("click");
    }
    const m = $("mk" + cam.i);
    if (m) m.classList.add(seen ? "bad" : "ok");
    if (cam.i >= cam.n) {
      cam.run = false;
      $("cGo").disabled = true;
      H.log.push(`🕶️ Entrada: ${cam.ok} de ${cam.n} marcas sem ser visto`);
      later(hHack, 1150);
    } else
      setTimeout(() => {
        if (cam) cam.busy = false;
      }, 650);
  }
  /* fase 2: alarme */
  const PADC = ["#e63946", "#2e86de", "#2bb673", "#f1c40f"],
    PADF = [330, 392, 494, 587],
    PADS = ["▲", "●", "■", "◆"];
  function hHack() {
    if (H.am === "fios") return hWires();
    const tech = Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
    let len = Math.max(2, 3 + Math.floor(H.g.diff / 40) - Math.floor(spLv("hacker") / 2));
    if (tech >= 9) len = Math.max(3, len - 1);
    const seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
    hk = { seq, i: 0, on: false };
    $("hbox").innerHTML =
      hHead(2) +
      `<p class="hp">O alarme pede um código. Memoriza a sequência de luzes e repete-a.${tech >= 9 ? " O equipamento de hacker encurtou o código." : ""}</p><div class="pads">${PADC.map((c, k) => `<button class="pad" data-pad="${k}" style="--pc:${c}" disabled aria-label="Botão ${k + 1}">${PADS[k]}</button>`).join("")}</div><div class="kdots">${seq.map(() => "<i></i>").join("")}</div><div class="vres" id="kres" aria-live="polite">A mostrar o código…</div>`;
    const gap = RM ? 900 : 720,
      me = hk;
    seq.forEach((k, j) =>
      setTimeout(
        () => {
          if (hk === me) padLit(k);
        },
        700 + j * gap,
      ),
    );
    setTimeout(
      () => {
        if (hk !== me) return;
        hk.on = true;
        document.querySelectorAll(".pad").forEach((b) => (b.disabled = false));
        $("kres").textContent = `A tua vez: 0 de ${len}`;
      },
      700 + len * gap,
    );
  }
  function padLit(k) {
    const b = document.querySelector(`.pad[data-pad="${k}"]`);
    if (!b) return;
    b.classList.add("lit");
    tone(PADF[k], 0.3, "square", 0.04);
    setTimeout(() => b.classList.remove("lit"), 380);
  }
  function padPress(k) {
    if (!hk || !hk.on) return;
    padLit(k);
    const pads = () => document.querySelectorAll(".pad").forEach((b) => (b.disabled = true));
    if (hk.seq[hk.i] === k) {
      hk.i++;
      const d = document.querySelectorAll(".kdots i")[hk.i - 1];
      if (d) d.className = "ok";
      $("kres").textContent = `A tua vez: ${hk.i} de ${hk.seq.length}`;
      if (hk.i === hk.seq.length) {
        hk.on = false;
        pads();
        H.hb += 8;
        $("kres").textContent = "💻 Alarme desligado! +8%";
        $("kres").className = "vres pos";
        sfx("lock");
        H.log.push("💻 Alarme: desligado à primeira");
        later(hVault, 1100);
      }
    } else {
      hk.on = false;
      pads();
      H.hb -= 5;
      H.alert += 20;
      H.clean = false;
      $("kres").textContent = "❌ Código errado! O alarme ficou em modo silencioso. −5%";
      $("kres").className = "vres neg";
      sfx("bad");
      H.log.push("💻 Alarme: código errado, ficou em modo silencioso");
      later(hVault, 1400);
    }
  }
  /* fase 3: cofre */
  function hVault() {
    hk = null;
    if (H.vm && H.vm[H.lk] === "combo") return hCombo();
    const g = H.g,
      tech = Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
    const arc = Math.max(22, Math.min(84, 72 - g.diff * 0.5 + tech * 1.5 + spLv("cofre") * 5)) + (vgIn("Alessandra Fidalgo") ? 12 : 0),
      start = 40 + Math.random() * 260,
      speed = (150 + g.diff * 2.2) * (H.lk * 0.15 + 1) * (1 - 0.05 * spLv("cofre"));
    dial = { arc, start, speed, ang: 0, t0: performance.now(), run: true };
    const R = 80,
      cx = 100,
      cy = 100,
      pt = (a) => [cx + R * Math.cos(((a - 90) * Math.PI) / 180), cy + R * Math.sin(((a - 90) * Math.PI) / 180)],
      arcP = (a0, a1) => {
        const [p, q] = pt(a0),
          [r, s] = pt(a1);
        return `M${p.toFixed(1)} ${q.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${r.toFixed(1)} ${s.toFixed(1)}`;
      };
    $("hbox").innerHTML =
      hHead(3) +
      `<p class="hp">Fechadura ${H.lk + 1} de ${H.locks}. Carrega em “Parar” quando o ponteiro estiver na zona verde.</p><div class="vault"><svg viewBox="0 0 200 200" id="vdial"><circle cx="100" cy="100" r="96" fill="#20263a" stroke="#8a93a8" stroke-width="4"/><circle cx="100" cy="100" r="80" fill="none" stroke="#343c55" stroke-width="16"/><path d="${arcP(start - 12, start + arc + 12)}" stroke="#f2c94c" stroke-width="16" fill="none"/><path d="${arcP(start, start + arc)}" stroke="#2bb673" stroke-width="16" fill="none"/><path d="${arcP(start + arc / 3, start + (arc * 2) / 3)}" stroke="#7dffb5" stroke-width="16" fill="none"/>${Array.from({ length: 36 }, (_, k) => `<path d="M100 8v${k % 3 ? 6 : 12}" stroke="#8a93a8" stroke-width="2" transform="rotate(${k * 10} 100 100)"/>`).join("")}<g id="needle"><path d="M100 100L100 22" stroke="#ff5d7a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="12" fill="#e6e9f2"/><circle cx="100" cy="100" r="5" fill="#20263a"/></g></svg><div class="vres" id="vres" aria-live="polite"></div></div><button class="hgo" id="vStop">🔓 Parar</button>`;
    const tick = (now) => {
      if (!dial || !dial.run) return;
      dial.ang = (((now - dial.t0) / 1000) * dial.speed) % 360;
      const n = $("needle");
      if (n) n.setAttribute("transform", `rotate(${dial.ang.toFixed(1)} 100 100)`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $("vStop").addEventListener("click", stopDial);
    $("vdial").addEventListener("click", stopDial);
  }
  function stopDial() {
    if (!dial || !dial.run) return;
    dial.run = false;
    const d = (((dial.ang - dial.start) % 360) + 360) % 360;
    let v, m;
    if (d >= dial.arc / 3 && d <= (dial.arc * 2) / 3) {
      v = 12;
      m = "🔓 Perfeito! +12%";
      H.perfect++;
      sfx("lock");
    } else if (d <= dial.arc) {
      v = 8;
      m = "🔓 Aberta! +8%";
      sfx("lock");
    } else if (d >= 360 - 12 || d <= dial.arc + 12) {
      v = 3;
      m = "😬 Por pouco... +3%";
      sfx("click");
    } else {
      v = -6;
      m = "🚨 Disparou um alarme! −6%";
      H.alert += 15;
      H.clean = false;
      sfx("alarm");
    }
    H.lb += v;
    $("vres").textContent = m;
    $("vres").className = "vres " + (v > 0 ? "pos" : "neg");
    $("vStop").disabled = true;
    H.lk++;
    later(() => {
      if (H.lk < H.locks) hVault();
      else {
        H.log.push(
          `🔓 Cofre: ${H.locks} fechadura${H.locks > 1 ? "s" : ""}, ${H.perfect} perfeita${H.perfect === 1 ? "" : "s"} (${H.lb >= 0 ? "+" : ""}${H.lb}%)`,
        );
        hEvent();
      }
    }, 1100);
  }
  /* fase 4: imprevisto */
  const HEV = [
    {
      e: "🛡️",
      t: "Um segurança aparece ao fundo do corredor, de lanterna na mão.",
      o: [
        ["💬 Distrair com conversa", 3],
        ["💪 Neutralizar em silêncio", 1],
        ["🫥 Esconder atrás das colunas", 0],
      ],
    },
    {
      e: "🧳",
      t: "Um turista perdido entra pelas traseiras a perguntar onde fica a Ribeira.",
      o: [
        ["🗺️ Indicar o caminho com sotaque francês", 3],
        ["🎟️ Fingir que é uma visita guiada", 0],
      ],
    },
    {
      e: "🚓",
      t: "A Inspetora Helena estaciona mesmo em frente à porta.",
      o: [
        ["⏳ Esperar que se vá embora", 0],
        ["🚗 Trocar de carro pela garagem", 2],
        ["🎭 Criar uma distração na rua", 3],
      ],
    },
    {
      e: "🐦",
      t: "Uma gaivota entra pela janela e foge com as plantas do edifício.",
      o: [
        ["🏃 Correr atrás dela", 1],
        ["🧠 Seguir de memória", 0],
      ],
    },
    {
      e: "📱",
      t: "O telemóvel de alguém da equipa começa a tocar a meio do golpe.",
      o: [
        ["🔇 Desligar e rezar", 0],
        ["☎️ Atender e inventar uma desculpa", 3],
      ],
    },
    {
      e: "⚡",
      t: "Falha de luz em todo o quarteirão. Os geradores arrancam daqui a dois minutos.",
      o: [
        ["🌑 Aproveitar a escuridão", 0],
        ["🔨 Forçar as portas manuais", 1],
      ],
    },
    {
      e: "🐕",
      t: "O cão do segurança acordou e está a farejar o corredor.",
      o: [
        ["🥩 Atirar-lhe uma bifana", 3],
        ["🏃 Despistá-lo pelo outro lado", 2],
        ["🤫 Ficar imóvel", 0],
      ],
    },
    {
      e: "🧹",
      t: "A senhora da limpeza chega duas horas mais cedo do que o costume.",
      o: [
        ["💬 Dizer que são da manutenção", 3],
        ["🫥 Esconder no armário das vassouras", 0],
      ],
    },
  ];
  function hEvent() {
    dial = null;
    let ev = pickEv();
    if (vgIn("Carlos Fidalgo")) ev = Object.assign({}, ev, { o: ev.o.concat([["😂 O Carlos conta uma anedota", -2]]) });
    H.evt = ev;
    $("hbox").innerHTML =
      hHead(4) +
      `<div class="evc"><em>${ev.e}</em><p>${esc(ev.t)}</p></div><h3 class="hq">O que fazem?</h3><div class="apps">${ev.o
        .map(([n, idx], j) => {
          if (idx < 0)
            return `<button class="app" data-hev="${j}"><strong>${n}</strong><span>${idx === -2 ? "O Carlos Fidalgo está na equipa: resulta sempre." : "Tens a carta dele: resulta sempre."}</span><b>🟢</b></button>`;
          const b = bestOf(idx);
          return `<button class="app" data-hev="${j}"><strong>${n}</strong><span>${STN[idx]} ${b.v} · ${esc(b.c.nm)}</span><b>${b.v >= 9 ? "🟢" : b.v >= 7 ? "🟡" : "🔴"}</b></button>`;
        })
        .join("")}</div>`;
    sfx("alarm");
  }
  function evPick(j) {
    const ev = H.evt;
    if (!ev) return;
    H.evt = null;
    if (ev.o[j][1] === -2) {
      H.eb += 8;
      H.log.push("😂 Imprevisto: o Carlos contou uma anedota (+8%)");
      $("hbox").innerHTML =
        hHead(4) +
        `<div class="evc ok"><em>😂</em><p>${esc("O Carlos contou a anedota do bacalhau e ninguém se lembrou de mais nada. +8%")}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
      sfx("lock");
      return;
    }
    if (ev.o[j][1] < 0) {
      H.eb += 8;
      H.log.push(`${ev.e} Imprevisto: ${ev.hero ? ev.hero.nm : "herói"} despistado (+8%)`);
      $("hbox").innerHTML =
        hHead(4) +
        `<div class="evc ok"><em>${ev.e}</em><p>${esc(`✅ Sabiam o ponto fraco de ${ev.hero ? ev.hero.nm : "herói"}. Foi-se embora sem perceber nada. +8%`)}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
      sfx("lock");
      return;
    }
    const [n, idx] = ev.o[j],
      b = bestOf(idx),
      roll = b.v + Math.floor(Math.random() * 5);
    let v, m;
    if (roll >= 11) {
      v = 6;
      m = `✅ ${b.c.nm} resolveu tudo sem um arranhão. +6%`;
      sfx("lock");
    } else if (roll >= 9) {
      v = 2;
      m = `😅 ${b.c.nm} safou-se, mas por pouco. +2%`;
      sfx("click");
    } else {
      v = -6;
      H.alert += 20;
      H.clean = false;
      m = `🚨 Correu mal: ${b.c.nm} foi visto. −6% e o alerta subiu.`;
      sfx("bad");
    }
    H.eb += v;
    H.log.push(`${ev.e} Imprevisto: ${n.replace(/^\S+\s/, "")} (${v >= 0 ? "+" : ""}${v}%)`);
    $("hbox").innerHTML =
      hHead(4) +
      `<div class="evc ${v > 0 ? "ok" : v < 0 ? "bad" : ""}"><em>${ev.e}</em><p>${esc(m)}</p></div><button class="hgo" data-hs="route">🚗 Correr para o carro</button>`;
  }
  /* fase 5: fuga */
  const FORKS = [
    {
      q: "Saíram com o saque. Como atravessam a cidade?",
      o: [
        { n: "🌉 Pela ponte", d: "Rápido, mas à vista de todos.", s: 0 },
        { n: "🚇 Pelo túnel", d: "Mais lento, mas escondido.", s: 2 },
      ],
    },
    {
      q: "As sirenes já se ouvem. Qual é o caminho até ao esconderijo?",
      o: [
        { n: "🛣️ Pela VCI", d: "Muito trânsito e muita velocidade.", s: 0 },
        { n: "🏘️ Pelas ruelas", d: "Estreitas, só para quem conduz bem.", s: 1 },
      ],
    },
  ];
  function hRoute() {
    const f = forks()[H.fk],
      car = carOf();
    $("hbox").innerHTML =
      hHead(5) +
      `<p class="hp">${esc(f.q)}${car ? ` Vão no ${esc(car.nm)}.` : ""}</p><div class="apps">${f.o.map((o, j) => `<button class="app" data-fork="${j}"><strong>${o.n}</strong><span>${esc(o.d)} Conta a ${STL.car[o.s].toLowerCase()}: ${car ? est(car)[o.s] : "?"}.</span><b>${H.fk + 1}/2</b></button>`).join("")}</div><div class="vres" id="fres" aria-live="polite"></div>`;
  }
  function forkPick(j) {
    if (H.fkBusy) return;
    H.fkBusy = true;
    const o = forks()[H.fk].o[j],
      car = carOf(),
      v = car ? est(car)[o.s] : 5;
    let d = Math.round((v - 6) * 1.5 + Math.random() * 6 - 3) + (H.app === "fast" ? 2 : 0);
    if (vgIn("Nuno Venera")) d += 2;
    d = Math.max(-6, Math.min(8, d));
    H.rb += d;
    if (d < 0) H.alert += 10;
    H.log.push(`${o.n.split(" ")[0]} Fuga: ${o.n.replace(/^\S+\s/, "").toLowerCase()} (${d >= 0 ? "+" : ""}${d}%)`);
    document.querySelectorAll("[data-fork]").forEach((b) => (b.disabled = true));
    const r = $("fres");
    r.textContent = d >= 3 ? `✅ Caminho livre! +${d}%` : d >= 0 ? `😬 Passaram à justa. +${d}%` : `🚧 Trânsito e polícia. ${d}%`;
    r.className = "vres " + (d >= 0 ? "pos" : "neg");
    sfx(d >= 0 ? "click" : "bad");
    H.fk++;
    later(() => {
      H.fkBusy = false;
      if (H.fk < forks().length) hRoute();
      else pqChaseMaybe();
    }, 1200);
  }
  function hChase() {
    const fc = finalChance(),
      nc = Math.max(1, Math.min(3, 1 + Math.floor(H.alert / 40)) - (spLv("tiro") >= 3 ? 1 : 0) - (H.pl && H.pl.t.f === "tro" ? 1 : 0) - (vgIn("António Júlio Soares") ? 1 : 0));
    const rows = H.quick
      ? ""
      : `<div class="sum">${[
          ["Base", H.base],
          [APP[H.app].n, H.mod],
          ["Entrada", H.ib],
          ["Alarme", H.hb],
          ["Cofre", H.lb],
          ["Imprevisto", H.eb],
          ["Fuga", H.rb],
          ["Bónus", H.ev],
          ["Especialistas", H.sb || 0],
          ["Plano", H.tb || 0],
          ["Alerta", -Math.min(20, Math.round(H.alert / 5))],
        ]
          .map(
            ([k, v], i) =>
              `<div><span>${esc(k)}</span><b class="${i === 0 ? "" : v >= 0 ? "pos" : "neg"}">${i === 0 ? v + "%" : (v >= 0 ? "+" : "") + v + "%"}</b></div>`,
          )
          .join("")}</div>`;
    $("hbox").innerHTML =
      hHead(5) +
      rows +
      `<div class="big">${fc}%</div><p class="hbase">probabilidade de escapar · ${chaseCars(nc)
        .map((a) => POLF[a].e + " " + POLF[a].n)
        .join(", ")} atrás de vocês</p>${chaseSVG(nc)}<button class="hgo" id="chGo">🏁 Acelerar!</button>`;
    $("chGo").addEventListener(
      "click",
      () => {
        $("chGo").disabled = true;
        const win = Math.random() * 100 < fc;
        sfx("alarm");
        $("chase").classList.add("go", win ? "win" : "lose");
        later(() => finish(win), RM ? 400 : 3000);
      },
      { once: true },
    );
  }
  function hQuick() {
    H.quick = true;
    let best = "fast",
      bv = -99;
    Object.keys(APP).forEach((k) => {
      const m = appMod(k);
      if (m > bv) {
        bv = m;
        best = k;
      }
    });
    H.app = best;
    H.mod = bv;
    H.log.push("⏩ Execução rápida, sem minijogos");
    hChase();
  }
  /* resultado */
  function countUp(el, to, suf) {
    if (!el) return;
    if (RM) {
      el.textContent = `+${eur(to)}${suf}`;
      return;
    }
    const t0 = performance.now(),
      d = 1300,
      st = (now) => {
        const p = Math.min(1, (now - t0) / d),
          v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = `+${eur(v)}${suf}`;
        if (p < 1) requestAnimationFrame(st);
      };
    requestAnimationFrame(st);
  }
  function moneyRain() {
    if (RM) return;
    const host = $("dHeist");
    for (let k = 0; k < 34; k++) {
      const d = document.createElement("i");
      d.className = "mr";
      d.textContent = k % 4 ? "💶" : "💰";
      d.style.cssText = `left:${(Math.random() * 96).toFixed(1)}vw;animation-delay:${(Math.random() * 1.2).toFixed(2)}s;--r:${(Math.random() * 540 - 270).toFixed(0)}deg`;
      host.appendChild(d);
      setTimeout(() => d.remove(), 4000);
    }
  }
  function finish(win) {
    hxCommit();
    const g = H.g,
      a = APP[H.app] || APP.fast,
      first = !done[g.id];
    let head,
      txt,
      delta,
      gain = 0,
      rp = 0;
    const extra = [];
    if (dogG()) extra.push(`🐕 ${esc(dogG().nm)} ${win ? "despistou a polícia na fuga" : "ainda tentou despistar a polícia"} (+${dogB()}%)`);
    insAdd(win ? 20 : 30);
    if (!win && !PR.on && !JG && Math.random() < Math.min(0.85, 0.2 + 0.08 * wanted + (INS.lv >= 100 ? 0.3 : 0))) {
      JG = { g: g.id, t: Date.now(), law: "of", wit: [], br: "no" };
      extra.push("⚖️ A Judiciária apanhou a Dupla. Vão a julgamento!");
    }
    ST.att++;
    useAdd(H.t, win);
    if (win) {
      mEv("golpe", 1);
      mEv("zona", 1, g.pl);
      if (H.pl) mEv("plano", 1);
    }
    ST.perfect = (ST.perfect || 0) + H.perfect;
    if (win) {
      gain = Math.round((first ? g.rw : g.rw * 0.4) * a.loot * (H.quick ? 0.7 : 1) * (H.lm || 1));
      const clean = H.clean && !H.quick;
      if (clean) {
        gain = Math.round(gain * 1.15);
        extra.push("✨ Golpe limpo, sem erros: +15% de lucro");
      }
      if (vgIn("Palmira Félix")) {
        gain = Math.round(gain * 1.1);
        extra.push("👑 A Palmira sabia onde estava o resto do dinheiro: +10% de lucro");
      }
      sujo += gain;
      done[g.id] = true;
      let add = evCalm() ? 0 : a.st;
      if (H.alert >= 50 && !evCalm()) {
        add++;
        extra.push("🚨 O alerta alto deu mais uma estrela");
      }
      wanted = wUp(wanted + add);
      ST.win++;
      ST.loot += gain;
      ST.best = Math.max(ST.best, gain);
      rp = Math.round(g.diff * 10 * (H.app === "force" ? 1.2 : 1) * (clean ? 1.2 : 1));
      ST.rep += rp;
      head = "GOLPE CONCLUÍDO";
      txt = g.win;
      sfx("win");
    } else {
      const fine = Math.round(euros * 0.1);
      euros -= fine;
      wanted = wUp(wanted + 2);
      ST.rep += g.diff * 2;
      head = "APANHADOS";
      txt = g.lose;
      delta = fine ? `Fiança: −${eur(fine)}` : "Escaparam sem perder nada";
      sfx("lose");
    }
    const pa = polAfter(g, win);
    if (g.army) wanted = wUp(6);
    const tg = win ? trofGive(g, first) : [];
    const r0 = rank();
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    golpes();
    ach();
    zone();
    ficha();
    polUI();
    const up = rank() > r0;
    H.done = true;
    $("hbox").innerHTML =
      `<div class="cine res ${win ? "w" : "l"}"><div class="lbx t"></div>${sceneSVG(win ? "win" : "lose")}<div class="lbx b"></div><div class="stamp">${head}</div></div><strong class="hsub">${g.e} ${esc(g.n)}</strong>${teamStrip()}<p class="hp">${esc(txt)}</p><p class="hdelta" id="hDelta">${win ? "+0 €" : delta}</p>${win ? `<p class="hbase">+${rp} reputação</p>` : ""}${extra.map((x) => `<p class="hbase">${x}</p>`).join("")}${H.log.length ? `<details class="hlog"><summary>📋 Relatório do golpe</summary><ul>${H.log.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></details>` : ""}${tg.length ? `<div class="trw"><div>${tg.map((c) => `<span class="im">${pic(c)}</span>`).join("")}</div><p>🏆 Ganhaste ${tg.map((c) => esc(c.nm)).join(" e ")}!</p></div>` : ""}<p class="hbase">${pa.join(" · ")}</p><p class="hbase">Procurado: <b style="color:#ffd38a">${stars(wanted)}</b></p>${up ? `<p class="rankup">⭐ Subiste de nível: ${RANKS[rank()][1]}!</p>` : ""}<button class="hgo" data-hclose>Continuar</button>`;
    if (win) {
      countUp($("hDelta"), gain, " sujos");
      moneyRain();
    } else if (!RM) {
      const s = document.createElement("div");
      s.className = "siren2";
      $("dHeist").appendChild(s);
      setTimeout(() => s.remove(), 2700);
    }
  }
  function hStop() {
    MG = null;
    dial = null;
    if (cam) cam.run = false;
    cam = null;
    hk = null;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ap = t.closest("[data-app]");
    if (ap && H) {
      H.app = ap.dataset.app;
      H.mod = appMod(H.app);
      sfx("click");
      hInfil();
      return;
    }
    const hs = t.closest("[data-hs]");
    if (hs && H) {
      if (hs.dataset.hs === "plan") hPlan();
      else {
        H.fk = 0;
        hRoute();
      }
      return;
    }
    if (t.closest("[data-hquick]") && H) {
      hQuick();
      return;
    }
    const pd = t.closest("[data-pad]");
    if (pd && !pd.disabled) {
      padPress(+pd.dataset.pad);
      return;
    }
    const he = t.closest("[data-hev]");
    if (he && H) {
      evPick(+he.dataset.hev);
      return;
    }
    const fk = t.closest("[data-fork]");
    if (fk && H && !fk.disabled) {
      forkPick(+fk.dataset.fork);
      return;
    }
    if (t.closest("[data-habandon]") && H && !H.done) {
      H.done = true;
      hStop();
      ST.att++;
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      save();
      hud();
      golpes();
      ach();
      $("dHeist").close();
      toast("🏳️ Abandonaram o golpe a meio. Ficaram pistas para trás: +1 estrela de procurado.");
      sfx("bad");
      return;
    }
    const hc = t.closest("[data-hclose]");
    if (hc) {
      hStop();
      $("dHeist").close();
      if (JG) setTimeout(jgOpen, 300);
    }
  });
  $("dHeist").addEventListener("close", hStop);

  /* ---------- níveis ---------- */
  const lvl = (c) => LV[c.i] || 1;
  const est = (c) => {
    const b = c.kind ? null : eqBonus(c),
      tr = c.kind ? null : TR[c.i],
      dt = c.kind === "dog" ? dtArr(c.i) : null;
    return c.st.map((v, k) =>
      Math.min((b ? 14 : 12) + (tr ? 1 : 0) + (SH[c.i] ? 1 : 0) + (dt ? 3 : 0), v + lvl(c) - 1 + (b ? b[k] : 0) + (tr ? tr[k] : 0) + (SH[c.i] ? 1 : 0) + (dt ? dt[k] : 0)),
    );
  };
  function eqBonus(c) {
    const e = EQ[c.i];
    if (!e) return null;
    const R = { Comum: 1, Rara: 2, Épica: 2, Lendária: 3, Mítica: 3, Secreta: 2 },
      b = [0, 0, 0, 0];
    [
      ["gun", 1],
      ["car", 2],
      ["gear", 0],
      ["food", -1],
      ["lux", -1],
    ].forEach(([s, x]) => {
      const it = e[s] != null ? D[e[s]] : null;
      if (it && cnt[it.i]) b[x < 0 ? it.lk.sb : x] += R[it.r] || 1;
    });
    return b;
  }
  function eqBadge(c) {
    const e = EQ[c.i];
    if (!e) return "";
    const s = [
      ["gun", "🎯"],
      ["car", "🚗"],
      ["gear", "🧰"],
      ["food", "🥤"],
      ["lux", "⌚"],
    ]
      .filter(([k]) => e[k] != null && cnt[e[k]])
      .map((x) => x[1])
      .join("");
    return s ? `<span class="eqbd" title="Equipado">${s}</span>` : "";
  }
  const UPC = { Comum: 200, Rara: 500, Épica: 1200, Lendária: 3000, Mítica: 8000, Secreta: 2500 };
  const upCost = (c) => {
    const l = lvl(c);
    return l >= 5 ? null : { dup: l, eur: UPC[c.r] * l };
  };
  const canUp = (c, po) => {
    const k = upCost(c);
    if (!k || !cnt[c.i] || euros < k.eur) return false;
    return po ? POUP[c.r] > 0 && PO >= poCost(c) : (cnt[c.i] || 0) - 1 >= k.dup;
  };
  const bInc = (c) => Math.round(c.bz.inc * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c));
  function upgUI(c) {
    const l = lvl(c),
      k = upCost(c);
    if (!cnt[c.i]) return `<p class="upn">🔒 Ainda não tens esta carta.</p>`;
    if (c.kind === "sec") return `<p class="upn">🔍 Segredo descoberto. Dá +1% em todos os golpes e não precisa de subir de nível.</p>`;
    if (!k) return `<p class="upn">⭐⭐⭐⭐⭐ Nível máximo</p>`;
    const have = (cnt[c.i] || 0) - 1;
    return `<div class="upl"><strong>Nível ${l} → ${l + 1}</strong><small>+1 em todas as estatísticas${c.kind === "brand" ? " e +20% de rendimento" : c.kind === "event" ? " e +1% de bónus" : c.kind === "opc" ? " e +15% de lucro nesta operação" : ""}</small></div><button class="bb buy" data-up="${c.i}" ${canUp(c) ? "" : "disabled"}>⬆️ ${k.dup} repetida${k.dup > 1 ? "s" : ""} (tens ${have}) + ${eur(k.eur)}</button>${POUP[c.r] ? `<button class="bb" data-upp="${c.i}" ${canUp(c, true) ? "" : "disabled"}>⬆️ ✨ ${poCost(c)} de pó + ${eur(k.eur)}</button><small class="upn">Tens ✨ ${PO} de pó. Ganha-se a desfazer repetidas nos 🧰 Serviços e nas sessões da Rotina com cronómetro.</small>` : ""}`;
  }
  function upgrade(i, po) {
    const c = D[i],
      k = upCost(c);
    if (!k || !canUp(c, po)) return;
    if (po) PO -= poCost(c);
    else cnt[i] -= k.dup;
    euros -= k.eur;
    LV[i] = lvl(c) + 1;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    toast(`⬆️ ${c.nm} subiu ao nível ${LV[i]}!`, "ok");
    sfx("Épica");
    const fl = $("fi").classList.contains("b");
    view(i);
    if (fl) $("fi").classList.add("b");
    const up = document.querySelector("#dView .flip");
    up.classList.remove("lvup");
    void up.offsetWidth;
    up.classList.add("lvup");
  }
  /* ---------- avisos ---------- */
  function toast(m, type) {
    const w = $("toasts"),
      d = document.createElement("div");
    d.className = "toast " + (type || "");
    d.textContent = m;
    w.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("in")));
    setTimeout(() => {
      d.classList.remove("in");
      setTimeout(() => d.remove(), 400);
    }, 3400);
    while (w.children.length > 3) w.firstChild.remove();
  }
  /* ---------- navegação ---------- */
  const VIEWS = ["inicio", "colecao", "golpes", "policia", "negocios", "mapa", "loja"];
  function route() {
    let v = location.hash.slice(1);
    if (!VIEWS.includes(v)) v = "inicio";
    document.querySelectorAll("[data-view]").forEach((el) => {
      el.hidden = !el.dataset.view.split(" ").includes(v);
    });
    document.querySelectorAll("#tabs a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.t === v));
    document.body.dataset.v = v;
    if (v === "policia")
      setTimeout(() => {
        policeUI();
        psSet(PSUB);
      }, 0);
    if (v === "golpes") setTimeout(() => gsSet(GSUB), 0);
    if (!route.keep) window.scrollTo(0, 0);
    route.keep = false;
    if (v === "mapa") msSet(MSUB);
    if (v === "loja") {
      shop();
      lsSet(LSUB);
    }
    if (v === "negocios") negSet(NSUB);
    if (v === "colecao") cmSet(CMSUB);
    if (v === "inicio") {
      dash();
      siSet(ISUB);
    }
  }
  addEventListener("hashchange", route);
  function go(v) {
    if (location.hash === "#" + v) route();
    else location.hash = v;
  }
  /* ---------- painel inicial ---------- */
  function dash() {
    todayUI();
    misUI();
    const k = GO.findIndex((g, i) => unlocked(i) && !done[g.id]),
      g = GO[k],
      t = g && team(g),
      ch = g ? chance(g, t) : 0,
      off = offers().filter((c, j) => !MN.b.includes(j)).length,
      own = D.filter((c) => cnt[c.i]).length,
      nb = BIZ.filter((c) => biz[c.i]).length;
    const vgo = VGM.filter((m) => vgHas(m.nm)).length,
      vgr = VGM.find((m) => vgReady(m.nm)),
      xmL = D.filter((c) => c.ed === "natal"),
      xmO = xmL.filter((c) => cnt[c.i]).length;
    $("dash").innerHTML = [
      ...(xmOn()
        ? [["loja", "🎄", "Pacote de Natal", `${xmO} de ${xmL.length} cartas de Natal`, XM.free > 0 ? `🎁 Tens ${XM.free} grátis à espera` : `Só até 6 de janeiro · faltam ${xmLeft()} dias`, 'data-lsx="pk"']]
        : []),
      ["golpes", "👑", "Velha Guarda", `${vgo} de 6 mestres`, vgr ? `🎁 A carta de ${vgr.nm} está pronta` : vgo >= 6 ? "Todos os mestres na coleção" : "Cartas holográficas com prova", 'data-gsx="equipa"'],
      [
        "golpes",
        "🎯",
        g ? "Próximo golpe" : "Golpes",
        g ? `${g.e} ${g.n}` : "Todos concluídos 🏆",
        g ? (ch ? `${ch}% de sucesso` : "Equipa incompleta") : "Podes repeti-los por dinheiro",
      ],
      ["colecao", "🎴", "Coleção", `${own} de ${N} cartas`, `${D.filter((c) => lvl(c) > 1).length} cartas melhoradas`],
      ["negocios", "🏪", "Negócios", `${nb} de ${BIZ.length} comprados`, `${eur(incAll())}/h · ${eur(Math.floor(pendAll()))} por recolher`],
      ["loja", "🕶️", "Mercado negro", `${off} oferta${off === 1 ? "" : "s"} hoje`, "Cartas raras a pronto"],
      [
        "golpes",
        "🚓",
        "Polícia",
        stars(wanted),
        `🕵️ PJI ${Math.round(POL.pj)}% · ${wanted >= 6 ? "🪖 exército na rua" : `PSI ${Math.round(POL.psi)}% · GNI ${Math.round(POL.gni)}%`}`,
      ],
      ["mapa", "💵", "Dinheiro", `💶 ${eur(euros)} · 💵 ${eur(Math.floor(sujo))}`, `🧺 ${eur(lavAll())} para lavar agora`],
    ]
      .map(
        (x) =>
          `<a class="dc" href="#${x[0]}"${x[5] ? " " + x[5] : ""}><em>${x[1]}</em><span>${x[2]}</span><strong>${esc(x[3])}</strong><small>${esc(x[4])}</small></a>`,
      )
      .join("");
    fillLast($("dash"));
  }
  /* ---------- loja e mercado negro ---------- */
  function seedRand(s) {
    let h = 2166136261;
    for (const ch of s) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }
  const MNP = { Rara: 2500, Épica: 6000, Lendária: 18000, Mítica: 150000 },
    LEG = 15000,
    WL = { Comum: 0, Rara: 0, Épica: 0, Lendária: 10, Mítica: 1.2, Secreta: 0 };
  function offers() {
    const r = seedRand(today() + "mercado"),
      used = new Set(),
      sl = ["Rara", "Épica", "Lendária", r() < 0.15 ? "Mítica" : "Lendária"];
    return sl.map((rr) => {
      const pool = D.filter((c) => c.r === rr && !c.hx && !c.ed && !used.has(c.i));
      const c = pool[Math.floor(r() * pool.length)];
      used.add(c.i);
      return c;
    });
  }
  function untilMid() {
    const n = new Date(),
      m = new Date(n);
    m.setHours(24, 0, 0, 0);
    const s = Math.floor((m - n) / 1000);
    return `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")} min`;
  }
  function shop() {
    if (MN.d !== today()) MN = { d: today(), b: [] };
    const o = offers();
    $("mnTimer").textContent = "Novas ofertas daqui a " + untilMid();
    $("mnOffers").innerHTML = o
      .map((c, j) => {
        const sold = MN.b.includes(j),
          p = MNP[c.r];
        return `<div class="mo ${sold ? "sold" : ""}"><div class="mcard">${front(c)}</div><div class="mi2"><strong>${esc(c.nm)}</strong><small>${esc(c.r)} · ${cnt[c.i] ? "já tens " + cnt[c.i] : "🆕 não tens"}</small><button class="bb buy" data-mn="${j}" ${sold || !canPay(p) ? "disabled" : ""}>${sold ? "✅ Comprada" : "💵 " + eur(p)}</button></div></div>`;
      })
      .join("");
    document.querySelectorAll("[data-pk]").forEach((b) => {
      const k = b.dataset.pk;
      limDay();
      b.disabled = k === "gold" ? !PB.g && (euros < GOLD || LIM.gn >= 1) : k === "legend" ? euros < LEG || LIM.ln >= 1 : k === "xmas" ? !xmCan() : !PB.n;
      if (k === "legend") b.textContent = LIM.ln >= 1 ? "✅ Comprado esta semana" : "Abrir · 15 000 €";
    });
    xmUI();
    pbUI();
    const br = 3000 * wanted;
    $("bribeBtn").disabled = !wanted || wanted >= 6 || !canPay(br);
    $("bribeBtn").textContent =
      wanted >= 6 ? "🪖 Ninguém aceita com o exército na rua" : wanted ? `💼 Subornar · ${eur(br)}` : "💼 Ninguém vos procura";
    $("primoBtn").disabled = sujo < 1;
    $("primoBtn").textContent = sujo >= 1 ? `🧺 Lavar ${eur(Math.floor(sujo))} · fica com 35%` : "🧺 Não tens dinheiro sujo";
    $("lawBtn").disabled = POL.pj < 1 || euros < (cnt[BEA] ? 1500 : 2500);
    $("lawBtn").textContent = `⚖️ Advogada · ${eur(cnt[BEA] ? 1500 : 2500)} limpos`;
    $("lawInfo").textContent =
      `Investigação da PJI: ${Math.round(POL.pj)}%. A Dra. Beatriz arquiva 30% das provas.${cnt[BEA] ? " Tens a carta dela: desconto de amiga." : ""}`;
    $("leaveBtn").disabled = wanted < 5 || !canPay(8000);
    let dv = 0,
      dn = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) {
        dv += (k - 1) * SELL[c.r];
        dn += k - 1;
      }
    });
    let dp = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1) dp += (k - 1) * (PODUST[c.r] || 0);
    });
    $("sellInfo").textContent = dn
      ? `${dn} repetidas valem ${eur(dv)} ou ✨ ${dp} de pó (tens ${PO}). O pó serve para melhorar qualquer carta. Guarda as repetidas de que precisas.`
      : `Não tens cartas repetidas. Tens ✨ ${PO} de pó.`;
    $("sellBtn").disabled = !dn;
    $("dustBtn").disabled = !dp;
  }
  function buyOffer(j) {
    const c = offers()[j],
      p = MNP[c.r];
    if (MN.b.includes(j) || !canPay(p)) return;
    pay(p);
    cnt[c.i] = (cnt[c.i] || 0) + 1;
    MN.b.push(j);
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    shop();
    sfx(c.r === "Comum" ? "coin" : c.r);
    toast(`🕶️ Compraste ${c.nm} no mercado negro.`, "ok");
    view(c.i);
  }
  function bribe() {
    const br = 3000 * wanted;
    if (wanted >= 6) {
      toast("🪖 Com o exército na rua, ninguém aceita envelopes. Esconde-te ou foge para Vigo.");
      return;
    }
    if (!wanted || !canPay(br)) return;
    pay(br);
    wanted = 0;
    WT = 0;
    save();
    hud();
    golpes();
    shop();
    ficha();
    sfx("coin");
    toast("💼 A Judiciária esqueceu-se de vocês. Por agora.", "ok");
  }
  /* ---------- escolher a equipa ---------- */
  function teamEdit() {
    const pw = Math.round(H.t.reduce((a, x) => a + score(x.c), 0) / H.t.length);
    return `<div class="slots hs">${H.t.map((x, j) => `<button class="slot2 sw" data-sw="${j}" aria-label="Trocar ${esc(x.c.nm)}"><span class="im">${pic(x.c)}</span><i>${SLN[x.sl]}</i><b>${esc(x.c.nm)}</b></button>`).join("")}</div><p class="hbase">Força da equipa: <b>${pw}</b> · toca numa carta para trocar</p>`;
  }
  function picker(j) {
    const sl = H.t[j].sl,
      used = new Set(H.t.filter((x, k) => k !== j).map((x) => x.c.i)),
      list = D.filter((c) => elig(c, sl) && !used.has(c.i)).sort((a, b) => score(b) - score(a));
    $("hbox").innerHTML =
      `<h2 class="hti">Escolher: ${SLN[sl]}</h2><div class="plist">${list.map((c) => `<button class="pitem ${c.i === H.t[j].c.i ? "on" : ""}" data-pick="${c.i}" data-j="${j}"><span class="im">${pic(c)}</span><span><strong>${esc(c.nm)}</strong><small>${esc(c.r)} · Nível ${lvl(c)}</small></span><b>${Math.round(score(c))}</b></button>`).join("")}</div><button class="hx" data-hback>Voltar</button>`;
  }
  /* ---------- boas-vindas ---------- */
  let wStep = 0;
  function welcome() {
    const S = $("wSlides").children;
    [...S].forEach((s, k) => (s.hidden = k !== wStep));
    $("wDots").innerHTML = [...S].map((s, k) => `<i class="${k === wStep ? "on" : ""}"></i>`).join("");
    $("wNext").textContent = wStep < S.length - 1 ? "Seguinte" : "Começar 🎁";
  }
  /* ---------- eventos de clique ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const up = t.closest("[data-up]");
    if (up) {
      upgrade(+up.dataset.up);
      return;
    }
    const upp = t.closest("[data-upp]");
    if (upp) {
      upgrade(+upp.dataset.upp, true);
      return;
    }
    const mn = t.closest("[data-mn]");
    if (mn) {
      buyOffer(+mn.dataset.mn);
      return;
    }
    const pk = t.closest("[data-pk]");
    if (pk) {
      const k = pk.dataset.pk;
      if (k === "gold") useGold();
      else if (k === "legend") {
        limDay();
        if (LIM.ln >= 1) {
          toast("🌟 Só dá para comprar 1 Pacote Lendário por semana.");
          return;
        }
        if (euros < LEG) return;
        euros -= LEG;
        LIM.ln++;
        openPack("legend");
      } else if (k === "xmas") xmBuy();
      else useNormal();
      shop();
      return;
    }
    const sw = t.closest("[data-sw]");
    if (sw && H) {
      sfx("click");
      picker(+sw.dataset.sw);
      return;
    }
    const pi = t.closest("[data-pick]");
    if (pi && H) {
      H.t[+pi.dataset.j].c = D[+pi.dataset.pick];
      H.base = chance(H.g, H.t);
      sfx("click");
      hPlan();
      return;
    }
    const hb = t.closest("[data-hback]");
    if (hb && H) {
      hPlan();
      return;
    }
    const gv = t.closest("[data-go]");
    if (gv) {
      go(gv.dataset.go);
      return;
    }
  });
  $("bribeBtn").addEventListener("click", bribe);
  $("wNext").addEventListener("click", () => {
    const n = $("wSlides").children.length;
    if (wStep < n - 1) {
      wStep++;
      welcome();
      sfx("click");
      return;
    }
    try {
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {}
    $("dWelcome").close();
    if (!packs) {
      openPack(true);
    } else {
      euros += 2000;
      save();
      hud();
      toast("🎁 Bónus de boas-vindas: +2000 €", "ok");
    }
  });
  $("wSkip").addEventListener("click", () => {
    try {
      localStorage.setItem("invictaIntro3", "1");
    } catch (e) {}
    $("dWelcome").close();
  });
  $("aq").addEventListener("input", (e) => {
    AQ = e.target.value;
    album();
  });
  $("as").addEventListener("change", (e) => {
    AS = e.target.value;
    album();
  });

  chips();
  stats();
  album();
  golpes();
  zone();
  ach();
  ficha();
  dailyBtn();
  sndBtn();
  route();
  try {
    if (!localStorage.getItem("invictaIntro3")) {
      welcome();
      WELQ = true;
    }
  } catch (e) {}
  $("hCol").addEventListener("click", () => collect());
  $("dayBtn").addEventListener("click", daily);
  $("sndBtn").addEventListener("click", () => {
    sndOn = !sndOn;
    try {
      localStorage.setItem("invictaSom", sndOn ? "1" : "0");
    } catch (e) {}
    sndBtn();
    if (sndOn) sfx("coin");
  });
  $("revAll").addEventListener("click", () => {
    [0, 1, 2].forEach((k, j) => setTimeout(() => reveal(k), RM ? 0 : j * 350));
  });
  /* ---------- Invicta 4.0: segredos, telemóvel, gaivota e jornal ---------- */
  const SECC = D.filter((c) => c.kind === "sec");
  const secOf = (k) => SECC.find((c) => c.sec.k === k);
  const secN = () => SECC.filter((c) => cnt[c.i]).length;
  function mystery(c) {
    return `<button class="card r-Secreta myst" data-i="${c.i}" style="--fc:#5b3fa8" aria-label="Segredo por descobrir"><span class="cin"><span class="ctop"><span>🔍 Segredo</span><b>${c.no}</b></span><span class="cart mq"><span>?</span></span><span class="cnp"><strong>???</strong><small>Por descobrir</small></span></span><span class="rb">Secreta</span></button>`;
  }
  function fireworks() {
    if (RM) return;
    const host = document.querySelector("dialog[open]") || document.body,
      cols = ["#ff5d8f", "#ffd166", "#3ae0c4", "#7b2ff7", "#fff"];
    for (let b = 0; b < 4; b++) {
      const cx = 15 + Math.random() * 70,
        cy = 12 + Math.random() * 35;
      setTimeout(() => {
        for (let k = 0; k < 26; k++) {
          const d = document.createElement("i"),
            a = (k / 26) * Math.PI * 2,
            r = 60 + Math.random() * 60;
          d.className = "fw";
          d.style.cssText = `left:${cx}vw;top:${cy}vh;background:${cols[k % 5]};--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r).toFixed(0)}px`;
          host.appendChild(d);
          setTimeout(() => d.remove(), 1500);
        }
        sfx("coin");
      }, b * 350);
    }
  }
  function radioJingle() {
    const M2 = [
      [392, 0.16],
      [523, 0.16],
      [659, 0.16],
      [784, 0.32],
      [659, 0.16],
      [784, 0.16],
      [880, 0.32],
      [784, 0.16],
      [659, 0.16],
      [523, 0.32],
      [587, 0.16],
      [659, 0.16],
      [523, 0.5],
    ];
    let t = 0;
    M2.forEach(([f, d]) => {
      tone(f, d * 1.1, "square", 0.035, t);
      tone(f / 2, d * 1.1, "triangle", 0.03, t);
      t += d;
    });
  }
  function secFind(k, quiet) {
    const c = secOf(k);
    if (!c) return false;
    if (cnt[c.i]) {
      if (!quiet) toast("🔍 Já descobriste este segredo: " + c.nm);
      return false;
    }
    cnt[c.i] = 1;
    let extra = "";
    if (k === "nevoeiro") {
      wanted = 0;
      extra = " As estrelas desapareceram no nevoeiro.";
    }
    if (k === "invicta") euros += 3000;
    if (k === "saojoao") {
      euros += 1500;
      fireworks();
    }
    if (k === "carago") {
      euros += 1000;
      EG.cg = today();
    }
    if (k === "gaivota") euros += 2000;
    if (["queijo", "eiffel", "anemona", "clerigos"].includes(k)) euros += 1500;
    if (k === "madrugada") euros += 1000;
    if (k === "radio") radioJingle();
    save();
    hud();
    chips();
    album();
    zone();
    golpes();
    ach();
    ficha();
    dash();
    tickerFill();
    if (k !== "radio") sfx("Mítica");
    toast(`🔍 Segredo descoberto: ${c.nm}! ${c.sec.rw}.${extra}`, "ok");
    if (k === "tripeiro") {
      euros += 2500;
      save();
      hud();
    }
    setTimeout(() => {
      if (!document.querySelector("dialog[open]")) view(c.i);
    }, 450);
    return true;
  }

  /* telemóvel */
  const T9 = {
    a: 2,
    b: 2,
    c: 2,
    d: 3,
    e: 3,
    f: 3,
    g: 4,
    h: 4,
    i: 4,
    j: 5,
    k: 5,
    l: 5,
    m: 6,
    n: 6,
    o: 6,
    p: 7,
    q: 7,
    r: 7,
    s: 7,
    t: 8,
    u: 8,
    v: 8,
    w: 9,
    x: 9,
    y: 9,
    z: 9,
  };
  const t9 = (s) =>
    s
      .toLowerCase()
      .split("")
      .map((ch) => T9[ch] || "")
      .join("");
  const CODES = {
    NEVOEIRO: "nevoeiro",
    TRIPEIRO: "tripeiro",
    TRIPEIROS: "tripeiro",
    INVICTA: "invicta",
    SAOJOAO: "saojoao",
    CARAGO: "carago",
  };
  const FUN = {
    FRANCESINHA: "🥪 Pediste uma francesinha para entrega. Chega daqui a quarenta minutos, já fria.",
    MAE: "👩 “Já jantaste? Leva casaco, que está nevoeiro.”",
    FINO: "🍺 Um fino a caminho. A conta vai para a Caixa Geral de Desconfiança.",
    VENERA: "💰 “A Dupla Venera não atende chamadas. Deixe mensagem depois do alarme.”",
    DRAGOEIRO: "🐉 “Bilhetes esgotados. Fale com a Sandra da bilheteira.”",
    BIFANA: "🥩 “Bifanas só depois das duas da manhã. Antes disso é para amadores.”",
  };
  function dialCode(raw) {
    const norm = raw
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    if (!norm) return { m: "Marca um número ou escreve um código." };
    let key = norm;
    if (/^\d+$/.test(norm))
      key =
        Object.keys(CODES)
          .concat(Object.keys(FUN))
          .find((x) => t9(x) === norm) || null;
    if (key && CODES[key]) {
      const s = CODES[key],
        c = secOf(s);
      if (!cnt[c.i]) return { sec: s };
      if (s === "nevoeiro") {
        if (!wanted) return { m: "🌫️ Ninguém anda atrás de ti. Guarda o nevoeiro para quando precisares." };
        if (EG.nv === today()) return { m: "🌫️ O nevoeiro já te escondeu hoje. Volta amanhã." };
        EG.nv = today();
        wanted = Math.max(0, wanted - 1);
        save();
        hud();
        golpes();
        return { m: "🌫️ O nevoeiro sobe do rio. Menos uma estrela de procurado." };
      }
      if (s === "carago") {
        if (EG.cg === today()) return { m: "🗯️ Já disseste carago hoje. Até um tripeiro tem limites." };
        EG.cg = today();
        euros += 250;
        save();
        hud();
        sfx("coin");
        return { m: "🗯️ CARAGO! +250 €. Volta amanhã." };
      }
      return { m: "🔍 Esse segredo já é teu: " + c.nm + "." };
    }
    if (key && FUN[key]) return { m: FUN[key] };
    return { m: "📵 O número que marcou não está atribuído." };
  }
  const CT = [
    {
      n: "Zé Tripeiro",
      e: "🥩",
      s: "Bifanas e apostas",
      p: ["carago", "tripeiro", "gaivota", "madrugada"],
      hi: ["Ó rapaz! Aposto vinte euros em como não sabes isto:", "Ouve lá, que isto não é para todos:"],
    },
    {
      n: "Dona Glória",
      e: "🥬",
      s: "Mercado do Bolhão",
      p: ["saojoao", "tripeiro", "madrugada", "invicta"],
      hi: ["Ai filho, no Bolhão sabe-se tudo:", "Não digas a ninguém que fui eu que te disse:"],
    },
    {
      n: "Catarina Teleférico",
      e: "💻",
      s: "Hacker",
      p: ["radio", "clerigos", "eiffel", "anemona"],
      hi: ["Intercetei uma coisa interessante:", "Não fiques muito tempo nesta linha. Rápido:"],
    },
    {
      n: "Madame Lola",
      e: "🔮",
      s: "Cartomante",
      p: ["nevoeiro", "invicta", "anemona", "clerigos"],
      hi: ["As cartas não mentem, querido:", "Vejo… vejo uma coisa escondida:"],
    },
    {
      n: "Ti Manel",
      e: "🎣",
      s: "Pescador da Afurada",
      p: ["queijo", "anemona", "gaivota", "eiffel"],
      hi: ["Lá do barco vê-se tudo, rapaz:", "Os pescadores falam muito ao fim da tarde:"],
    },
    {
      n: "Mãe",
      e: "👩",
      s: "Liga-lhe mais vezes",
      p: ["nevoeiro", "madrugada", "saojoao", "carago"],
      hi: ["Filho, já jantaste? E ouve:", "Não te deites tarde. E já agora:"],
    },
    { n: "Inspetora Helena", e: "🚓", s: "Polícia Judiciária", p: [], hi: [] },
  ];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function callMsg(ct) {
    if (!ct.p.length)
      return wanted >= 3
        ? `“${stars(wanted)}. Sabemos onde estás, Venera. É uma questão de horas.”`
        : wanted
          ? "“Uma estrela ou duas não me tiram o sono. Mas eu ando atenta.”"
          : "“Ninguém anda atrás de ti… por agora. Desliga.”";
    const miss = ct.p.map(secOf).filter((c) => c && !cnt[c.i]);
    if (miss.length) return `${pick(ct.hi)} ${pick(miss).sec.hint}`;
    if (SECC.some((c) => !cnt[c.i])) return "Do que eu sei, já descobriste tudo. Experimenta ligar a outra pessoa.";
    return "Já descobriste tudo o que havia para descobrir. És a lenda da Invicta.";
  }
  let PT = "c";
  function phone(tab) {
    PT = tab || PT;
    const now = new Date();
    $("phClock").textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    document.querySelectorAll("[data-pt]").forEach((b) => {
      if (b.closest(".ph-tabs")) b.setAttribute("aria-pressed", b.dataset.pt === PT);
    });
    let h = "";
    if (PT === "c")
      h = `<ul class="pcl">${CT.map((c, k) => `<li><button data-call="${k}"><span class="pav">${c.e}</span><span><strong>${esc(c.n)}</strong><small>${esc(c.s)}</small></span><em>📞</em></button></li>`).join("")}</ul>`;
    if (PT === "k")
      h = `<input id="phIn" class="pin2" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" placeholder="Número ou código" aria-label="Número ou código"><div class="pkp">${[
        ["1", ""],
        ["2", "ABC"],
        ["3", "DEF"],
        ["4", "GHI"],
        ["5", "JKL"],
        ["6", "MNO"],
        ["7", "PQRS"],
        ["8", "TUV"],
        ["9", "WXYZ"],
        ["*", ""],
        ["0", "+"],
        ["#", ""],
      ]
        .map(([d, l]) => `<button data-key="${d}"><b>${d}</b><small>${l}</small></button>`)
        .join(
          "",
        )}</div><div class="pact"><button class="pdel" data-key="del" aria-label="Apagar">⌫</button><button class="pcall" id="phCall">📞 Ligar</button></div><p class="pres" id="phRes" role="status">Marca os números como num telemóvel antigo, ou escreve a palavra.</p>`;
    if (PT === "s") {
      const n = secN();
      h = `<div class="psec"><p><strong>${n} de ${SECC.length}</strong> segredos descobertos · +${n}% em todos os golpes</p><ul>${SECC.map((c) => (cnt[c.i] ? `<li class="on">✅ ${esc(c.nm)}</li>` : `<li>❔ ???</li>`)).join("")}</ul><p class="pnote">Liga aos contactos: cada um conhece uns quantos rumores.</p></div>`;
    }
    $("phBody").innerHTML = h;
  }
  function doCall() {
    const i = $("phIn");
    if (!i) return;
    const r = dialCode(i.value);
    sfx("click");
    if (r.sec) {
      $("dPhone").close();
      setTimeout(() => secFind(r.sec), 150);
      return;
    }
    $("phRes").textContent = r.m;
    i.value = "";
  }
  $("phoneBtn").addEventListener("click", () => {
    sfx("click");
    phone("c");
    $("dPhone").showModal();
  });
  $("dPhone").addEventListener("click", (e) => {
    if (e.target.classList.contains("hv")) $("dPhone").close();
  });
  document.addEventListener("click", (e) => {
    const tb = e.target.closest("#dPhone [data-pt]");
    if (tb) {
      phone(tb.dataset.pt);
      return;
    }
    const cl = e.target.closest("[data-call]");
    if (cl) {
      const ct = CT[+cl.dataset.call];
      sfx("click");
      $("phBody").innerHTML =
        `<div class="pchat"><div class="phd"><span class="pav">${ct.e}</span><strong>${esc(ct.n)}</strong></div><p class="pbub">A ligar…</p><button class="pback" data-pt="c">← Contactos</button></div>`;
      setTimeout(() => {
        const b = document.querySelector(".pbub");
        if (b) b.textContent = callMsg(ct);
      }, 700);
      return;
    }
    const ky = e.target.closest("#dPhone [data-key]");
    if (ky) {
      const i = $("phIn");
      if (!i) return;
      const k = ky.dataset.key;
      i.value = k === "del" ? i.value.slice(0, -1) : i.value + k;
      sfx("click");
      return;
    }
    if (e.target.closest("#phCall")) doCall();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target && e.target.id === "phIn" && e.key === "Enter") {
      e.preventDefault();
      doCall();
    }
  });

  /* gaivota */
  function spawnGull(host) {
    const c = secOf("gaivota");
    if (cnt[c.i] || document.querySelector(".gull")) return;
    const b = document.createElement("button");
    b.className = "gull";
    b.type = "button";
    b.setAttribute("aria-label", "Uma gaivota! Toca-lhe antes que fuja");
    b.innerHTML = `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M4 30Q30 0 58 26Q86 0 116 30Q86 18 58 40Q30 18 4 30Z" fill="#eef1f5" stroke="#4a5568" stroke-width="2"/><ellipse cx="60" cy="40" rx="16" ry="10" fill="#fff" stroke="#c9ced8"/><circle cx="72" cy="34" r="7" fill="#fff"/><circle cx="74" cy="33" r="1.5" fill="#111"/><path d="M78 35l12 2-12 3Z" fill="#f1c40f"/><rect x="88" y="33" width="22" height="9" rx="4" fill="#e0a75e"/><path d="M88 37h22" stroke="#8e3b1f" stroke-width="2"/></svg>`;
    b.style.top = 10 + Math.random() * 40 + "%";
    b.addEventListener(
      "click",
      (ev) => {
        ev.stopPropagation();
        b.remove();
        secFind("gaivota");
      },
      { once: true },
    );
    (host || document.body).appendChild(b);
    setTimeout(() => b.remove(), RM ? 9200 : 5200);
  }
  function gullMaybe() {
    if (Math.random() < 0.18)
      setTimeout(() => {
        if ($("dPack").open) spawnGull($("dPack"));
      }, 1600);
  }

  /* segredos no mapa */
  const EGGS = [
    ["queijo", 122, 482, "🧀"],
    ["anemona", 140, 340, "🕸️"],
    ["eiffel", 578, 605, ""],
    ["clerigos", 535.5, 510, ""],
  ];
  function eggMk(k) {
    if (zoom < 2) return "";
    return EGGS.map(([key, x, y, em]) => {
      const f = cnt[secOf(key).i];
      return `<g class="egg${f ? " found" : ""}" data-egg="${key}" transform="translate(${x} ${y}) scale(${k})"><circle r="11" fill="#fff" fill-opacity="0.001"/>${em && (f || zoom >= 3) ? `<text y="5" text-anchor="middle" font-size="13" opacity="${f ? 0.95 : 0.55}">${em}</text>` : ""}${f ? `<circle r="13" fill="none" stroke="#7a5cff" stroke-width="2" stroke-dasharray="3 3"/>` : ""}</g>`;
    }).join("");
  }
  let clTap = [];
  document.addEventListener("click", (e) => {
    const g = e.target.closest("#mk .egg");
    if (!g) return;
    const k = g.dataset.egg;
    if (k === "clerigos" && !cnt[secOf(k).i]) {
      const now = Date.now();
      clTap = clTap.filter((t) => now - t < 4000);
      clTap.push(now);
      if (clTap.length < 3) {
        toast(clTap.length === 1 ? "⛪ A torre parece mais alta do que devia…" : "⛪ Mais uma vez…");
        sfx("click");
        return;
      }
      clTap = [];
    }
    secFind(k);
  });

  /* rádio pirata */
  let sTap = [];
  $("sndBtn").addEventListener("click", () => {
    const now = Date.now();
    sTap = sTap.filter((t) => now - t < 2500);
    sTap.push(now);
    if (sTap.length < 5) return;
    sTap = [];
    sndOn = true;
    try {
      localStorage.setItem("invictaSom", "1");
    } catch (e) {}
    sndBtn();
    if (!secFind("radio", true)) {
      radioJingle();
      toast("📻 Rádio Tripeira FM, a tocar só para ti.");
    }
  });

  /* jornal */
  const TKB = [
    "Gaivota rouba francesinha inteira a turista na Ribeira. Testemunhas falam em “profissionalismo”.",
    "Nevoeiro cobre a Foz pela terceira manhã seguida. Há quem jure ter visto um cavaleiro.",
    "Fila na Casa Guedelhas chega à Batalha. Ninguém sabe porquê, mas toda a gente espera.",
    "Turista sobe os degraus todos dos Clérigos e pede a senha do wi-fi lá em cima.",
    "Elétrico 22 apanhado em excesso de velocidade. Condutor diz que “foi o vento”.",
    "Inspetora Helena Barros promete apanhar a Dupla Venera “antes do São João”.",
    "Rádio pirata volta a emitir de uma garagem de Rio Tinto. Só passa música para assaltar bancos.",
    "Castelo do Queijo continua sem queijo. Turistas desiludidos.",
    "Trotinete encontrada no fundo do Douro, com a bateria a 12%.",
    "Madame Lola prevê “grande golpe nos Aliados”. A Caixa Geral de Desconfiança não comenta.",
    "Portuense e gaiense discutem qual é o melhor lado do rio. Discussão entra no terceiro século.",
    "Ti Manel da Afurada jura que viu uma anémona gigante pendurada sobre Matosinhos.",
    "Mãe de assaltante liga a perguntar se ele já jantou. Fontes confirmam que não.",
  ];
  function tkList() {
    const L = [...TKB];
    if (wanted >= 6) L.push("Exército nas pontes da Invicta: blindados no tabuleiro de baixo e um helicóptero sobre os Aliados.");
    if (POL.pj >= 70) L.push("PJI prepara uma grande operação contra a lavagem de dinheiro no Grande Porto.");
    if (POL.gni >= 40) L.push("GNI reforça as operações stop na A1 e na serra de Valongo.");
    if (POL.psi >= 40) L.push("PSI aumenta as patrulhas na Baixa e na Ribeira.");
    L.push("Estrela de Hollywood vista a comer uma francesinha na Baixa. A produção não confirma nem desmente.");
    L.push("Capitão Granito volta a parar um carro de fuga na VCI. O condutor pediu desculpa ao herói.");
    if (wanted >= 3) L.push(`Judiciária em alerta máximo: a Dupla Venera está com ${stars(wanted)}.`);
    if (ST.loot) L.push(`O total roubado na cidade já vai em ${eur(ST.loot)}. A polícia pede calma.`);
    const nb = BIZ.filter((c) => biz[c.i]).length;
    if (nb) L.push(`Investidor misterioso já é dono de ${nb} negócio${nb > 1 ? "s" : ""} na cidade.`);
    if (done.g6) L.push("Cofre da Caixa Geral de Desconfiança encontrado vazio. O diretor está de férias desde segunda-feira.");
    if (packs > 20) L.push(`Colecionador anónimo já abriu ${packs} pacotes de cartas. As papelarias agradecem.`);
    const n = secN();
    if (n) L.push(`Caçador de segredos já descobriu ${n} dos ${SECC.length} mistérios da Invicta.`);
    return L;
  }
  let tkL = [],
    tkLast = "";
  function tickerFill() {
    tkL = tkList();
  }
  function tickerNext() {
    const el = $("tkT");
    if (!el) return;
    if (!tkL.length) tickerFill();
    let t = pick(tkL);
    if (t === tkLast && tkL.length > 1) t = pick(tkL);
    tkLast = t;
    el.classList.remove("in");
    void el.offsetWidth;
    el.textContent = t;
    el.classList.add("in");
  }
  tickerFill();
  tickerNext();
  setInterval(() => {
    if (!document.hidden) {
      tickerFill();
      tickerNext();
    }
  }, 7000);

  /* arranque */
  setTimeout(() => {
    const d = new Date(),
      h = d.getHours();
    if (h >= 2 && h < 5) secFind("madrugada", true);
    if (d.getMonth() === 5 && (d.getDate() === 23 || d.getDate() === 24)) secFind("saojoao", true);
  }, 2500);
  setTimeout(() => {
    if (!document.querySelector("dialog[open]") && !document.hidden && Math.random() < 0.1) spawnGull();
  }, 15000);
  try {
    localStorage.setItem("invictaV4", "1");
    localStorage.setItem("invictaV5", "1");
    localStorage.setItem("invictaV6", "1");
    localStorage.setItem("invictaV7", "1");
    localStorage.setItem("invictaV8", "1");
    localStorage.setItem("invictaV81", "1");
    localStorage.setItem("invictaV9", "1");
    if (!localStorage.getItem("invictaV10")) {
      localStorage.setItem("invictaV10", "1");
      setTimeout(function w6() {
        const o = $("opening");
        if (o && !o.hidden) return setTimeout(w6, 900);
        toast(
          "🆕 Invicta 10.0: separador Negócios com caves, base de planeamento no Mapa, vista de satélite, cartas de luxo, de base e de caves, e equipar a equipa no plano.",
          "ok",
        );
      }, 2200);
    }
  } catch (e) {}

  /* ---------- Rotina Venera: pacotes ganhos com produtividade ---------- */
  var ACT = [
    {
      k: "ler",
      e: "📚",
      n: "Ler",
      s: "leitura",
      d: "20 minutos de leitura",
      min: 20,
      ph: "O que leste? Livro, páginas ou uma ideia que ficou.",
    },
    {
      k: "criar",
      e: "🎨",
      n: "Criar",
      s: "criação",
      d: "30 minutos a escrever, desenhar, compor ou construir",
      min: 30,
      ph: "O que criaste?",
    },
    { k: "estudar", e: "🧠", n: "Estudar", s: "estudo", d: "30 minutos de estudo a sério", min: 30, ph: "O que estudaste?" },
    { k: "foco", e: "🎯", n: "Foco", s: "foco", d: "25 minutos de trabalho sem distrações", min: 25, ph: "Em que trabalhaste?" },
    { k: "treino", e: "💪", n: "Treinar", s: "treino", d: "Um treino ou 30 minutos a mexer o corpo", min: 30, ph: "Que treino fizeste?" },
    {
      k: "tarefa",
      e: "✅",
      n: "Tarefa adiada",
      s: "tarefa",
      d: "Aquela coisa que andas a empurrar com a barriga",
      min: 0,
      ph: "Que tarefa despachaste?",
    },
  ];
  var ACT_MAX = 2,
    DAY_MAX = 6;
  function actAll() {
    return ACT.concat(PB.cu || []);
  }
  function pbDay() {
    if (!PB.day || PB.day.d !== today()) PB.day = { d: today(), c: {}, n: 0, b: false };
  }
  const mmss = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  function pbUI() {
    if (!$("openBtn")) return;
    pbDay();
    const n = PB.n,
      g = PB.g;
    $("openBtn").innerHTML = n ? `🎴 Abrir pacote <b class="pkn">${n}</b>` : "🎴 Ganhar pacotes";
    limDay();
    $("goldBtn").textContent = g ? `🏆 Dourado (${g})` : LIM.gn >= 1 ? "🏆 Dourado · amanhã" : "🏆 Dourado · 2 500 €";
    $("goldBtn").disabled = !g && (euros < GOLD || LIM.gn >= 1);
    if ($("pbN")) {
      $("pbN").textContent = n;
      $("pbG").textContent = g;
    }
    const np = document.querySelector('[data-pk="normal"]');
    if (np) {
      np.textContent = n ? `Abrir · tens ${n}` : "Sem pacotes";
      np.disabled = !n;
    }
    const gp = document.querySelector('[data-pk="gold"]');
    if (gp) {
      gp.textContent = g ? `Abrir · tens ${g}` : LIM.gn >= 1 ? "✅ Comprado hoje" : "Abrir · 2 500 €";
      gp.disabled = !g && (euros < GOLD || LIM.gn >= 1);
    }
    rotGrid();
  }
  function useNormal() {
    pbDay();
    if (PB.n < 1) {
      if ($("dPack").open) $("dPack").close();
      toast("🎴 Não tens pacotes. Ganha mais na ⚡ Rotina: lê, cria, estuda, treina ou faz uma sessão de foco.");
      ISUB = "rotina";
      go("inicio");
      setTimeout(() => {
        const r = $("rotina");
        if (r) r.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
      return;
    }
    PB.n--;
    save();
    openPack(false);
    pbUI();
  }
  function useGold() {
    if (PB.g > 0) {
      PB.g--;
      save();
      openPack(true);
      pbUI();
      return;
    }
    limDay();
    if (LIM.gn >= 1) {
      toast("🏆 Só dá para comprar 1 Pacote Dourado por dia. Ganha mais na ⚡ Rotina.");
      return;
    }
    if (euros < GOLD) return;
    euros -= GOLD;
    LIM.gn++;
    openPack(true);
    pbUI();
  }
  function rotGrid() {
    if (!ACT || !$("rgrid")) return;
    pbDay();
    const tm = PB.tm;
    $("rgrid").innerHTML = actAll().map((a) => {
      const c = PB.day.c[a.k] || 0,
        full = c >= ACT_MAX || PB.day.n >= DAY_MAX,
        run = tm && tm.k === a.k;
      return `<button class="ract ${full ? "full" : ""} ${run ? "run" : ""}" data-act="${a.k}"><em>${a.e}</em><strong>${a.n}</strong><small>${esc(a.d)}</small><span>${run ? "⏳ A decorrer" : full ? "✅ Feito hoje" : `+1 🎴 · ${c}/${ACT_MAX} hoje`}</span></button>`;
    }).join("");
    const st = PB.st && PB.st.s > 1 && (PB.st.d === today() || PB.st.d === yest()) ? ` · 🔥 ${PB.st.s} dias seguidos` : "";
    $("rday").textContent =
      `Hoje: ${PB.day.n} de ${DAY_MAX} pacotes ganhos${st}${PB.day.b ? " · 🏆 bónus do dia ganho" : " · 3 atividades diferentes dão um Pacote Dourado"}`;
    if ($("rtx")) $("rtx").innerHTML = rtExtra() + rtCustom();
    rotTimer();
  }
  function rotTimer() {
    const el = $("rtimer");
    if (!el) return;
    const tm = PB.tm;
    if (!tm) {
      el.innerHTML = "";
      return;
    }
    const a = actAll().find((x) => x.k === tm.k),
      left = tm.t0 + tm.dur - Date.now(),
      ok = left <= 0;
    el.innerHTML = `<div class="rtm ${ok ? "ok" : ""}"><span>${a.e}</span><div><strong>${ok ? `Sessão de ${a.s} concluída!` : `${a.n} · faltam ${mmss(left)}`}</strong><i><b style="width:${Math.min(100, (1 - Math.max(0, left) / tm.dur) * 100).toFixed(1)}%"></b></i></div><button class="bb buy" data-act="${a.k}">${ok ? "🎴 Reclamar" : "Abrir"}</button></div>`;
  }
  function ringSVG(p) {
    const C = 2 * Math.PI * 52;
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="none" stroke="#7dffb5" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - Math.max(0, Math.min(1, p)))).toFixed(1)}" transform="rotate(-90 60 60)"/></svg>`;
  }
  function noteForm(a, timed) {
    return `<label class="rlab">${esc(a.ph)}${timed ? " (opcional)" : ""}<textarea id="rnote" rows="3" maxlength="200" placeholder="Uma frase chega."></textarea></label>${timed ? "" : `<label class="rlab">Minutos<input id="rmin" type="number" inputmode="numeric" min="0" max="300" value="${a.min || 15}"></label>`}<button class="hgo" data-rclaim="${a.k}">🎴 Ganhar o pacote</button><p class="vres" id="rres" aria-live="polite"></p>`;
  }
  function actOpen(k) {
    pbDay();
    const a = actAll().find((x) => x.k === k),
      c = PB.day.c[k] || 0,
      full = c >= ACT_MAX || PB.day.n >= DAY_MAX,
      tm = PB.tm,
      mine = tm && tm.k === k;
    let h = `<h2 class="hti">${a.e} ${a.n}</h2><p class="hp">${esc(a.d)}. Vale um pacote, até ${ACT_MAX} vezes por dia.</p>`;
    if (mine) {
      const left = tm.t0 + tm.dur - Date.now();
      if (left <= 0) h += `<p class="rdone">✅ Sessão concluída! Ganhaste o pacote.</p>${noteForm(a, true)}`;
      else
        h += `<div class="ring" id="rring">${ringSVG(1 - left / tm.dur)}<b id="rleft">${mmss(left)}</b></div><p class="hbase">Podes fechar a app. O tempo continua a contar.</p><button class="hx" data-rcancel>⏹️ Desistir da sessão</button>`;
    } else if (full)
      h += `<p class="rdone">${PB.day.n >= DAY_MAX ? "Já ganhaste os 6 pacotes de hoje. Amanhã há mais." : "Já fizeste isto duas vezes hoje. Experimenta outra atividade."}</p>`;
    else
      h += `<div class="hrow">${a.min ? `<button class="hgo" data-rstart="${k}" ${tm ? "disabled" : ""}>▶️ Começar ${a.min} min</button>` : ""}<button class="hx2" data-rlog="${k}">✍️ Já fiz, quero registar</button></div>${tm ? `<p class="hbase">Já tens uma sessão de ${actAll().find((x) => x.k === tm.k).s} a decorrer.</p>` : ""}`;
    h += `<button class="hx" data-rclose>Fechar</button>`;
    $("rbox").innerHTML = h;
    if (!$("dRot").open) $("dRot").showModal();
  }
  function claim(k) {
    const a = actAll().find((x) => x.k === k),
      note = (($("rnote") || {}).value || "").trim(),
      timed = !!(PB.tm && PB.tm.k === k && Date.now() >= PB.tm.t0 + PB.tm.dur),
      res = $("rres");
    pbDay();
    if (!timed && note.length < 6) {
      res.textContent = "Escreve uma frase curta sobre o que fizeste.";
      res.className = "vres neg";
      return;
    }
    if ((PB.day.c[k] || 0) >= ACT_MAX || PB.day.n >= DAY_MAX) {
      res.textContent = "Já chegaste ao limite de hoje.";
      res.className = "vres neg";
      return;
    }
    const min = timed ? Math.round(PB.tm.dur / 60000) : Math.max(0, Math.min(300, Math.round(+($("rmin") || {}).value || 0)));
    if (timed) PB.tm = null;
    PB.n++;
    mEv("rotina", 1);
    PB.day.c[k] = (PB.day.c[k] || 0) + 1;
    PB.day.n++;
    PB.tot = (PB.tot || 0) + 1;
    PB.cnt = PB.cnt || {};
    PB.cnt[k] = (PB.cnt[k] || 0) + 1;
    PB.log.unshift({ t: Date.now(), k, m: min, x: note.slice(0, 200), f: timed ? 1 : 0 });
    PB.log = PB.log.slice(0, 80);
    let msg = `+1 pacote! Agora tens ${PB.n}.`;
    if (PB.st.d !== today()) {
      const d2 = new Date();
      d2.setDate(d2.getDate() - 2);
      const miss1 = PB.st.d === dkey(d2) && !(PB.fz && PB.fz.w === wkKey());
      if (miss1) {
        PB.fz = { w: wkKey() };
        msg += " 🧊 Falhaste ontem, mas o dia de descanso da semana guardou a sequência.";
      }
      PB.st.s = PB.st.d === yest() || miss1 ? PB.st.s + 1 : 1;
      PB.st.d = today();
      const ms = STRK.find((x) => x[0] === PB.st.s) || (PB.st.s > 60 && PB.st.s % 30 === 0 ? STRK[3] : null);
      if (ms) {
        ms[3](PB);
        msg += ` 🔥 ${PB.st.s} dias produtivos seguidos: ganhaste ${ms[2]}!`;
      }
    }
    if (!PB.day.b && Object.keys(PB.day.c).length >= 3) {
      PB.day.b = true;
      PB.g++;
      msg += " 🏆 Três atividades diferentes hoje: Pacote Dourado!";
    }
    const ex = rtAfter(timed);
    if (ex.length) msg += " " + ex.join(" · ") + ".";
    save();
    hud();
    pbUI();
    ach();
    sfx("coin");
    $("rbox").innerHTML =
      `<h2 class="hti">${a.e} Boa!</h2><div class="rwin"><span class="rpk">🎴</span><p>${esc(msg)}</p></div>${rtCheer(a)}<div class="hrow"><button class="hgo" data-ropen>🎴 Abrir agora</button><button class="hx2" data-rclose>Guardar para depois</button></div>`;
  }
  function rotLog() {
    const el = $("rlog"),
      wk = Date.now() - 7 * 864e5,
      w = {};
    PB.log
      .filter((l) => l.t > wk)
      .forEach((l) => {
        w[l.k] = w[l.k] || { n: 0, m: 0 };
        w[l.k].n++;
        w[l.k].m += l.m || 0;
      });
    el.innerHTML = `<div class="rwk">${actAll().map((a) => `<div><em>${a.e}</em><b>${w[a.k] ? (a.min ? w[a.k].m : w[a.k].n) : 0}</b><small>${a.min ? "min" : "vezes"} · 7 dias</small></div>`).join("")}</div>${
      PB.log.length
        ? `<ul class="rli">${PB.log
            .slice(0, 30)
            .map((l) => {
              const a = actAll().find((x) => x.k === l.k) || { e: "•", n: l.k },
                d = new Date(l.t);
              return `<li><em>${a.e}</em><div><strong>${esc(a.n)}${l.m ? ` · ${l.m} min` : ""}${l.f ? " · ⏱️" : ""}</strong><small>${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })}, ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small>${l.x ? `<p>${esc(l.x)}</p>` : ""}</div></li>`;
            })
            .join("")}</ul>`
        : `<p class="rempty">Ainda não registaste nada. O primeiro pacote está a vinte minutos de leitura.</p>`
    }`;
  }
  function rotTick() {
    const tm = PB.tm;
    if (!tm) return;
    const a = actAll().find((x) => x.k === tm.k),
      left = tm.t0 + tm.dur - Date.now();
    rotTimer();
    if ($("dRot").open && $("rring") && left > 0) $("rring").innerHTML = ringSVG(1 - left / tm.dur) + `<b id="rleft">${mmss(left)}</b>`;
    if (left <= 0 && !tm.n) {
      tm.n = 1;
      save();
      sfx("win");
      toast(`⏰ Sessão de ${a.s} concluída! Vai buscar o teu pacote.`, "ok");
      if ($("dRot").open) actOpen(a.k);
      rotGrid();
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ac = t.closest("[data-act]");
    if (ac) {
      sfx("click");
      actOpen(ac.dataset.act);
      return;
    }
    const rs = t.closest("[data-rstart]");
    if (rs) {
      if (PB.tm) return;
      const a = actAll().find((x) => x.k === rs.dataset.rstart);
      PB.tm = { k: a.k, t0: Date.now(), dur: a.min * 60000 };
      save();
      pbUI();
      sfx("Rara");
      actOpen(a.k);
      return;
    }
    const rl = t.closest("[data-rlog]");
    if (rl) {
      const a = actAll().find((x) => x.k === rl.dataset.rlog);
      $("rbox").innerHTML = `<h2 class="hti">${a.e} ${a.n}</h2>${noteForm(a, false)}<button class="hx" data-rclose>Cancelar</button>`;
      setTimeout(() => {
        const n = $("rnote");
        if (n) n.focus();
      }, 60);
      return;
    }
    const rc = t.closest("[data-rclaim]");
    if (rc) {
      claim(rc.dataset.rclaim);
      return;
    }
    if (t.closest("[data-rcancel]")) {
      PB.tm = null;
      save();
      pbUI();
      $("dRot").close();
      toast("Sessão cancelada.");
      return;
    }
    if (t.closest("[data-ropen]")) {
      $("dRot").close();
      useNormal();
      return;
    }
    if (t.closest("[data-rclose]")) {
      $("dRot").close();
      return;
    }
  });
  $("rlogB").addEventListener("click", () => {
    const el = $("rlog");
    el.hidden = !el.hidden;
    if (!el.hidden) rotLog();
    $("rlogB").textContent = el.hidden ? "📓 Diário" : "📓 Fechar diário";
  });
  $("dRot").addEventListener("click", (e) => {
    if (e.target.classList.contains("hv")) $("dRot").close();
  });
  setInterval(() => {
    if (!document.hidden && PB.tm) rotTick();
  }, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      pbUI();
      if (PB.tm) rotTick();
    }
  });

  /* ---------- equipamento das personagens ---------- */
  const EQSL = [
    ["gun", "🎯", "Arma", 1],
    ["car", "🚗", "Veículo", 2],
    ["gear", "🧰", "Equipamento", 0],
    ["food", "🥤", "Lanche", -1],
  ];
  const EQR = { Comum: 1, Rara: 2, Épica: 2, Lendária: 3, Mítica: 3, Secreta: 2 };
  function owner(i) {
    for (const k in EQ) {
      const e = EQ[k];
      if (e && (e.gun === i || e.car === i || e.gear === i || e.food === i || e.lux === i)) return D[+k];
    }
    return null;
  }
  function eqSet(ci, s, ii) {
    for (const k in EQ) {
      if (EQ[k] && EQ[k][s] === ii && ii >= 0) delete EQ[k][s];
    }
    EQ[ci] = EQ[ci] || {};
    if (ii < 0) delete EQ[ci][s];
    else EQ[ci][s] = ii;
    if (!Object.keys(EQ[ci]).length) delete EQ[ci];
    save();
    album();
    golpes();
    ach();
    const c = D[ci];
    if (ii >= 0) {
      toast(`🎒 ${c.nm} equipou ${D[ii].nm}.`, "ok");
      sfx("lock");
    } else {
      toast(`🎒 ${c.nm} ficou sem ${EQSL.find((x) => x[0] === s)[2].toLowerCase()}.`);
      sfx("click");
    }
    if ($("dView").open && cur > -1) {
      const fl = $("fi").classList.contains("b");
      view(cur);
      if (fl) $("fi").classList.add("b");
    }
  }
  function eqUI(c) {
    if (!cnt[c.i] || c.kind === "sec") return "";
    if (!c.kind) {
      const e = EQ[c.i] || {},
        b = eqBonus(c) || [0, 0, 0, 0];
      return `<div class="eqp"><strong>🎒 Equipamento</strong><div class="eqs">${EQSL.map(([s, em, lb]) => {
        const it = e[s] != null && cnt[e[s]] ? D[e[s]] : null;
        return `<button class="eqsl ${it ? "on" : ""}" data-eqs="${s}" data-eqc="${c.i}"><span class="eqi">${it ? `<span class="im">${pic(it)}</span>` : em}</span><span><small>${lb}</small><b>${it ? esc(it.nm) : "Escolher"}</b></span></button>`;
      }).join("")}</div><p class="eqb">${
        b.some((x) => x)
          ? "Bónus: " +
            b
              .map((v, k) => (v ? `+${v} ${STN[k]}` : ""))
              .filter(Boolean)
              .join(" · ")
          : "Equipa arma, veículo, equipamento e um lanche para ganhar bónus nas estatísticas e nos golpes."
      }</p></div>`;
    }
    if (["gun", "car", "gear", "food", "lux"].includes(c.kind)) {
      if (c.kind === "car" && c.lk.law)
        return `<div class="eqp"><strong>🚓 Carro da polícia</strong><p class="eqb">Este não dá para equipar. Ainda.</p></div>`;
      const o = owner(c.i),
        stat = STN[c.kind === "food" || c.kind === "lux" ? c.lk.sb : EQSL.find((x) => x[0] === c.kind)[3]];
      return `<div class="eqp"><strong>🎒 ${o ? `Equipado por ${esc(o.nm)}` : "Ninguém usa esta carta"}</strong><p class="eqb">Dá +${EQR[c.r] || 1} de ${stat} a quem a usar.</p><div class="hrow2">${o ? `<button class="bb" data-eqset="-1" data-eqc="${o.i}" data-eqsl="${c.kind}">Tirar</button>` : ""}<button class="bb buy" data-eqto="${c.i}">${o ? "Passar a outra personagem" : "Equipar numa personagem"}</button></div></div>`;
    }
    return "";
  }
  function eqPick(ci, s) {
    const c = D[ci],
      sl = EQSL.find((x) => x[0] === s),
      cur2 = (EQ[ci] || {})[s],
      list = D.filter((x) => x.kind === s && cnt[x.i] && !(s === "car" && x.lk.law)).sort((a, b) => score(b) - score(a));
    $("eqp").innerHTML = `<div class="eqp"><strong>${sl[1]} ${sl[2]} para ${esc(c.nm)}</strong><div class="eql">${
      list.length
        ? list
            .map((x) => {
              const o = owner(x.i);
              return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-eqset="${x.i}" data-eqc="${ci}" data-eqsl="${s}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${esc(x.r)} · +${EQR[x.r] || 1} ${STN[s === "food" || s === "lux" ? x.lk.sb : sl[3]]}${o && o.i !== ci ? ` · com ${esc(o.nk)}` : ""}</small></span>${cur2 === x.i ? "<em>✓</em>" : ""}</button>`;
            })
            .join("")
        : `<p class="eqb">Ainda não tens cartas deste tipo. Abre pacotes para as conseguir.</p>`
    }</div><div class="hrow2">${cur2 != null ? `<button class="bb" data-eqset="-1" data-eqc="${ci}" data-eqsl="${s}">Tirar</button>` : ""}<button class="bb" data-eqback>Voltar</button></div></div>`;
  }
  function eqTo(ii) {
    const it = D[ii],
      list = D.filter((c) => !c.kind && cnt[c.i]).sort((a, b) => score(b) - score(a));
    $("eqp").innerHTML = `<div class="eqp"><strong>Quem fica com ${esc(it.nm)}?</strong><div class="eql">${list
      .map((c) => {
        const has = (EQ[c.i] || {})[it.kind];
        return `<button class="eqo ${has === ii ? "on" : ""}" data-eqset="${ii}" data-eqc="${c.i}" data-eqsl="${it.kind}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${esc(c.role)}${has != null && has !== ii && cnt[has] ? ` · troca ${esc(D[has].nm)}` : ""}</small></span>${has === ii ? "<em>✓</em>" : ""}</button>`;
      })
      .join("")}</div><div class="hrow2"><button class="bb" data-eqback>Voltar</button></div></div>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const es = t.closest("[data-eqs]");
    if (es) {
      sfx("click");
      eqPick(+es.dataset.eqc, es.dataset.eqs);
      return;
    }
    const st = t.closest("[data-eqset]");
    if (st) {
      eqSet(+st.dataset.eqc, st.dataset.eqsl, +st.dataset.eqset);
      return;
    }
    const et = t.closest("[data-eqto]");
    if (et) {
      sfx("click");
      eqTo(+et.dataset.eqto);
      return;
    }
    if (t.closest("[data-eqback]")) {
      if (cur > -1) $("eqp").innerHTML = eqUI(D[cur]);
      return;
    }
  });
  pbUI();

  /* ================= Invicta 6.0: dinheiro, negócios, polícia ================= */
  const WDEC = 6 * 3.6e6;
  function canPay(v) {
    return sujo >= v || euros >= v;
  }
  function pay(v) {
    if (sujo >= v) {
      sujo -= v;
      return "sujo";
    }
    if (euros >= v) {
      euros -= v;
      return "limpo";
    }
    return false;
  }
  function wUp(v) {
    const p = wanted,
      n = Math.max(0, Math.min(6, v));
    WT = Date.now();
    if (n >= 6 && p < 6) setTimeout(armyOn, 900);
    return n;
  }
  /* gerentes */
  function mgrC(c) {
    const b = BX[c.i];
    return b && b.m != null && cnt[b.m] ? D[b.m] : null;
  }
  function mgrS(c, k) {
    const m = mgrC(c);
    return m ? est(m)[k] : 0;
  }
  function mgrMult(c) {
    const m = mgrC(c);
    if (!m) return 1;
    const e = est(m);
    return 1 + ((e[0] + e[3]) / 2) * 0.03;
  }
  function mgrOf(ci) {
    for (const k in BX) {
      if (BX[k] && BX[k].m === ci && biz[k]) return D[+k];
    }
    return null;
  }
  /* lavagem */
  function lavCap(c) {
    return Math.round(c.bz.inc * (c.lk.lav ? 3 : 1.5) * (1 + 0.1 * (lvl(c) - 1)) * cvM(c, "l"));
  }
  function lavT(c) {
    const b = (BX[c.i] = BX[c.i] || {});
    if (!b.lv) b.lv = biz[c.i] || Date.now();
    return Math.max(b.lv, Date.now() - HMAX * 3.6e6);
  }
  function lavAvail(c) {
    if (!biz[c.i]) return 0;
    return Math.floor(Math.min(HMAX, (Date.now() - lavT(c)) / 3.6e6) * lavCap(c));
  }
  function lavFee(c) {
    return Math.max(
      3,
      25 - 2 * ((BS.lv || {}).lab || 0) - Math.round(c.st[3] / 2) - (lvl(c) - 1) - Math.round(mgrS(c, 3) / 2) - (c.lk.lav ? 8 : 0),
    );
  }
  function lavAll() {
    return BIZ.reduce((a, c) => a + lavAvail(c), 0);
  }
  function launder(i) {
    let list = (i == null ? BIZ.filter((c) => biz[c.i]) : [D[i]]).sort((a, b) => lavFee(a) - lavFee(b)),
      tot = 0,
      net = 0;
    if (sujo < 1) {
      toast("Não tens dinheiro sujo para lavar.");
      return;
    }
    for (const c of list) {
      if (sujo < 1) break;
      const a = Math.min(Math.floor(sujo), lavAvail(c));
      if (a < 1) continue;
      const n = Math.round(a * (1 - lavFee(c) / 100));
      const t0 = lavT(c);
      sujo -= a;
      euros += n;
      tot += a;
      net += n;
      const b = (BX[c.i] = BX[c.i] || {});
      b.lv = t0 + (a / lavCap(c)) * 3.6e6;
    }
    if (!tot) {
      toast(
        BIZ.some((c) => biz[c.i])
          ? "Os teus negócios ainda não têm capacidade de lavagem. Volta daqui a umas horas."
          : "Precisas de um negócio para lavar dinheiro. Ou usa a lavandaria do primo, na loja.",
      );
      return;
    }
    ST.lav = (ST.lav || 0) + tot;
    mEv("lavar", tot);
    save();
    hud();
    zone();
    ach();
    polUI();
    sfx("coin");
    toast(`🧺 Lavaste ${eur(tot)} sujos. Ficaram ${eur(net)} limpos.`, "ok");
    if ($("dBiz").open && bzCur > -1 && !bzMode) bizDlg(bzCur);
  }
  function primo() {
    const v = Math.floor(sujo);
    if (v < 1) {
      toast("Não tens dinheiro sujo para lavar.");
      return;
    }
    const n = Math.round(v * 0.65);
    sujo -= v;
    euros += n;
    POL.pj = Math.min(100, POL.pj + 5);
    ST.lav = (ST.lav || 0) + v;
    mEv("lavar", v);
    save();
    hud();
    shop();
    ach();
    polUI();
    sfx("coin");
    toast(`🧺 O primo lavou ${eur(v)} e ficou com 35%. Recebeste ${eur(n)} limpos. A Judiciária reparou (+5%).`, "ok");
    if (POL.pj >= 100) raid();
  }
  /* operações ilegais */
  function opOn(c) {
    const b = BX[c.i];
    return !!(b && b.op && biz[c.i] && !(b.off > Date.now()) && !(b.pz > Date.now()) && !PR.on);
  }
  function opInc(c) {
    const b = BX[c.i];
    if (!b || !b.op || !OPT[b.op]) return 0;
    return opCalc(c, b.op, b.ch, b.rt).inc;
  }
  function opHeat(c) {
    const b = BX[c.i];
    return b && b.op && OPT[b.op] ? opCalc(c, b.op, b.ch, b.rt).heat : 0;
  }
  function opPend(c) {
    if (!opOn(c)) return 0;
    const b = BX[c.i];
    return Math.min(HMAX, (Date.now() - (b.ot || Date.now())) / 3.6e6) * opInc(c);
  }
  function opAll() {
    return BIZ.reduce((a, c) => a + opPend(c), 0);
  }
  function opSet(ci, k) {
    const c = D[ci];
    if (!biz[ci]) return;
    const b = (BX[ci] = BX[ci] || {});
    if (!k) {
      delete b.op;
      delete b.ot;
      delete b.off;
      delete b.ch;
      delete b.rt;
      OPW = null;
      save();
      hud();
      zone();
      polUI();
      toast(`${c.lk.em} A cave do ${c.nm} voltou a ser só uma cave.`);
      bizDlg(ci);
      return;
    }
    const o = OPT[k];
    if (rank() < o.rk) {
      toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
      return;
    }
    if (euros < o.cost) {
      toast(`Precisas de ${eur(o.cost)} limpos para montar a operação.`);
      return;
    }
    euros -= o.cost;
    b.op = k;
    b.ot = Date.now();
    delete b.off;
    save();
    hud();
    zone();
    ach();
    polUI();
    sfx("lock");
    toast(`${o.n} montado na cave do ${c.nm}. Rende ${eur(opInc(c))} sujos por hora.`, "ok");
    bizDlg(ci);
  }
  /* polícia */
  function polTick() {
    const now = Date.now();
    if (!POL.t) POL.t = now;
    const dt = Math.max(0, (now - POL.t) / 3.6e6);
    POL.t = now;
    const opsH = BIZ.filter((c) => opOn(c)).reduce((a, c) => a + opHeat(c), 0),
      law = cnt[BEA] ? 0.85 : 1,
      sjH = sujo > 40000 ? Math.min(2.5, (sujo - 40000) / 60000) : 0;
    POL.pj = Math.max(0, Math.min(100, POL.pj + opsH * law * (mhToday().pj || 1) * Math.min(dt, HMAX) + sjH * Math.min(dt, 24) - 1.5 * dt));
    POL.psi = Math.max(0, POL.psi - 5 * dt);
    POL.gni = Math.max(0, POL.gni - 5 * dt);
    if (wanted > 0) {
      if (!WT) WT = now;
      let d = 0;
      while (wanted > 0 && now - WT >= WDEC) {
        wanted--;
        WT += WDEC;
        d++;
      }
      if (d) {
        toast(`⏳ O tempo passou e a polícia acalmou: −${d} estrela${d > 1 ? "s" : ""}.`);
      }
    } else WT = 0;
    if (POL.pj >= 99.5 && !OP && !document.querySelector("dialog[open]")) raid();
    else save();
  }
  function raid() {
    const lost = Math.round(sujo * 0.5 * (1 - 0.25 * ((BS.lv || {}).cof || 0)) * (dogBase() ? Math.max(0.6, 1 - 0.03 * est(dogBase())[1]) : 1)),
      until = Date.now() + 12 * 3.6e6;
    let n = 0;
    sujo -= lost;
    BIZ.forEach((c) => {
      const b = BX[c.i];
      if (b && b.op && biz[c.i]) {
        const u2 = Date.now() + 12 * 3.6e6 * cvM(c, "rs");
        b.off = u2;
        b.ot = u2;
        n++;
      }
    });
    POL.pj = 40;
    wanted = wUp(wanted + 1);
    maxW = Math.max(maxW, wanted);
    save();
    hud();
    zone();
    golpes();
    polUI();
    ficha();
    polDlg(
      "raid",
      `A Judiciária entrou de madrugada no esconderijo${n ? ` e em ${n} cave${n > 1 ? "s" : ""} dos teus negócios` : ""}. Levaram ${eur(lost)} em dinheiro sujo${n ? " e as operações ilegais ficam fechadas durante 12 horas" : ""}. Mais uma estrela de procurado.`,
    );
  }
  function armyOn() {
    maxW = Math.max(maxW, 6);
    save();
    hud();
    golpes();
    polUI();
    ach();
    polDlg(
      "army",
      "Seis estrelas. O Coronel Brito pôs blindados nas pontes e um helicóptero por cima da Baixa. Até as estrelas baixarem, os golpes ficam muito mais difíceis e ninguém aceita subornos.",
    );
  }
  function polDlg(kind, msg) {
    const d = $("dPol");
    if (!d) return;
    const army = kind === "army";
    $("polBox").innerHTML =
      `<div class="cine pcine ${kind}"><div class="lbx t"></div>${polScene(kind)}<div class="lbx b"></div><div class="stamp">${army ? "EXÉRCITO NA RUA" : "RUSGA DA PJI"}</div></div><p class="hp">${esc(msg)}</p><button class="hgo" data-pclose>${army ? "🪖 Entendido" : "😤 Paciência"}</button>`;
    if (d.open) return;
    try {
      d.showModal();
    } catch (e) {}
    sfx("alarm");
  }
  function polScene(kind) {
    const u = "pz" + uid++,
      army = kind === "army";
    let s = `<svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1f"/><stop offset="1" stop-color="${army ? "#3d4a1e" : "#2b2d42"}"/></linearGradient></defs><rect width="360" height="170" fill="url(#${u})"/><g fill="#0d1230"><path d="M0 150V96h22V80h14v70ZM40 150V110h20V70l10-10 10 10v80ZM250 150V88h18V64h8v86ZM282 150V100h30v-12h12v62ZM330 150V84h30v66Z"/></g><rect y="150" width="360" height="20" fill="#151a2c"/>`;
    if (army)
      s += `<path d="M40 150Q180 40 320 150" stroke="#1c2346" stroke-width="10" fill="none"/><g transform="translate(110 150)">${tankSVG()}</g><g transform="translate(220 150)">${tankSVG()}</g><g class="heli" transform="translate(150 42)">${heliSVG()}</g><path class="spot" d="M178 50L140 150H216Z" fill="#fff6c2" opacity=".12"/>`;
    else
      s += `<rect x="140" y="82" width="80" height="68" fill="#1c2346" stroke="#2e3a6b"/><rect x="170" y="118" width="20" height="32" fill="#0b0d18"/><g transform="translate(50 152)">${copSVG("pji")}</g><g transform="translate(250 152)">${copSVG("pji")}</g><g fill="#f4f6f9">${[150, 166, 196, 212].map((x) => `<g transform="translate(${x} 150)"><circle cy="-22" r="5" fill="#2b2d42"/><path d="M-6-17h12l2 17h-16Z" fill="#141414"/><text y="-8" text-anchor="middle" font-size="5" fill="#ffd166">PJI</text></g>`).join("")}</g>`;
    return s + `<rect class="siren" width="360" height="170"/></svg>`;
  }
  function tankSVG() {
    return `<rect x="-34" y="-22" width="68" height="16" rx="4" fill="#4b5320"/><rect x="-16" y="-34" width="30" height="13" rx="4" fill="#5a6428"/><path d="M14-29h36" stroke="#3f4a1e" stroke-width="5" stroke-linecap="round"/><rect x="-38" y="-9" width="76" height="9" rx="4.5" fill="#20230e"/>${[-28, -14, 0, 14, 28].map((x) => `<circle cx="${x}" cy="-4.5" r="3.5" fill="#55592f"/>`).join("")}`;
  }
  function heliSVG() {
    return `<g class="rot"><path d="M-46-14H46" stroke="#20230e" stroke-width="3"/></g><path d="M-6-14v6" stroke="#20230e" stroke-width="3"/><ellipse cx="0" cy="0" rx="22" ry="10" fill="#4b5320"/><path d="M16-4l8 0 4 6-10 2Z" fill="#9ad4df"/><path d="M-20 0h-28l-4-6" stroke="#4b5320" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 10l-4 6h28l-4-6" stroke="#20230e" stroke-width="2" fill="none"/>`;
  }
  function polPen(g) {
    return Math.round(POL[g.ag || "psi"] / 8) + (g.pj ? Math.round(POL.pj / 20) : 0);
  }
  function bossB(t) {
    return t.filter((x) => x.c && x.sl === "p" && DUO[x.c.i]).length * 5;
  }
  function polAfter(g, win) {
    const ag = g.ag || "psi",
      a = Math.round(12 + (H ? H.alert : 30) / 4),
      out = [];
    POL[ag] = Math.min(100, POL[ag] + a);
    out.push(`${POLF[ag].e} ${POLF[ag].n} +${a}%`);
    if (g.pj) {
      const p = Math.round(win ? 10 + g.diff / 6 : 6);
      POL.pj = Math.min(100, POL.pj + p);
      out.push(`🕵️ PJI +${p}%`);
    }
    return out;
  }
  function lawyer() {
    const c = cnt[BEA] ? 1500 : 2500;
    if (POL.pj < 1) {
      toast("A Judiciária não tem nada contra vocês. Por agora.");
      return;
    }
    if (euros < c) {
      toast(`A advogada só aceita dinheiro limpo: ${eur(c)}.`);
      return;
    }
    euros -= c;
    POL.pj = Math.max(0, POL.pj - 30);
    save();
    hud();
    shop();
    polUI();
    sfx("coin");
    toast("⚖️ A Dra. Beatriz arquivou metade das provas. Investigação −30%.", "ok");
  }
  function leaveTown() {
    if (wanted < 5) {
      toast("Ainda não está assim tão mal.");
      return;
    }
    if (!canPay(8000)) {
      toast("Sair da cidade custa 8 000 €.");
      return;
    }
    const w = pay(8000);
    wanted = Math.max(0, wanted - 3);
    WT = Date.now();
    save();
    hud();
    golpes();
    shop();
    polUI();
    ficha();
    sfx("coin");
    toast(`🚐 Uma semana escondidos em Vigo, paga com dinheiro ${w}. −3 estrelas.`, "ok");
  }
  /* Dupla Venera e mensagens */
  function duoUI() {
    const el = $("duo");
    if (!el) return;
    el.innerHTML = [20, 5]
      .map((i) => {
        const c = D[i],
          d = DUO[i],
          ok = !!cnt[i];
        return `<div class="duc ${ok ? "on" : ""}"><span class="dim">${pic(c)}</span><div><strong>${ok ? "✅" : "📵"} ${esc(c.nm)}</strong><p>${esc(ok ? d.back : d.away)}</p><small>${ok ? "Chefe no terreno: +5% nos golpes em que entra." : "🔍 Procura a carta nos pacotes ou no mercado negro."}</small></div></div>`;
      })
      .join("");
  }
  function bossMsg(g) {
    const b = BOSS[g.id];
    if (!b) return "";
    const i = b[0] === "R" ? 20 : 5,
      ok = !!cnt[i],
      nm = DUO[i].who;
    return `<div class="sms"><span class="sav">${pic(D[i])}</span><div><small>${ok ? `💬 ${nm}` : `🔒 ${nm} · ${i === 20 ? "número privado" : "mensagem cifrada"}`}</small><p>${esc(b[1])}</p></div></div>`;
  }
  function polLine(g) {
    const f = POLF[g.ag || "psi"];
    return `<p class="pline"><span style="--pc:${f.col}">${f.e} ${f.n}</span>${g.pj ? `<span style="--pc:${POLF.pji.col}">🕵️ PJI investiga</span>` : ""}${wanted >= 6 ? `<span style="--pc:${POLF.army.col}">🪖 Exército</span>` : ""}<em>${esc(f.tip)}</em></p>`;
  }
  /* imprevistos com polícia e heróis */
  function pickEv() {
    const g = H.g,
      ag = g.ag || "psi",
      pool = HEV.slice(),
      r = Math.random();
    if (wanted >= 6 && r < 0.45)
      return {
        e: "🪖",
        t: "Um blindado do exército fecha a rua de saída e um helicóptero varre o quarteirão com o holofote.",
        o: [
          ["🕳️ Fugir pelo esgoto", 2],
          ["🎭 Fingir que são figurantes de um filme", 3],
          ["💪 Abrir caminho à força", 1],
        ],
      };
    const heroes = D.filter((c) => c.f === "S" && c.lk.hero);
    if (wanted >= 2 && r < 0.28) {
      const h = heroes[Math.floor(Math.random() * heroes.length)],
        o = [
          ["🏃 Fugir pelas traseiras", 2],
          ["💬 Dizer que é uma rodagem de Hollywood", 3],
          ["💪 Enfrentá-lo", 1],
        ];
      if (cnt[h.i]) o.unshift([`🃏 Usar o que sabes sobre ${h.nk}`, -1]);
      return { e: "🦸", t: `${h.nm} aterra no telhado e espreita pela clarabóia. ${h.bio.split(". ")[0]}.`, o, hero: h };
    }
    if (r < 0.5) {
      const P = {
        psi: {
          e: "🚓",
          t: "Uma patrulha da PSI para no semáforo mesmo em frente à porta.",
          o: [
            ["😐 Ficar quieto e esperar o verde", 0],
            ["🚗 Sair pela garagem das traseiras", 2],
            ["💬 Pedir indicações aos agentes", 3],
          ],
        },
        gni: {
          e: "🚙",
          t: "A GNI montou uma operação stop na única estrada de saída.",
          o: [
            ["🗺️ Atalho por um caminho de terra", 2],
            ["📄 Mostrar papéis em ordem", 3],
            ["⏳ Esperar que levantem a operação", 0],
          ],
        },
      };
      pool.push(P[ag]);
      if (g.pj)
        pool.push({
          e: "🕵️",
          t: "A PJI tem o telemóvel do motorista sob escuta e acabou de ouvir a palavra cofre.",
          o: [
            ["📵 Deitar os telemóveis ao rio", 0],
            ["🗣️ Falar em código sobre bacalhau", 3],
            ["🔀 Mudar de plano à pressa", 2],
          ],
        });
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const FORKG = [
    {
      q: "Saíram com o saque. A GNI conhece estas estradas melhor do que ninguém.",
      o: [
        { n: "🛣️ Pela autoestrada", d: "Rápido, mas cheio de radares e patrulhas.", s: 0 },
        { n: "🌲 Pelos caminhos de terra", d: "Lento e escondido, só para quem aguenta a viagem.", s: 1 },
      ],
    },
    {
      q: "Há uma operação stop mais à frente. Como passam?",
      o: [
        { n: "🚜 Pelos campos", d: "Sem estrada nenhuma. Conta a resistência.", s: 1 },
        { n: "🤫 Devagar, de luzes apagadas", d: "Só passa quem for discreto.", s: 2 },
      ],
    },
  ];
  function forks() {
    return H && H.g && H.g.ag === "gni" ? FORKG : FORKS;
  }
  function chaseCars(nc) {
    const g = H.g,
      ag = g.ag || "psi",
      l = [...Array(nc)].map(() => ag);
    if (g.pj) l.push("pji");
    if (wanted >= 6 || g.army) l.push("army");
    return l.slice(0, 4);
  }
  /* comida */
  function foodArt(c, u) {
    const L = c.lk,
      col = L.col,
      c2 = L.c2;
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}bg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#ffe2b8"/><stop offset=".55" stop-color="#ff8c42"/><stop offset="1" stop-color="#7a2604"/></radialGradient><linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(col, 0.55)}"/><stop offset=".32" stop-color="${shade(col, 1.3)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, 0.5)}"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d96a1"/><stop offset=".45" stop-color="#f4f6f9"/><stop offset="1" stop-color="#6b737d"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}bg)"/><g opacity=".16" fill="#fff">${Array.from(
      { length: 12 },
      (_, k) => {
        const a = (k / 12) * Math.PI * 2,
          b = ((k + 0.45) / 12) * Math.PI * 2;
        return `<path d="M100 120L${(100 + 170 * Math.cos(a)).toFixed(0)} ${(120 + 170 * Math.sin(a)).toFixed(0)}L${(100 + 170 * Math.cos(b)).toFixed(0)} ${(120 + 170 * Math.sin(b)).toFixed(0)}Z"/>`;
      },
    ).join("")}</g><ellipse cx="100" cy="214" rx="72" ry="10" fill="#000" opacity=".25"/>`;
    const T = (t, y, sz, fill) =>
        t
          ? `<text x="100" y="${y}" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="${sz}" fill="${fill || "#fff"}" letter-spacing=".5">${esc(t)}</text>`
          : "",
      shine = (x, y, h) => `<rect x="${x}" y="${y}" width="7" height="${h}" rx="3.5" fill="#fff" opacity=".22"/>`;
    const S = {
      can: () =>
        `<rect x="62" y="56" width="76" height="154" rx="10" fill="url(#${u}m)"/><ellipse cx="100" cy="58" rx="38" ry="8" fill="url(#${u}s)"/><ellipse cx="100" cy="57" rx="30" ry="5" fill="#c9ced6"/><path d="M92 55h16" stroke="#6b737d" stroke-width="3" stroke-linecap="round"/><rect x="62" y="198" width="76" height="10" fill="url(#${u}s)" opacity=".85"/><path d="M62 124Q100 104 138 124V150Q100 130 62 150Z" fill="${c2}"/>${T(L.lb, 108, 17)}${T(L.lb2, 178, 17, c2)}${shine(70, 64, 132)}`,
      slim: () =>
        `<rect x="72" y="40" width="56" height="170" rx="8" fill="url(#${u}m)"/><ellipse cx="100" cy="42" rx="28" ry="6" fill="url(#${u}s)"/><path d="M72 96l56 28v40l-56-28Z" fill="${c2}"/><path d="M98 112l-12 24h10l-6 20 18-28H98l6-16Z" fill="#ffd166"/>${T(L.lb, 84, 14)}${T(L.lb2, 196, 14)}${shine(78, 48, 154)}`,
      tube: () =>
        `<rect x="66" y="44" width="68" height="166" rx="12" fill="url(#${u}m)"/><ellipse cx="100" cy="47" rx="34" ry="9" fill="${shade(c2, 0.8)}"/><ellipse cx="100" cy="44" rx="34" ry="8" fill="${c2}"/><g transform="translate(100 120)"><path d="M-28 2Q0-24 28 2Q0 18-28 2Z" fill="#ffd166" stroke="#c98f1c" stroke-width="2"/><circle cx="-8" cy="-3" r="1.7" fill="#c98f1c"/><circle cx="7" cy="1" r="1.7" fill="#c98f1c"/><circle cx="0" cy="-8" r="1.4" fill="#c98f1c"/></g>${T(L.lb, 170, 15)}${shine(74, 54, 146)}`,
      cup: () =>
        `<ellipse cx="100" cy="190" rx="66" ry="14" fill="#f4f1ea"/><ellipse cx="100" cy="186" rx="50" ry="9" fill="#e3ddd4"/><path d="M58 106h84l-10 76q-32 10-64 0Z" fill="${c2}"/><path d="M142 118q28 0 24 22t-28 18" stroke="${c2}" stroke-width="9" fill="none"/><ellipse cx="100" cy="106" rx="42" ry="9" fill="#3b1f0b"/><ellipse cx="94" cy="105" rx="24" ry="4" fill="#b07a3b" opacity=".7"/><rect x="60" y="130" width="80" height="22" fill="${col}"/>${T(L.lb, 146, 13)}${[86, 100, 114].map((x) => `<path class="stm" d="M${x} 94q-8-12 0-24t0-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>`).join("")}`,
      bottle: () =>
        `<path d="M88 28h24v34q0 10 10 22q8 10 8 26v86q0 12-12 12H82q-12 0-12-12v-86q0-16 8-26q10-12 10-22Z" fill="url(#${u}m)"/><rect x="86" y="20" width="28" height="13" rx="3" fill="${c2}"/><rect x="70" y="124" width="60" height="64" fill="#f4f1ea"/><rect x="70" y="124" width="60" height="10" fill="${c2}"/>${T(L.lb, 156, 13, col)}${T(L.lb2, 176, 13, c2)}${shine(76, 92, 110)}`,
      water: () =>
        `<path d="M86 22h28v30q0 8 12 20q8 10 8 26v98q0 12-12 12H78q-12 0-12-12V98q0-16 8-26q12-12 12-20Z" fill="url(#${u}m)" opacity=".92"/><rect x="84" y="14" width="32" height="12" rx="3" fill="#c9ced6"/><rect x="66" y="128" width="68" height="44" fill="${c2}"/>${T(L.lb, 155, 10, col)}<g fill="#fff" opacity=".55">${[
          [84, 110, 3],
          [110, 100, 2.5],
          [96, 186, 3.5],
          [118, 192, 2],
          [90, 80, 2],
        ]
          .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
          .join("")}</g>${shine(72, 80, 124)}`,
      liq: () =>
        `<path d="M80 40h40v30q22 10 22 40v84q0 14-14 14H72q-14 0-14-14v-84q0-30 22-40Z" fill="url(#${u}m)"/><rect x="82" y="26" width="36" height="18" rx="4" fill="${c2}"/><path d="M62 128h76v50H62Z" fill="${c2}"/><path d="M70 136h60v34H70Z" fill="#1c0f05"/>${T(L.lb, 158, 12, c2)}${shine(68, 92, 104)}`,
      wine: () =>
        `<path d="M90 16h20v56q0 8 10 16q12 10 12 30v86q0 14-14 14H82q-14 0-14-14v-86q0-20 12-30q10-8 10-16Z" fill="url(#${u}m)"/><rect x="88" y="10" width="24" height="28" rx="3" fill="${c2}"/><rect x="72" y="134" width="56" height="58" fill="#f4ecd8" stroke="${c2}" stroke-width="2"/>${T("SANDEMÓNIO", 150, 7, "#3a0d1c")}${T(L.lb, 178, 20, "#8e1b3a")}${shine(78, 100, 104)}`,
      bun: () =>
        `<path d="M24 98h152l-10 104H34Z" fill="#f4f6f9"/><path d="M24 98l10-12h132l10 12Z" fill="${c2}"/>${T(L.lb, 122, 15, c2)}<path d="M40 176Q40 134 100 130Q160 134 160 176Q160 196 100 198Q40 196 40 176Z" fill="${col}"/><path d="M50 172Q100 152 150 172" stroke="${c2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M54 150Q100 136 146 150" stroke="#fff" stroke-width="3" opacity=".3" fill="none"/>`,
      plate: () =>
        `<ellipse cx="100" cy="176" rx="88" ry="30" fill="#f4f1ea"/><ellipse cx="100" cy="172" rx="72" ry="22" fill="#b5321e"/><g fill="#f2c14e">${[
          [34, 170],
          [164, 166],
          [42, 182],
          [158, 182],
          [100, 194],
        ]
          .map(
            ([x, y], k) => `<rect x="${x - 14}" y="${y - 3}" width="28" height="7" rx="3" transform="rotate(${k * 23 - 30} ${x} ${y})"/>`,
          )
          .join(
            "",
          )}</g><rect x="56" y="116" width="88" height="48" rx="8" fill="#e9c46a"/><path d="M56 132h88" stroke="#8e3b1e" stroke-width="7"/><path d="M56 146h88" stroke="#d98a8a" stroke-width="5"/><path d="M52 118q48-14 96 0v12q-10 8-14 0-8 10-16 0-8 10-16 0-8 10-16 0-8 10-16 0-8 10-16 0Z" fill="#ffd166"/><ellipse cx="100" cy="112" rx="28" ry="12" fill="#fff"/><circle cx="102" cy="110" r="8" fill="#ffb703"/><path d="M60 118q40 20 80 0" stroke="#c0392b" stroke-width="5" fill="none" opacity=".75"/>`,
      nata: () =>
        `<g transform="translate(100 150)"><ellipse rx="68" ry="44" fill="#a9701c"/><ellipse rx="60" ry="38" fill="#d89a3a"/><ellipse ry="30" rx="50" cy="-2" fill="#f6d36b"/><g fill="#5c3410" opacity=".8">${[
          [-22, -10, 9],
          [8, -14, 7],
          [24, 6, 8],
          [-6, 10, 6],
          [-30, 8, 5],
          [14, -2, 4],
        ]
          .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`)
          .join(
            "",
          )}</g><g fill="#7a4a12" opacity=".6">${Array.from({ length: 22 }, (_, k) => `<circle cx="${(rnd(k * 3 + 1) * 80 - 40).toFixed(0)}" cy="${(rnd(k * 7 + 2) * 44 - 24).toFixed(0)}" r=".9"/>`).join("")}</g></g>`,
      bowl: () =>
        `<g fill="${col}" stroke="#c98f1c" stroke-width="1.2">${Array.from({ length: 16 }, (_, k) => `<ellipse cx="${(62 + rnd(k * 5) * 76).toFixed(0)}" cy="${(126 + rnd(k * 9 + 1) * 20).toFixed(0)}" rx="8" ry="6"/>`).join("")}</g><path d="M34 140h132q-6 54-66 54t-66-54Z" fill="${c2}"/><path d="M34 140h132" stroke="${shade(c2, 1.3)}" stroke-width="4"/><path d="M52 156q48 22 96 0" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>`,
      cone: () =>
        `<path d="M74 120h52l-26 92Z" fill="#d89a3a"/><path d="M78 132l40 18M76 150l36 18M84 168l24 12M122 132l-40 18M124 150l-36 18" stroke="#a9701c" stroke-width="2"/><circle cx="100" cy="104" r="32" fill="${col}"/><path d="M68 108q8-40 64-4q-6 18-14 10q-6 10-12 0q-8 10-14 0q-8 10-14 0q-6 8-10-6Z" fill="${c2}"/>${T(L.lb, 62, 14, "#fff")}`,
      sand: () =>
        `<path d="M30 150Q30 108 100 104Q170 108 170 150Z" fill="#e9c46a"/><path d="M28 152h144v10q-70 10-144 0Z" fill="${col}"/><path d="M30 158q20-8 40 0t40 0 40 0 22 0" stroke="#5a2a0a" stroke-width="5" fill="none"/><path d="M30 166h140q-4 26-70 26t-70-26Z" fill="#d9a441"/><g fill="#fff" opacity=".5">${[
          [70, 124],
          [100, 118],
          [130, 126],
        ]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="2"/>`)
          .join("")}</g><path d="M150 112q14-12 10-30" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    };
    return s + (S[L.ty] || S.can)() + `</svg>`;
  }
  function capeSVG(L) {
    return `<path d="M58 178Q22 198 8 240H192Q178 198 142 178Z" fill="${L.cp}"/><path d="M58 178Q22 198 8 240M142 178Q178 198 192 240" stroke="${shade(L.cp, 1.35)}" stroke-width="2" fill="none" opacity=".6"/><path d="M58 172Q100 150 142 172L152 160Q100 136 48 160Z" fill="${shade(L.cp, 0.72)}"/>`;
  }
  function emblemSVG(L) {
    const S = {
      G: `<text y="5.5" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="15" fill="#2b2d42">G</text>`,
      gull: `<path d="M-11-1q5-6 11 0q6-6 11 0" stroke="#141414" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
      flame: `<path d="M0-11q9 8 5 14q4-2 4-6q4 6 0 12q-4 4-9 4q-6 0-8-6q-2-6 4-10q0 4 2 4q-2-6 2-12Z" fill="#c0392b"/>`,
      bolt: `<path d="M3-11l-10 12h7l-4 10 11-13h-7l3-9Z" fill="#1f3d7a"/>`,
      wave: `<path d="M-11-2q3-5 6 0t6 0 6 0 6 0M-11 4q3-5 6 0t6 0 6 0 6 0" stroke="#fff" stroke-width="2.2" fill="none"/>`,
      tile: `<rect x="-8" y="-9" width="16" height="16" fill="#1f4e9c"/><path d="M0-9l8 8-8 8-8-8Z" fill="#f4f6f9"/><circle cy="-1" r="2.6" fill="#1f4e9c"/>`,
    };
    return `<g transform="translate(100 200) scale(.85)"><path d="M-17-13h34l-4 15-13 12-13-12Z" fill="${L.ec}" stroke="${shade(L.ec, 0.6)}" stroke-width="1.6"/>${S[L.sy] || ""}</g>`;
  }
  function maskSVG(L) {
    return `<path fill-rule="evenodd" d="M65 104Q71 93 86 96Q96 98 100 103Q104 98 114 96Q129 93 135 104Q135 117 120 119Q108 120 100 113Q92 120 80 119Q65 117 65 104ZM75.5 108a8.5 5.2 0 1 0 17 0a8.5 5.2 0 1 0-17 0ZM107.5 108a8.5 5.2 0 1 0 17 0a8.5 5.2 0 1 0-17 0Z" fill="${L.mk || "#111"}"/>`;
  }
  /* ---------- interface: negócios ---------- */
  let bzCur = -1,
    bzMode = "";
  function bizDlg(i, mode) {
    const c = D[i];
    if (!biz[i]) return;
    bzCur = i;
    bzMode = mode || "";
    const b = BX[i] || {},
      m = mgrC(c),
      op = b.op ? OPT[b.op] : null,
      off = b.off > Date.now();
    let h = `<div class="bzh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><small>📍 ${esc(c.pl)} · ${esc(c.r)} · Nível ${lvl(c)}</small><h2 class="hti">${esc(c.nm)}</h2></div></div>`;
    if (mode === "mgr") {
      const used = new Set(
          Object.keys(BX)
            .filter((k) => biz[k] && +k !== i && BX[k].m != null)
            .map((k) => BX[k].m),
        ),
        list = D.filter((x) => !x.kind && cnt[x.i] && (x.f !== "S" || x.lk.anti) && !used.has(x.i)).sort((a, b2) => {
          const ea = est(a),
            eb = est(b2);
          return eb[0] + eb[3] - (ea[0] + ea[3]);
        });
      h += `<h3 class="hq">👔 Escolher gerente</h3><p class="hbase">Astúcia e Lábia sobem o rendimento e baixam a taxa de lavagem. Astúcia também esconde a operação da cave.</p><div class="eql">${
        list
          .map((x) => {
            const e = est(x),
              p = Math.round(((e[0] + e[3]) / 2) * 3);
            return `<button class="eqo ${b.m === x.i ? "on" : ""}" data-bzm="${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>Astúcia ${e[0]} · Lábia ${e[3]} · +${p}% rendimento</small></span>${b.m === x.i ? "<em>✓</em>" : ""}</button>`;
          })
          .join("") || `<p class="eqb">Precisas de cartas de pessoas para pôr a gerir.</p>`
      }</div><div class="hrow2">${m ? `<button class="bb" data-bzm="-1">Tirar gerente</button>` : ""}<button class="bb" data-bzback>Voltar</button></div>`;
      $("bzBox").innerHTML = h;
      return;
    }
    if (mode === "op") {
      opBuilder(i);
      return;
    }
    if (mode === "opold") {
      h += `<h3 class="hq">☠️ Montar operação na cave</h3><p class="hbase">Rende dinheiro sujo e faz subir a investigação da PJI. Com 100%, há rusga.</p><div class="apps">${Object.entries(
        OPT,
      )
        .filter(([k, o]) => !o.z || o.z.includes(c.pl))
        .map(([k, o]) => {
          const v = Math.round(c.bz.inc * o.k * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c)),
            lock = rank() < o.rk;
          return `<button class="app" data-bzop="${k}" ${lock || euros < o.cost ? "disabled" : ""}><strong>${o.n}</strong><span>${esc(o.d)} ${lock ? `🔒 Só para ${RANKS[o.rk][1]}.` : `+${eur(v)} sujos/h · investigação +${o.h.toLocaleString("pt-PT")}/h`}</span><b>${eur(o.cost)}</b></button>`;
        })
        .join("")}</div><button class="bb" data-bzback>Voltar</button>`;
      $("bzBox").innerHTML = h;
      return;
    }
    const p = Math.floor(pend(c)),
      la = lavAvail(c),
      op1 = Math.floor(opPend(c));
    h += `<div class="bzg">
   <div class="bzs"><strong>💶 Rendimento limpo</strong><p><b>${eur(bInc(c))}/h</b> · acumula até ${HMAX} h</p><button class="bb col" data-col="${i}" ${p < 1 && op1 < 1 ? "disabled" : ""}>Recolher ${eur(p)}${op1 ? ` + ${eur(op1)} sujos` : ""}</button></div>
   <div class="bzs"><strong>🧺 Lavagem</strong><p>Lava <b>${eur(lavCap(c))}/h</b> com taxa de <b>${lavFee(c)}%</b>. Disponível agora: <b>${eur(la)}</b>.</p><button class="bb lavb" data-lav="${i}" ${la < 1 || sujo < 1 ? "disabled" : ""}>Lavar ${eur(Math.min(la, Math.floor(sujo)))} sujos</button></div>
   <div class="bzs"><strong>👔 Gerente</strong>${m ? `<div class="bzm"><span class="im">${pic(m)}</span><p><b>${esc(m.nm)}</b><br>+${Math.round((mgrMult(c) - 1) * 100)}% rendimento · −${Math.round(mgrS(c, 3) / 2)}% taxa</p></div>` : `<p>Ninguém a gerir. Um bom gerente sobe o rendimento e baixa a taxa de lavagem.</p>`}<button class="bb" data-bzmode="mgr">${m ? "Trocar gerente" : "Escolher gerente"}</button></div>
   <div class="bzs ${op ? "ilg" : ""}"><strong>☠️ Operação na cave</strong>${op ? `<p>${op.n}: <b>${eur(opInc(c))} sujos/h</b> · investigação +${opHeat(c).toLocaleString("pt-PT")}/h${off ? `<br>🚨 Fechada pela PJI até às ${new Date(b.off).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}` : ""}</p><button class="bb" data-bzop="">Desmontar</button>` : hasCave(c) ? `<p>A cave está vazia. Podes montar contrafação, contrabando, jogo ilegal, tráfico ou um negócio obscuro desta zona.</p><button class="bb buy" data-bzmode="op">Montar operação</button>` : `<p>Este negócio não tem cave. Rende só dinheiro limpo.</p>`}</div>
  </div><p class="hbase">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b> · 💵 Sujo: <b>${eur(Math.floor(sujo))}</b> · 💶 Limpo: <b>${eur(euros)}</b></p><button class="hx" data-bzclose>Fechar</button>`;
    $("bzBox").innerHTML = h;
    if (!$("dBiz").open) {
      try {
        $("dBiz").showModal();
      } catch (e) {}
    }
  }
  function bizMgr(i, ci) {
    const b = (BX[i] = BX[i] || {});
    if (ci < 0) {
      delete b.m;
      toast("👔 O negócio ficou sem gerente.");
    } else {
      for (const k in BX) if (BX[k] && BX[k].m === ci) delete BX[k].m;
      b.m = ci;
      toast(`👔 ${D[ci].nm} é agora gerente do ${D[i].nm}.`, "ok");
      sfx("lock");
    }
    save();
    hud();
    zone();
    ach();
    bizDlg(i);
  }
  /* ---------- interface: polícia ---------- */
  function badge(k) {
    const f = POLF[k];
    return `<svg viewBox="0 0 60 64" aria-hidden="true"><path d="M30 2L56 10V30Q56 50 30 62Q4 50 4 30V10Z" fill="${f.col}" stroke="${f.c2}" stroke-width="3"/><path d="M30 9L49 15V30Q49 45 30 55Q11 45 11 30V15Z" fill="none" stroke="${f.c2}" stroke-width="1.2" opacity=".6"/><text x="30" y="${k === "army" ? 40 : 38}" text-anchor="middle" font-family="Righteous,Inter,sans-serif" font-size="${k === "army" ? 22 : 15}" fill="${f.c2}">${k === "army" ? "★" : f.n}</text></svg>`;
  }
  function polUI() {
    const el = $("pol");
    if (!el) return;
    const nx = wanted > 0 && WT ? Math.max(0, WDEC - (Date.now() - WT)) : 0,
      hh = Math.floor(nx / 3.6e6),
      mm = Math.floor((nx % 3.6e6) / 6e4);
    el.innerHTML = `<div class="pwant ${wanted >= 6 ? "army" : ""}"><div><small>Nível de procurado</small><b>${stars(wanted)}</b></div><p>${wanted >= 6 ? "🪖 O exército está na rua. Ninguém aceita subornos." : wanted ? `⏳ Menos uma estrela daqui a ${hh} h ${String(mm).padStart(2, "0")} min sem novos golpes.` : "Ninguém anda atrás de vocês. Por agora."}</p></div>
  <div class="pgrid">${["psi", "gni", "pji", "army"]
    .map((k) => {
      const f = POLF[k],
        v = k === "army" ? (wanted >= 6 ? 100 : 0) : Math.round(POL[k === "pji" ? "pj" : k]),
        on = k === "army" ? wanted >= 6 : v > 0;
      return `<div class="pfc ${on ? "on" : ""} ${k}" style="--pc:${f.col}"><div class="pfh">${badge(k)}<div><strong>${f.n}</strong><small>${esc(f.full)}</small></div></div><p>${esc(f.area)}</p><p class="ptip">${esc(f.tip)}</p>${k === "army" ? `<div class="pmeter"><i style="width:${v}%"></i><span>${wanted >= 6 ? "Na rua" : "No quartel"}</span></div>` : `<div class="pmeter"><i style="width:${v}%"></i><span>${k === "pji" ? "Investigação" : "Atenção"} ${v}%</span></div>`}</div>`;
    })
    .join("")}</div>
  <div class="polact"><button class="bb buy" data-pact="hide" ${!wanted || !canPay(HIDE) ? "disabled" : ""}>🕶️ Esconder −1★ · ${eur(HIDE)}</button><button class="bb buy" data-pact="bribe" ${!wanted || wanted >= 6 || !canPay(3000 * wanted) ? "disabled" : ""}>💼 Subornar · ${eur(3000 * Math.max(1, wanted))}</button><button class="bb buy" data-pact="law" ${POL.pj < 1 || euros < (cnt[BEA] ? 1500 : 2500) ? "disabled" : ""}>⚖️ Advogada −30% PJI · ${eur(cnt[BEA] ? 1500 : 2500)}</button><button class="bb buy" data-pact="leave" ${wanted < 5 || !canPay(8000) ? "disabled" : ""}>🚐 Fugir para Vigo −3★ · 8 000 €</button></div>
  <p class="hbase">Subornos, esconderijos e fugas pagam-se primeiro com dinheiro sujo. A advogada só aceita dinheiro limpo.</p>`;
  }
  /* ---------- intro ---------- */
  function opSky() {
    let st =
      Array.from(
        { length: 60 },
        (_, k) =>
          `<circle class="tw" cx="${(rnd(k * 7 + 3) * 400).toFixed(0)}" cy="${(rnd(k * 11 + 5) * 300).toFixed(0)}" r="${(rnd(k * 13) * 1.1 + 0.3).toFixed(1)}" fill="#fff" style="animation-delay:${(rnd(k) * 3).toFixed(2)}s"/>`,
      ).join("") +
      `<defs><radialGradient id="omn"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs><circle cx="330" cy="70" r="40" fill="url(#omn)"/><circle cx="330" cy="70" r="16" fill="#f4f1de"/><circle cx="337" cy="64" r="14" fill="#140f3a"/>`;
    let s = `<defs><linearGradient id="orv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b5e"/><stop offset="1" stop-color="#04061a"/></linearGradient></defs>`;
    s += `<path d="M0 214Q50 190 110 204T240 196T400 206V300H0Z" fill="#1a1240"/>`;
    s += `<g fill="#0a0822"><path d="M96 224V146h5v-10h3v-14h2v-8h2v-8l2-6 2 6v8h2v8h2v14h3v10h5v78Z"/><path d="M150 224V176h10v-20h14v20h8v-20h14v20h10v48Z"/><path d="M0 224V186h18v-10h16v12h14v-16h18v18h14v34ZM120 224V190h16v-8h14v42Z"/></g><path d="M110 92v-6M107 89h6" stroke="#0a0822" stroke-width="1.6"/>`;
    const win = [];
    for (let k = 0; k < 26; k++) {
      const x = 4 + (k % 13) * 16 + (k > 12 ? 6 : 0),
        y = 192 + Math.floor(k / 13) * 12;
      if (x > 90 && x < 124) continue;
      win.push(
        `<rect class="wl" x="${x}" y="${y}" width="5" height="6" fill="#ffd38a" style="animation-delay:${(rnd(k * 5) * 5).toFixed(1)}s"/>`,
      );
    }
    s +=
      win.join("") +
      `<g fill="#ffd38a"><rect x="107" y="160" width="6" height="8" rx="3" class="wl"/><rect x="107" y="180" width="6" height="8" rx="3"/></g>`;
    s += `<rect x="0" y="224" width="400" height="76" fill="url(#orv)"/>`;
    const ay = (x) => {
      const t = (x - 222) / 156;
      return 246 - 312 * t * (1 - t);
    };
    s += `<g fill="none" stroke="#0a0822" stroke-linecap="round"><path d="M222 246Q300 90 378 246" stroke-width="9"/><path d="M230 242Q300 100 370 242" stroke-width="2.5" stroke="#241b55"/><path d="M200 168H400" stroke-width="6"/><path d="M214 224H392" stroke-width="5"/>${[236, 252, 268, 284, 316, 332, 348, 364].map((x) => `<path d="M${x} 168V${ay(x).toFixed(0)}" stroke-width="2"/>${ay(x) < 224 ? `<path d="M${x} ${ay(x).toFixed(0)}V224" stroke-width="1.2"/>` : ""}`).join("")}<path d="M214 168v58M386 168v58" stroke-width="7"/></g>`;
    s += `<g fill="#ffd38a" opacity=".85">${[210, 250, 290, 330, 370].map((x) => `<circle cx="${x}" cy="164" r="1.8"/>`).join("")}</g>`;
    s += `<g class="rf" fill="#ffd38a" opacity=".55">${[10, 34, 60, 128, 160, 190, 236, 280, 330, 372].map((x, k) => `<rect x="${x}" y="${232 + (k % 3) * 8}" width="${10 + (k % 4) * 5}" height="2" rx="1"/>`).join("")}</g>`;
    s += `<g class="boat"><path d="M0 252q20 8 40 0l-4 6H4Z" fill="#0a0822"/><path d="M18 252V226" stroke="#0a0822" stroke-width="1.6"/><rect x="10" y="228" width="18" height="16" fill="#241b55"/></g>`;
    return [st, s];
  }
  const SYM = ["💰", "🌉", "🍷", "🐉", "🎯", "💎"];
  let OP = null;
  function introRun(force) {
    const el = $("opening");
    if (!el) return;
    if (!force && navigator.webdriver && !/intro/.test(location.search)) return el.remove();
    {
      const o = opSky();
      $("opStars").innerHTML = o[0];
      $("opSky").innerHTML = o[1];
    }
    el.hidden = false;
    document.documentElement.classList.add("noscroll");
    const tr9 = IN.d !== today();
    OP = {
      k: 0,
      st: [0, 0, 0],
      pos: [0, 1.7, 3.4],
      sp: tr9 ? [2.3, 2.8, 3.3] : [6, 7.5, 9],
      stop: [false, false, false],
      raf: 0,
      t: performance.now(),
      done: false,
      first: tr9,
    };
    $("opBtn").onclick = null;
    $("opBtn").textContent = "🎰 Parar o rolo 1";
    $("opMsg").textContent = tr9
      ? "🎯 Tentativa do dia: para os três rolos no mesmo símbolo e ganhas um pacote."
      : "A tentativa de hoje já foi usada. Joga por diversão: amanhã há outra.";
    el.classList.toggle("splash", !tr9 && !force);
    if (!tr9 && !force) setTimeout(introEnd, RM ? 500 : 1400);
    $("opReels").innerHTML = [0, 1, 2]
      .map(
        (k) =>
          `<div class="reel"><div class="strip" id="strip${k}">${[...SYM, ...SYM, SYM[0]].map((s) => `<span>${s}</span>`).join("")}</div></div>`,
      )
      .join("");
    $("opStat").textContent = `🎴 ${PB.n} pacote${PB.n === 1 ? "" : "s"} por abrir · ${stars(wanted)} · 💵 ${eur(Math.floor(sujo))} sujos`;
    const loop = (now) => {
      if (!OP) return;
      const dt = Math.min(0.05, (now - OP.t) / 1000);
      OP.t = now;
      [0, 1, 2].forEach((k) => {
        if (OP.stop[k]) return;
        OP.pos[k] = (OP.pos[k] + OP.sp[k] * dt) % SYM.length;
        const s = $("strip" + k);
        if (s) s.style.transform = `translateY(${(-OP.pos[k] * 64).toFixed(1)}px)`;
      });
      OP.raf = requestAnimationFrame(loop);
    };
    OP.raf = requestAnimationFrame(loop);
  }
  function introTap() {
    if (!OP || OP.done) return;
    const k = OP.k;
    if (k > 2) return;
    OP.stop[k] = true;
    if (k === 0 && OP.first && IN.d !== today()) {
      IN.d = today();
      save();
    }
    const v = Math.round(OP.pos[k]) % SYM.length;
    OP.st[k] = v;
    const s = $("strip" + k);
    if (s) {
      s.style.transition = "transform .35s cubic-bezier(.2,1.6,.4,1)";
      s.style.transform = `translateY(${-v * 64}px)`;
    }
    tone(392 + k * 120, 0.12, "square", 0.05);
    OP.k++;
    $("opBtn").textContent = OP.k < 3 ? `🎰 Parar o rolo ${OP.k + 1}` : "🔓 A abrir…";
    if (OP.k === 3) {
      OP.done = true;
      setTimeout(introResult, 450);
    }
  }
  function introResult() {
    const [a, b, c] = OP.st,
      three = a === b && b === c,
      two = !three && (a === b || b === c || a === c),
      day = today(),
      first = OP.first;
    let msg;
    if (first) {
      IN.d = day;
      if (three) {
        PB.n++;
        IN.w = day;
        ST.rlt = (ST.rlt || 0) + 1;
        mEv("roleta", 1);
        msg = "🎯 Acertaste! Três iguais: pacote extra para hoje 🎴";
      } else if (two) {
        euros += 150;
        msg = "Dois iguais: +150 € limpos para começar o dia";
      } else {
        euros += 50;
        msg = "O cofre abriu: +50 € limpos de bom dia";
      }
      save();
      hud();
    } else
      msg = three
        ? "Três iguais! Mas a tentativa de hoje já foi usada. Amanhã conta."
        : "Bem-vindo de volta à Invicta. A tentativa do pacote volta amanhã.";
    $("opMsg").textContent = msg;
    $("opening").classList.add("opdone");
    todayUI();
    sfx(three ? "Mítica" : two ? "Rara" : "coin");
    if (three) confettiOp();
    $("opBtn").textContent = "Entrar na Invicta ➜";
    $("opBtn").onclick = introEnd;
    setTimeout(introEnd, RM ? 1800 : 3200);
  }
  function confettiOp() {
    if (RM) return;
    const box = $("opening");
    for (let k = 0; k < 40; k++) {
      const d = document.createElement("i");
      d.className = "opc";
      d.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;background:${["#ff3cac", "#ffd200", "#00e0a0", "#2b86c5"][k % 4]};animation-delay:${(Math.random() * 0.6).toFixed(2)}s`;
      box.appendChild(d);
    }
  }
  function introEnd() {
    const el = $("opening");
    if (!el || el.classList.contains("bye")) return;
    if (OP) cancelAnimationFrame(OP.raf);
    OP = null;
    el.classList.add("bye");
    document.documentElement.classList.remove("noscroll");
    setTimeout(() => {
      el.hidden = true;
      el.classList.remove("bye", "opdone", "splash");
      polTick();
      if (WELQ) {
        WELQ = false;
        try {
          $("dWelcome").showModal();
        } catch (e) {}
      }
    }, 700);
  }
  /* ---------- eventos ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#opBtn") && OP && !OP.done) {
      introTap();
      return;
    }
    if (t.closest("#opSkip")) {
      introEnd();
      return;
    }
    if (t.closest("[data-pclose]")) {
      $("dPol").close();
      return;
    }
    const gz = t.closest("[data-gerir]");
    if (gz) {
      bizDlg(+gz.dataset.gerir);
      return;
    }
    const lv = t.closest("[data-lav]");
    if (lv) {
      launder(lv.dataset.lav === "" ? null : +lv.dataset.lav);
      return;
    }
    if (t.closest("[data-lavall]")) {
      launder(null);
      return;
    }
    if (t.closest("[data-primo]")) {
      primo();
      return;
    }
    const bm = t.closest("[data-bzm]");
    if (bm && bzCur > -1) {
      bizMgr(bzCur, +bm.dataset.bzm);
      return;
    }
    const bo = t.closest("[data-bzop]");
    if (bo && bzCur > -1) {
      opSet(bzCur, bo.dataset.bzop);
      return;
    }
    const bmo = t.closest("[data-bzmode]");
    if (bmo && bzCur > -1) {
      bizDlg(bzCur, bmo.dataset.bzmode);
      return;
    }
    if (t.closest("[data-bzback]") && bzCur > -1) {
      bizDlg(bzCur);
      return;
    }
    if (t.closest("[data-bzclose]")) {
      $("dBiz").close();
      return;
    }
    const pa = t.closest("[data-pact]");
    if (pa) {
      const k = pa.dataset.pact;
      if (k === "hide") hide();
      else if (k === "bribe") bribe();
      else if (k === "law") lawyer();
      else if (k === "leave") leaveTown();
      polUI();
      return;
    }
  });
  $("dBiz").addEventListener("close", () => {
    bzCur = -1;
    zone();
  });
  $("dPol").addEventListener("close", () => polTick());
  $("dHeist").addEventListener("close", () => setTimeout(polTick, 400));
  $("opening").addEventListener("keydown", (e) => {
    if (e.key === "Escape") introEnd();
  });
  polTick();
  duoUI();
  polUI();
  hud();
  setInterval(() => {
    polTick();
    if (document.body.dataset.v === "golpes") polUI();
  }, 60000);
  introRun();
  if (WELQ && !OP) {
    WELQ = false;
    try {
      $("dWelcome").showModal();
    } catch (e) {}
  }
  /* ================= Invicta 7.0: sistemas ================= */
  /* especialistas e laços */
  function spOf(c) {
    if (!c || c.kind) return null;
    return c.lk.sp || SPX[c.nm] || ["cerebro", "musculo", "fuga", "disfarce"][c.st.indexOf(Math.max(...c.st))];
  }
  function spLvC(c) {
    return (SPL[c.r] || 1) + Math.floor((lvl(c) - 1) / 2);
  }
  function spLv(sp, t) {
    t = t || (H && H.t) || [];
    let m = 0;
    t.forEach((x) => {
      if (!x.c || x.c.kind || (x.sl !== "p" && x.sl !== "myth")) return;
      const role = x.role || spOf(x.c);
      if (role !== sp) return;
      const v = spOf(x.c) === sp ? spLvC(x.c) : Math.max(1, Math.floor(spLvC(x.c) / 2));
      if (v > m) m = v;
    });
    return m;
  }
  function specB(t) {
    return Math.min(20, Math.round(spLv("cerebro", t) * 2 + spLv("musculo", t) * 1.5 + spLv("fuga", t) * 2 + spLv("tiro", t) * 1.5));
  }
  function bondsIn(t) {
    const s = new Set(t.filter((x) => x.c).map((x) => x.c.i));
    return LIDX.filter((b) => b.ids.every((i) => s.has(i)));
  }
  function bondB(t) {
    const l = bondsIn(t);
    return Math.max(
      -9,
      Math.min(
        15,
        l.reduce((a, b) => a + b.v, 0),
      ),
    );
  }
  function localB(g, t) {
    return t.some((x) => x.c && !x.c.kind && x.c.pl === g.pl) ? 3 : 0;
  }
  function evOnly(g) {
    return evBonus(g) - D.filter((c) => (c.kind === "sec" || c.kind === "trof") && cnt[c.i]).length;
  }
  function spBadge(c) {
    const s = spOf(c);
    if (!s || c.f === "L" || (c.f === "S" && !c.lk.anti)) return "";
    return `<span class="spb" title="${SPC[s][1]} ${spLvC(c)}">${SPC[s][0]}${spLvC(c)}</span>`;
  }
  function bondTalk(t) {
    const l = bondsIn(t);
    if (!l.length) return "";
    return `<div class="btalk">${l
      .slice(0, 3)
      .map((b) => `<p><b>${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><br>${esc(b.l)}</p>`)
      .join("")}</div>`;
  }
  /* piquete */
  function pqIdx(t) {
    const b = Math.floor((t || Date.now()) / PQH);
    return Math.abs((b * 2654435761) % 4294967296) % DUOS.length;
  }
  function pqNow(t) {
    t = t || Date.now();
    const d = DUOS[pqIdx(t)];
    return Object.assign({}, d, {
      ai: D.findIndex((c) => c.nm === d.a),
      bi: D.findIndex((c) => c.nm === d.b),
      vi: D.findIndex((c) => c.nm === d.v),
      end: (Math.floor(t / PQH) + 1) * PQH,
    });
  }
  function pqPen(g) {
    const p = pqNow();
    if (p.z !== g.pl) return 0;
    return cnt[p.ai] && cnt[p.bi] ? 4 : 8;
  }
  /* táticas e planos */
  function tacB(g, p, t) {
    const o = { b: 0, al: 0, app: "stealth", n: [] };
    if (!p || !p.t) return o;
    const T = p.t,
      add = (v, s) => {
        o.b += v;
        o.n.push(`${s} ${v >= 0 ? "+" : ""}${v}%`);
      };
    if (T.h === "mad") {
      add(4, "🌙");
      o.al += 10;
    } else if (T.h === "pon") {
      add(3 + Math.round(pqPen(g) / 2), "🚦");
    } else if (T.h === "evt") {
      const e = evOnly(g);
      add(e ? e : -4, "🎉");
    }
    o.app = { fur: "stealth", dis: "fast", for: "force" }[T.e] || "stealth";
    if (T.e === "dis") {
      const v = 2 * spLv("disfarce", t);
      if (v) add(v, "🎭");
    }
    if (T.v === "arr") add(3 * spLv("cofre", t), "🔓");
    else if (T.v === "exp") {
      if (t.some((x) => x.sl === "gear" && x.c)) {
        add(8, "🧨");
        o.al += 20;
      } else add(-4, "🧨");
    } else if (T.v === "int") add(localB(g, t) ? 10 : -5, "🤝");
    const car = t.find((x) => x.sl === "car" && x.c);
    if (T.f === "rap") add(car ? Math.round(est(car.c)[0] / 2) : 0, "🏎️");
    else if (T.f === "tro") add(4, "🔁");
    else if (T.f === "esp") add(car && ["boat", "speed", "jet", "heli"].includes(car.c.lk.body) ? 10 : -6, "🚁");
    if (p.i) add(5, "📸");
    o.lm = 1;
    const np = t.filter((x) => x.c && !x.c.kind && (x.sl === "p" || x.sl === "myth")).length;
    if (T.c === "rad") add(2 + 3 * spLv("hacker", t), "📻");
    else if (T.c === "blq") {
      const bq = D.find((c) => c.nm === "Bloqueador de Sinal");
      if (bq && cnt[bq.i]) {
        add(5, "📵");
        o.al -= 10;
      } else add(-2, "📵");
    } else if (T.c === "sil") add(np <= 2 ? 3 : -3, "🤐");
    if (T.d === "alm") {
      add(4, "🚨");
      o.al += 10;
    } else if (T.d === "fes") {
      const wd = new Date().getDay();
      add(wd === 0 || wd === 6 ? 5 : 1, "🎉");
    }
    if (T.s === "tud") {
      add(-4, "💰");
      o.lm = 1.2;
    } else if (T.s === "ess") {
      add(5, "⏱️");
      o.lm = 0.8;
    }
    if (p.x) {
      if (p.x.inf) add(6, "🕵️");
      if (p.x.rot) add(3, "🧭");
      if (p.x.ens) {
        add(4, "🧪");
        o.al -= 10;
      }
    }
    o.b = Math.max(-15, Math.min(40, o.b));
    return o;
  }
  function planTeam(g) {
    const p = PLN[g.id];
    if (!p || !p.c) return null;
    const used = new Set(),
      out = g.slots.map((sl, k) => {
        const ci = p.c[k],
          c = ci != null && D[ci] && elig(D[ci], sl) && !used.has(ci) ? D[ci] : null;
        if (c) used.add(ci);
        return { sl, c, role: (p.r && p.r[k]) || null };
      });
    return out.some((x) => !x.c) ? null : out;
  }
  function planGet(g) {
    let p = PLN[g.id];
    if (!p) {
      const t0 = team(g);
      p = PLN[g.id] = {
        c: t0.map((x) => (x.c ? x.c.i : null)),
        r: t0.map((x) => (x.c && !x.c.kind ? spOf(x.c) : null)),
        t: { h: "mad", e: "fur", v: "arr", f: "rap" },
        i: 0,
      };
    }
    return p;
  }
  let PPICK = -1;
  function planUI() {
    const el = $("planBox");
    if (!el) return;
    const av = GO.map((g, k) => ({ g, k })).filter((x) => unlocked(x.k));
    if (!av.length) {
      el.innerHTML = `<p class="lede">Ainda não há golpes desbloqueados.</p>`;
      return;
    }
    if (!PSEL || !av.some((x) => x.g.id === PSEL)) PSEL = (av.find((x) => !done[x.g.id]) || av[0]).g.id;
    const k = GO.findIndex((g) => g.id === PSEL),
      g = GO[k],
      p = planGet(g),
      t = g.slots.map((sl, j) => {
        const ci = p.c[j];
        return { sl, c: ci != null && D[ci] && elig(D[ci], sl) ? D[ci] : null, role: p.r[j] };
      }),
      ok = t.every((x) => x.c);
    const base = ok ? chance(g, t) : 0,
      sb = specB(t),
      tb = tacB(g, p, t),
      tot = ok ? Math.max(5, Math.min(95, base + sb + tb.b)) : 0,
      bl = bondsIn(t),
      pq = pqNow(),
      isP = (x) => x.sl === "p" || x.sl === "myth";
    const seen = {};
    const pins = t
      .map((x, j) => {
        if (!x.c) return "";
        const key = isP(x) ? x.role || spOf(x.c) : x.sl,
          pos = RPOS[key] || [50, 50],
          n = (seen[key] = (seen[key] || 0) + 1);
        return `<button class="pin ${isP(x) ? "" : "it"}" data-pslot="${j}" style="left:${pos[0] + (n - 1) * 7}%;top:${pos[1] + (n - 1) * 6}%"><span class="im">${pic(x.c)}</span>${isP(x) ? `<em>${SPC[key] ? SPC[key][0] : "⭐"}</em>` : ""}</button>`;
      })
      .join("");
    el.innerHTML = `<div class="pchips">${av.map((x) => `<button class="pch ${x.g.id === PSEL ? "on" : ""} ${done[x.g.id] ? "dn" : ""}" data-psel="${x.g.id}">${x.g.e} ${esc(x.g.n)}${PLN[x.g.id] ? " 📋" : ""}</button>`).join("")}</div>
  <div class="pgrid2"><div><div class="board"><svg viewBox="0 0 360 220" aria-hidden="true"><rect width="360" height="220" rx="12" fill="#5a3b22"/><rect x="8" y="8" width="344" height="204" rx="8" fill="#1e3a2b"/><g fill="none" stroke="#f4f1de" stroke-opacity=".75" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 0"><rect x="54" y="30" width="236" height="150" rx="3"/><path d="M54 92h52v88M106 92h80v-62M186 92h104M230 30v62M186 140h104"/><path d="M54 116v18" stroke="#1e3a2b" stroke-width="6"/><path d="M290 150v18" stroke="#1e3a2b" stroke-width="6"/></g><g fill="#f4f1de" fill-opacity=".7" font-family="Inter,sans-serif" font-size="9" font-style="italic"><text x="62" y="46">Entrada</text><text x="112" y="46">Controlo</text><text x="238" y="46">Cofre</text><text x="112" y="122">Corredor</text><text x="194" y="160">Saída</text><text x="300" y="200">Fuga</text><text x="14" y="200">Carrinha</text></g><path class="chalk" d="M30 125H72Q92 125 110 110T170 70Q210 52 262 62M262 62Q290 110 270 150T318 186" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-dasharray="6 6"/><circle cx="262" cy="62" r="14" fill="none" stroke="#ff8fa3" stroke-width="2.4"/><path d="M252 52l20 20M272 52l-20 20" stroke="#ff8fa3" stroke-width="2.4"/>${pq.z === g.pl ? `<g transform="translate(300 36)"><circle r="16" fill="#e63946" opacity=".25"/><text y="5" text-anchor="middle" font-size="16">🚨</text></g>` : ""}</svg>${pins}</div>
   <p class="hbase">${g.e} <b>${esc(g.n)}</b> · 📍 ${esc(g.pl)} · ${POLF[g.ag].e} ${POLF[g.ag].n}${g.pj ? " · 🕵️ PJI" : ""} · Dificuldade ${g.diff}</p></div>
   <div class="psum"><div class="pbig"><small>Probabilidade com este plano</small><b>${ok ? tot + "%" : "—"}</b></div><ul class="prow"><li><span>Equipa, laços e polícia</span><b>${ok ? base - dogB() - x12B(g, t) + "%" : "—"}</b></li>${dogG() ? `<li><span>🐕 ${esc(dogG().nm)} na fuga</span><b class="pos">+${dogB()}%</b></li>` : ""}${[
     ["🐈 Espionagem do gato", catB()],
     ["🏛️ Cenário", plcB(g)],
     [`🎭 Disfarces (${disfN(t)})`, disfB(t)],
     ["🍽️ Jantar de equipa", jtB()],
     ["🧩 Coleções", setB()],
     [`📰 ${mhToday().t}`, mhB(g)],
     ["🕵️ Inspetor Brás", insB()],
     ["⚖️ Limite dos extras (+12%)", Math.min(0, 12 - [mhB(g), plcB(g), disfB(t), jtB(), setB(), catB()].filter((x) => x > 0).reduce((a, x) => a + x, 0))],
   ]
     .filter((x) => x[1])
     .map((x) => `<li><span>${esc(x[0])}</span><b class="${x[1] > 0 ? "pos" : "neg"}">${x[1] > 0 ? "+" : ""}${x[1]}%</b></li>`)
     .join("")}<li><span>Especialistas</span><b class="pos">+${sb}%</b></li><li><span>Táticas</span><b class="${tb.b >= 0 ? "pos" : "neg"}">${tb.b >= 0 ? "+" : ""}${tb.b}%</b></li></ul>
   ${pq.z === g.pl ? `<p class="pwarn">🚨 O piquete de serviço está nesta zona: ${esc(pq.a)} e ${esc(pq.b)}. ${cnt[pq.ai] && cnt[pq.bi] ? "Conheces os horários deles: só −4%." : "−8% e mais alerta."}</p>` : ""}
   ${bl.length ? `<div class="btalk">${bl.map((b) => `<p><b>${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><br>${esc(b.l)}</p>`).join("")}</div>` : `<p class="hbase">🤝 Sem laços nesta equipa. Junta pessoas que se conhecem para ganhar bónus.</p>`}
   ${localB(g, t) ? `<p class="hbase">📍 Alguém da equipa é desta zona: +3%.</p>` : ""}</div></div>
  <h3 class="hq">👥 Equipa e papéis</h3>${tmRow("plan")}<div class="pcrew">${t
    .map((x, j) => {
      const s = x.c && !x.c.kind ? spOf(x.c) : null;
      return `<div class="pcr ${PPICK === j ? "on" : ""}"><button class="pcard" data-pslot="${j}"><span class="im">${x.c ? pic(x.c) : "?"}</span><span><b>${x.c ? esc(x.c.nm) : "Escolher"}</b><small>${SLN[x.sl]}${s ? ` · ${SPC[s][0]} ${SPC[s][1]} ${spLvC(x.c)}` : ""}</small></span></button>${
        isP(x) && x.c
          ? `<div class="roles">${Object.entries(SPC)
              .map(
                ([k2, v]) =>
                  `<button class="rl ${(x.role || s) === k2 ? "on" : ""}" data-prole="${j}:${k2}" title="${v[1]}" aria-label="${v[1]}">${v[0]}</button>`,
              )
              .join("")}</div>${peqRow(x.c, j)}`
          : ""
      }</div>${PPICK === j ? pickList(g, t, j) : ""}${PEQ && PEQ.j === j && x.c ? peqPick(x.c, PEQ.s) : ""}`;
    })
    .join("")}</div>
  <p class="hbase">Toca num ícone para dar um papel. Quem faz o papel da sua especialidade vale o nível inteiro. Fora dela, vale metade.</p>
  <h3 class="hq">🎯 Placar de táticas</h3><div class="tacs">${Object.entries(TAC)
    .map(
      ([ck, cat]) =>
        `<div class="tac"><strong>${cat.t}</strong><div class="tacb">${Object.entries(cat.o)
          .map(([ok2, o]) => `<button class="tbb ${p.t[ck] === ok2 ? "on" : ""}" data-tac="${ck}:${ok2}"><b>${o[0]}</b></button>`)
          .join("")}</div><p class="tacd">${p.t[ck] && cat.o[p.t[ck]] ? esc(cat.o[p.t[ck]][1]) : "Escolhe uma opção."}</p></div>`,
    )
    .join("")}</div>
  ${prepRow(g, p)}<div class="dogpl"><h3 class="hq">🐕 Cão do golpe</h3>${dogOwned().length ? `<label class="dogpll">${dogG() ? `<span class="im">${pic(dogG())}</span>` : ""}<select id="dogPlan" aria-label="Cão do golpe"><option value="-1">Sem cão</option>${dogOwned().map((d) => `<option value="${d.i}" ${DG.g === d.i ? "selected" : ""}>${esc(d.nm)} · +${Math.round((est(d)[2] + est(d)[0]) * 0.3) + dtLv(d.i, "d")}%${dogPost(d.i) && dogPost(d.i) !== "golpes" ? " · está noutro posto" : ""}</option>`).join("")}</select></label><p class="hbase">A Velocidade e o Faro do cão ajudam a despistar a polícia na fuga. Vale para todos os golpes.</p>` : `<p class="hbase">Ainda não tens cães. Saem nos pacotes.</p>`}</div><div class="dogpl"><h3 class="hq">🍽️ Jantar de equipa</h3>${D.some((c) => c.kind === "food" && cnt[c.i]) ? `<label class="dogpll">${jtFood() ? `<span class="im">${pic(jtFood())}</span>` : ""}<select id="jtSel" aria-label="Jantar de equipa"><option value="-1">Sem jantar</option>${D.filter((c) => c.kind === "food" && cnt[c.i])
    .sort((a, z) => (PORTO.includes(z.nm) ? 1 : 0) - (PORTO.includes(a.nm) ? 1 : 0))
    .map((c) => `<option value="${c.i}" ${JT.f === c.i ? "selected" : ""}>${PORTO.includes(c.nm) ? "🥪 " : ""}${esc(c.nm)} · ${c.r}</option>`)
    .join("")}</select></label><p class="hbase">Uma refeição antes do golpe dá energia à equipa: +2% a +5% conforme a raridade e +2% se for comida do Porto (francesinha, tripas, bifana…).</p>` : `<p class="hbase">Ainda não tens cartas de comida.</p>`}</div><div class="pfoot"><button class="bb buy" data-intel ${p.i || euros < 300 ? "disabled" : ""}>${p.i ? "📸 Reconhecimento feito: +5%" : "📸 Fazer reconhecimento · 300 €"}</button><button class="go" data-g="${k}" ${ok ? "" : "disabled"}>🎯 Executar o plano</button></div>`;
  }
  function pickList(g, t, j) {
    const sl = g.slots[j],
      used = new Set(t.filter((x, k) => x.c && k !== j).map((x) => x.c.i)),
      l = D.filter((c) => elig(c, sl) && !used.has(c.i))
        .sort((a, b) => score(b) - score(a))
        .slice(0, 24);
    return `<div class="plist">${
      l
        .map((c) => {
          const s = spOf(c);
          return `<button class="eqo" data-ppick="${j}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${s && !c.kind ? `${SPC[s][0]} ${SPC[s][1]} ${spLvC(c)} · ` : ""}${est(c).join(" · ")}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Não tens cartas para este lugar.</p>`
    }</div>`;
  }
  function hPlanP() {
    const T = H.pl.t,
      tb = H.tac,
      m = appMod(tb.app);
    $("hbox").innerHTML =
      hHead(0) +
      `<p class="hp">📋 A equipa segue o plano da sala de planeamento.</p>${teamStrip()}<div class="ptags">${Object.entries(TAC)
        .map(([ck, cat]) => (cat.o[T[ck]] ? `<span>${cat.o[T[ck]][0]}</span>` : ""))
        .join(
          "",
        )}${H.pl.i ? "<span>📸 Reconhecimento</span>" : ""}</div><p class="hbase">Especialistas <b class="pos">+${H.sb}%</b> · Táticas <b class="${H.tb >= 0 ? "pos" : "neg"}">${H.tb >= 0 ? "+" : ""}${H.tb}%</b>${tb.al ? ` · Alerta inicial +${tb.al}%` : ""}</p><div class="apps"><button class="app" data-app="${tb.app}"><strong>📋 Seguir o plano</strong><span>${APP[tb.app].n}: ${esc(APP[tb.app].d)}</span><b class="${m >= 0 ? "pos" : "neg"}">${m >= 0 ? "+" : ""}${m}%</b></button></div><button class="hx" data-hclose>Cancelar</button>`;
  }
  /* ginásio */
  function gymMax() {
    return 2 + (GYMB > -1 && biz[GYMB] ? 1 : 0) + (COACH > -1 && cnt[COACH] ? 1 : 0);
  }
  function trSum(i) {
    return (TR[i] || [0, 0, 0, 0]).reduce((a, b) => a + b, 0);
  }
  function gymCap(c, k) {
    const a = c.lk.apr ? 1 : 0;
    return (TR[c.i] || [0, 0, 0, 0])[k] < (a ? 4 : 2) && trSum(c.i) < (a ? 10 : 5);
  }
  function gymDur(c, k) {
    return Math.round(
      4 *
        3.6e6 *
        (1 + 0.5 * (TR[c.i] || [0, 0, 0, 0])[k]) *
        (c.lk.apr ? 0.5 : 1) *
        (COACH > -1 && cnt[COACH] ? 0.75 : 1) *
        (GYMB > -1 && biz[GYMB] ? 0.85 : 1) *
        (1 - 0.15 * ((BS.lv || {}).gym || 0)),
    );
  }
  function gymBusy(i) {
    return GY.s.some((x) => x && x.i === i);
  }
  let GPICK = -1;
  function gymUI() {
    const el = $("gymBox");
    if (!el) return;
    const act = GY.s.filter(Boolean).length,
      mx = gymMax(),
      now = Date.now(),
      hm = (ms) => {
        const m = Math.max(0, Math.ceil(ms / 6e4));
        return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
      };
    el.innerHTML = `<p class="hbase">Sessões ao mesmo tempo: <b>${act}/${mx}</b>. O primeiro treino de cada estatística custa 150 € limpos e cada um a seguir custa mais 150 €. Cada treino dá +1 para sempre. ${GYMB > -1 && biz[GYMB] ? "O teu Ginásio Fit Tripeiro dá mais um lugar de treino e treinos mais curtos." : "Comprar o Ginásio Fit Tripeiro dá mais um lugar de treino."} ${COACH > -1 && cnt[COACH] ? "O Coach Sandro dá mais um lugar de treino e treina 25% mais depressa." : "Com a carta do Coach Sandro, treina-se mais depressa."}</p>
  <div class="gyg">${GST.map(([e, n, k, sn], s) => {
    const x = GY.s[s],
      c = x ? D[x.i] : null,
      p = x ? Math.min(1, (now - x.t0) / x.d) : 0,
      dn = x && p >= 1;
    return `<div class="gys ${x ? "on" : ""} ${dn ? "dn" : ""}"><div class="gyh"><span class="gye ${x && !dn ? "anim" : ""}">${e}</span><div><strong>${n}</strong><small>+1 ${sn}</small></div></div>
   ${
     x
       ? `<div class="gyc"><span class="im">${pic(c)}</span><div><b>${esc(c.nm)}</b><div class="gyp"><i style="width:${Math.round(p * 100)}%"></i></div><small>${dn ? "✅ Treino concluído" : `⏳ Faltam ${hm(x.t0 + x.d - now)}`}</small></div></div>${dn ? `<button class="bb col" data-gdone="${s}">💪 Recolher +1 ${sn}</button>` : `<button class="bb" data-gstop="${s}">Parar treino</button>`}`
       : `<p class="gyx">${esc(GST[s][4] || "Livre.")}</p><button class="bb buy" data-gopen="${s}" ${act >= mx || euros < 150 ? "disabled" : ""}>➕ Treinar aqui</button>`
   }
   ${GPICK === s ? gymPick(s, k) : ""}</div>`;
  }).join("")}</div>`;
  }
  function gymPick(s, k) {
    const l = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && !gymBusy(c.i) && gymCap(c, k))
      .sort((a, b) => (b.lk.apr ? 1 : 0) - (a.lk.apr ? 1 : 0) || score(b) - score(a))
      .slice(0, 30);
    return `<div class="plist">${
      l
        .map((c) => {
          const tr = TR[c.i] || [0, 0, 0, 0];
          return `<button class="eqo" data-gpick="${s}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}${c.lk.apr ? " · 📚 aprende a dobrar" : ""}</b><small>${STN[k]} ${est(c)[k]} · já treinou +${tr[k]} · ${Math.round((gymDur(c, k) / 36e5) * 10) / 10} h · ${eur(gymCost(c, k))}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ninguém pode treinar isto agora.</p>`
    }</div>`;
  }
  function gymStart(s, ci) {
    const c = D[ci],
      k = GST[s][2],
      gc = gymCost(c, k);
    if (euros < gc) {
      toast(`Este treino custa ${eur(gc)} limpos.`);
      return;
    }
    if (GY.s.filter(Boolean).length >= gymMax()) return;
    euros -= gc;
    GY.s[s] = { i: ci, t0: Date.now(), d: gymDur(c, k) };
    GPICK = -1;
    save();
    hud();
    gymUI();
    sfx("click");
    toast(`${GST[s][0]} ${c.nm} começou a treinar ${STN[k]}.`, "ok");
  }
  function gymDone(s) {
    const x = GY.s[s];
    if (!x || Date.now() - x.t0 < x.d) return;
    const c = D[x.i],
      k = GST[s][2];
    TR[c.i] = TR[c.i] || [0, 0, 0, 0];
    TR[c.i][k]++;
    GY.s[s] = null;
    ST.gym = (ST.gym || 0) + 1;
    mEv("treino", 1);
    save();
    hud();
    gymUI();
    album();
    ach();
    sfx("Rara");
    toast(`💪 ${c.nm} ficou com +1 ${STN[k]}!`, "ok");
  }
  /* equipa */
  function crewUI() {
    const el = $("crewBox");
    if (!el) return;
    const ps = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && (c.f !== "S" || c.lk.anti));
    el.innerHTML = `<div class="spg">${Object.entries(SPC)
      .map(([k, s]) => {
        const l = ps.filter((c) => spOf(c) === k).sort((a, b) => spLvC(b) - spLvC(a));
        return `<div class="spc"><strong>${s[0]} ${s[1]}</strong><small>${esc(s[2])}</small><div class="spl">${l.map((c) => `<button class="spi" data-cv="${c.i}" title="${esc(c.nm)}"><span class="im">${pic(c)}</span><em>${spLvC(c)}</em></button>`).join("") || `<span class="eqb">Ninguém ainda.</span>`}</div></div>`;
      })
      .join("")}</div>
  <h3 class="hq">🤝 Laços entre cartas</h3><div class="lgrid">${LIDX.map((b) => {
    const has = b.ids.every((i) => cnt[i]);
    return `<div class="lc ${has ? "on" : ""} ${b.v < 0 ? "neg" : ""}"><div class="lim">${b.ids.map((i) => `<span class="im">${cnt[i] ? pic(D[i]) : "?"}</span>`).join("")}</div><div><b>${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b><small>${b.ids.map((i) => esc(D[i].nm)).join(" + ")}</small>${has ? `<p>${esc(b.l)}</p>` : ""}</div></div>`;
  }).join("")}</div>`;
    chatUI();
  }
  /* conversa da equipa */
  function chatTick(force) {
    const own = LIDX.filter((b) => b.v > 0 && b.ids.every((i) => cnt[i])),
      ps = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "L" && c.f !== "S");
    if (!ps.length) return;
    let m;
    if (own.length && Math.random() < 0.5) {
      const b = own[Math.floor(Math.random() * own.length)];
      m = { i: b.ids[0], t: b.l };
    } else {
      const c = ps[Math.floor(Math.random() * ps.length)],
        l = GENL[spOf(c)] || GENL.cerebro;
      m = { i: c.i, t: l[Math.floor(Math.random() * l.length)] };
    }
    m.h = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
    CHAT.push(m);
    if (CHAT.length > 8) CHAT.shift();
    chatUI();
    if (!force && !document.querySelector("dialog[open]") && !OP) {
      const b = $("bub");
      if (b) {
        b.innerHTML = `<span class="im">${pic(D[m.i])}</span><div><b>${esc(D[m.i].nm)}</b><p>${esc(m.t)}</p></div>`;
        b.classList.add("on");
        clearTimeout(chatTick.t);
        chatTick.t = setTimeout(() => b.classList.remove("on"), 6000);
      }
    }
  }
  function chatUI() {
    const h =
      CHAT.slice()
        .reverse()
        .map(
          (m) =>
            `<div class="cm"><span class="im">${pic(D[m.i])}</span><div><b>${esc(D[m.i].nm)} <small>${m.h}</small></b><p>${esc(m.t)}</p></div></div>`,
        )
        .join("") || `<p class="hbase">A equipa ainda está calada.</p>`;
    ["chat", "chat2"].forEach((id) => {
      const e = $(id);
      if (e) e.innerHTML = h;
    });
  }
  /* polícia: separador */
  function pqUI() {
    const el = $("pqBox");
    if (!el) return;
    const p = pqNow(),
      f = POLF[p.f],
      left = p.end - Date.now(),
      mm = Math.floor(left / 6e4),
      nx = pqNow(p.end + 1000),
      pc = (i) => (i > -1 && cnt[i] ? pic(D[i]) : `<span class="unk">?</span>`);
    el.innerHTML = `<div class="pqc" style="--pc:${f.col}"><div class="pqh">${badge(p.f)}<div><small>Piquete de serviço · ${f.full}</small><strong>${esc(p.a)} e ${esc(p.b)}</strong></div></div>
  <div class="pqd"><div class="pqa"><span class="im">${pc(p.ai)}</span><span class="im">${pc(p.bi)}</span><span class="im car">${pc(p.vi)}</span></div><div><p>📍 A patrulhar: <b>${esc(p.z)}</b></p><p>🚘 ${esc(p.v)}</p><p>⏳ Muda de turno daqui a ${Math.floor(mm / 60)} h ${String(mm % 60).padStart(2, "0")} min</p></div></div>
  <p class="pqe">Golpes em ${esc(p.z)}: ${cnt[p.ai] && cnt[p.bi] ? "−4% (tens as cartas dos dois e conheces os horários)" : "−8% e mais alerta à partida. Com as cartas dos dois, sabes os horários e só perdes 4%."} A tática 🚦 Hora de ponta corta este efeito para metade. Se a dupla estiver na zona do golpe, persegue-vos pelas ruas na fuga.</p>
  ${SCAN > -1 && cnt[SCAN] ? `<p class="pqn">📻 O teu Scanner de Rádio ouviu o próximo turno: ${esc(nx.a)} e ${esc(nx.b)}, em ${esc(nx.z)}.</p>` : `<p class="pqn">📻 Com a carta Scanner de Rádio, ouves quem entra no próximo turno.</p>`}</div>`;
  }
  function forceOf(c) {
    return c.lk.pol || POLX[c.nm] || null;
  }
  function rosterUI() {
    const el = $("rosterBox");
    if (!el) return;
    el.innerHTML = ["psi", "gni", "pji", "army"]
      .map((k) => {
        const f = POLF[k],
          l = D.filter((c) => !c.kind && forceOf(c) === k),
          v = D.filter((c) => c.kind === "car" && c.lk.law && (c.lk.liv || (c.lk.body === "apc" ? "army" : "pji")) === k),
          o = l.filter((c) => cnt[c.i]).length;
        return `<div class="rf" style="--pc:${f.col}"><div class="pfh">${badge(k)}<div><strong>${f.n} · ${o}/${l.length}</strong><small>${esc(f.full)}</small></div></div><div class="rl2">${l.map((c) => `<button class="ri ${cnt[c.i] ? "" : "no"}" data-cv="${c.i}"><span class="im">${cnt[c.i] ? pic(c) : "?"}</span><small>${cnt[c.i] ? esc(c.nk) : "Por descobrir"}</small></button>`).join("")}</div><small class="rft">🚘 Frota</small><div class="rl2">${v.map((c) => `<button class="ri ${cnt[c.i] ? "" : "no"}" data-cv="${c.i}"><span class="im">${cnt[c.i] ? pic(c) : "?"}</span><small>${cnt[c.i] ? esc(c.nk) : "Por descobrir"}</small></button>`).join("")}</div></div>`;
      })
      .join("");
  }
  function radioTick() {
    const p = pqNow(),
      z = Z[Math.floor(Math.random() * Z.length)][0],
      L = [
        `Patrulha ${p.f === "gni" ? "Alfa" : "Sierra"} 12 a passar em ${p.z}. Sem novidades.`,
        `Central, aqui ${p.a.split(" ")[0]}. Viatura suspeita em ${z}. A verificar.`,
        `Atenção a todas as unidades: procura-se ${["uma carrinha do pão", "um Opal Corça branco", "um tuk-tuk em excesso de velocidade", "uma mota de água sem matrícula"][Math.floor(Math.random() * 4)]} na zona de ${z}.`,
        `${p.b.split(" ")[0]} para central: pausa para café em ${p.z}. Cinco minutos.`,
        `Central: operação stop montada à saída de ${z}.`,
      ];
    if (wanted >= 4) L.push("Central: reforço pedido. A equipa Venera pode estar na zona.");
    if (wanted >= 6) L.push("Exército: helicóptero no ar sobre a Baixa.");
    RADIO.unshift({
      h: new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }),
      t: L[Math.floor(Math.random() * L.length)],
    });
    if (RADIO.length > 7) RADIO.pop();
    const el = $("radioBox");
    if (el) el.innerHTML = RADIO.map((r) => `<p><b>${r.h}</b> ${esc(r.t)}</p>`).join("");
  }
  function policeUI() {
    pqUI();
    polUI();
    rosterUI();
    if (!RADIO.length) radioTick();
    const el = $("radioBox");
    if (el && !el.innerHTML) radioTick();
  }
  /* mapa: patrulhas a circular */
  function patrolSVG(k) {
    let s = PATR.map(
      ([f, e, d, dur]) =>
        `<g class="pat"><g transform="scale(${k})"><circle r="14" fill="${POLF[f].col}" stroke="#fff" stroke-width="2.5"/><text y="5.5" text-anchor="middle" font-size="15">${e}</text></g><animateMotion dur="${dur}s" repeatCount="indefinite" path="${d}"/></g>`,
    ).join("");
    if (wanted >= 6)
      s += `<g class="pat"><g transform="scale(${k})"><circle r="16" fill="${POLF.army.col}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17">🚁</text></g><animateMotion dur="26s" repeatCount="indefinite" path="M470 500a90 90 0 1 0 180 0a90 90 0 1 0-180 0"/></g>`;
    const p = pqNow(),
      z = Z.find((x) => x[0] === p.z);
    if (z)
      s += `<g transform="translate(${z[1]} ${z[2]})"><circle class="pqr" r="${(46 * k).toFixed(1)}" fill="none" stroke="${POLF[p.f].col}" stroke-width="${(4 * k).toFixed(1)}"/><g transform="translate(0 ${(-40 * k).toFixed(1)}) scale(${k})"><rect x="-40" y="-11" width="80" height="20" rx="10" fill="${POLF[p.f].col}"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Inter,sans-serif">🚨 Piquete</text></g></g>`;
    return s;
  }
  /* troféus */
  function trofGive(g, first) {
    const out = [];
    const t = D.find((c) => c.kind === "trof" && c.lk.g === g.id);
    if (t && (first || !cnt[t.i] || Math.random() < 0.12)) {
      cnt[t.i] = (cnt[t.i] || 0) + 1;
      out.push(t);
    }
    const hp = HXP[g.id];
    if (hp && (first || Math.random() < 0.2)) {
      const c = D.find((x) => x.nm === hp);
      if (c && !cnt[c.i]) {
        cnt[c.i] = 1;
        out.push(c);
      }
    }
    if (out.length) {
      save();
      album();
      ach();
    }
    return out;
  }
  function trofArt(c, u) {
    const L = c.lk;
    return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}tv" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="${shade(L.col, 1.2)}"/><stop offset=".6" stop-color="#2a0b14"/><stop offset="1" stop-color="#0b0508"/></radialGradient><linearGradient id="${u}sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></linearGradient><linearGradient id="${u}gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}tv)"/><path d="M70 0H130L170 210H30Z" fill="url(#${u}sp)"/><rect x="46" y="170" width="108" height="50" rx="4" fill="#2b1a10"/><rect x="40" y="164" width="120" height="10" rx="3" fill="#4a2c17"/><rect x="58" y="62" width="84" height="102" rx="6" fill="#bfe3ff" fill-opacity=".12" stroke="#e8f6ff" stroke-opacity=".5" stroke-width="2"/><path d="M64 70l16 0M64 78l8 0" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="100" y="138" text-anchor="middle" font-size="58">${L.em}</text><rect x="68" y="186" width="64" height="18" rx="3" fill="url(#${u}gd)"/><text x="100" y="199" text-anchor="middle" font-size="9" font-family="Righteous,Inter,sans-serif" fill="#3a2a05">${esc(c.nk.toUpperCase().slice(0, 12))}</text></svg>`;
  }
  /* arte extra */
  function glassesSVG(L) {
    if (L && L.gc)
      return `<g fill="${L.gc}" fill-opacity=".1" stroke="${L.gc}" stroke-width="3" stroke-opacity=".92"><rect x="67.5" y="96.5" width="30.5" height="21.5" rx="7"/><rect x="102" y="96.5" width="30.5" height="21.5" rx="7"/></g><path d="M70 99.5h25M105 99.5h25" stroke="#fff" stroke-width="1.1" opacity=".45" stroke-linecap="round"/><path d="M98 104.5q2-2.6 4 0" stroke="${L.gc}" stroke-width="3" fill="none"/><path d="M67.5 103.5l-6-2M132.5 103.5l6-2" stroke="${L.gc}" stroke-width="3" stroke-linecap="round"/>`;
    return `<g fill="#bfe3ff" fill-opacity=".16" stroke="#1b1b1b" stroke-width="2.6"><rect x="71" y="99" width="26" height="18" rx="7"/><rect x="103" y="99" width="26" height="18" rx="7"/></g><path d="M97 106q3-3 6 0" stroke="#1b1b1b" stroke-width="2.4" fill="none"/><path d="M71 105l-7-2M129 105l7-2" stroke="#1b1b1b" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  function stethSVG() {
    return `<path d="M84 176q-8 26 6 32q14 4 16-12M116 176q8 22-2 30" stroke="#2b2d42" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="113" cy="207" r="6.5" fill="#c9ced6" stroke="#2b2d42" stroke-width="2.2"/>`;
  }
  function cb7(b, u, col, dk, gl, wheel, L) {
    L = L || {};
    const B = {
      bike: () =>
        `${wheel(50, 196, 18)}${wheel(152, 196, 18)}<path d="M50 196L84 160H124L152 196" stroke="#2d3436" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M70 160Q80 132 110 130L150 140Q164 146 160 162L132 170H84Z" fill="url(#${u}p)"/><path d="M128 132L150 112" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M146 110h16" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M134 128Q150 120 160 134Z" fill="${gl}" opacity=".85"/><rect x="74" y="148" width="40" height="8" rx="4" fill="#1c1c1c"/><circle cx="160" cy="146" r="5" fill="#fff7c2"/>`,
      vanp: () =>
        `${L.surf ? `<rect x="28" y="92" width="134" height="8" rx="4" fill="#ff6b6b"/><rect x="40" y="84" width="120" height="8" rx="4" fill="#4ecdc4"/>` : ""}<path d="M14 198V114Q14 104 24 104H148Q158 104 164 114L184 150Q190 154 190 166V198Z" fill="url(#${u}p)"/><path d="M152 112L176 150H152Z" fill="${gl}" opacity=".85"/>${[24, 64, 104].map((x) => `<rect x="${x}" y="114" width="34" height="26" rx="3" fill="${gl}" opacity=".75"/>`).join("")}<path d="M14 170H190" stroke="${dk}" stroke-width="3"/>${wheel(52, 198, 16)}${wheel(150, 198, 16)}<circle cx="184" cy="170" r="4" fill="#fff7c2"/>`,
      heli: () =>
        `<g class="hrot"><path d="M8 84H192" stroke="#1c1c1c" stroke-width="5" stroke-linecap="round"/></g><path d="M100 84v16" stroke="#2d3436" stroke-width="6"/><path d="M44 146Q44 102 100 100H122Q162 102 168 136Q170 160 142 164H62Q44 162 44 146Z" fill="url(#${u}p)"/><path d="M126 108Q158 112 162 138H126Z" fill="${gl}" opacity=".85"/><path d="M46 132H8l-6-16" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M2 106v20" stroke="#1c1c1c" stroke-width="4"/><path d="M58 184H154M74 164v20M138 164v20" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/>`,
      apc: () =>
        `<path d="M10 184V160L30 136H150L190 160V184Z" fill="url(#${u}p)"/><path d="M30 136L44 124H120L130 136Z" fill="${dk}"/><rect x="66" y="106" width="44" height="20" rx="5" fill="${dk}"/><path d="M110 114H176" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>${[30, 62, 124, 156].map((x) => wheel(x, 192, 14)).join("")}<path d="M14 168H186" stroke="${shade(col, 0.6)}" stroke-width="3"/>`,
      jet: () =>
        `<path d="M30 188Q60 196 150 192Q178 190 186 178L170 170H70Q40 172 30 188Z" fill="url(#${u}p)"/><path d="M78 170L96 150H120L126 170Z" fill="${dk}"/><path d="M118 150L130 132" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M122 130h18" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M24 192q-10-6-20-2" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`,
      quad: () =>
        `${wheel(50, 192, 20)}${wheel(152, 192, 20)}<path d="M38 166H164L152 146H58Z" fill="url(#${u}p)"/><rect x="82" y="134" width="40" height="14" rx="6" fill="#2d3436"/><path d="M140 146L150 120M138 120h24" stroke="#2d3436" stroke-width="5" stroke-linecap="round"/><path d="M34 168H70M132 168H168" stroke="${dk}" stroke-width="8" stroke-linecap="round"/>`,
    };
    return B[b] ? B[b]() : null;
  }
  function livery(L) {
    if (!L.liv) return "";
    const col = { psi: "#1f4e9c", gni: "#2e6b3f", army: "#4b5320" }[L.liv];
    if (L.body === "moto" || L.body === "bike")
      return col ? `<path d="M94 148h30v9H94Z" fill="${col}"/><rect class="lb2" x="146" y="104" width="9" height="5" rx="2"/>` : "";
    if (L.body === "speed")
      return col
        ? `<path d="M30 183L180 175" stroke="${col}" stroke-width="6"/><rect class="lb2" x="136" y="146" width="10" height="5" rx="2"/><text x="80" y="181" font-size="8" font-weight="800" font-family="Inter,sans-serif" fill="${col}">${POLF[L.liv].n}</text>`
        : "";
    if (L.body === "heli")
      return col
        ? `<text x="100" y="142" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter,sans-serif" fill="#d8d2a8">EXÉRCITO</text>`
        : "";
    const R = {
      hatch: [124, 166, 30, 176],
      sedan: [130, 170, 18, 186],
      police: [130, 170, 18, 186],
      sport: [148, 180, 16, 188],
      suv: [114, 162, 28, 180],
      van: [104, 150, 16, 188],
      vanp: [104, 150, 16, 188],
    }[L.body];
    if (!R) return "";
    const [ry, sy, x0, x1] = R,
      cx = (x0 + x1) / 2;
    if (L.liv === "pji") return `<rect class="lb2" x="${cx + 16}" y="${ry + 12}" width="10" height="4" rx="1.5"/>`;
    return `<rect x="${x0}" y="${sy}" width="${x1 - x0}" height="10" fill="${col}"/><g fill="#ffd166">${Array.from({ length: Math.floor((x1 - x0) / 20) }, (_, k) => `<rect x="${x0 + k * 20}" y="${sy}" width="10" height="10"/>`).join("")}</g><text x="${cx}" y="${sy - 5}" text-anchor="middle" font-size="10" font-weight="800" font-family="Inter,sans-serif" fill="${col}">${POLF[L.liv].n}</text><rect x="${cx - 17}" y="${ry - 8}" width="34" height="8" rx="2" fill="#222"/><rect class="lr" x="${cx - 15}" y="${ry - 7}" width="14" height="6" rx="1"/><rect class="lb2" x="${cx + 1}" y="${ry - 7}" width="14" height="6" rx="1"/>`;
  }
  /* ficha da carta */
  function cardX(c) {
    let h = "";
    if (!c.kind && c.f !== "L" && (c.f !== "S" || c.lk.anti)) {
      const s = spOf(c),
        tr = TR[c.i] || [0, 0, 0, 0],
        tg = GY.s.findIndex((x) => x && x.i === c.i);
      h += `<div class="cx"><h3>${SPC[s][0]} Especialista em ${SPC[s][1]} · nível ${spLvC(c)}</h3><p>${esc(SPC[s][2])}${c.lk.apr ? " 📚 Aprende a dobrar no ginásio." : ""}</p>${
        trSum(c.i)
          ? `<p>🏋️ Treino: ${tr
              .map((v, k) => (v ? `+${v} ${STN[k]}` : ""))
              .filter(Boolean)
              .join(" · ")}</p>`
          : ""
      }${tg > -1 ? `<p>⏳ Está a treinar na ${GST[tg][1].toLowerCase()}.</p>` : ""}</div>`;
    }
    const f = !c.kind && forceOf(c);
    if (f) {
      const d = DUOS.filter((x) => x.a === c.nm || x.b === c.nm);
      h += `<div class="cx"><h3>${POLF[f].e} ${POLF[f].full}</h3>${d.map((x) => `<p>🚨 Piquete com ${esc(x.a === c.nm ? x.b : x.a)} em ${esc(x.z)}, de ${esc(x.v)}.</p>`).join("")}<p>Tens esta carta: se estiver de piquete com o parceiro e tiveres os dois, conheces os horários.</p></div>`;
    }
    if (c.f === "R")
      h += `<div class="cx"><h3>🐦‍⬛ Informador</h3><p>Ter esta carta dá +3% para defender os teus negócios dos Corvos e para o contra-ataque.</p></div>`;
    if (c.kind === "trof")
      h += `<div class="cx"><h3>🏆 Troféu</h3><p>Só se ganha ${c.lk.g === "rival" ? "no contra-ataque aos Corvos" : "a completar " + esc((GO.find((g) => g.id === c.lk.g) || {}).n || "um golpe")}. Dá +1% em todos os golpes.</p></div>`;
    const bl = LIDX.filter((b) => b.ids.includes(c.i));
    if (bl.length)
      h += `<div class="cx"><h3>🤝 Laços</h3>${bl
        .map(
          (b) =>
            `<p>${b.ids.every((i) => cnt[i]) ? "✅" : "⬜"} <b>${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%</b> · com ${b.ids
              .filter((i) => i !== c.i)
              .map((i) => esc(D[i].nm))
              .join(" e ")}</p>`,
        )
        .join("")}</div>`;
    return h;
  }
  /* sub-separadores dos golpes */
  function gsSet(s) {
    GSUB = s;
    document.querySelectorAll("[data-sub]").forEach((el) => el.classList.toggle("subhide", el.dataset.sub !== s));
    document.querySelectorAll("[data-gs]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.gs === s ? "true" : "false"));
    if (s === "plan") planUI();
    if (s === "gym") gymUI();
    if (s === "equipa") {
      vgUI();
      crewUI();
      duoUI();
      tmEdUI();
    }
    if (s === "rivais") rivUI();
  }
  /* eventos */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const gs = t.closest("[data-gs]");
    if (gs) {
      gsSet(gs.dataset.gs);
      window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
      return;
    }
    const pl = t.closest("[data-plan]");
    if (pl) {
      PSEL = pl.dataset.plan;
      PPICK = -1;
      if (location.hash !== "#golpes") location.hash = "golpes";
      setTimeout(() => {
        gsSet("plan");
        window.scrollTo(0, 0);
      }, 30);
      return;
    }
    const ps = t.closest("[data-psel]");
    if (ps) {
      PSEL = ps.dataset.psel;
      PPICK = -1;
      planUI();
      return;
    }
    const sl = t.closest("[data-pslot]");
    if (sl) {
      const j = +sl.dataset.pslot;
      PPICK = PPICK === j ? -1 : j;
      planUI();
      const el = document.querySelector(".pcr.on");
      if (el) el.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" });
      return;
    }
    const pp = t.closest("[data-ppick]");
    if (pp) {
      const [j, ci] = pp.dataset.ppick.split(":").map(Number),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.c[j] = ci;
      p.r[j] = D[ci].kind ? null : spOf(D[ci]);
      PPICK = -1;
      save();
      planUI();
      golpes();
      sfx("click");
      return;
    }
    const pr = t.closest("[data-prole]");
    if (pr) {
      const [j, r] = pr.dataset.prole.split(":"),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.r[+j] = r;
      save();
      planUI();
      sfx("click");
      return;
    }
    const tc = t.closest("[data-tac]");
    if (tc) {
      const [c, o] = tc.dataset.tac.split(":"),
        g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      p.t[c] = o;
      save();
      planUI();
      sfx("click");
      return;
    }
    if (t.closest("[data-intel]")) {
      const g = GO.find((x) => x.id === PSEL),
        p = planGet(g);
      if (p.i || euros < 300) return;
      euros -= 300;
      p.i = 1;
      save();
      hud();
      planUI();
      sfx("coin");
      toast("📸 A Mila passou a tarde no telhado em frente. Já sabem por onde entrar: +5%.", "ok");
      return;
    }
    const go = t.closest("[data-gopen]");
    if (go) {
      const s = +go.dataset.gopen;
      GPICK = GPICK === s ? -1 : s;
      gymUI();
      return;
    }
    const gp = t.closest("[data-gpick]");
    if (gp) {
      const [s, ci] = gp.dataset.gpick.split(":").map(Number);
      gymStart(s, ci);
      return;
    }
    const gd = t.closest("[data-gdone]");
    if (gd) {
      gymDone(+gd.dataset.gdone);
      return;
    }
    const gt = t.closest("[data-gstop]");
    if (gt) {
      GY.s[+gt.dataset.gstop] = null;
      save();
      gymUI();
      toast("O treino foi interrompido. O dinheiro do treino não volta.");
      return;
    }
    if (t.closest("#bub")) {
      $("bub").classList.remove("on");
      return;
    }
    const cv = t.closest("[data-cv]");
    if (cv) {
      const i = +cv.dataset.cv;
      if (cnt[i]) view(i);
      else toast("🔒 Carta por descobrir.");
      return;
    }
  });
  setInterval(() => {
    const v = document.body.dataset.v;
    if (v === "policia") {
      pqUI();
      radioTick();
    }
    if (v === "golpes" && GSUB === "gym") gymUI();
  }, 30000);
  setInterval(() => {
    if (document.visibilityState === "visible") chatTick();
  }, 150000);
  setTimeout(() => chatTick(true), 1500);
  gsSet("golpes");
  policeUI();
  /* ================= Invicta 7.1: o piquete persegue-te no mapa ================= */
  const MCC = 5,
    MCR = 6,
    MCX = (c) => 40 + c * 70,
    MCY = (r) => 34 + r * 63;
  const STREETS = {
    Baixa: ["Rua das Flores", "Av. dos Aliados", "Rua de Santa Catarina", "Rua dos Clérigos", "Rua do Almada"],
    Ribeira: ["Cais da Ribeira", "Rua de São João", "Rua da Alfândega", "Rua dos Mercadores"],
    Bolhão: ["Rua Fernandes Tomás", "Rua Formosa", "Rua de Sá da Bandeira", "Rua Alexandre Braga"],
    Boavista: ["Av. da Boavista", "Rua de Júlio Dinis", "Rua do Campo Alegre"],
    Foz: ["Av. do Brasil", "Rua do Passeio Alegre", "Av. de Montevideu"],
    Matosinhos: ["Rua Heróis de França", "Rua Roberto Ivens", "Av. da República"],
    Gaia: ["Av. de Diogo Leite", "Rua Cândido dos Reis", "Av. da República"],
    "Estádio do Dragoeiro": ["Alameda das Antas", "VCI"],
  };
  let MC = null;
  function mcAdj(i) {
    const r = Math.floor(i / MCC),
      c = i % MCC,
      o = [];
    if (r > 0) o.push(i - MCC);
    if (r < MCR - 1) o.push(i + MCC);
    if (c > 0) o.push(i - 1);
    if (c < MCC - 1) o.push(i + 1);
    return o;
  }
  function mcPath(a, b, blk) {
    const prev = new Map([[a, -1]]),
      q = [a];
    while (q.length) {
      const x = q.shift();
      if (x === b) break;
      for (const y of mcAdj(x)) {
        if (prev.has(y) || (blk && blk.has(y) && y !== b)) continue;
        prev.set(y, x);
        q.push(y);
      }
    }
    if (!prev.has(b)) return null;
    const p = [];
    for (let x = b; x !== -1; x = prev.get(x)) p.unshift(x);
    return p;
  }
  const mcD = (a, b, blk) => {
    const p = mcPath(a, b, blk);
    return p ? p.length - 1 : 99;
  };
  const mcXY = (i) => [MCX(i % MCC), MCY(Math.floor(i / MCC))];
  function duoObj(d) {
    return Object.assign({}, d, {
      ai: D.findIndex((c) => c.nm === d.a),
      bi: D.findIndex((c) => c.nm === d.b),
      vi: D.findIndex((c) => c.nm === d.v),
    });
  }
  function pqChaseMaybe() {
    const g = H.g,
      p = pqNow();
    let duo = null,
      why = "";
    if (p.z === g.pl) {
      duo = p;
      why = `O piquete estava de serviço mesmo em ${g.pl}.`;
    } else if ((p.f === g.ag || (p.f === "pji" && g.pj)) && Math.random() < 0.4) {
      duo = p;
      why = `A central chamou o piquete que estava em ${p.z}.`;
    } else if (wanted >= 4) {
      const l = DUOS.filter((d) => d.f === g.ag);
      duo = duoObj(l[Math.floor(Date.now() / PQH) % l.length]);
      why = "Com tantas estrelas, há sempre uma patrulha por perto.";
    }
    if (!duo) {
      hChase();
      return;
    }
    mcStart(duo, why);
  }
  function mcStart(duo, why, tr) {
    const g = tr ? { pl: tr.pl } : H.g,
      rural = duo.f === "gni" || ZPOL[g.pl] === "gni",
      R = Math.random;
    let p,
      goal,
      blk,
      tries = 0;
    do {
      p = (MCR - 1) * MCC + Math.floor(R() * MCC);
      goal = Math.floor(R() * MCC);
      blk = new Set();
      const nb = rural ? 2 : 1;
      for (let k = 0; k < nb; k++) {
        let b;
        do {
          b = MCC + Math.floor(R() * (MCC * (MCR - 2)));
        } while (b === p || b === goal || blk.has(b));
        blk.add(b);
      }
      tries++;
    } while (!mcPath(p, goal, blk) && tries < 30);
    const known = duo.ai > -1 && duo.bi > -1 && cnt[duo.ai] && cnt[duo.bi],
      d0 = 3 + (known ? 1 : 0),
      cand = [...Array(MCC * MCR).keys()].filter(
        (i) => !blk.has(i) && i !== p && i !== goal && Math.floor(i / MCC) <= 2 && mcD(i, p) >= d0 && mcD(i, p) <= d0 + 1,
      );
    const c = cand.length ? cand[Math.floor(R() * cand.length)] : (goal + 2) % MCC,
      car = tr ? null : carOf(),
      sts = STREETS[g.pl] || ["Rua Direita", "Rua da Igreja", "Estrada Nacional", "Caminho Velho", "Rua do Comércio"];
    MC = {
      duo,
      why,
      rural,
      p,
      c,
      goal,
      blk,
      turn: 0,
      stun: 0,
      turbo: false,
      over: false,
      skip: rural ? 3 : 4,
      known,
      moves: 0,
      ab: tr
        ? { turbo: 1, pneu: 1, sem: 0, troca: 0 }
        : {
            turbo: 1 + Math.floor(spLv("fuga") / 2) + (car && est(car)[0] >= 9 ? 1 : 0),
            pneu: spLv("tiro") >= 2 ? 1 : 0,
            sem: spLv("hacker") >= 2 ? 1 : 0,
            troca: spLv("disfarce") >= 3 ? 1 : 0,
          },
      tr: tr || null,
      st: [sts[Math.floor(R() * sts.length)], sts[Math.floor(R() * sts.length)]],
      hr: 1 + Math.floor(R() * (MCR - 2)),
      vc: 1 + Math.floor(R() * (MCC - 2)),
      msg: "Escolhe a próxima rua. O piquete anda uma rua por cada uma tua.",
    };
    if (MC.st[0] === MC.st[1] && sts.length > 1) MC.st[1] = sts[(sts.indexOf(MC.st[0]) + 1) % sts.length];
    const f = POLF[duo.f],
      pc = (i) => (i > -1 && cnt[i] ? pic(D[i]) : `<span class="unk">?</span>`);
    (tr ? tr.el : $("hbox")).innerHTML =
      (tr ? "" : hHead(5)) +
      `<div class="mch" style="--pc:${f.col}"><div class="mcd"><span class="im">${pc(duo.ai)}</span><span class="im">${pc(duo.bi)}</span></div><div><small>🚨 Piquete da ${f.n} atrás de vocês</small><strong>${esc(duo.a)} e ${esc(duo.b)}</strong><p>${esc(why)}${known ? " Conheces os dois: ganhaste uma rua de avanço." : ""}</p></div></div><div class="mcw">${mcBoard()}</div><p class="vres" id="mcMsg" aria-live="polite"></p><div class="mcab" id="mcAb"></div>`;
    mcDraw();
    sfx("alarm");
  }
  function mcBoard() {
    const M = MC,
      rural = M.rural;
    let s = `<svg class="mcm" viewBox="0 0 360 384" role="img" aria-label="Mapa da perseguição: leva a carrinha até ao esconderijo sem ser apanhado"><rect width="360" height="384" fill="${rural ? "#4b7337" : "#262a38"}"/>`;
    for (let r = 0; r < MCR - 1; r++)
      for (let c = 0; c < MCC - 1; c++) {
        const x = MCX(c) + 10,
          y = MCY(r) + 10,
          w = 50,
          h = 43;
        if (rural) {
          s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${(r + c) % 3 ? "#6f9a4c" : "#8ab05a"}"/><path d="M${x + 6} ${y + 10}h${w - 12}M${x + 6} ${y + 22}h${w - 12}M${x + 6} ${y + 34}h${w - 12}" stroke="#5c8240" stroke-width="2"/>`;
          if ((r * 7 + c) % 4 === 0) s += `<circle cx="${x + 40}" cy="${y + 12}" r="7" fill="#2f5a2a"/>`;
        } else {
          s +=
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#3b4157"/>` +
            [0, 1, 2]
              .map((k) =>
                [0, 1]
                  .map(
                    (j) =>
                      `<rect x="${x + 7 + k * 14}" y="${y + 8 + j * 16}" width="7" height="8" fill="#ffd38a" opacity="${(r * 13 + c * 7 + k * 3 + j) % 3 ? 0.85 : 0.15}"/>`,
                  )
                  .join(""),
              )
              .join("");
        }
      }
    const rd = rural ? "#b3955f" : "#15171f";
    for (let r = 0; r < MCR; r++)
      s += `<path d="M${MCX(0) - 24} ${MCY(r)}H${MCX(MCC - 1) + 24}" stroke="${rd}" stroke-width="15" stroke-linecap="round"/>`;
    for (let c = 0; c < MCC; c++)
      s += `<path d="M${MCX(c)} ${MCY(0) - 20}V${MCY(MCR - 1) + 20}" stroke="${rd}" stroke-width="15" stroke-linecap="round"/>`;
    if (!rural) {
      for (let r = 0; r < MCR; r++)
        s += `<path d="M${MCX(0) - 20} ${MCY(r)}H${MCX(MCC - 1) + 20}" stroke="#f2c94c" stroke-width="1.4" stroke-dasharray="6 9" opacity=".6"/>`;
      for (let c = 0; c < MCC; c++)
        s += `<path d="M${MCX(c)} ${MCY(0) - 16}V${MCY(MCR - 1) + 16}" stroke="#f2c94c" stroke-width="1.4" stroke-dasharray="6 9" opacity=".6"/>`;
    }
    s += `<text class="mcs" x="${(MCX(0) + MCX(1)) / 2}" y="${MCY(M.hr) - 11}">${esc(M.st[0])}</text><text class="mcs" transform="translate(${MCX(M.vc) + 12} ${(MCY(2) + MCY(3)) / 2}) rotate(90)">${esc(M.st[1])}</text>`;
    const [gx, gy] = mcXY(M.goal);
    s += `<g transform="translate(${gx} ${gy})"><circle class="mcgo" r="22" fill="#2bb673" opacity=".3"/><circle r="15" fill="#2bb673" stroke="#fff" stroke-width="2.5"/><text y="5.5" text-anchor="middle" font-size="15">🏠</text><text y="-22" text-anchor="middle" class="mcl">Esconderijo</text></g>`;
    M.blk.forEach((b) => {
      const [x, y] = mcXY(b);
      s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20">🚧</text>`;
    });
    const [px, py] = mcXY(M.p),
      [cx, cy] = mcXY(M.c),
      f = POLF[M.duo.f];
    s += `<g id="mcT"></g><g id="mcC" style="transform:translate(${cx}px,${cy}px)"><circle class="mcsr" r="22" fill="none" stroke="${f.col}" stroke-width="3"/><circle r="16" fill="${f.col}" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="16">${M.duo.f === "gni" ? "🚙" : M.duo.f === "pji" ? "🕵️" : "🚓"}</text></g>`;
    s += `<g id="mcP" style="transform:translate(${px}px,${py}px)"><circle r="16" fill="#ffd166" stroke="#141a3a" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">🚐</text></g>`;
    return s + `</svg>`;
  }
  function mcDraw() {
    const M = MC;
    if (!M) return;
    const [px, py] = mcXY(M.p),
      [cx, cy] = mcXY(M.c),
      P = $("mcP"),
      C = $("mcC");
    if (P) P.style.transform = `translate(${px}px,${py}px)`;
    if (C) C.style.transform = `translate(${cx}px,${cy}px)`;
    const T = $("mcT");
    if (T)
      T.innerHTML = M.over
        ? ""
        : mcAdj(M.p)
            .filter((x) => !M.blk.has(x) && x !== M.c)
            .map((x) => {
              const [x2, y2] = mcXY(x),
                ar = x === M.p - MCC ? "▲" : x === M.p + MCC ? "▼" : x === M.p - 1 ? "◀" : "▶";
              return `<g class="mcv" data-mv="${x}" transform="translate(${x2} ${y2})" tabindex="0" role="button" aria-label="Ir por aqui"><circle r="17"/><text y="6" text-anchor="middle">${ar}</text></g>`;
            })
            .join("");
    const dg = mcD(M.p, M.goal, M.blk),
      dc = mcD(M.c, M.p);
    $("mcMsg").innerHTML =
      `${esc(M.msg)}<br><small>🏠 ${dg} rua${dg === 1 ? "" : "s"} até ao esconderijo · ${POLF[M.duo.f].e} piquete a ${dc} rua${dc === 1 ? "" : "s"}${M.turbo ? " · ⚡ Turbo ligado" : ""}${M.stun ? " · 🛑 piquete parado" : ""}</small>`;
    $("mcMsg").className = "vres " + (dc <= 1 ? "neg" : "");
    const A = M.ab,
      bt = (k, e, n, d) =>
        A[k]
          ? `<button class="bb" data-mab="${k}" ${M.over || (k === "turbo" && M.turbo) ? "disabled" : ""}><b>${e} ${n} ×${A[k]}</b><small>${d}</small></button>`
          : "";
    $("mcAb").innerHTML = M.over
      ? M.tr
        ? ""
        : `<button class="hgo" data-mcgo>🏁 Para a reta final</button>`
      : bt("turbo", "⚡", "Turbo", "Andas duas ruas seguidas.") +
          bt("pneu", "🎯", "Furar pneu", "O piquete fica parado dois turnos.") +
          bt("sem", "💻", "Semáforos", "Todos os sinais a vermelho para eles.") +
          bt("troca", "🎭", "Trocar de carro", "Perdem-vos o rasto por umas ruas.") ||
        `<p class="hbase">Sem truques nesta equipa. Especialistas em fuga, pontaria, hacker ou disfarce dão truques.</p>`;
  }
  function mcMove(x) {
    const M = MC;
    if (!M || M.over || !mcAdj(M.p).includes(x) || M.blk.has(x) || x === M.c) return;
    M.p = x;
    M.moves++;
    sfx("click");
    if (M.p === M.goal) {
      mcDraw();
      return setTimeout(() => mcEnd(true), 380);
    }
    if (M.turbo) {
      M.turbo = false;
      M.msg = "⚡ Turbo! O piquete ficou para trás desta vez.";
      mcDraw();
      return;
    }
    mcCop();
    mcDraw();
    if (M.c === M.p || !mcAdj(M.p).some((y) => !M.blk.has(y) && y !== M.c)) setTimeout(() => mcEnd(false), 380);
  }
  function mcCop() {
    const M = MC;
    if (M.stun > 0) {
      M.stun--;
      M.msg = M.stun ? "🛑 O piquete continua parado." : "🛑 O piquete está quase a arrancar outra vez.";
      return;
    }
    M.turn++;
    if (M.turn % M.skip === 0) {
      M.msg = `📻 ${M.duo.a.split(" ")[0]} parou a falar com a central.`;
      return;
    }
    const path = mcPath(M.c, M.p);
    if (path && path.length > 1) M.c = path[1];
    const d = mcD(M.c, M.p);
    M.msg = d <= 1 ? "🚨 Estão mesmo atrás de vocês!" : d === 2 ? "🚓 Ouve-se a sirene ao fundo da rua." : "A carrinha avança. Continua.";
  }
  function mcAbil(k) {
    const M = MC;
    if (!M || M.over || !M.ab[k]) return;
    M.ab[k]--;
    if (k === "turbo") {
      M.turbo = true;
      M.msg = "⚡ Turbo ligado: a próxima rua não conta para o piquete.";
    } else if (k === "pneu") {
      M.stun = 2;
      M.msg = "🎯 Pneu furado! O piquete fica parado dois turnos.";
    } else if (k === "sem") {
      M.stun = 1;
      M.msg = "💻 Semáforos todos a vermelho para o piquete.";
    } else if (k === "troca") {
      const far = [...Array(MCC * MCR).keys()]
        .filter((i) => !M.blk.has(i) && i !== M.goal && mcD(i, M.p) >= 4)
        .sort(() => Math.random() - 0.5);
      if (far.length) M.c = far[0];
      M.msg = "🎭 Trocaram de carro numa garagem. O piquete perdeu-vos o rasto.";
    }
    sfx("lock");
    mcDraw();
  }
  function mcEnd(win) {
    const M = MC;
    if (!M || M.over) return;
    M.over = true;
    if (M.tr) {
      M.msg = win ? `🏠 Chegaste ao esconderijo! ${M.duo.a} e ${M.duo.b} ficaram a ver navios.` : `🚨 ${M.duo.a} e ${M.duo.b} encostaram a carrinha à berma.`;
      sfx(win ? "Rara" : "bad");
      mcDraw();
      $("mcMsg").className = "vres " + (win ? "pos" : "neg");
      const cb = M.tr.done;
      setTimeout(() => cb({ ok: win }), 300);
      return;
    }
    if (win) {
      H.rb += 10;
      H.log.push(`🚨 Piquete despistado em ${M.moves} ruas (+10%)`);
      M.msg = `🏠 Chegaram ao esconderijo! ${M.duo.a} e ${M.duo.b} ficaram a ver navios. +10%`;
      sfx("Rara");
    } else {
      H.rb -= 12;
      H.alert += 20;
      H.clean = false;
      H.log.push("🚨 O piquete apanhou a carrinha (−12%)");
      M.msg = `🚨 ${M.duo.a} e ${M.duo.b} encostaram a carrinha à berma! A equipa fugiu a pé. −12%`;
      sfx("bad");
    }
    mcDraw();
    $("mcMsg").className = "vres " + (win ? "pos" : "neg");
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const mv = t.closest("[data-mv]");
    if (mv && MC) {
      mcMove(+mv.dataset.mv);
      return;
    }
    const ab = t.closest("[data-mab]");
    if (ab && MC) {
      mcAbil(ab.dataset.mab);
      return;
    }
    if (t.closest("[data-mcgo]") && H) {
      MC = null;
      hChase();
      return;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!MC || MC.over || !$("dHeist").open) return;
    const m = { ArrowUp: -MCC, ArrowDown: MCC, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (m != null) {
      const x = MC.p + m;
      if (mcAdj(MC.p).includes(x)) {
        e.preventDefault();
        mcMove(x);
      }
    }
  });
  $("dHeist").addEventListener("close", () => {
    MC = null;
  });
  /* ================= Invicta 8.0: álbum, separadores, brilhantes ================= */
  function fgOf(k) {
    for (const g in FGRP) if (FGRP[g].f.includes(k)) return g;
    return "pes";
  }
  function nq9(s) {
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  function inCat(c) {
    if (ff === "all") return true;
    if (ff === "myth") return c.r === "Mítica";
    if (ff.startsWith("g:")) return fgOf(c.f) === ff.slice(2);
    return c.f === ff;
  }
  function scopeList() {
    const q = nq9(AQ.trim());
    return D.filter((c) => inCat(c) && (!q || nq9(c.nm + " " + c.nk + " " + c.role).includes(q)));
  }
  function ownOk(c) {
    return OWN === "have" ? !!cnt[c.i] : OWN === "miss" ? !cnt[c.i] : OWN === "shiny" ? !!(SH[c.i] && cnt[c.i]) : true;
  }
  function ownUI() {
    const el = $("own");
    if (!el) return;
    const l = scopeList(),
      n = {
        all: l.length,
        have: l.filter((c) => cnt[c.i]).length,
        miss: l.filter((c) => !cnt[c.i]).length,
        shiny: l.filter((c) => SH[c.i] && cnt[c.i]).length,
      };
    el.innerHTML = [
      ["all", "📚 Todas"],
      ["have", "✅ Tenho"],
      ["miss", "❔ Faltam"],
      ["shiny", "✨ Brilhantes"],
    ]
      .map(([k, t]) => `<button data-own="${k}" aria-pressed="${OWN === k}"><span>${t}</span><b>${n[k]}</b></button>`)
      .join("");
  }
  function chips() {
    const g = ff.startsWith("g:") ? ff.slice(2) : F[ff] ? fgOf(ff) : ff === "myth" ? "esp" : "";
    const tally = (fs) => {
      const l = D.filter((c) => fs.includes(c.f));
      return ` <small>${l.filter((c) => cnt[c.i]).length}/${l.length}</small>`;
    };
    let h = `<button class="chipx" data-asrch aria-pressed="${!$("atools").hidden}" aria-label="Procurar e ordenar">🔎</button><button class="chipb" data-f="all" aria-pressed="${ff === "all"}">Todas${tally(Object.keys(F))}</button>`;
    h += Object.entries(FGRP)
      .map(([k, v]) => {
        const fs = Object.keys(F).filter((f) => fgOf(f) === k);
        return `<button class="chipb grp ${g === k ? "on" : ""}" data-f="g:${k}" aria-pressed="${ff === "g:" + k}">${v.n}${tally(fs)}</button>`;
      })
      .join("");
    if (g) {
      h +=
        `<span class="chsep" aria-hidden="true"></span>` +
        Object.keys(F)
          .filter((f) => fgOf(f) === g)
          .map((k) => {
            const v = F[k];
            return `<button class="chipb" data-f="${k}" aria-pressed="${ff === k}">${esc(v.e + " " + v.n)}${tally([k])}</button>`;
          })
          .join("") +
        (g === "esp" ? `<button class="chipb" data-f="myth" aria-pressed="${ff === "myth"}">✨ Míticas</button>` : "");
    }
    $("chips").innerHTML = h;
    ownUI();
  }
  function album() {
    ownUI();
    const l = scopeList().filter(ownOk),
      RO = { Mítica: 0, Secreta: 0.5, Lendária: 1, Épica: 2, Rara: 3, Comum: 4 };
    if (AS === "n") l.sort((a, b) => ordOf(a) - ordOf(b));
    if (AS === "r") l.sort((a, b) => RO[a.r] - RO[b.r] || ordOf(a) - ordOf(b));
    if (AS === "lv") l.sort((a, b) => lvl(b) - lvl(a) || (cnt[b.i] || 0) - (cnt[a.i] || 0));
    if (AS === "dup") l.sort((a, b) => (cnt[b.i] || 0) - (cnt[a.i] || 0));
    if (AS === "new") l.sort((a, b) => b.i - a.i);
    const em = {
      all: "Não há cartas com esse nome aqui.",
      have: "Ainda não tens cartas aqui. Abre um pacote para começar.",
      miss: "🎉 Não te falta nenhuma carta aqui.",
      shiny: "Ainda não tens cartas brilhantes aqui. Cada carta de um pacote tem 5% de hipótese de sair ✨ brilhante (8% nos dourados).",
    };
    $("album").innerHTML =
      Object.entries(F)
        .map(([k, f]) => {
          const list = l.filter((c) => c.f === k);
          if (!list.length) return "";
          const t = D.filter((c) => c.f === k),
            g = t.filter((c) => cnt[c.i]).length;
          return `<section class="fac"><div class="fh"><div><h2>${f.e} ${esc(f.n)}</h2><p>${esc(f.d)}</p></div><span>${g}/${t.length}</span></div><div class="grid">${list.map((c) => front(c, packs && !cnt[c.i] ? "no" : "")).join("")}</div></section>`;
        })
        .join("") || `<p class="aempty">${em[OWN]}</p>`;
    $("fan").innerHTML = [5, 20, CORSA].map((i) => front(D[i])).join("");
    csSumUI();
    if ($("csd") && $("csd").open) csUI();
  }
  /* --- separadores do Início e da Loja --- */
  function siSet(s) {
    ISUB = s;
    document.querySelectorAll("[data-si]").forEach((el) => el.classList.toggle("subhide", el.dataset.si !== s));
    document.querySelectorAll("[data-is]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.is === s ? "true" : "false"));
    if (s === "hoje") {
      todayUI();
      misUI();
      if (typeof chatUI === "function") chatUI();
    }
    if (s === "rotina") rotGrid();
    if (s === "cfg") cfgUI();
    if (s === "hoje") fpUI();
  }
  function lsSet(s) {
    LSUB = s;
    document.querySelectorAll("[data-sl]").forEach((el) => el.classList.toggle("subhide", el.dataset.sl !== s));
    document.querySelectorAll("[data-ls]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ls === s ? "true" : "false"));
    if (s === "pk") pkInfo();
    if (s === "mn") auUI();
  }
  function todayUI() {
    const el = $("tday");
    if (!el) return;
    pbDay();
    const d = today(),
      fr = DY.d === d,
      rt = IN.d === d,
      won = rt && IN.w === d,
      sh = Object.keys(SH).filter((i) => cnt[i]).length;
    const mh = mhToday();
    el.innerHTML = `<div class="tdh"><h2>📅 O teu dia</h2><span>${(fr ? 3 : 0) + (won ? 3 : 0) + PB.day.n * 3} cartas ganhas hoje</span></div><div class="mhd"><em>${mh.e}</em><div><small>📰 Jornal da Invicta · manchete de hoje</small><b>${esc(mh.t)}</b><small>${esc(mh.d)}</small></div></div>${wxStrip()}<div class="tdg">
   <button class="tdc ${fr ? "ok" : "todo"}" data-td="daily"><em>🎁</em><strong>Pacote diário</strong><small>${fr ? "✅ Recolhido" : "Toca para recolher"} · 3 cartas</small></button>
   <button class="tdc ${rt ? (won ? "ok" : "used") : "todo"}" data-td="roleta"><em>🎰</em><strong>Roleta da entrada</strong><small>${rt ? (won ? "🎯 Acertaste! +1 pacote" : "Tentativa usada · amanhã há mais") : "1 tentativa · três iguais = pacote"}</small></button>
   <button class="tdc ${PB.day.n >= DAY_MAX ? "ok" : ""}" data-td="rotina"><em>⚡</em><strong>Rotina</strong><small>${PB.day.n} de ${DAY_MAX} pacotes ganhos</small></button>
   <button class="tdc" data-td="brilho"><em>✨</em><strong>Brilhantes</strong><small>${sh} na coleção</small></button>${RV.a ? `<button class="tdc alert" data-td="rival"><em>🚨</em><strong>Ataque dos Corvos</strong><small>${esc(D[RV.a.b].nm)} · faltam ${rvLeft()}</small></button>` : `<button class="tdc" data-td="rival"><em>🐦‍⬛</em><strong>Rivais</strong><small>${rvOwnBiz().length ? `Tudo calmo · ${RV.w} defesas` : "Só atacam quem tem negócios"}</small></button>`}<button class="tdc ${hxLeft() ? "used" : "todo"}" data-td="golpe"><em>${hxLeft() ? "🚨" : "🎯"}</em><strong>Golpe da semana</strong><small>${hxLeft() ? `Novo daqui a ${hxShort()}` : "Golpe novo disponível"} · 🔁 ${Math.max(0, HXR - hxRep().length)} repetições</small></button><button class="tdc ${mbDue() ? "todo" : "ok"}" data-td="mb"><em>🎁</em><strong>Negócio do mês</strong><small>${mbDue() ? "Escolhe 1 de 3 grátis" : "Próximo a " + mbNext()}</small></button>${PR.on ? `<button class="tdc alert" data-td="pr"><em>⛓️</em><strong>Presos em Custoias</strong><small>Toca para planear a fuga</small></button>` : ""}${JG ? `<button class="tdc alert" data-td="jg"><em>⚖️</em><strong>Julgamento</strong><small>Prepara a defesa</small></button>` : ""}${auWin() ? `<button class="tdc todo" data-td="au"><em>🔨</em><strong>Leilão de domingo</strong><small>${AU.done ? (AU.res === "win" ? "Ganhaste!" : "Já fechou") : "Está a decorrer"}</small></button>` : ""}${lxCard()}${BIZ.some((c) => biz[c.i] && BX[c.i] && BX[c.i].op) ? `<button class="tdc ${obProblems() ? "todo" : "ok"}" data-td="caves"><em>${impTitle()[0]}</em><strong>Submundo</strong><small>${obProblems() ? `${obProblems()} problema${obProblems() > 1 ? "s" : ""} nas caves` : "Tudo calmo nas caves"}</small></button>` : ""}</div>`;
    fillLast(el.querySelector(".tdg"));
  }
  function pkInfo() {
    const el = $("pkInfo");
    if (!el) return;
    const d = today(),
      fr = DY.d === d,
      rt = IN.d === d,
      won = rt && IN.w === d;
    pbDay();
    el.innerHTML = `<strong>🎴 Como ganhas cartas</strong><ul><li>${fr ? "✅" : "⬜"} Pacote grátis do dia (3 cartas)</li><li>${PB.day.n ? "✅" : "⬜"} Rotina: ${PB.day.n} de ${DAY_MAX} pacotes hoje</li><li>${rt ? (won ? "✅" : "❌") : "⬜"} Roleta da entrada: uma tentativa por dia, três iguais dão um pacote</li></ul><small>Cada carta de um pacote tem 5% de hipótese de sair ✨ brilhante, com +1 em todas as estatísticas.</small>`;
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ow = t.closest("[data-own]");
    if (ow) {
      OWN = ow.dataset.own;
      try {
        localStorage.setItem("invictaOwn", OWN);
      } catch (x) {}
      album();
      return;
    }
    if (t.closest("[data-asrch]")) {
      const a = $("atools");
      a.hidden = !a.hidden;
      if (a.hidden && AQ) {
        AQ = "";
        $("aq").value = "";
        album();
      }
      chips();
      if (!a.hidden) setTimeout(() => $("aq").focus(), 50);
      return;
    }
    const is = t.closest("[data-is]");
    if (is) {
      siSet(is.dataset.is);
      sfx("click");
      return;
    }
    const ls = t.closest("[data-ls]");
    if (ls) {
      lsSet(ls.dataset.ls);
      sfx("click");
      return;
    }
    const td = t.closest("[data-td]");
    if (td) {
      const k = td.dataset.td;
      if (k === "daily") {
        if (DY.d !== today()) daily();
        else toast("🎁 Já recolheste o pacote de hoje. Volta amanhã.");
      } else if (k === "roleta") {
        if (IN.d !== today()) introRun(true);
        else
          toast(
            IN.w === today()
              ? "🎯 Hoje já acertaste na roleta. Amanhã há outra tentativa."
              : "🎰 A tentativa de hoje já foi usada. Amanhã há outra.",
          );
      } else if (k === "rotina") siSet("rotina");
      else if (k === "golpe") {
        GSUB = "golpes";
        go("golpes");
        if (hxLeft() && hxLeft(true)) hxBlock(true);
      } else if (k === "mb") {
        NSUB = "meus";
        go("negocios");
      } else if (k === "caves") {
        NSUB = "caves";
        go("negocios");
      } else if (k === "pr") prOpen();
      else if (k === "jg") jgOpen();
      else if (k === "au") {
        go("loja");
        lsSet("mn");
      } else if (k === "lx") {
        const t2 = LXT[LX.k];
        if (t2) toast(`🚋 Desafio do Alfacinha: ${t2[1]}. Se ganhares: 1 Pacote Dourado e 2 000 €. Se perderes: pagas 1 000 €.`);
      } else if (k === "rival") {
        GSUB = "rivais";
        go("golpes");
      } else if (k === "brilho") {
        OWN = "shiny";
        try {
          localStorage.setItem("invictaOwn", OWN);
        } catch (x) {}
        ff = "all";
        chips();
        album();
        go("colecao");
      }
      return;
    }
  });
  /* ================= Invicta 8.1: rivais e estatísticas ================= */
  function useAdd(t, win) {
    (t || []).forEach((x) => {
      const c = x && x.c;
      if (!c) return;
      const u = (US[c.i] = US[c.i] || { g: 0, w: 0, d: 0 });
      u.g++;
      if (win) u.w++;
    });
  }
  function rvOwnBiz() {
    return BIZ.filter((c) => biz[c.i]);
  }
  function rvIntel() {
    return D.filter((c) => c.f === "R" && cnt[c.i]).length;
  }
  function defPow(c) {
    const e = est(c);
    let v = e[1] * 1.6 + e[0] * 0.8 + e[2] * 0.4 + e[3] * 0.4;
    const s = spOf(c),
      l = spLvC(c);
    if (s === "musculo" || s === "tiro") v += l * 3;
    else if (s === "vigia" || s === "cerebro") v += l * 2;
    return Math.round(v);
  }
  function rvCands() {
    return D.filter((c) => elig(c, "p") && c.f !== "R");
  }
  function rvSel() {
    RV.sel = (RV.sel || []).filter((i) => D[i] && cnt[i] && elig(D[i], "p") && D[i].f !== "R").slice(0, 3);
    return RV.sel;
  }
  function rvChance(extra) {
    const s = rvSel();
    if (!s.length) return 0;
    const P = s.reduce((a, i) => a + defPow(D[i]), 0),
      R = 50 + RV.lv * 14 + (extra || 0),
      b = bondB(s.map((i) => ({ c: D[i] })));
    return Math.max(8, Math.min(95, Math.round(50 + (P - R) * 1.2 + rvIntel() * 3 + b + (dogBase() ? est(dogBase())[1] * 1.5 : 0))));
  }
  const rvH = (h) => Date.now() + h * 3.6e6;
  function rvLog(x) {
    RV.log = [{ t: Date.now(), x }, ...(RV.log || [])].slice(0, 8);
  }
  function rvBadge() {
    const on = !!RV.a;
    document.body.classList.toggle("rvatk", on);
    const d = $("rvDot");
    if (d) d.hidden = !on;
  }
  function rvStart() {
    const l = rvOwnBiz();
    if (!l.length) return;
    const c = l[Math.floor(Math.random() * l.length)];
    RV.a = { b: c.i, t: Date.now(), end: rvH(3) };
    RV.last = null;
    rvLog(`🚨 Os Corvos atacaram o ${c.nm}.`);
    save();
    rvBadge();
    sfx("click");
    toast(`🐦‍⬛ Os Corvos estão a atacar o teu ${c.nm}! Tens 3 horas para responder em 🎯 Golpes › ⚔️ Rivais.`);
    todayUI();
    if (GSUB === "rivais") rivUI();
  }
  function rvLose(auto) {
    const c = D[RV.a.b],
      p = Math.floor(pend(c));
    if (biz[c.i]) biz[c.i] = Date.now();
    const sj = Math.floor(sujo * 0.15 * (1 - 0.25 * ((BS.lv || {}).cof || 0)));
    sujo -= sj;
    let cl = 0;
    if (sj < 500) {
      cl = Math.min(2000, Math.floor(euros * 0.05));
      euros -= cl;
    }
    const lost =
      [p ? `${eur(p)} da receita` : "", sj ? `${eur(sj)} sujos` : "", cl ? `${eur(cl)} limpos` : ""].filter(Boolean).join(", ") ||
      "nada de valor";
    RV.l++;
    RV.a = null;
    RV.next = rvH(6 + Math.random() * 5);
    const tx = RVLOSE[Math.floor(Math.random() * RVLOSE.length)].replace("{a}", "A equipa");
    RV.last = { win: false, h: auto ? "Chegaram tarde" : "Perderam a rua", x: tx, d: `Levaram ${lost} do ${c.nm}.` };
    rvLog(`❌ ${c.nm}: levaram ${lost}.`);
    save();
    hud();
    rvBadge();
    todayUI();
    toast(auto ? `🐦‍⬛ Enquanto estavas fora, os Corvos assaltaram o ${c.nm}: levaram ${lost}.` : `🐦‍⬛ Os Corvos levaram ${lost} do ${c.nm}.`);
    if (GSUB === "rivais") rivUI();
  }
  function rvDefend() {
    if (!RV.a) return;
    const ch = rvChance(0);
    if (!ch) {
      toast("Escolhe pelo menos uma carta para defender.");
      return;
    }
    const s = rvSel(),
      c = D[RV.a.b],
      win = Math.random() * 100 < ch,
      a = D[s[0]].nm;
    s.forEach((i) => {
      const u = (US[i] = US[i] || { g: 0, w: 0, d: 0 });
      u.d = (u.d || 0) + 1;
    });
    if (win) {
      const r = 400 + RV.lv * 300;
      sujo += r;
      RV.w++;
      RV.cw++;
      mEv("defesa", 1);
      if (RV.w % 2 === 0) RV.lv = Math.min(5, RV.lv + 1);
      RV.a = null;
      RV.next = rvH(6 + Math.random() * 5);
      RV.last = {
        win: true,
        h: "Negócio defendido",
        x: RVWIN[Math.floor(Math.random() * RVWIN.length)].replace("{a}", a),
        d: `+${eur(r)} sujos que os Corvos deixaram para trás.${RV.w % 2 === 0 && RV.lv < 5 ? " Os Corvos vão voltar mais fortes." : ""}`,
      };
      rvLog(`🛡️ ${c.nm} defendido por ${s.map((i) => D[i].nk).join(", ")} (+${eur(r)}).`);
      save();
      hud();
      ach();
      rvBadge();
      todayUI();
      sfx("win");
      rivUI();
    } else {
      sfx("lose");
      rvLose(false);
    }
  }
  function rvPay() {
    if (!RV.a) return;
    const v = 600 * RV.lv;
    if (!canPay(v)) {
      toast("Não tens dinheiro para pagar a proteção.");
      return;
    }
    const how = pay(v),
      c = D[RV.a.b];
    RV.p++;
    RV.a = null;
    RV.next = rvH(14 + Math.random() * 6);
    RV.last = {
      win: true,
      h: "Proteção paga",
      x: "A Sandra Navalha contou as notas duas vezes e foi-se embora sem dizer nada.",
      d: `−${eur(v)} ${how === "sujo" ? "sujos" : "limpos"}. Só voltam para a semana.`,
    };
    rvLog(`💸 Proteção paga pelo ${c.nm} (−${eur(v)}).`);
    save();
    hud();
    rvBadge();
    todayUI();
    sfx("coin");
    rivUI();
  }
  function rvCounter() {
    if (RV.a || RV.cw < 2) return;
    const ch = rvChance(15);
    if (!ch) {
      toast("Escolhe pelo menos uma carta para o contra-ataque.");
      return;
    }
    const s = rvSel(),
      win = Math.random() * 100 < ch;
    s.forEach((i) => {
      const u = (US[i] = US[i] || { g: 0, w: 0, d: 0 });
      u.d = (u.d || 0) + 1;
    });
    if (win) {
      const r = 4000 + RV.lv * 1500,
        fl = D.find((c) => c.nm === "Bandeira dos Corvos"),
        nw = fl && !cnt[fl.i];
      if (fl) cnt[fl.i] = (cnt[fl.i] || 0) + 1;
      sujo += r;
      RV.lv = 1;
      RV.cw = 0;
      RV.cd++;
      RV.next = rvH(24);
      RV.last = {
        win: true,
        h: "Esconderijo tomado",
        x: `${D[s[0]].nm} entrou primeiro no armazém dos Corvos em Campanhã. O Vítor Corvo fugiu pela linha do comboio.`,
        d: `+${eur(r)} sujos${nw ? " e a carta 🏴 Bandeira dos Corvos" : ""}. Os Corvos voltam ao nível 1.`,
      };
      rvLog(`🏴 Contra-ataque bem-sucedido (+${eur(r)}).`);
      sfx("Mítica");
      save();
      hud();
      stats();
      album();
      ach();
      rivUI();
      if (nw) setTimeout(() => view(fl.i), 600);
    } else {
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      RV.cw = 0;
      RV.lv = Math.min(5, RV.lv + 1);
      RV.next = rvH(4 + Math.random() * 3);
      RV.last = {
        win: false,
        h: "Emboscada",
        x: "Os Corvos estavam à espera. A equipa fugiu pela Feira da Vandoma com a PSI atrás.",
        d: "+1 estrela de procurado. Os Corvos ficaram mais fortes.",
      };
      rvLog("❌ Contra-ataque falhado.");
      sfx("lose");
      save();
      hud();
      rivUI();
    }
  }
  function rvTick() {
    const now = Date.now();
    if (RV.a) {
      if (now > RV.a.end) rvLose(true);
      else rvBadge();
      return;
    }
    if (!rvOwnBiz().length) return;
    rvWeek();
    if (RV.wdone || now < RV.at || document.querySelector("dialog[open]")) return;
    const op = $("opening");
    if (op && !op.hidden) return;
    RV.wdone = true;
    rvStart();
  }
  function rvLeft() {
    if (!RV.a) return "";
    const m = Math.max(0, Math.ceil((RV.a.end - Date.now()) / 6e4));
    return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
  }
  function rivUI() {
    const el = $("rivBox");
    if (!el) return;
    const boss = D.find((c) => c.nm === "Vítor Corvo"),
      own = rvOwnBiz(),
      s = rvSel(),
      it = rvIntel();
    const stars = "★".repeat(RV.lv) + "☆".repeat(5 - RV.lv);
    let h = `<div class="rvh"><span class="im rvb">${boss && cnt[boss.i] ? pic(boss) : `<span class="unk">🐦‍⬛</span>`}</span><div><small>Gangue rival</small><strong>Os Corvos</strong><span class="rvst" title="Força">${stars}</span><p>🛡️ ${RV.w} ${RV.w === 1 ? "defesa" : "defesas"} · ❌ ${RV.l} ${RV.l === 1 ? "perda" : "perdas"} · 💸 ${RV.p} ${RV.p === 1 ? "proteção" : "proteções"}${RV.cd ? ` · 🏴 ${RV.cd} ${RV.cd === 1 ? "contra-ataque" : "contra-ataques"}` : ""}</p><p>🕵️ Informadores: ${it} de 6 cartas dos Corvos (+${it * 3}%)</p></div></div>`;
    if (RV.last)
      h += `<div class="rvres ${RV.last.win ? "w" : "l"}"><strong>${RV.last.win ? "✅" : "❌"} ${esc(RV.last.h)}</strong><p>${esc(RV.last.x)}</p><small>${esc(RV.last.d)}</small></div>`;
    if (RV.a) {
      const c = D[RV.a.b];
      h += `<div class="rva"><div class="rvat"><span class="im">${pic(c)}</span><div><strong>🚨 Ataque ao ${esc(c.nm)}</strong><p>⏳ Tens ${rvLeft()} para responder. Se não fizeres nada, levam a receita do negócio e 15% do dinheiro sujo.</p></div></div></div>`;
    } else if (!own.length)
      h += `<p class="rvcalm">Os Corvos só atacam quem tem negócios. Compra um negócio no 🗺️ Mapa e eles aparecem.</p>`;
    else {
      const m = (RV.next || 0) - Date.now(),
        z = own[Math.floor(Date.now() / 3.6e6) % own.length];
      h += `<p class="rvcalm">🐦‍⬛ Dizem que os Corvos andam a rondar o ${esc(z.nm)}. ${RV.wdone ? "Esta semana já atacaram. Voltam para a semana, noutro dia." : "Atacam uma vez por semana, num dia diferente. Esta semana ainda não apareceram."}</p>`;
    }
    const cnd = rvCands().sort((a, b) => defPow(b) - defPow(a)),
      show = [...s.map((i) => D[i]), ...cnd.filter((c) => !s.includes(c.i)).slice(0, 9)];
    const can = RV.a || (RV.cw >= 3 && !RV.a);
    const sn = s.map((i) => esc(D[i].nm)).join(", ");
    if (RV.a) {
      const ch = rvChance(0),
        v = 600 * RV.lv;
      h += `<p class="rvsel">${s.length ? `🛡️ Na defesa: <b>${sn}</b>` : "🛡️ Escolhe até 3 cartas na lista abaixo."}</p><div class="rvact"><button class="bb rvgo" data-rvdef ${ch ? "" : "disabled"}>🛡️ Defender · ${ch}%</button><button class="bb" data-rvpay ${canPay(v) ? "" : "disabled"}>💸 Pagar proteção · ${eur(v)}</button></div>`;
    }
    h += `${tmRow("def")}<h3 class="hq">🛡️ Equipa de defesa <small>(até 3 cartas)</small></h3><div class="rvp">${show.map((c) => `<button class="eqo ${s.includes(c.i) ? "on" : ""}" data-rvp="${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>Defesa ${defPow(c)}${spOf(c) ? ` · ${SPC[spOf(c)][0]} ${SPC[spOf(c)][1]}` : ""}</small></span></button>`).join("") || `<p class="eqb">Ainda não tens cartas de pessoas.</p>`}</div>`;
    const bl = bondsIn(s.map((i) => ({ c: D[i] })));
    if (bl.length)
      h += `<p class="rvbond">${bl.map((b) => `${b.v > 0 ? "🤝" : "⚡"} ${esc(b.t)} ${b.v > 0 ? "+" : ""}${b.v}%`).join(" · ")}</p>`;
    h += `<div class="rvc"><strong>🏴 Contra-ataque ao esconderijo</strong><p>${RV.cw >= 2 ? `Os Corvos estão expostos. Entra no armazém deles em Campanhã com a equipa de defesa.` : `Defende ${2 - RV.cw} ${2 - RV.cw === 1 ? "ataque" : "ataques"} seguidos para descobrires o esconderijo.`} Se correr bem, ganhas muito dinheiro sujo e a carta 🏴 Bandeira dos Corvos, e os Corvos voltam ao nível 1.</p><div class="rvbar"><i style="width:${Math.min(100, (RV.cw / 2) * 100)}%"></i></div>${RV.cw >= 2 && !RV.a ? `<button class="bb rvgo" data-rvctr ${s.length ? "" : "disabled"}>🏴 Contra-atacar · ${rvChance(15)}%</button>` : ""}</div>`;
    if (RV.log && RV.log.length)
      h += `<h3 class="hq">📜 Histórico</h3><ul class="rvlog">${RV.log
        .map((l) => {
          const d = new Date(l.t);
          return `<li><small>${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}</small> ${esc(l.x)}</li>`;
        })
        .join("")}</ul>`;
    el.innerHTML = h;
    rvBadge();
  }
  /* --- estatísticas da coleção --- */
  function csSumUI() {
    const el = $("csSum");
    if (!el) return;
    const o = D.filter((c) => cnt[c.i]).length;
    el.textContent = `${Math.round((o / D.length) * 100)}%`;
  }
  function csUI() {
    const el = $("csBox");
    if (!el) return;
    const own = D.filter((c) => cnt[c.i]),
      pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    const shy = own.filter((c) => SH[c.i]).length,
      up = own.filter((c) => lvl(c) > 1).length,
      dup = own.reduce((a, c) => a + cnt[c.i] - 1, 0);
    const bar = (a, b, lab, attr) =>
      `<div class="csr" ${attr || ""}><span class="csl">${lab}</span><i><b style="width:${pct(a, b)}%"></b></i><span class="csn">${a}/${b}</span></div>`;
    const RR = ["Comum", "Rara", "Épica", "Lendária", "Mítica", "Secreta"];
    const facs = Object.entries(F)
      .map(([k, f]) => {
        const t = D.filter((c) => c.f === k);
        return { k, f, t: t.length, g: t.filter((c) => cnt[c.i]).length };
      })
      .filter((x) => x.t);
    const near = facs.filter((x) => x.g < x.t && x.g > 0 && x.k !== "trof" && x.k !== "sec").sort((a, b) => a.t - a.g - (b.t - b.g))[0],
      full = facs.filter((x) => x.g === x.t);
    const used = Object.entries(US)
      .map(([i, u]) => ({ c: D[i], u }))
      .filter((x) => x.c && cnt[x.c.i])
      .sort((a, b) => b.u.g + (b.u.d || 0) - (a.u.g + (a.u.d || 0)))
      .slice(0, 5);
    const strong = own
      .filter((c) => !c.kind && c.f !== "L")
      .sort((a, b) => score(b) - score(a))
      .slice(0, 5);
    const reps = own
      .filter((c) => cnt[c.i] > 1)
      .sort((a, b) => cnt[b.i] - cnt[a.i])
      .slice(0, 5);
    const mini = (l, f) =>
      `<div class="csl2">${l
        .map((x) => {
          const c = x.c || x;
          return `<button class="eqo" data-cv="${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${f(x)}</small></span></button>`;
        })
        .join("")}</div>`;
    el.innerHTML = `<div class="csk"><div><b>${own.length}</b><small>de ${D.length} cartas · ${pct(own.length, D.length)}%</small></div><div><b>${shy}</b><small>✨ brilhantes</small></div><div><b>${up}</b><small>⬆️ melhoradas</small></div><div><b>${dup}</b><small>🔁 repetidas a mais</small></div></div>
  ${near ? `<p class="csnear">🎯 Faltam <b>${near.t - near.g}</b> para completares ${near.f.e} ${esc(near.f.n)}.${full.length ? ` Já tens ${full.length} ${full.length === 1 ? "fação completa" : "fações completas"}.` : ""}</p>` : ""}
  <h3 class="hq">💎 Por raridade</h3>${RR.map((r) => {
    const t = D.filter((c) => c.r === r);
    return t.length ? bar(t.filter((c) => cnt[c.i]).length, t.length, r) : "";
  }).join("")}
  <h3 class="hq">🗂️ Por fação <small>(toca para filtrar)</small></h3>${facs
    .sort((a, b) => b.g / b.t - a.g / a.t || b.t - a.t)
    .map((x) => bar(x.g, x.t, `${x.f.e} ${esc(x.f.n)}`, `role="button" tabindex="0" data-csf="${x.k}"`))
    .join("")}
  <h3 class="hq">🎯 Mais usadas</h3>${used.length ? mini(used, (x) => [x.u.g ? `${x.u.g} ${x.u.g === 1 ? "golpe" : "golpes"} · ${pct(x.u.w, x.u.g)}% de sucesso` : "", x.u.d ? `${x.u.d} ${x.u.d === 1 ? "defesa" : "defesas"}` : ""].filter(Boolean).join(" · ")) : `<p class="eqb">A contagem começou com esta versão. Cada golpe e cada defesa contra os Corvos passam a contar aqui.</p>`}
  <h3 class="hq">💪 Mais fortes</h3>${strong.length ? mini(strong, (c) => `Força ${Math.round(score(c))} · ${est(c).join(" · ")}`) : `<p class="eqb">Abre pacotes para veres as tuas melhores cartas.</p>`}
  ${reps.length ? `<h3 class="hq">🔁 Mais repetidas</h3>${mini(reps, (c) => `×${cnt[c.i]} · nível ${lvl(c)}`)}` : ""}`;
    el.insertAdjacentHTML("beforeend", setsHTML());
  }
  const RVWIN = [
    "{a} esperou atrás do balcão e os Corvos fugiram pela porta das traseiras.",
    "{a} fechou a rua com duas carrinhas. O Pipas ainda tentou fugir de mota e caiu no passeio.",
    "O Gordo Ferro tentou arrombar a porta, mas {a} já estava do outro lado.",
    "{a} trocou o cofre por um cheio de tremoços. Os Corvos só repararam em Campanhã.",
  ];
  const RVLOSE = [
    "Os Corvos entraram pelo telhado e levaram a caixa registadora.",
    "A Rita Fusível cortou a luz do quarteirão e, quando a luz voltou, faltava o dinheiro.",
    "{a} chegou tarde: só encontrou uma pena preta em cima do balcão.",
  ];
  document.addEventListener("click", (e) => {
    const t = e.target;
    const rp = t.closest("[data-rvp]");
    if (rp) {
      const i = +rp.dataset.rvp;
      let s = rvSel();
      s = s.includes(i) ? s.filter((x) => x !== i) : s.length >= 3 ? [...s.slice(1), i] : [...s, i];
      RV.sel = s;
      save();
      rivUI();
      return;
    }
    if (t.closest("[data-rvdef]")) {
      rvDefend();
      return;
    }
    if (t.closest("[data-rvpay]")) {
      rvPay();
      return;
    }
    if (t.closest("[data-rvctr]")) {
      rvCounter();
      return;
    }
    const cf = t.closest("[data-csf]");
    if (cf) {
      ff = cf.dataset.csf;
      OWN = "all";
      chips();
      album();
      const a = $("album");
      if (a) a.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      return;
    }
  });
  {
    const d = $("csd");
    if (d)
      d.addEventListener("toggle", () => {
        if (d.open) csUI();
      });
  }
  setInterval(() => {
    rvTick();
    if (RV.a && GSUB === "rivais" && document.body.dataset.v === "golpes") rivUI();
    if (document.body.dataset.v === "inicio" && ISUB === "hoje") todayUI();
  }, 30000);
  setTimeout(rvTick, 4000);
  rvBadge();
  /* ================= Invicta 9.0: clima, missões, equipas, estilo e Modo Lei ================= */
  /* --- clima e calendário reais --- */
  function wxType(k) {
    return k === 0 || k === 1
      ? "sol"
      : k === 2 || k === 3
        ? "nuvem"
        : k === 45 || k === 48
          ? "nevoeiro"
          : k >= 51 && k <= 57
            ? "chuvisco"
            : (k >= 61 && k <= 67) || (k >= 80 && k <= 82)
              ? "chuva"
              : k >= 95
                ? "trovoada"
                : k >= 71 && k <= 86
                  ? "neve"
                  : "nuvem";
  }
  function wxSim() {
    const d = new Date(),
      seed = d.getFullYear() * 500 + d.getMonth() * 40 + d.getDate() + Math.floor(d.getHours() / 6) * 0.13,
      r = (Math.sin(seed * 91.7) + 1) / 2,
      wet = [0, 1, 2, 3, 9, 10, 11].includes(d.getMonth());
    return {
      ty:
        r < (wet ? 0.33 : 0.1)
          ? "chuva"
          : r < (wet ? 0.48 : 0.18)
            ? "chuvisco"
            : r < (wet ? 0.6 : 0.26)
              ? "nevoeiro"
              : r < 0.8
                ? "nuvem"
                : "sol",
      tp: wet ? 9 + Math.round(r * 7) : 18 + Math.round(r * 9),
      w: Math.round(r * 34),
      src: "sim",
      t: Date.now(),
    };
  }
  function wxNow() {
    return WX && WX.src === "live" && Date.now() - WX.t < 3 * 3.6e6 ? WX : wxSim();
  }
  async function wxFetch() {
    if (WX && WX.src === "live" && Date.now() - WX.t < 30 * 6e4) return;
    try {
      const r = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=41.15&longitude=-8.61&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FLisbon",
      );
      if (!r.ok) throw 0;
      const c = (await r.json()).current;
      if (!c) throw 0;
      WX = { ty: wxType(c.weather_code), tp: Math.round(c.temperature_2m), w: Math.round(c.wind_speed_10m), src: "live", t: Date.now() };
      try {
        localStorage.setItem("invictaWx", JSON.stringify(WX));
      } catch (e) {}
      golpes();
      todayUI();
    } catch (e) {}
  }
  function wxMods(g) {
    const w = wxNow(),
      out = [],
      d = new Date(),
      h = d.getHours(),
      wd = d.getDay(),
      zin = (z) => !g || z.includes(g.pl);
    if (w.ty === "nevoeiro") out.push({ e: "🌫️", t: "Nevoeiro: ninguém vê nada", v: 6 });
    else if (w.ty === "chuva") out.push({ e: "🌧️", t: "Chuva: estradas molhadas na fuga", v: -3 });
    else if (w.ty === "chuvisco") out.push({ e: "🌦️", t: "Chuvisco: pouca gente na rua", v: 2 });
    else if (w.ty === "trovoada") out.push({ e: "⛈️", t: "Trovoada: os alarmes disparam sozinhos", v: 5 });
    else if (w.ty === "neve") out.push({ e: "🌨️", t: "Neve: a cidade parou", v: -5 });
    else if (w.ty === "sol" && zin(WXZT)) out.push({ e: "☀️", t: "Sol: turistas por todo o lado", v: 3, z: g ? null : WXZT });
    if (w.w >= 40 && zin(WXZC)) out.push({ e: "💨", t: "Vento forte no mar", v: -4, z: g ? null : WXZC });
    if (h < 6) out.push({ e: "🌙", t: "Madrugada: a cidade dorme", v: 3 });
    else if (wd > 0 && wd < 6 && ((h >= 8 && h < 10) || (h >= 18 && h < 20)))
      out.push({ e: "🚗", t: "Hora de ponta: trânsito na fuga", v: -2 });
    CALP.forEach((p) => {
      if (p.on(d) && (!p.z || zin(p.z))) out.push({ e: p.e, t: `${p.n}: ${p.x}`, v: p.v, z: g ? null : p.z || null });
    });
    return out;
  }
  function wxB(g) {
    return wxMods(g).reduce((a, m) => a + m.v, 0);
  }
  function wxTag(g) {
    const l = wxMods(g),
      v = l.reduce((a, m) => a + m.v, 0);
    return v
      ? `<span class="wxc ${v > 0 ? "pos" : "neg"}" title="${esc(l.map((m) => m.t).join(" · "))}">${l.map((m) => m.e).join("")} ${v > 0 ? "+" : ""}${v}%</span>`
      : "";
  }
  function wxStrip() {
    const w = wxNow(),
      l = wxMods(null);
    return `<div class="wxs"><strong>${WXT[w.ty][0]} ${w.tp}°C no Porto · ${WXT[w.ty][1]}</strong><small>${w.src === "live" ? "Tempo real" : "Previsão da Invicta"}</small></div>${l.length ? `<div class="wxl">${l.map((m) => `<span class="${m.v > 0 ? "pos" : "neg"}">${m.e} ${esc(m.t)} <b>${m.v > 0 ? "+" : ""}${m.v}%</b>${m.z ? ` <small>em ${esc(m.z.slice(0, 3).join(", "))}${m.z.length > 3 ? "…" : ""}</small>` : ""}</span>`).join("")}</div>` : ""}`;
  }
  /* --- missões semanais --- */
  function wkKey() {
    const d = new Date(),
      t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())),
      dn = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dn);
    const y = t.getUTCFullYear();
    return y + "-W" + String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0");
  }
  function mrng(s) {
    let a = 0;
    for (const ch of s) a = (a * 31 + ch.charCodeAt(0)) | 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function misGen() {
    const w = wkKey();
    if (MS.w === w && MS.l && MS.l.length) return;
    const r = mrng("invicta" + w),
      hasB = BIZ.some((c) => biz[c.i]),
      av = GO.filter((g, k) => unlocked(k));
    const ks = Object.keys(MISP).filter(
        (k) => ((k !== "defesa" && k !== "recolher") || hasB) && (k !== "operacao" || leiOn()) && (k !== "zona" || av.length),
      ),
      pick = [];
    while (pick.length < 5 && ks.length) pick.push(ks.splice(Math.floor(r() * ks.length), 1)[0]);
    MS = {
      w,
      l: pick.map((k) => {
        const m = MISP[k],
          o = { k, n: m.n[Math.floor(r() * m.n.length)], p: 0, c: 0, rw: m.rw };
        if (k === "zona") o.z = av[Math.floor(r() * av.length)].pl;
        return o;
      }),
      ch: 0,
    };
    save();
  }
  function mEv(k, v, z) {
    if (v === 0 || v < 0) return;
    if (k === "lavar") VG.c.lav = (VG.c.lav || 0) + (v || 0);
    if (k === "roleta") VG.c.rol = (VG.c.rol || 0) + (v || 1);
    misGen();
    let ch = false;
    MS.l.forEach((m) => {
      if (m.k !== k || m.p >= m.n || (k === "zona" && z !== m.z)) return;
      m.p = Math.min(m.n, m.p + (v == null ? 1 : v));
      ch = true;
      if (m.p >= m.n) toast(`🗓️ Missão cumprida: ${MISP[k].t(m.n, m.z)}. Recolhe o prémio no 📅 Hoje.`, "ok");
    });
    if (ch) {
      save();
      if (document.body.dataset.v === "inicio") misUI();
    }
  }
  function misUI() {
    const el = $("misBox");
    if (!el) return;
    misGen();
    const left = 7 - ((new Date().getDay() + 6) % 7),
      all = MS.l.every((m) => m.c),
      f = (v) => v.toLocaleString("pt-PT");
    el.innerHTML = `<div class="tdh"><h2>🗓️ Missões da semana</h2><span>Renovam ${left === 1 ? "amanhã" : `daqui a ${left} dias`}</span></div><div class="msl">${MS.l
      .map((m, j) => {
        const d = MISP[m.k],
          ok = m.p >= m.n;
        return `<div class="msi ${m.c ? "done" : ok ? "ok" : ""}"><em>${d.e}</em><div><strong>${esc(d.t(m.n, m.z))}</strong><i><b style="width:${Math.round((m.p / m.n) * 100)}%"></b></i><small>${f(m.p)} / ${f(m.n)} · prémio ${eur(m.rw)}</small></div>${m.c ? `<span class="msk">✅</span>` : `<button class="bb" data-msc="${j}" ${ok ? "" : "disabled"}>Recolher</button>`}</div>`;
      })
      .join("")}
  <div class="msi chest ${all && !MS.ch ? "ok" : ""} ${MS.ch ? "done" : ""}"><em>🎁</em><div><strong>Baú da semana</strong><small>${MS.ch ? "Já abriste o baú desta semana." : "Recolhe as cinco missões: +5 000 € e um ponto para a moldura Azul Invicta."}</small></div>${MS.ch ? `<span class="msk">✅</span>` : `<button class="bb rvgo" data-msch ${all ? "" : "disabled"}>Abrir</button>`}</div></div>`;
  }
  /* --- equipas guardadas --- */
  function tmCur(ctx) {
    if (ctx === "def") return rvSel().slice();
    if (ctx === "op") return (LE.sel || []).filter((i) => cnt[i]);
    const g = GO.find((x) => x.id === PSEL);
    if (!g) return [];
    const p = planGet(g);
    return g.slots.map((sl, j) => (sl === "p" || sl === "myth" ? p.c[j] : null)).filter((i) => i != null && cnt[i]);
  }
  function tmSave(j, ctx) {
    const l = tmCur(ctx);
    if (!l.length) {
      toast("Esta equipa está vazia.");
      return;
    }
    TM[j] = { c: l.slice(0, 4) };
    save();
    sfx("click");
    toast(`⭐ Equipa ${"ABC"[j]} guardada.`, "ok");
    tmRefresh(ctx);
  }
  function tmUse(j, ctx) {
    const T = TM[j];
    if (!T) return;
    const l = T.c.filter((i) => D[i] && cnt[i]);
    if (ctx === "def") RV.sel = l.filter((i) => elig(D[i], "p") && D[i].f !== "R").slice(0, 3);
    else if (ctx === "op") {
      LE.sel = l.filter((i) => leiAg(D[i])).slice(0, 3);
      if (!LE.sel.length) toast("Esta equipa não tem agentes da polícia.");
    } else {
      const g = GO.find((x) => x.id === PSEL);
      if (!g) return;
      const p = planGet(g),
        used = new Set(),
        done9 = new Set(),
        rest = l.slice(),
        isP = (sl) => sl === "p" || sl === "myth";
      g.slots.forEach((sl, k) => {
        if (!isP(sl)) return;
        const ix = rest.findIndex((i) => elig(D[i], sl) && !used.has(i));
        if (ix > -1) {
          const i = rest.splice(ix, 1)[0];
          p.c[k] = i;
          p.r[k] = spOf(D[i]);
          used.add(i);
          done9.add(k);
        }
      });
      g.slots.forEach((sl, k) => {
        if (!isP(sl) || done9.has(k)) return;
        const cur = p.c[k];
        if (cur != null && D[cur] && !used.has(cur) && elig(D[cur], sl)) {
          used.add(cur);
          return;
        }
        const o = D.filter((c) => elig(c, sl) && !used.has(c.i)).sort((a, b) => score(b) - score(a))[0];
        if (o) {
          p.c[k] = o.i;
          p.r[k] = spOf(o);
          used.add(o.i);
        }
      });
    }
    save();
    sfx("click");
    toast(`⭐ Equipa ${"ABC"[j]} aplicada.`);
    tmRefresh(ctx);
  }
  function tmRefresh(ctx) {
    if (ctx === "def") rivUI();
    else if (ctx === "op") opUI();
    else planUI();
  }
  function tmRow(ctx) {
    return `<div class="tmrow"><span class="tml">⭐ Equipas guardadas</span><div class="tmg">${[0, 1, 2]
      .map((j) => {
        const T = TM[j],
          l = T ? T.c.filter((i) => D[i] && cnt[i]) : [];
        return `<div class="tmb">${
          T
            ? `<button class="tmu" data-tmu="${j}" data-ctx="${ctx}" aria-label="Usar a equipa ${"ABC"[j]}"><b>${"ABC"[j]}</b><span class="tma">${l
                .slice(0, 4)
                .map((i) => `<span class="im">${pic(D[i])}</span>`)
                .join("")}</span></button>`
            : `<span class="tme"><b>${"ABC"[j]}</b> vazia</span>`
        }<button class="tms" data-tms="${j}" data-ctx="${ctx}" aria-label="Guardar a equipa atual em ${"ABC"[j]}">💾</button></div>`;
      })
      .join("")}</div></div>`;
  }
  /* --- estilo: temas, costas e molduras --- */
  function cosOk(cat, id) {
    if (!id) return true;
    const fx = (k) => {
      const t = D.filter((c) => c.f === k);
      return t.length > 0 && t.every((c) => cnt[c.i]);
    };
    const R = {
      th: {
        noite: () => ACHN >= 10,
        azulejo: () => Object.keys(F).filter(fx).length >= 3,
        vinho: () => Object.keys(done).length >= 10,
        neon: () => fx("N"),
      },
      bk: {
        azulejo: () => (ST.mis || 0) >= 5,
        dourada: () => Object.keys(SH).filter((i) => cnt[i]).length >= 5,
        corvo: () => RV.cd >= 1,
        gni: () => leiRank() >= 1,
      },
      fr: { granito: () => RV.w >= 3, ouro: () => ACHN >= 20, azul: () => (ST.chest || 0) >= 3, neon: () => leiRank() >= 3 },
    };
    return !!(R[cat] && R[cat][id] && R[cat][id]());
  }
  function csApply() {
    const r = document.documentElement;
    [...r.classList].filter((c) => c.startsWith("th-")).forEach((c) => r.classList.remove(c));
    if (CS.th) r.classList.add("th-" + CS.th);
    const b = document.body;
    if (!b) return;
    [...b.classList].filter((c) => c.startsWith("fr-")).forEach((c) => b.classList.remove(c));
    if (CS.fr) b.classList.add("fr-" + CS.fr);
  }
  function cosProg(cat, id) {
    const fx = (k) => {
      const t = D.filter((c) => c.f === k);
      return t.length > 0 && t.every((c) => cnt[c.i]);
    };
    const nN = D.filter((c) => c.f === "N");
    const lx = (k) => [Math.min(LE.xp || 0, LRANK[k][0]), LRANK[k][0]];
    const P = {
      th: {
        noite: () => [ACHN, 10],
        azulejo: () => [Object.keys(F).filter(fx).length, 3],
        vinho: () => [Object.keys(done).length, 10],
        neon: () => [nN.filter((c) => cnt[c.i]).length, nN.length],
      },
      bk: {
        azulejo: () => [ST.mis || 0, 5],
        dourada: () => [Object.keys(SH).filter((i) => cnt[i]).length, 5],
        corvo: () => [RV.cd || 0, 1],
        gni: () => lx(1),
      },
      fr: { granito: () => [RV.w || 0, 3], ouro: () => [ACHN, 20], azul: () => [ST.chest || 0, 3], neon: () => lx(3) },
    };
    try {
      const r = P[cat] && P[cat][id] && P[cat][id]();
      return r ? [Math.min(r[0], r[1]), r[1]] : null;
    } catch (e) {
      return null;
    }
  }
  function estUI() {
    const el = $("estBox");
    if (!el) return;
    const G = [
      ["bk", "🎴 Costas das cartas", "Aparecem quando abres pacotes."],
      ["fr", "🖼️ Moldura das cartas", "Contorno à volta de todas as cartas."],
      ["th", "🎨 Tema da app", "Cores e fundo da app inteira."],
    ];
    const nm = (cat) => (COS[cat].find((x) => x[0] === (CS[cat] || "")) || COS[cat][0])[1];
    const pv = `<div class="esprev"><div class="esbk" aria-hidden="true"><div class="cback${CS.bk ? " bk-" + CS.bk : ""}"><div class="cbi">${LOGO}<b>INVICTA</b></div></div></div><div class="esin"><small>Em uso agora</small><b>🎴 Costas ${esc(nm("bk"))}</b><span>🖼️ Moldura: ${esc(nm("fr"))}</span><span>🎨 Tema: ${esc(nm("th"))}</span></div></div>`;
    el.innerHTML = pv + G.map(([cat, t, d]) => {
      const L = COS[cat],
        nOk = L.filter(([id]) => cosOk(cat, id)).length;
      return `<div class="esg"><div class="esh"><b>${t}</b><small>${nOk} de ${L.length} · ${d}</small></div><div class="csg">${L.map(([id, n, e, req]) => {
        const ok = cosOk(cat, id),
          on = (CS[cat] || "") === id,
          pr = ok ? null : cosProg(cat, id);
        const bar = pr ? `<span class="csbar" aria-hidden="true"><i style="width:${Math.round((pr[0] / pr[1]) * 100)}%"></i></span><small class="csq">${pr[0].toLocaleString("pt-PT")} de ${pr[1].toLocaleString("pt-PT")}</small>` : "";
        return `<button class="cst ${on ? "on" : ""} ${ok ? "" : "lk"} cs-${cat}-${id || "base"}" data-cs="${cat}:${id}" ${ok ? "" : 'aria-disabled="true"'} aria-pressed="${on}"><span class="csp" aria-hidden="true"></span><em>${ok ? e : "🔒"}</em><b>${esc(n)}</b><small>${ok ? (on ? "✅ Em uso" : "Toca para usar") : esc(req)}</small>${bar}</button>`;
      }).join("")}</div></div>`;
    }).join("");
  }
  /* --- Modo Lei --- */
  function leiAg(c) {
    const f = c && !c.kind ? forceOf(c) : null;
    return f === "psi" || f === "gni" || f === "pji";
  }
  function leiCards() {
    return D.filter((c) => cnt[c.i] && leiAg(c));
  }
  function leiOn() {
    return leiCards().length >= 3;
  }
  function leiRank() {
    let k = 0;
    LRANK.forEach((r, j) => {
      if ((LE.xp || 0) >= r[0]) k = j;
    });
    return k;
  }
  function leiDay() {
    if (LE.d !== today()) {
      LE.d = today();
      LE.n = 0;
    }
  }
  function opAb(sel) {
    const ab = { p: 1, b: 1, a: 0 };
    sel.forEach((i) => {
      const c = D[i],
        f = forceOf(c),
        x = c.r === "Épica" || c.r === "Lendária" ? 2 : 1;
      if (f === "pji") ab.p += x;
      else if (f === "psi") ab.b += x;
      else if (f === "gni") ab.a += 1;
      const s = spOf(c);
      if (f !== "pji" && (s === "cerebro" || s === "vigia")) ab.p++;
    });
    return ab;
  }
  function agTxt(c) {
    const f = forceOf(c),
      x = c.r === "Épica" || c.r === "Lendária" ? 2 : 1,
      s = spOf(c);
    return (
      (f === "pji"
        ? `🔍 +${x} ${x > 1 ? "pistas" : "pista"}`
        : f === "psi"
          ? `🚧 +${x} ${x > 1 ? "barreiras" : "barreira"}`
          : "⚡ +1 atalho") + (f !== "pji" && (s === "cerebro" || s === "vigia") ? " · 🔍 +1 pista" : "")
    );
  }
  function leiNew() {
    leiDay();
    if (LE.n >= 3 || LE.c) return;
    const pool = D.filter((c) => !c.kind && !["L", "V", "S", "VG"].includes(c.f) && !c.ed && c.r !== "Mítica" && c.r !== "Secreta"),
      R = pool.filter((c) => c.f === "R"),
      src = Math.random() < 0.4 && R.length ? R : pool,
      cul = src[Math.floor(Math.random() * src.length)];
    const sh = (a) =>
        a
          .map((x) => [Math.random(), x])
          .sort((a, b) => a[0] - b[0])
          .map((x) => x[1]),
      others = sh(pool.filter((c) => c.i !== cul.i)),
      sim = others.filter((c) => c.f === cul.f || spOf(c) === spOf(cul) || c.pl === cul.pl || c.r === cul.r);
    let sus = [...new Set([...sim, ...others])].slice(0, 3);
    const AT = [
      ["f", (c) => c.f, (c) => `🗂️ Pertence a ${F[c.f].e} ${F[c.f].n}`],
      ["s", (c) => spOf(c), (c) => `${SPC[spOf(c)][0]} É especialista: ${SPC[spOf(c)][1]}`],
      ["p", (c) => c.pl, (c) => `📍 Foi visto em ${c.pl}`],
      ["r", (c) => c.r, (c) => `💎 É uma carta ${c.r}`],
      ["n", (c) => c.nk[0].toUpperCase(), (c) => `🎭 A alcunha começa por “${c.nk[0].toUpperCase()}”`],
    ];
    const at = sh(AT);
    let rem = sus.slice();
    const cl = [];
    for (const [k, fn, tx] of at) {
      if (!rem.length) break;
      const v = fn(cul);
      if (rem.some((c) => fn(c) !== v)) {
        cl.push(tx(cul));
        rem = rem.filter((c) => fn(c) === v);
      }
    }
    if (rem.length) {
      sus = sus.filter((c) => !rem.includes(c));
      const fl = others.filter((c) => c.f !== cul.f && !sus.includes(c));
      while (sus.length < 3 && fl.length) sus.push(fl.shift());
      if (!cl.some((x) => x.startsWith("🗂️"))) cl.push(AT[0][2](cul));
    }
    const g = GO[Math.floor(Math.random() * GO.length)],
      diff = 1 + Math.floor(Math.random() * 3);
    LE.c = {
      st: "brief",
      cr: LCRIME[Math.floor(Math.random() * LCRIME.length)],
      pl: g.pl,
      cul: cul.i,
      sus: sh([cul, ...sus]).map((c) => c.i),
      cl,
      diff,
    };
    save();
    opUI();
  }
  const opK = (r, c) => r + "," + c,
    opMan = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  function opNB(r, c) {
    return [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ].filter(([a, b]) => a >= 0 && a < 6 && b >= 0 && b < 5);
  }
  function opBfs(from, blk) {
    const d = {},
      q = [from];
    d[opK(...from)] = 0;
    while (q.length) {
      const [r, c] = q.shift(),
        k = d[opK(r, c)];
      for (const [a, b] of opNB(r, c)) {
        const kk = opK(a, b);
        if (kk in d || blk(a, b)) continue;
        d[kk] = k + 1;
        q.push([a, b]);
      }
    }
    return d;
  }
  function opStart() {
    const c = LE.c,
      s = (LE.sel || []).filter((i) => cnt[i] && leiAg(D[i]));
    if (!s.length) return;
    leiDay();
    if (LE.n >= 3) return;
    LE.n++;
    c.ab = opAb(s);
    c.ag = s.slice();
    c.st = "inv";
    save();
    sfx("click");
    opUI();
  }
  function opAccuse(i) {
    const c = LE.c;
    if (!c || c.st !== "inv") return;
    c.pick = i;
    c.ok = i === c.cul;
    const t = Math.random() < 0.5 ? 0 : 1;
    c.m = {
      p: [5, 2],
      v: [0, Math.floor(Math.random() * 5)],
      h: [
        [5, 0],
        [5, 4],
      ],
      t,
      t0: t,
      bar: [],
      b: c.ab.b,
      a: c.ab.a,
      mode: null,
      turn: 0,
      max: 14,
      msg: c.ok
        ? "🎯 Suspeito certo! Já sabes para que esconderijo vai."
        : "🤔 Não era este. O verdadeiro suspeito fugiu e não sabes para onde vai.",
    };
    c.st = "cerco";
    save();
    sfx(c.ok ? "Rara" : "lose");
    opUI();
  }
  function opMoves() {
    const m = LE.c.m;
    if (m.mode === "bar")
      return [...Array(30)]
        .map((_, k) => [Math.floor(k / 5), k % 5])
        .filter(
          ([r, c]) =>
            !(r === m.p[0] && c === m.p[1]) &&
            !(r === m.v[0] && c === m.v[1]) &&
            !m.h.some((h) => h[0] === r && h[1] === c) &&
            !m.bar.some((b) => b[0] === r && b[1] === c),
        );
    const lim = m.mode === "atalho" ? 2 : 1,
      d = opBfs(m.p, () => false);
    return Object.entries(d)
      .filter(([k, v]) => v >= 1 && v <= lim)
      .map(([k]) => k.split(",").map(Number));
  }
  function opVan() {
    const m = LE.c.m,
      P = m.p,
      H = m.h[m.t],
      isB = (r, c) => m.bar.some((b) => b[0] === r && b[1] === c),
      blk = (r, c) => isB(r, c) || (r === P[0] && c === P[1]);
    const opts = opNB(m.v[0], m.v[1]).filter(([a, b]) => !blk(a, b));
    if (!opts.length) return "trap";
    if (opts.some((o) => o[0] === H[0] && o[1] === H[1])) {
      m.v = H.slice();
      return "esc";
    }
    const d = opBfs(H, blk),
      dp = opBfs(P, () => false),
      sc = (o) => {
        const dd = d[opK(...o)],
          pd = dp[opK(...o)];
        return (dd == null ? 30 : dd) + (pd <= 1 ? 3 : 0) + Math.random() * 3;
      };
    opts.sort((A, B) => sc(A) - sc(B));
    m.v = opts[0];
    return "";
  }
  function opEnd(win, why) {
    const c = LE.c,
      m = c.m;
    c.st = "fim";
    c.win = win;
    c.why = why;
    let x = "";
    if (win) {
      const r = 500 + 300 * c.diff,
        xp = 30 + 10 * c.diff + (c.ok ? 15 : 0),
        cu = D[c.cul];
      euros += r;
      LE.xp = (LE.xp || 0) + xp;
      LE.ok = (LE.ok || 0) + 1;
      mEv("operacao", 1);
      if (cu.f === "R" && RV.lv > 1) {
        RV.lv--;
        x = " Os Corvos perderam força: −1 estrela.";
      }
      c.res = `+${eur(r)} limpos e +${xp} pontos de serviço.${x}`;
      sfx("win");
    } else {
      LE.xp = (LE.xp || 0) + 5;
      LE.fail = (LE.fail || 0) + 1;
      c.res = "+5 pontos de serviço pela tentativa.";
      sfx("lose");
    }
    save();
    hud();
    ach();
    opUI();
  }
  function opStep(r, c) {
    const L = LE.c;
    if (!L || L.st !== "cerco") return;
    const m = L.m;
    if (!opMoves().some((x) => x[0] === r && x[1] === c)) return;
    if (m.mode === "bar") {
      m.bar.push([r, c]);
      m.b--;
      m.mode = null;
      m.msg = "🚧 Barreira montada. O suspeito não passa por aí.";
      save();
      opUI();
      return;
    }
    if (m.mode === "atalho") {
      m.a--;
      m.mode = null;
    }
    m.p = [r, c];
    opTurn();
  }
  function opWait() {
    const L = LE.c;
    if (!L || L.st !== "cerco") return;
    L.m.mode = null;
    opTurn();
  }
  function opTurn() {
    const m = LE.c.m;
    if (opMan(m.p, m.v) <= 1) {
      opEnd(true, "Apanhado! Encostaste a patrulha ao suspeito.");
      return;
    }
    const r = opVan();
    m.turn++;
    if (r === "esc") {
      opEnd(false, "O suspeito chegou ao esconderijo.");
      return;
    }
    if (r === "trap") {
      opEnd(true, "Encurralado entre as barreiras e a patrulha!");
      return;
    }
    if (opMan(m.p, m.v) <= 1) {
      opEnd(true, "O suspeito meteu-se mesmo ao lado da patrulha!");
      return;
    }
    if (m.turn >= m.max) {
      opEnd(false, "O suspeito perdeu-se no trânsito. Acabou o tempo.");
      return;
    }
    m.msg = `🚐 O suspeito avançou. Faltam ${m.max - m.turn} jogadas.`;
    save();
    opUI();
  }
  function opChaseUI() {
    const L = LE.c,
      m = L.m,
      X = (k) => 36 + k * 72,
      Y = (r) => 30 + r * 62,
      mv = L.st === "cerco" ? opMoves() : [],
      kn = L.ok;
    let s = `<svg class="opgrid" viewBox="0 0 360 372" role="img" aria-label="Mapa do cerco"><rect width="360" height="372" rx="16" fill="#1a2140"/><g stroke="#33406a" stroke-width="12" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map((r) => `<path d="M${X(0)} ${Y(r)}H${X(4)}"/>`).join("")}${[0, 1, 2, 3, 4].map((k) => `<path d="M${X(k)} ${Y(0)}V${Y(5)}"/>`).join("")}</g>`;
    for (let r = 0; r < 6; r++)
      for (let k = 0; k < 5; k++) {
        const on = mv.some((x) => x[0] === r && x[1] === k);
        s += `<circle cx="${X(k)}" cy="${Y(r)}" r="${on ? 16 : 7}" class="nd ${on ? "mv" : ""} ${m.mode === "bar" && on ? "bar" : ""}" data-opn="${r},${k}"/>`;
      }
    m.h.forEach((h, j) => {
      const lab = kn ? (j === m.t0 ? "🏠" : "✖️") : "❓";
      s += `<g transform="translate(${X(h[1])} ${Y(h[0])})" pointer-events="none"><circle r="21" fill="none" stroke="${kn && j === m.t0 ? "#e63946" : "#8fa0d8"}" stroke-width="3" stroke-dasharray="${kn && j === m.t0 ? "0" : "5 4"}"/><text y="7" text-anchor="middle" font-size="20">${lab}</text></g>`;
    });
    m.bar.forEach(
      (b) => (s += `<text x="${X(b[1])}" y="${Y(b[0]) + 8}" text-anchor="middle" font-size="22" pointer-events="none">🚧</text>`),
    );
    s += `<text x="${X(m.v[1])}" y="${Y(m.v[0]) + 9}" text-anchor="middle" font-size="26" pointer-events="none">🚐</text><text x="${X(m.p[1])}" y="${Y(m.p[0]) + 9}" text-anchor="middle" font-size="26" pointer-events="none">🚓</text></svg>`;
    let h = `<div class="opch"><p class="opmsg2">${esc(m.msg || "")}</p>${s}`;
    if (L.st === "cerco")
      h += `<p class="oprule">Toca num cruzamento iluminado para andar. Apanhas o suspeito se ficares ao lado dele. Ele tem de andar sempre; tu podes esperar. Jogada ${m.turn + 1} de ${m.max}.</p><div class="opbt"><button class="bb" data-opw>⏸️ Esperar</button><button class="bb ${m.mode === "atalho" ? "on" : ""}" data-opa ${m.a > 0 ? "" : "disabled"}>⚡ Atalho (${m.a})</button><button class="bb ${m.mode === "bar" ? "on" : ""}" data-opb ${m.b > 0 ? "" : "disabled"}>🚧 Barreira (${m.b})</button></div>`;
    else
      h += `<div class="rvres ${L.win ? "w" : "l"}"><strong>${L.win ? "✅ Caso fechado" : "❌ O suspeito escapou"}</strong><p>${esc(L.why)} O culpado era ${esc(D[L.cul].nm)}, “${esc(D[L.cul].nk)}”.</p><small>${esc(L.res)}</small></div><button class="bb rvgo" data-opclose>📂 Arquivar o caso</button>`;
    return h + "</div>";
  }
  function opUI() {
    const el = $("opBox");
    if (!el) return;
    leiDay();
    const lc = leiCards(),
      rk = leiRank(),
      nx = LRANK[rk + 1];
    if (!leiOn()) {
      el.innerHTML = `<div class="oplock"><em>🔒</em><div><strong>Modo Lei bloqueado</strong><p>Junta 3 cartas de agentes da PSI, da GNI ou da PJI para desbloquear. Tens ${lc.length} de 3.</p><div class="rvbar"><i style="width:${Math.min(100, (lc.length / 3) * 100)}%"></i></div><small>Saem nos pacotes e no mercado negro. Vê quem te falta em 👮 Efetivos.</small></div></div>`;
      return;
    }
    let h = `<div class="oprk"><span class="opbadge">🎖️</span><div><small>O teu posto</small><strong>${LRANK[rk][1]}</strong><div class="rvbar"><i style="width:${nx ? Math.round((((LE.xp || 0) - LRANK[rk][0]) / (nx[0] - LRANK[rk][0])) * 100) : 100}%"></i></div><small>${LE.xp || 0} pontos de serviço${nx ? ` · faltam ${nx[0] - (LE.xp || 0)} para ${nx[1]}` : " · posto máximo"} · ✅ ${LE.ok || 0} casos fechados</small></div></div>`;
    const c = LE.c;
    if (!c) {
      h +=
        LE.n >= 3
          ? `<p class="rvcalm">😴 Os agentes estão de folga. Amanhã há mais três casos.</p>`
          : `<div class="rvc"><strong>📂 Central de ocorrências</strong><p>Tens ${3 - LE.n} ${3 - LE.n === 1 ? "caso" : "casos"} por abrir hoje. Cada caso: escolhes os agentes, descobres o suspeito pelas pistas e montas o cerco.</p><button class="bb rvgo" data-opnew>📂 Abrir um caso novo</button></div>`;
      el.innerHTML = h;
      return;
    }
    h += `<div class="opcase"><strong>🚨 ${esc(c.cr)} em ${esc(c.pl)}</strong><small>Dificuldade ${"★".repeat(c.diff)}${"☆".repeat(3 - c.diff)} · prémio ${eur(500 + 300 * c.diff)}</small></div>`;
    if (c.st === "brief") {
      const s = (LE.sel || []).filter((i) => cnt[i] && leiAg(D[i])),
        ab = opAb(s),
        RO = { Lendária: 0, Épica: 1, Rara: 2, Comum: 3 };
      h += `<p class="rvsel">${s.length ? `👮 Na operação: <b>${s.map((i) => esc(D[i].nm)).join(", ")}</b>` : "👮 Escolhe até 3 agentes na lista."}</p><p class="opab">🔍 Pistas <b>${ab.p}</b> · 🚧 Barreiras <b>${ab.b}</b> · ⚡ Atalhos <b>${ab.a}</b></p><button class="bb rvgo opgo" data-opinv ${s.length ? "" : "disabled"}>🔍 Começar a investigação</button>${tmRow("op")}<h3 class="hq">👮 Agentes <small>(a PJI dá pistas, a PSI dá barreiras e a GNI dá atalhos)</small></h3><div class="rvp">${lc
        .sort((a, b) => (RO[a.r] ?? 4) - (RO[b.r] ?? 4))
        .map(
          (a) =>
            `<button class="eqo ${s.includes(a.i) ? "on" : ""}" data-opag="${a.i}"><span class="im">${pic(a)}</span><span><b>${esc(a.nm)}</b><small>${POLF[forceOf(a)].e} ${POLF[forceOf(a)].n} · ${agTxt(a)}</small></span></button>`,
        )
        .join("")}</div>`;
    } else if (c.st === "inv") {
      const ns = Math.min(c.cl.length, c.ab.p);
      h += `<h3 class="hq">🔍 Pistas</h3><ul class="opcl">${c.cl.map((x, j) => `<li class="${j < ns ? "" : "lk"}">${j < ns ? esc(x) : "🔒 Pista por descobrir: precisas de mais agentes da PJI ou de especialistas."}</li>`).join("")}</ul><h3 class="hq">🕵️ Quem foi? Toca no suspeito</h3><div class="rvp opsus">${c.sus
        .map((i) => {
          const s = D[i],
            sp = spOf(s);
          return `<button class="eqo" data-opsus="${i}"><span class="im">${pic(s)}</span><span><b>${esc(s.nm)}</b><small>“${esc(s.nk)}” · ${F[s.f].e} ${esc(F[s.f].n)} · ${sp ? SPC[sp][0] + " " + SPC[sp][1] : ""} · 📍 ${esc(s.pl)} · ${s.r}</small></span></button>`;
        })
        .join("")}</div>`;
    } else h += opChaseUI();
    el.innerHTML = h;
  }
  function psSet(s) {
    if (!s) s = leiOn() ? "ops" : "piquete";
    PSUB = s;
    document.querySelectorAll("[data-ps]").forEach((el) => el.classList.toggle("subhide", el.dataset.ps !== s));
    document.querySelectorAll("[data-pss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pss === s ? "true" : "false"));
    if (s === "ops") opUI();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const mc = t.closest("[data-msc]");
    if (mc) {
      const m = MS.l[+mc.dataset.msc];
      if (m && m.p >= m.n && !m.c) {
        m.c = 1;
        euros += m.rw;
        ST.mis = (ST.mis || 0) + 1;
        save();
        hud();
        ach();
        misUI();
        sfx("coin");
        toast(`🗓️ +${eur(m.rw)} limpos.`, "ok");
      }
      return;
    }
    if (t.closest("[data-msch]")) {
      if (MS.l.every((m) => m.c) && !MS.ch) {
        MS.ch = 1;
        euros += 5000;
        ST.chest = (ST.chest || 0) + 1;
        save();
        hud();
        ach();
        misUI();
        sfx("Lendária");
        confetti(false);
        toast("🎁 Baú da semana: +5 000 € limpos!", "ok");
      }
      return;
    }
    const tu = t.closest("[data-tmu]");
    if (tu) {
      tmUse(+tu.dataset.tmu, tu.dataset.ctx);
      return;
    }
    const ts = t.closest("[data-tms]");
    if (ts) {
      tmSave(+ts.dataset.tms, ts.dataset.ctx);
      return;
    }
    const cs = t.closest("[data-cs]");
    if (cs) {
      const [cat, id] = cs.dataset.cs.split(":");
      if (!cosOk(cat, id)) {
        const pr = cosProg(cat, id);
        toast("🔒 " + COS[cat].find((x) => x[0] === id)[3] + " para desbloquear" + (pr ? ` (vais em ${pr[0]} de ${pr[1]}).` : "."));
        return;
      }
      CS[cat] = id;
      save();
      csApply();
      estUI();
      cfgUI();
      sfx("click");
      return;
    }
    const pss = t.closest("[data-pss]");
    if (pss) {
      psSet(pss.dataset.pss);
      sfx("click");
      return;
    }
    if (t.closest("[data-opnew]")) {
      leiNew();
      return;
    }
    const oa = t.closest("[data-opag]");
    if (oa) {
      const i = +oa.dataset.opag;
      let s = (LE.sel || []).filter((x) => cnt[x] && leiAg(D[x]));
      s = s.includes(i) ? s.filter((x) => x !== i) : s.length >= 3 ? [...s.slice(1), i] : [...s, i];
      LE.sel = s;
      save();
      opUI();
      return;
    }
    if (t.closest("[data-opinv]")) {
      opStart();
      return;
    }
    const os = t.closest("[data-opsus]");
    if (os) {
      opAccuse(+os.dataset.opsus);
      return;
    }
    const on = t.closest("[data-opn]");
    if (on) {
      const [r, c] = on.dataset.opn.split(",").map(Number);
      opStep(r, c);
      return;
    }
    if (t.closest("[data-opw]")) {
      opWait();
      return;
    }
    if (t.closest("[data-opa]") && LE.c && LE.c.m) {
      const m = LE.c.m;
      m.mode = m.mode === "atalho" ? null : "atalho";
      opUI();
      return;
    }
    if (t.closest("[data-opb]") && LE.c && LE.c.m) {
      const m = LE.c.m;
      m.mode = m.mode === "bar" ? null : "bar";
      opUI();
      return;
    }
    if (t.closest("[data-opclose]")) {
      LE.c = null;
      save();
      opUI();
      return;
    }
  });
  wxFetch();
  setInterval(wxFetch, 30 * 6e4);
  misGen();
  /* ================= Invicta 10.0: negócios, caves, base, luxo, mapa e plano ================= */
  layers.l = true;
  EQSL.push(["lux", "⌚", "Luxo", -1]);
  /* --- arte --- */
  function rolexSVG(u, sk, skD, o) {
    return `<g transform="translate(6 -22) scale(1.05)"><path d="M-6 240L4 213Q38 205 70 203L75 227Q40 234 8 240Z" fill="${shade(o, 0.88)}" stroke="${shade(o, 0.7)}" stroke-width="1"/><path d="M68 202Q96 198 121 196Q132 196 133 203Q133 212 122 214Q98 218 72 227Z" fill="${sk}" stroke="${skD}" stroke-width="1"/><path d="M122 199q6 0 9 3M122 213q6-1 9-4M124 206h8" stroke="${skD}" stroke-width="1" fill="none"/><g transform="rotate(-8 82 214)"><rect x="75" y="202" width="13" height="24" rx="3" fill="url(#${u}au)"/><circle cx="81.5" cy="214" r="6.6" fill="#0f5132" stroke="#ffe38a" stroke-width="1.9"/><path d="M81.5 214v-3.8M81.5 214h3" stroke="#fff" stroke-width=".9" stroke-linecap="round"/><circle cx="81.5" cy="208.4" r=".8" fill="#ffe38a"/></g></g>`;
  }
  function art12(c, u) {
    const L = c.lk,
      k = c.kind,
      bg =
        k === "lux"
          ? ["#4a3608", "#0d0902", "#ffe9a8"]
          : k === "base"
            ? ["#14425f", "#04121c", "#bfe3ff"]
            : k === "opc"
              ? ["#1d4a2b", "#030a05", "#c8ffd8"]
              : k === "plc"
                ? ["#3a6fd8", "#061224", "#d8ecff"]
              : ["#3a281c", "#070504", "#e0cfc0"];
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${u}r" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs><rect width="200" height="240" fill="url(#${u}r)"/>`;
    if (k === "base")
      s += `<g stroke="${bg[2]}" stroke-opacity=".13">${[...Array(10)].map((_, j) => `<path d="M${j * 22} 0V240M0 ${j * 26}H200"/>`).join("")}</g><rect x="14" y="14" width="172" height="212" fill="none" stroke="${bg[2]}" stroke-opacity=".3" stroke-dasharray="4 4"/>`;
    else if (k === "opc")
      s += `<g opacity=".22"><path d="M-20 196L220 112v22L-20 218Z" fill="#ffd166"/><path d="M-20 60L220 -24v18L-20 78Z" fill="#ffd166"/></g><g font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#1a1200" opacity=".55"><text x="40" y="188" transform="rotate(-19 100 170)">CONFIDENCIAL · CONFIDENCIAL</text></g><circle cx="100" cy="118" r="64" fill="#7dffb5" opacity=".07"/>`;
    else if (k === "cave")
      s += `<g fill="none" stroke="#000" stroke-opacity=".35">${[...Array(10)].map((_, r) => `<path d="M0 ${r * 24}H200"/>${[...Array(5)].map((_, q) => `<path d="M${q * 48 + (r % 2) * 24} ${r * 24}v24"/>`).join("")}`).join("")}</g><circle cx="100" cy="40" r="60" fill="#ffd38a" opacity=".08"/>`;
    else
      s += `<g opacity=".14" fill="#fff6c2">${[...Array(10)]
        .map((_, j) => {
          const a = (j / 10) * Math.PI * 2,
            b = ((j + 0.4) / 10) * Math.PI * 2;
          return `<path d="M100 120L${(100 + 170 * Math.cos(a)).toFixed(0)} ${(120 + 170 * Math.sin(a)).toFixed(0)}L${(100 + 170 * Math.cos(b)).toFixed(0)} ${(120 + 170 * Math.sin(b)).toFixed(0)}Z"/>`;
        })
        .join("")}</g>`;
    s += `<ellipse cx="100" cy="206" rx="62" ry="8" fill="#000" opacity=".35"/>`;
    s += k === "lux" && LUXI[L.ic] ? LUXI[L.ic](L, u) : `<text x="100" y="152" text-anchor="middle" font-size="90">${L.ic}</text>`;
    return s + "</svg>";
  }
  /* --- bónus --- */
  function luxB(t) {
    let v = 0;
    (t || []).forEach((x) => {
      if (!x.c || x.c.kind) return;
      const e = EQ[x.c.i],
        it = e && e.lux != null && cnt[e.lux] ? D[e.lux] : null;
      if (it && it.lk.fx === "tempo") v += { Comum: 1, Rara: 2, Épica: 3, Lendária: 4 }[it.r] || 1;
    });
    return Math.min(6, v);
  }
  function baseB(g, t) {
    const L = BS.lv || {};
    return (
      (L.cmd || 0) +
      (t.some((x) => x.sl === "gun" && x.c) ? 2 * (L.ars || 0) : 0) +
      (t.some((x) => x.sl === "car" && x.c) ? 2 * (L.gar || 0) : 0)
    );
  }
  function cvList(c) {
    const b = BX[c.i];
    return ((b && b.cv) || []).filter((i) => i != null && D[i] && cnt[i] && D[i].kind === "cave");
  }
  function cvM(c, key) {
    return cvList(c).reduce((a, i) => a * (D[i].lk.cx[key] || 1), 1);
  }
  function cvOwner(i) {
    for (const k in BX) {
      const b = BX[k];
      if (b && b.cv && b.cv.includes(i) && biz[k]) return D[+k];
    }
    return null;
  }
  function hasCave(c) {
    return c.bz.price >= 5000 || !!(BX[c.i] && BX[c.i].op);
  }
  /* --- separador Negócios --- */
  function negSet(s) {
    NSUB = s || "meus";
    document.querySelectorAll("[data-ns]").forEach((el) => el.classList.toggle("subhide", el.dataset.ns !== NSUB));
    document.querySelectorAll("[data-nss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.nss === NSUB ? "true" : "false"));
    negRefresh();
  }
  function negRefresh() {
    if (NSUB === "meus") negUI();
    else if (NSUB === "caves") caveUI();
    else bizList();
  }
  function negUI() {
    const el = $("negBox");
    if (!el) return;
    const own = BIZ.filter((c) => biz[c.i]).sort((a, b) => bInc(b) - bInc(a)),
      mx = Math.max(1, ...own.map(bInc)),
      dirtyH = own.reduce((a, c) => a + (opOn(c) ? opInc(c) : 0), 0),
      pc = Math.floor(pendAll()),
      pd = Math.floor(opAll()),
      la = lavAll();
    let h = `<div class="ngs"><div><small>💶 Limpo por hora</small><b>${eur(incAll())}</b></div><div><small>💵 Sujo por hora</small><b>${eur(dirtyH)}</b></div><div><small>📥 Por recolher</small><b>${eur(pc)}${pd ? ` + ${eur(pd)}` : ""}</b></div><div><small>🧺 Lavagem disponível</small><b>${eur(la)}</b></div></div>
  <div class="ngact"><button class="bb col" data-ncol ${pc + pd < 1 ? "disabled" : ""}>💶 Recolher tudo</button><button class="bb buy" data-nlav ${la < 1 || sujo < 1 ? "disabled" : ""}>🧺 Lavar tudo</button></div><p class="hbase ngpj">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b> · 💵 Sujo na mão: <b>${eur(Math.floor(sujo))}</b></p>`;
    h = mbBox() + h;
    if (!own.length) {
      morph(el, h + `<p class="rvcalm">Ainda não tens negócios. Escolhe o negócio grátis acima ou vai a 🛒 À venda: com a carta da marca, compras o negócio e começa a render.</p>`);
      return;
    }
    h += `<div class="ngl">${own
      .map((c) => {
        const p = Math.floor(pend(c)),
          o = Math.floor(opPend(c)),
          m = mgrC(c),
          b = BX[c.i] || {},
          op = b.op ? OPT[b.op] : null,
          cv = hasCave(c),
          off = b.off > Date.now();
        return `<div class="ng"><div class="ngh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)} · ${esc(c.r)} · Nível ${lvl(c)}</small></div><b class="ngi">${eur(bInc(c))}/h</b></div>
    <p class="ngr">💼 ${esc(REVT[c.lk.em] || "Vendas ao balcão")}${c.lk.lav ? " · 🧺 lava o dobro" : ""}</p><div class="ngbar"><i style="width:${Math.round((bInc(c) / mx) * 100)}%"></i></div>
    <div class="ngm"><span>${m ? `👔 ${esc(m.nk)}` : "👔 Sem gerente"}</span><span>${cv ? (op ? `${off ? "🚨 Cave fechada" : op.n.split(" ")[0] + " " + eur(opInc(c)) + " sujos/h"}` : "🕳️ Cave vazia") : "🚫 Sem cave"}</span>${
      cvList(c).length
        ? `<span>🧱 ${cvList(c)
            .map((i) => D[i].lk.ic)
            .join("")}</span>`
        : ""
    }</div>
    <div class="ngb"><button class="bb col" data-col="${c.i}" ${p < 1 && o < 1 ? "disabled" : ""}>💶 ${eur(p)}${o ? ` + ${eur(o)}` : ""}</button><button class="bb" data-gerir="${c.i}">⚙️ Gerir</button>${cv ? `<button class="bb" data-ncave="${c.i}">🕳️ Cave</button>` : ""}</div></div>`;
      })
      .join("")}</div>`;
    morph(el, h);
  }
  function caveUI() {
    const el = $("caveBox");
    if (!el) return;
    const own = BIZ.filter((c) => biz[c.i] && hasCave(c)),
      cards = D.filter((c) => c.kind === "cave");
    let h = `<p class="hbase ngpj">🕵️ Investigação da PJI: <b>${Math.round(POL.pj)}%</b>${POL.pj >= 70 ? " · ⚠️ Perto de uma rusga" : ""} · 🧱 Melhorias: ${cards.filter((c) => cnt[c.i]).length} de ${cards.length} cartas</p>`;
    if (!own.length) {
      el.innerHTML = h + `<p class="rvcalm">Nenhum dos teus negócios tem cave. Os negócios a partir de 5 000 € têm cave.</p>`;
      return;
    }
    h += obTop();
    h += `<h3 class="hq">🕳️ As tuas caves</h3><div class="ngl">${own
      .map((c) => {
        const b = BX[c.i] || {},
          op = b.op ? OPT[b.op] : null,
          off = b.off > Date.now(),
          pz = b.pz > Date.now(),
          zo = Object.entries(OPT)
            .filter(([k, o]) => o.z && o.z.includes(c.pl))
            .map(([k, o]) => o.n),
          sl = [0, 1].map((s) => {
            const i = (b.cv || [])[s];
            return i != null && D[i] && cnt[i] ? D[i] : null;
          });
        return `<div class="ng cvg" id="cv${c.i}"><div class="ngh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><strong>${esc(c.nm)}</strong><small>📍 ${esc(c.pl)}</small></div>${op ? `<b class="ngi dirty">${eur(opInc(c))}/h</b>` : ""}</div>
    <p class="ngr">${op ? `${op.n} · 🕵️ +${opHeat(c).toLocaleString("pt-PT")}/h de investigação${off ? " · 🚨 fechada pela PJI" : ""}${pz ? ` · ⏸️ parada até às ${new Date(b.pz).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}` : ""}<br><small>${lkCount(c) ? `🔗 ${lkCount(c)} túne${lkCount(c) > 1 ? "is" : "l"} · ` : ""}${dogCv(c) ? `🐕 ${esc(dogCv(c).nm)} · ` : ""}${(RIT[b.rt] || RIT.nor)[0]} ${(RIT[b.rt] || RIT.nor)[1]}${chefeF(b.ch).c ? ` · 👤 ${esc(chefeF(b.ch).c.nm)}` : " · 👤 Sem chefe"}</small>` : `🕳️ Cave vazia. ${((n) => (n === 1 ? "1 operação disponível" : n + " operações disponíveis"))(Object.keys(OPT).filter((k) => opHave(k) && (!OPT[k].z || OPT[k].z.includes(c.pl))).length)} com as tuas cartas.`}${zo.length ? `<br><small>📍 Só aqui: ${zo.map(esc).join(", ")}</small>` : ""}</p>
    <div class="cvs">${sl.map((x, s) => `<button class="cvsl ${x ? "on" : ""} ${CVP && CVP.b === c.i && CVP.s === s ? "sel" : ""}" data-cvp="${c.i}:${s}">${x ? `<em>${x.lk.ic}</em><span><b>${esc(x.nm)}</b><small>${esc(x.role)}</small></span>` : `<em>➕</em><span><b>Melhoria ${s + 1}</b><small>Escolher carta</small></span>`}</button>`).join("")}</div>
    ${CVP && CVP.b === c.i ? cvPick(c, CVP.s) : ""}
    <div class="ngb"><button class="bb ${op ? "" : "buy"}" data-gop="${c.i}">${op ? "🛠️ Gerir operação" : "☠️ Montar operação"}</button></div></div>`;
      })
      .join("")}</div>`;
    morph(el, h);
  }
  function cvPick(c, s) {
    const cur2 = ((BX[c.i] || {}).cv || [])[s],
      l = D.filter((x) => x.kind === "cave" && cnt[x.i]);
    return `<div class="eql cvpk">${
      l
        .map((x) => {
          const o = cvOwner(x.i);
          return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-cvs="${c.i}:${s}:${x.i}"><span class="im cvem">${x.lk.ic}</span><span><b>${esc(x.nm)}</b><small>${esc(x.role)}${o && o.i !== c.i ? ` · está no ${esc(o.nm)}` : ""}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas de caves. Saem nos pacotes.</p>`
    }${cur2 != null ? `<button class="bb" data-cvs="${c.i}:${s}:-1">Tirar</button>` : ""}</div>`;
  }
  function cvSet(bi, s, ii) {
    const b = (BX[bi] = BX[bi] || {});
    b.cv = b.cv || [null, null];
    if (ii >= 0) {
      for (const k in BX) {
        const x = BX[k];
        if (x && x.cv) x.cv = x.cv.map((v) => (v === ii ? null : v));
      }
    }
    b.cv[s] = ii >= 0 ? ii : null;
    CVP = null;
    save();
    hud();
    ach();
    caveUI();
    sfx(ii >= 0 ? "lock" : "click");
    if (ii >= 0) toast(`🧱 ${D[ii].nm} instalada no ${D[bi].nm}.`, "ok");
  }
  /* --- base de planeamento --- */
  function baseSVG() {
    const L = BS.lv || {},
      ks = Object.keys(BROOM),
      col = (v) => ["#2a3550", "#2f6f95", "#2bb673", "#d4a017"][v || 0];
    return `<svg class="bsvg" viewBox="0 0 360 200" role="img" aria-label="Planta da base"><rect width="360" height="200" rx="14" fill="#0d1526"/><path d="M0 34h360" stroke="#3a4466" stroke-width="2"/><text x="14" y="24" font-size="12" font-family="Inter" fill="#8fa0d8">🏚️ Armazém abandonado em Campanhã · por cima: só pó</text>${ks
      .map((k, j) => {
        const x = 10 + (j % 4) * 86,
          y = 44 + Math.floor(j / 4) * 76,
          v = L[k] || 0;
        return `<g><rect x="${x}" y="${y}" width="80" height="68" rx="10" fill="${col(v)}" opacity=".9"/><text x="${x + 40}" y="${y + 30}" text-anchor="middle" font-size="22">${BROOM[k][0]}</text><text x="${x + 40}" y="${y + 48}" text-anchor="middle" font-size="9" font-family="Inter" fill="#fff">${BROOM[k][1]}</text><text x="${x + 40}" y="${y + 61}" text-anchor="middle" font-size="9" fill="#ffd166">${"★".repeat(v)}${"☆".repeat(3 - v)}</text></g>`;
      })
      .join(
        "",
      )}<g transform="translate(278 120)"><rect width="72" height="68" rx="10" fill="#1d2540" stroke="#3a4466" stroke-dasharray="4 3"/><text x="36" y="30" text-anchor="middle" font-size="22">🚪</text><text x="36" y="50" text-anchor="middle" font-size="9" font-family="Inter" fill="#8fa0d8">Saída pelo túnel</text></g></svg>`;
  }
  function baseUI() {
    const el = $("baseBox");
    if (!el) return;
    const L = BS.lv || {},
      tot = Object.values(L).reduce((a, v) => a + v, 0);
    el.innerHTML = `${baseSVG()}<p class="hbase">⭐ ${tot} de ${Object.keys(BROOM).length * 3} melhorias · O nível 1 só custa dinheiro. Os níveis 2 e 3 precisam da carta da sala.</p><div class="bsrl">${Object.entries(
      BROOM,
    )
      .map(([k, r]) => {
        const v = L[k] || 0,
          nx = v < 3 ? v + 1 : 0,
          need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null,
          has = !need || cnt[need.i],
          cost = nx ? BCOST[v] : 0,
          ok = nx && has && euros >= cost;
        return `<div class="bsr lv${v}"><div class="bsrh"><em>${r[0]}</em><div><strong>${r[1]}</strong><small>${"★".repeat(v)}${"☆".repeat(3 - v)} · ${esc(r[2])}</small></div></div>${nx ? `<p class="bsrn">Nível ${nx}: ${eur(cost)} limpos${need ? ` + carta ${has ? "✅" : "🔒"} <b>${esc(need.nm)}</b>` : ""}</p><button class="bb ${ok ? "buy" : ""}" data-bup="${k}" ${ok ? "" : "disabled"}>⬆️ Melhorar para nível ${nx}</button>` : `<p class="bsrn">✅ Nível máximo.</p>`}</div>`;
      })
      .join("")}</div>` + `<div class="dogbox">${dogPanel()}</div><div class="dogbox">${catPanel()}</div>`;
  }
  function baseUp(k) {
    const v = (BS.lv || {})[k] || 0;
    if (v >= 3) return;
    const nx = v + 1,
      need = nx >= 2 ? D.find((c) => c.kind === "base" && c.lk.room === k && c.lk.lv === nx) : null;
    if (need && !cnt[need.i]) {
      toast(`🔒 Precisas da carta ${need.nm}.`);
      return;
    }
    const cost = BCOST[v];
    if (euros < cost) {
      toast(`Precisas de ${eur(cost)} limpos.`);
      return;
    }
    euros -= cost;
    BS.lv = BS.lv || {};
    BS.lv[k] = nx;
    save();
    hud();
    ach();
    baseUI();
    sfx("Rara");
    toast(`${BROOM[k][0]} ${BROOM[k][1]} no nível ${nx}!`, "ok");
  }
  function msSet(s) {
    MSUB = s || "mapa";
    document.querySelectorAll("[data-mp]").forEach((el) => el.classList.toggle("subhide", el.dataset.mp !== MSUB));
    document.querySelectorAll("[data-mss]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mss === MSUB ? "true" : "false"));
    if (MSUB === "base") baseUI();
    else rtUI();
    if (MSUB !== "base")
      requestAnimationFrame(() => {
        if (!route.map) {
          route.map = 1;
          setZoom(innerWidth < 860 ? 1.7 : 1.2, 470, 440);
        } else markers();
      });
  }
  /* --- mapa: locais, satélite e zoom com os dedos --- */
  function poiSVG(k) {
    return POI.map(
      ([e, n, x, y]) =>
        `<g class="poi" transform="translate(${x} ${y}) scale(${k})"><circle r="9" fill="#fff" stroke="#8a7f6a" stroke-width="1.4"/><text y="4" text-anchor="middle" font-size="10">${e}</text><text class="pl" x="12" y="4">${esc(n)}</text></g>`,
    ).join("");
  }
  function satSet(on) {
    SAT = !!on;
    const m = $("msvg");
    if (m) m.classList.toggle("sat", SAT);
    const b = document.querySelector("[data-sat]");
    if (b) b.setAttribute("aria-pressed", SAT);
    try {
      localStorage.setItem("invictaSat", SAT ? "1" : "0");
    } catch (e) {}
  }
  {
    const box = $("mbox");
    if (box) {
      let t0 = 0,
        p0 = null,
        pin = null,
        raf = 0;
      const pt = (cx, cy) => {
        const r = $("msvg").getBoundingClientRect();
        return [((cx - r.left) / r.width) * 1300 - 150, ((cy - r.top) / r.height) * 2400 - 1050];
      };
      box.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 2) {
            const [a, b] = e.touches;
            pin = {
              d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
              z: zoom,
              c: pt((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2),
            };
          }
        },
        { passive: true },
      );
      box.addEventListener(
        "touchmove",
        (e) => {
          if (pin && e.touches.length === 2) {
            e.preventDefault();
            const [a, b] = e.touches,
              d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
            if (!raf)
              raf = requestAnimationFrame(() => {
                raf = 0;
                if (pin) setZoom((pin.z * d) / pin.d, pin.c[0], pin.c[1]);
              });
          }
        },
        { passive: false },
      );
      box.addEventListener("touchend", (e) => {
        if (e.touches.length < 2) pin = null;
        if (e.touches.length === 0 && e.changedTouches.length === 1) {
          const t = e.changedTouches[0],
            n = Date.now();
          if (n - t0 < 320 && p0 && Math.hypot(t.clientX - p0[0], t.clientY - p0[1]) < 30) {
            const c = pt(t.clientX, t.clientY);
            setZoom(zoom >= 4.8 ? 1.35 : zoom * 1.7, c[0], c[1]);
            t0 = 0;
            e.preventDefault();
          } else {
            t0 = n;
            p0 = [t.clientX, t.clientY];
          }
        }
      });
      box.addEventListener("dblclick", (e) => {
        const c = pt(e.clientX, e.clientY);
        setZoom(zoom >= 4.8 ? 1.35 : zoom * 1.7, c[0], c[1]);
      });
    }
  }
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("gesturechange", (e) => e.preventDefault());
  try {
    satSet(localStorage.getItem("invictaSat") === "1");
  } catch (e) {}
  /* --- plano: equipar e preparar --- */
  function peqRow(c, j) {
    const e = EQ[c.i] || {};
    return `<div class="peq">${EQSL.map(([s, em, lb]) => {
      const it = e[s] != null && cnt[e[s]] ? D[e[s]] : null;
      return `<button class="peqb ${it ? "on" : ""} ${PEQ && PEQ.j === j && PEQ.s === s ? "sel" : ""}" data-peq="${j}:${s}" aria-label="${lb}: ${it ? esc(it.nm) : "vazio"}">${it ? `<span class="im">${pic(it)}</span>` : `<em>${em}</em>`}<small>${lb}</small></button>`;
    }).join("")}</div>`;
  }
  function peqPick(c, s) {
    const cur2 = (EQ[c.i] || {})[s],
      sl = EQSL.find((x) => x[0] === s),
      l = D.filter((x) => x.kind === s && cnt[x.i] && !(s === "car" && x.lk.law)).sort((a, b) => score(b) - score(a));
    return `<div class="eqp peqp"><strong>${sl[1]} ${sl[2]} para ${esc(c.nm)}</strong><div class="eql">${
      l
        .map((x) => {
          const o = owner(x.i);
          return `<button class="eqo ${cur2 === x.i ? "on" : ""}" data-peqset="${c.i}:${s}:${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${esc(x.r)} · +${EQR[x.r] || 1} ${STN[s === "food" || s === "lux" ? x.lk.sb : sl[3]]}${x.lk.fx === "tempo" ? " · ⌚ sai a tempo" : ""}${o && o.i !== c.i ? ` · com ${esc(o.nk)}` : ""}</small></span></button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas deste tipo.</p>`
    }</div><div class="hrow2">${cur2 != null ? `<button class="bb" data-peqset="${c.i}:${s}:-1">Tirar</button>` : ""}<button class="bb" data-peqx>Fechar</button></div></div>`;
  }
  function prepRow(g, p) {
    p.x = p.x || {};
    return `<h3 class="hq">🧰 Preparação</h3><div class="prep">${Object.entries(PREP)
      .map(
        ([k, v]) =>
          `<button class="bb ${p.x[k] ? "on" : "buy"}" data-prep="${k}" ${p.x[k] || euros < v[2] ? "disabled" : ""}>${v[0]} ${p.x[k] ? `${v[1]}: ${v[3]}` : `${v[1]} · ${eur(v[2])}`}</button>`,
      )
      .join("")}</div>`;
  }
  /* --- equipas guardadas: editor de 4 pessoas --- */
  function tmEdUI() {
    const el = $("tmEd");
    if (!el) return;
    el.innerHTML = [0, 1, 2]
      .map((j) => {
        const T = TM[j] || { c: [] },
          c4 = [0, 1, 2, 3].map((k) => (T.c[k] != null && D[T.c[k]] && cnt[T.c[k]] ? D[T.c[k]] : null));
        return `<div class="tme2"><strong>⭐ Equipa ${"ABC"[j]}</strong><div class="tm4">${c4.map((c, k) => `<button class="tm4b ${c ? "on" : ""} ${TMP && TMP.j === j && TMP.k === k ? "sel" : ""}" data-tmp="${j}:${k}">${c ? `<span class="im">${pic(c)}</span><small>${esc(c.nk)}</small>` : `<em>➕</em><small>Pessoa ${k + 1}</small>`}</button>`).join("")}</div>${TMP && TMP.j === j ? tmPick(j, TMP.k) : ""}</div>`;
      })
      .join("");
  }
  function tmPick(j, k) {
    const T = TM[j] || { c: [] },
      cur2 = T.c[k],
      used = new Set(T.c.filter((x, q) => q !== k && x != null)),
      l = D.filter((c) => elig(c, "p") && !used.has(c.i)).sort((a, b) => score(b) - score(a));
    return `<div class="eql tmpk">${l
      .map((c) => {
        const s = spOf(c);
        return `<button class="eqo ${cur2 === c.i ? "on" : ""}" data-tmset="${j}:${k}:${c.i}"><span class="im">${pic(c)}</span><span><b>${esc(c.nm)}</b><small>${s ? SPC[s][0] + " " + SPC[s][1] + " · " : ""}${est(c).join(" · ")}</small></span></button>`;
      })
      .join("")}${cur2 != null ? `<button class="bb" data-tmset="${j}:${k}:-1">Tirar</button>` : ""}</div>`;
  }
  /* --- Corvos: uma vez por semana --- */
  function rvWeek() {
    const wk = wkKey();
    if (RV.wk === wk) return;
    const now = new Date(),
      dow = (now.getDay() + 6) % 7;
    let o = [0, 1, 2, 3, 4, 5, 6].filter((d) => d >= dow && d !== RV.wd);
    if (!o.length) o = [dow];
    const d = o[Math.floor(Math.random() * o.length)],
      at = new Date(now);
    at.setDate(now.getDate() + (d - dow));
    at.setHours(10 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60), 0, 0);
    let t = at.getTime();
    if (t < Date.now()) t = Date.now() + (20 + Math.random() * 60) * 6e4;
    RV.wk = wk;
    RV.wd = d;
    RV.at = t;
    RV.wdone = false;
    save();
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("#opening.splash")) {
      introEnd();
      return;
    }
    const ns = t.closest("[data-nss]");
    if (ns) {
      negSet(ns.dataset.nss);
      sfx("click");
      return;
    }
    if (t.closest("[data-ncol]")) {
      collect(null);
      negRefresh();
      return;
    }
    if (t.closest("[data-nlav]")) {
      launder(null);
      negRefresh();
      return;
    }
    const nc = t.closest("[data-ncave]");
    if (nc) {
      negSet("caves");
      setTimeout(() => {
        const x = $("cv" + nc.dataset.ncave);
        if (x) x.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
      }, 60);
      return;
    }
    const gm = t.closest("[data-gop]");
    if (gm) {
      bizDlg(+gm.dataset.gop, "op");
      return;
    }
    const cp = t.closest("[data-cvp]");
    if (cp) {
      const [b, s] = cp.dataset.cvp.split(":").map(Number);
      CVP = CVP && CVP.b === b && CVP.s === s ? null : { b, s };
      caveUI();
      return;
    }
    const cs = t.closest("[data-cvs]");
    if (cs) {
      const [b, s, i] = cs.dataset.cvs.split(":").map(Number);
      cvSet(b, s, i);
      return;
    }
    const bu = t.closest("[data-bup]");
    if (bu) {
      baseUp(bu.dataset.bup);
      return;
    }
    const ms = t.closest("[data-mss]");
    if (ms) {
      msSet(ms.dataset.mss);
      sfx("click");
      return;
    }
    if (t.closest("[data-sat]")) {
      satSet(!SAT);
      return;
    }
    const pq = t.closest("[data-peq]");
    if (pq) {
      const [j, s] = pq.dataset.peq.split(":");
      PEQ = PEQ && PEQ.j === +j && PEQ.s === s ? null : { j: +j, s };
      PPICK = -1;
      planUI();
      return;
    }
    const pqs = t.closest("[data-peqset]");
    if (pqs) {
      const [ci, s, ii] = pqs.dataset.peqset.split(":");
      eqSet(+ci, s, +ii);
      PEQ = null;
      planUI();
      return;
    }
    if (t.closest("[data-peqx]")) {
      PEQ = null;
      planUI();
      return;
    }
    const pr = t.closest("[data-prep]");
    if (pr) {
      const k = pr.dataset.prep,
        g = GO.find((x) => x.id === PSEL);
      if (!g) return;
      const p = planGet(g);
      p.x = p.x || {};
      if (p.x[k] || euros < PREP[k][2]) return;
      euros -= PREP[k][2];
      p.x[k] = 1;
      save();
      hud();
      planUI();
      sfx("coin");
      return;
    }
    const tp = t.closest("[data-tmp]");
    if (tp) {
      const [j, k] = tp.dataset.tmp.split(":").map(Number);
      TMP = TMP && TMP.j === j && TMP.k === k ? null : { j, k };
      tmEdUI();
      return;
    }
    const ts = t.closest("[data-tmset]");
    if (ts) {
      const [j, k, i] = ts.dataset.tmset.split(":").map(Number);
      TM[j] = TM[j] || { c: [] };
      const c = TM[j].c.slice(0, 4);
      while (c.length < 4) c.push(null);
      c[k] = i >= 0 ? i : null;
      TM[j] = { c };
      if (!c.some((x) => x != null)) TM[j] = null;
      TMP = null;
      save();
      tmEdUI();
      sfx("click");
      return;
    }
  });
  /* ================= Invicta 11 ================= */
  /* --- golpe semanal: a polícia anda à procura --- */
  /* golpes novos: 1 por semana; golpes repetidos: 3 por semana, com contagem à parte */
  function hxRep() {
    const now = Date.now();
    return (ST.hr || []).filter((t) => t > now - 7 * 864e5).sort((a, b) => a - b);
  }
  function hxNext(rep) {
    if (!rep) return (ST.hx || 0) + 7 * 864e5;
    const l = hxRep();
    return l.length < HXR ? 0 : l[l.length - HXR] + 7 * 864e5;
  }
  function hxLeft(rep) {
    return Math.max(0, hxNext(rep) - Date.now());
  }
  function hxShort(rep) {
    const th = Math.ceil(hxLeft(rep) / 36e5),
      d = Math.floor(th / 24),
      h = th % 24;
    return d >= 1 ? `${d} d${h && d < 3 ? ` ${h} h` : ""}` : `${Math.max(1, h)} h`;
  }
  function hxWhen(rep) {
    const t = new Date(hxNext(rep));
    return t.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }) + " às " + t.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  }
  function hxCommit() {
    if (!H || H.cm) return;
    H.cm = 1;
    if (H.rep) ST.hr = hxRep().concat(Date.now());
    else ST.hx = Date.now();
    save();
  }
  function hxBlock(rep) {
    sfx("click");
    toast(
      rep
        ? `🚨 Já repetiram ${HXR} golpes esta semana e a polícia está atenta. A próxima repetição só é possível ${hxWhen(true)} (daqui a ${hxShort(true)}).`
        : `🚨 Não podem fazer um golpe novo ainda. Há muita polícia à vossa procura. O próximo golpe novo só é possível ${hxWhen()} (daqui a ${hxShort()}). Os golpes já feitos podem repetir-se ${HXR} vezes por semana.`,
    );
  }
  function hxBanner() {
    const nl = hxLeft(),
      rl = hxLeft(true),
      rn = Math.max(0, HXR - hxRep().length);
    const nw = nl ? `🚨 Golpe novo daqui a ${hxShort()}` : "🟢 Golpe novo disponível",
      rp = rl ? `🔁 Repetições daqui a ${hxShort(true)}` : `🔁 ${rn} repetiç${rn === 1 ? "ão" : "ões"} esta semana`;
    return `<div class="hxb ${nl ? "" : "ok"}"><em>${nl ? "🚨" : "🟢"}</em><div><strong>${nw} · ${rp}</strong><small>1 golpe novo por semana e até ${HXR} repetições de golpes já feitos, cada um com a sua contagem.${nl ? ` Próximo golpe novo: ${esc(hxWhen())}.` : " Escolham bem o golpe novo."}</small></div></div>`;
  }
  /* --- atualizar só o que mudou (evita saltos no ecrã) --- */
  function patchKids(a, b) {
    const an = a.childNodes,
      bn = b.childNodes;
    if (an.length !== bn.length) {
      while (a.firstChild) a.removeChild(a.firstChild);
      [...bn].forEach((n) => a.appendChild(n.cloneNode(true)));
      return;
    }
    for (let j = 0; j < bn.length; j++) {
      const x = an[j],
        y = bn[j];
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) {
        a.replaceChild(y.cloneNode(true), x);
        continue;
      }
      if (x.nodeType === 3) {
        if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue;
        continue;
      }
      if (x.nodeType !== 1) continue;
      const dt = x.tagName === "DETAILS";
      for (const at of [...x.attributes]) if (!y.hasAttribute(at.name) && !(dt && at.name === "open")) x.removeAttribute(at.name);
      for (const at of [...y.attributes]) if (x.getAttribute(at.name) !== at.value && !(dt && at.name === "open")) x.setAttribute(at.name, at.value);
      patchKids(x, y);
    }
  }
  function fillLast(g) {
    if (!g) return;
    requestAnimationFrame(() => {
      const k = [...g.children].filter((x) => x.offsetParent !== null);
      if (k.length < 2) return;
      const last = k[k.length - 1],
        prev = k[k.length - 2];
      last.style.gridColumn = "";
      if (last.offsetTop > prev.offsetTop + 4 && last.offsetWidth < g.clientWidth * 0.7) last.style.gridColumn = "1 / -1";
    });
  }
  function morph(el, h) {
    if (!el || el.__h === h) return;
    if (el.__h != null && el.firstChild) {
      const t = document.createElement("template");
      t.innerHTML = h;
      patchKids(el, t.content);
    } else el.innerHTML = h;
    el.__h = h;
  }
  /* --- aparência: claro, escuro, escuro à noite ou sistema --- */
  function apDark() {
    const a = CFG.ap,
      h = new Date().getHours();
    return a === "escuro" || (a === "noite" && (h >= 20 || h < 8)) || (a === "sistema" && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function apApply() {
    const d = apDark();
    document.documentElement.dataset.theme = d ? "dark" : "light";
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", d ? "#05060a" : "#10142c");
  }
  function cfgSave() {
    try {
      localStorage.setItem("invictaCfg", JSON.stringify(CFG));
    } catch (e) {}
    save();
  }
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", apApply);
  } catch (e) {}
  setInterval(apApply, 60000);
  apApply();
  /* --- definições --- */
  function cfgUI() {
    if (!$("cfgAp")) return;
    $("cfgAp").innerHTML = APO.map(
      ([k, e, n, d]) => `<button class="cfgb ${CFG.ap === k ? "on" : ""}" data-cfgap="${k}" aria-pressed="${CFG.ap === k}"><em>${e}</em><b>${n}</b><small>${d}</small></button>`,
    ).join("");
    $("cfgApN").textContent = CS.th
      ? "Tens um tema do Estilo das cartas ligado e as cores do tema mandam. Escolhe o tema Clássico aqui em baixo para usares este fundo."
      : apDark()
        ? "Agora está escuro."
        : "Agora está claro.";
    $("cfgMap").innerHTML = [
      [false, "🗺️", "Normal", "O mapa ilustrado"],
      [true, "🛰️", "Satélite", "Vista de cima"],
    ]
      .map(([v, e, n, d]) => `<button class="cfgb ${SAT === v ? "on" : ""}" data-cfgsat="${v ? 1 : 0}" aria-pressed="${SAT === v}"><em>${e}</em><b>${n}</b><small>${d}</small></button>`)
      .join("");
    $("cfgSnd").innerHTML = [
      [true, "🔊", "Ligado"],
      [false, "🔇", "Desligado"],
    ]
      .map(([v, e, n]) => `<button class="cfgb ${sndOn === v ? "on" : ""}" data-cfgsnd="${v ? 1 : 0}" aria-pressed="${sndOn === v}"><em>${e}</em><b>${n}</b></button>`)
      .join("");
    const fp = fpList(),
      fd = fp.filter((x) => x[3]()).length;
    $("cfgFpN").textContent = FP.done ? "🧭 Primeiros passos concluídos." : `🧭 Primeiros passos: ${fd} de ${fp.length}. Prémio no fim: 1 Pacote Dourado e 2 000 €.`;
    $("cfgV").textContent = "Invicta 11 · " + D.length + " cartas";
    cfgBkUI();
  }
  function cfgBkUI() {
    if (!$("bkCodeT")) return;
    const ok = BK && BK.code;
    $("bkCodeT").textContent = ok ? bkFmt(BK.code) : "Ainda sem código";
    const d = BK && BK.t ? new Date(BK.t) : null;
    $("bkSt").innerHTML = bkBusy
      ? "⏳ A guardar a cópia…"
      : bkErr
        ? `⚠️ ${esc(bkErr)}${/workers\.dev$/.test(location.hostname) ? "" : " Abre a app Invicta pelo ícone do ecrã principal para usares a cópia na nuvem."}`
        : d
          ? `✅ Última cópia: ${d.toLocaleDateString("pt-PT", { day: "numeric", month: "short" })} às ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}${BK.auto ? " · 🔁 guarda sozinha de 10 em 10 minutos" : ""}`
          : "Ainda não guardaste nenhuma cópia.";
    $("bkSt").className = "bkst " + (bkErr ? "neg" : d ? "pos" : "");
    $("bkAuto").textContent = BK && BK.auto ? "🔁 Automática: ligada" : "🔁 Automática: desligada";
    $("bkAuto").setAttribute("aria-pressed", !!(BK && BK.auto));
    if ($("cfgDot")) $("cfgDot").hidden = !!(BK && BK.seen);
  }
  function bkFoundUI(msg, cls) {
    const el = $("bkFound");
    if (!el) return;
    if (msg) {
      el.innerHTML = `<p class="bkst ${cls || ""}">${msg}</p>`;
      return;
    }
    const j = bkFound && bkFound.j;
    if (!j) {
      el.innerHTML = "";
      return;
    }
    const d = new Date(j.t),
      m = j.sum || {};
    el.innerHTML = `<div class="bkprev"><strong>${bkFound.prev ? "⏪ Cópia anterior" : "☁️ Cópia encontrada"}</strong><small>${d.toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" })} às ${d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small><p>${m.n != null ? `🎴 ${m.n} de ${m.tot} cartas · 💶 ${eur(m.e || 0)} · 🎯 ${m.g || 0} golpes · 🏪 ${m.b || 0} negócios` : ""}</p><div class="bkrow"><button class="bkgo ${bkFound.arm ? "arm" : ""}" data-bk="restore">${bkFound.arm ? "⚠️ Toca outra vez para substituir" : "📥 Repor esta cópia"}</button>${bkFound.prev ? "" : `<button class="bkb" data-bk="prev">⏪ Ver a cópia anterior</button>`}</div></div>`;
  }
  async function bkLook(prev) {
    const code = bkClean(($("bkCode") || {}).value || (bkFound && bkFound.code) || "");
    if (code.length !== 12) {
      bkFoundUI("O código tem 12 letras e números, como ABCD-EFGH-JK23.", "neg");
      return;
    }
    bkFoundUI("🔎 A procurar…");
    let r, j;
    try {
      r = await fetch(BKAPI + "/api/backup/" + code + (prev ? "?prev=1" : ""), { cache: "no-store" });
      j = await r.json();
    } catch (e) {
      bkFoundUI(`⚠️ Sem ligação ao servidor da cópia.${/workers\.dev$/.test(location.hostname) ? "" : " Abre a app Invicta pelo ícone do ecrã principal."}`, "neg");
      return;
    }
    if (!r.ok || !j || !j.data) {
      bkFoundUI("❌ " + esc((j && j.err) || "Não há nenhuma cópia com este código."), "neg");
      return;
    }
    bkFound = { code, prev: !!prev, j, arm: false };
    bkFoundUI();
  }
  async function bkRestore() {
    if (!bkFound || !bkFound.j) return;
    if (!bkFound.arm) {
      bkFound.arm = true;
      bkFoundUI();
      return;
    }
    const { code, j } = bkFound;
    bkFoundUI("⏳ A repor…");
    let fotos = null;
    try {
      const r = await fetch(BKAPI + "/api/backup/" + code + "/fotos", { cache: "no-store" });
      if (r.ok) fotos = (await r.json()).f || null;
    } catch (e) {}
    try {
      const ks = [];
      for (let k = 0; k < localStorage.length; k++) {
        const x = localStorage.key(k);
        if (x && x.startsWith("invicta") && x !== "invictaWx") ks.push(x);
      }
      ks.forEach((x) => localStorage.removeItem(x));
      Object.entries(j.data).forEach(([k, v]) => {
        if (k.startsWith("invicta") && k !== "invictaBk" && typeof v === "string") localStorage.setItem(k, v);
      });
      localStorage.setItem("invictaBk", JSON.stringify({ code, t: j.t, auto: true, seen: true, fs: "" }));
    } catch (e) {
      bkFoundUI("❌ Não foi possível guardar neste aparelho.", "neg");
      return;
    }
    if (fotos && db) {
      try {
        await tx("readwrite", (st) => st.clear());
        for (const [k, u] of Object.entries(fotos)) {
          if (!u) continue;
          const b = await (await fetch(u)).blob();
          await tx("readwrite", (st) => st.put(b, +k));
        }
      } catch (e) {}
    }
    bkFoundUI("✅ Cópia reposta. A abrir…", "pos");
    setTimeout(() => location.reload(), 800);
  }
  /* --- primeiros passos --- */
  function fpList() {
    return [
      ["pack", "🎁", "Recolhe o pacote diário", () => !!DY.d, () => go("inicio")],
      ["rol", "🎰", "Joga a roleta da entrada", () => !!IN.d, () => go("inicio")],
      ["view", "🔎", "Abre uma carta tua no álbum", () => !!FP.ok.view, () => (go("colecao"), cmSet("album"))],
      ["rot", "⚡", "Ganha um pacote na Rotina", () => (PB.tot || 0) > 0, () => (go("inicio"), siSet("rotina"))],
      ["biz", "🏪", "Tem o primeiro negócio", () => Object.keys(biz).length > 0, () => (go("negocios"), negSet(mbDue() ? "meus" : "venda"))],
      ["gym", "🏋️", "Treina alguém no ginásio", () => (ST.gym || 0) > 0 || GY.s.some(Boolean), () => (go("golpes"), gsSet("gym"))],
      ["eq", "🎒", "Equipa uma pessoa no plano", () => Object.values(EQ).some((e) => e && Object.values(e).some((v) => v != null)), () => (go("golpes"), gsSet("plan"))],
      ["tm", "⭐", "Guarda uma equipa", () => TM.some(Boolean), () => (go("golpes"), gsSet("equipa"))],
      ["heist", "🎯", "Faz o primeiro golpe", () => (ST.att || 0) > 0, () => (go("golpes"), gsSet("golpes"))],
      ["base", "🏠", "Melhora uma sala da base", () => Object.values(BS.lv || {}).some((v) => v > 0), () => (go("mapa"), msSet("base"))],
      ["com", "💬", "Espreita a Comunidade", () => !!FP.ok.com, () => (go("colecao"), cmSet("com"))],
      ["bk", "☁️", "Guarda a cópia na nuvem", () => !!(BK && BK.t), () => (go("inicio"), siSet("cfg"))],
    ];
  }
  function fpUI(open) {
    const el = $("fpBox");
    if (!el) return;
    if (FP.done && !open && !FP.show) {
      el.innerHTML = "";
      return;
    }
    const l = fpList(),
      n = l.filter((x) => x[3]()).length,
      all = n === l.length;
    el.innerHTML = `<details class="fpd" ${open || n === 0 || all ? "open" : ""}><summary><span>🧭 Primeiros passos</span><b>${n}/${l.length}</b><span class="fpbar"><i style="width:${Math.round((n / l.length) * 100)}%"></i></span></summary><ol class="fpl">${l
      .map(([k, e, t, ok]) => {
        const d = ok();
        return `<li class="${d ? "ok" : ""}"><em>${d ? "✅" : e}</em><span>${t}</span>${d ? "" : `<button class="bb" data-fpgo="${k}">Ir</button>`}</li>`;
      })
      .join("")}</ol>${
      FP.done
        ? `<p class="fpn">🏁 Prémio recebido. Bom jogo!</p><button class="bb" data-fphide>Esconder</button>`
        : all
          ? `<button class="hgo" data-fpclaim>🎁 Receber o prémio: 1 Pacote Dourado e 2 000 €</button>`
          : `<p class="fpn">Ao completares tudo, ganhas 1 Pacote Dourado e 2 000 €.</p>`
    }</details>`;
  }
  /* --- negócio do mês (dia 21) --- */
  function mbDue() {
    if (!MB.first) return "first";
    const d = new Date();
    return d.getDate() >= 21 && MB.last !== ymOf(d) ? ymOf(d) : "";
  }
  function mbNext() {
    const d = new Date(),
      n = d.getDate() >= 21 || MB.last === ymOf(d) ? new Date(d.getFullYear(), d.getMonth() + 1, 21) : new Date(d.getFullYear(), d.getMonth(), 21);
    return n.toLocaleDateString("pt-PT", { day: "numeric", month: "long" });
  }
  function mbOffer() {
    const due = mbDue();
    if (!due) return [];
    const free = BIZ.filter((c) => !biz[c.i]);
    if (MB.om !== due) MB.of = [];
    MB.of = (MB.of || []).filter((i) => !biz[i] && D[i]);
    const w = (c) => {
      const p = c.bz.price;
      return p <= 5000 ? 6 : p <= 9000 ? 4 : p <= 18000 ? 2 : p <= 35000 ? 0.6 : 0.25;
    };
    while (MB.of.length < 3) {
      const pool = free.filter((c) => !MB.of.includes(c.i));
      if (!pool.length) break;
      let t = pool.reduce((a, c) => a + w(c), 0) * Math.random();
      let pick = pool[pool.length - 1];
      for (const c of pool) {
        t -= w(c);
        if (t <= 0) {
          pick = c;
          break;
        }
      }
      MB.of.push(pick.i);
    }
    if (MB.om !== due || MB.of.join() !== (mbOffer.k || "")) {
      MB.om = due;
      mbOffer.k = MB.of.join();
      save();
    }
    return MB.of.map((i) => D[i]);
  }
  function mbClaim(i) {
    const due = mbDue();
    if (!due || !(MB.of || []).includes(i) || biz[i]) return;
    const c = D[i];
    if (!cnt[i]) cnt[i] = 1;
    biz[i] = Date.now();
    if (due === "first") MB.first = true;
    else MB.last = due;
    MB.of = [];
    MB.om = "";
    save();
    hud();
    album();
    zone();
    ach();
    negSet("meus");
    sfx("Lendária");
    toast(`🎁 ${c.nm} é teu! Já está a render ${eur(bInc(c))}/h. O próximo negócio grátis chega a ${mbNext()}.`, "ok");
  }
  function mbBox() {
    const of = mbOffer();
    if (!of.length)
      return `<div class="mbx off"><em>🗓️</em><div><strong>Negócio do mês</strong><small>No dia 21 de cada mês escolhes um negócio grátis. O próximo chega a ${mbNext()}.</small></div></div>`;
    return `<div class="mbx"><div class="mbh"><em>🎁</em><div><strong>${MB.first ? "Negócio do mês" : "Negócio de boas-vindas"}</strong><small>Escolhe 1 de 3. Fica teu de graça e começa logo a render.</small></div></div><div class="mbg">${of
      .map(
        (c) =>
          `<button class="mbo" data-mbc="${c.i}"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><b>${esc(c.nm)}</b><small>📍 ${esc(c.pl)} · ${esc(c.r)}</small><span class="mbi">${eur(bInc(c))}/h</span><small>Vale ${eur(c.bz.price)}${hasCave(c) ? " · 🕳️ com cave" : ""}</small></button>`,
      )
      .join("")}</div></div>`;
  }
  /* --- coleção: álbum e comunidade --- */
  function cmSet(s) {
    CMSUB = s || "album";
    document.querySelectorAll("[data-cm]").forEach((el) => el.classList.toggle("subhide", el.dataset.cm !== CMSUB));
    document.querySelectorAll("[data-cms]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cms === CMSUB ? "true" : "false"));
    if (CMSUB === "com") {
      if (!FP.ok.com) {
        FP.ok.com = 1;
        save();
      }
      FP.cd = today();
      save();
      comUI();
    }
    comDot();
  }
  function comDot() {
    const d = $("comDot");
    if (d) d.hidden = FP.cd === today() || comPeople().length < 2;
  }
  function comPeople() {
    return D.filter((c) => !c.kind && cnt[c.i]);
  }
  function comKind(c) {
    if (c.f === "V") return "venera";
    if (c.f === "L") return "lei";
    if (c.f === "R") return "corvo";
    if (c.f === "S") return "heroi";
    if (c.f === "H") return "estrela";
    return THF.test(c.role) ? "ladrao" : "inocente";
  }
  function comUI() {
    const el = $("comBox");
    if (!el) return;
    const P = comPeople(),
      R = seedRand(today() + "comunidade" + P.length),
      pick = (l) => l[Math.floor(R() * l.length)],
      by = (k) => P.filter((c) => comKind(c) === k),
      hoods = ["B", "Fz", "M", "G", "C", "A", "N", "U"].filter((k) => F[k]);
    let h = `<div class="vbh">${hoods
      .map((k) => {
        const t = D.filter((c) => c.f === k && !c.kind),
          n = t.filter((c) => cnt[c.i]).length,
          r = t.length ? n / t.length : 0,
          v = VIBE.filter((x) => r >= x[0]).pop();
        return `<div class="vb"><b>${F[k].e} ${esc(F[k].n)}</b><small>${v[1]} ${v[2]} · ${n}/${t.length}</small><i><s style="width:${Math.round(r * 100)}%"></s></i></div>`;
      })
      .join("")}</div>`;
    if (P.length < 2) {
      el.innerHTML = h + `<p class="rvcalm">O bairro ainda está calado. Junta pelo menos duas pessoas e começam as conversas.</p>`;
      return;
    }
    const sp = (c) => SPC[spOf(c)] || ["⭐", "Faz-tudo"],
      top = (c) => {
        const e = est(c);
        let k = 0;
        e.forEach((v, j) => {
          if (v > e[k]) k = j;
        });
        return [STN[k], e[k]];
      },
      dn = GO.filter((g) => done[g.id]),
      nx = GO.find((g, k) => unlocked(k) && !done[g.id]),
      gname = () => (dn.length ? pick(dn) : nx || GO[0]).n,
      ruiW = P.find((c) => c.nm === "Rui Venera"),
      wadW = P.find((c) => c.nm === "Wadilla Amorim"),
      boss = wadW && ruiW ? pick([ruiW, wadW]) : wadW || ruiW || by("venera")[0],
      T = [];
    const inn = by("inocente").concat(by("estrela")),
      thf = by("ladrao").concat(by("corvo").length ? [] : []),
      lei = by("lei"),
      cor = by("corvo");
    const two = (l) => {
      const a = pick(l);
      let b = pick(l);
      for (let k = 0; k < 5 && b === a; k++) b = pick(l);
      return b === a ? null : [a, b];
    };
    // boatos dos inocentes
    if (inn.length >= 2)
      for (let k = 0; k < Math.min(3, 1 + Math.floor(inn.length / 12)); k++) {
        const pr = two(inn);
        if (!pr) break;
        const [a, b] = pr,
          g = gname(),
          L = [
            [
              [a, `Ouviste falar do golpe «${g}»? Dizem que foi a Dupla Venera.`],
              [b, ["Eu estava lá perto. Só vi um carro a fugir e alguém a sorrir.", "Dizem tanta coisa… Eu cá não vi nada. E se vi, já me esqueci.", "Se foram eles, foi bem feito. Nem um vidro partido."][k % 3]],
            ],
            [
              [a, pick(["Anda tanta polícia na rua esta semana. Aconteceu alguma coisa?", "Hoje vi a Inspetora Helena a fazer perguntas a toda a gente."])],
              [b, `Dizem que é por causa do golpe «${g}». Eu não sei de nada, só sou ${a === b ? "" : esc(b.role.toLowerCase())}.`],
              [a, "Pois. Ninguém sabe de nada. Como sempre."],
            ],
            [
              [a, pick(["O meu primo jura que viu o Rui Venera a comprar natas na Baixa.", "Dizem que a Wadilla Amorim entra em qualquer banco como se fosse a dona."])],
              [b, pick(["Natas? Esse homem abre cofres com o olhar, não precisa de natas.", "E sai de lá com a mesma calma. Dizem que são namorados, aqueles dois.", "Contigo é sempre «um primo». Desconfio."])],
            ],
          ];
        T.push({ t: "💬 Boato", l: L[(k + Math.floor(R() * 3)) % L.length] });
      }
    // candidaturas dos ladrões
    thf
      .slice()
      .sort(() => R() - 0.5)
      .slice(0, Math.min(3, 1 + Math.floor(thf.length / 4)))
      .forEach((c) => {
        const [sn, sv] = top(c),
          [se, sl] = sp(c),
          o = thf.filter((x) => x !== c),
          r2 = o.length ? pick(o) : null,
          l = [[c, pick([`Tenho ${sv} de ${sn} e sou ${se} ${sl}. Se a Dupla Venera precisar de alguém para o próximo golpe, é só ligar.`, `Já viram a minha ficha? ${sn}: ${sv}. ${se} ${sl}. A equipa Venera fica a ganhar comigo.`, `Ouvi dizer que a equipa Venera vai precisar de mais gente. ${sv} de ${sn}, ${sl.toLowerCase()} de primeira. Estou disponível.`])]];
        if (r2) {
          const [sn2, sv2] = top(r2);
          l.push([r2, sv2 >= sv ? `${sv}? Eu tenho ${sv2} de ${sn2} e não ando a gabar-me no grupo.` : `Calma. Eu só tenho ${sv2} de ${sn2}, mas nunca falhei uma fuga.`]);
        }
        if (boss) l.push([boss, pick(["Vamos ver no próximo plano. Quem treinar no ginásio tem lugar garantido.", "Mostrem o que valem. A equipa escolhe-se na sala de planeamento.", "Gosto da atitude. Falamos depois do golpe da semana."])]);
        T.push({ t: "🙋 Candidatura à equipa Venera", l, c: c.i });
      });
    // a polícia desconfia
    if (lei.length >= 2) {
      const [a, b] = two(lei) || [lei[0], lei[1]];
      T.push({
        t: "🚓 Conversa de esquadra",
        l: [
          [a, dn.length ? `A Dupla Venera já tem ${dn.length} golpe${dn.length > 1 ? "s" : ""} no currículo. Um dia escorregam.` : "Esta cidade anda calma demais. Não gosto."],
          [b, pick(["Tenho uma pista nova. Só preciso de um mandado.", "Escorregam, escorregam. Mas aqueles dois nunca deixam rasto.", "Mais um café e vamos ver as câmaras outra vez."])],
        ],
      });
    }
    // os Corvos
    if (cor.length) {
      const a = pick(cor);
      T.push({ t: "🐦‍⬛ Os Corvos", l: [[a, pick(["Os Venera têm sorte. Isso acaba.", "Esta semana há visita a um negócio deles. Avisem quem tiverem de avisar.", "Um dia a Invicta é nossa."])]].concat(boss ? [[boss, pick(["Sonha.", "Estamos à vossa espera.", "Tragam o guarda-chuva. Vai chover."])]] : []) });
    }
    // a dupla
    if (ruiW && wadW)
      T.push({
        t: "💛 A Dupla Venera",
        l: pick([
          [
            [wadW, "Já viste o tamanho do cofre do Banco Central?"],
            [ruiW, "Já. Contigo ao lado, abre-se sozinho."],
          ],
          [
            [ruiW, "Jantar na Ribeira hoje? Sem golpes, só nós."],
            [wadW, "Só nós. E talvez uma vista de olhos ao banco da esquina."],
          ],
          [
            [wadW, "A equipa está a crescer. Estou orgulhosa de nós."],
            [ruiW, "A melhor dupla da Invicta. E a mais bonita."],
          ],
        ]),
      });
    // vida do bairro
    if (inn.length >= 3) {
      const [a, b] = two(inn) || [inn[0], inn[1]];
      T.push({
        t: "☕ Vida do bairro",
        l: [
          [a, pick(["Alguém viu o meu gato? Desapareceu desde o último golpe.", "Hoje o café está mais caro. A culpa deve ser dos turistas.", "Vem aí chuva. O Porto é assim.", "Amanhã há francesinha lá em casa. Quem vem?"])],
          [b, pick(["Está no telhado do vizinho, como sempre.", "Tudo sobe menos os ordenados.", "Chuva no Porto? Que novidade.", "Eu levo a sobremesa."])],
        ],
      });
    }
    let mt = 7 * 60 + 40;
    const tm = () => {
      mt = Math.min(23 * 60 + 50, mt + 25 + Math.floor(R() * 70));
      return `${String(Math.floor(mt / 60)).padStart(2, "0")}:${String(mt % 60).padStart(2, "0")}`;
    };
    for (let k = T.length - 1; k > 0; k--) {
      const j = Math.floor(R() * (k + 1));
      [T[k], T[j]] = [T[j], T[k]];
    }
    h += `<h3 class="hq">💬 Conversas de hoje <span class="cnt">${T.length}</span></h3><div class="cmt">${T.map(
      (x, k) =>
        `<article class="cth"><header><b>${x.t}</b><small>${tm(k)}</small></header>${x.l
          .map(([c, m]) => `<div class="cmsg ${comKind(c)}"><button class="cav" data-cv="${c.i}" aria-label="${esc(c.nm)}">${pic(c)}</button><div><b>${esc(c.nm)}</b><p>${esc(m)}</p></div></div>`)
          .join("")}${x.c != null ? `<button class="bb cvb" data-cv="${x.c}">🔎 Ver a ficha</button>` : ""}</article>`,
    ).join("")}</div><p class="hbase">Há mais conversas à medida que juntas pessoas. Mudam todos os dias.</p>`;
    el.innerHTML = h;
  }
  /* --- pó de cartas --- */
  function dust() {
    let v = 0,
      n = 0;
    D.forEach((c) => {
      const k = cnt[c.i] || 0;
      if (k > 1 && PODUST[c.r]) {
        v += (k - 1) * PODUST[c.r];
        n += k - 1;
        cnt[c.i] = 1;
      }
    });
    PO += v;
    save();
    hud();
    album();
    zone();
    golpes();
    ach();
    note(n ? `Desfizeste ${n} repetida${n > 1 ? "s" : ""} em ✨ ${v} de pó. Tens ${PO} de pó.` : "Não tens cartas repetidas para desfazer.");
  }
  /* --- limites de compra --- */
  function limDay() {
    if (LIM.g !== today()) {
      LIM.g = today();
      LIM.gn = 0;
    }
    if (LIM.l !== wkKey()) {
      LIM.l = wkKey();
      LIM.ln = 0;
    }
  }
  /* --- ginásio: cada treino na mesma estatística custa mais --- */
  /* --- Rotina: hábitos, sequência e semana --- */
  function rtWeek() {
    const d = new Date(),
      w = (d.getDay() + 6) % 7,
      out = [];
    for (let k = 0; k < 7; k++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - w + k),
        key = dkey(x),
        n = (PB.log || []).filter((l) => dkey(new Date(l.t)) === key).length;
      out.push({ d: ["S", "T", "Q", "Q", "S", "S", "D"][k], n, fut: k > w, today: k === w, key });
    }
    return out;
  }
  function rtExtra() {
    const st = PB.st && PB.st.s && (PB.st.d === today() || PB.st.d === yest()) ? PB.st.s : 0,
      nx = STRK.find((x) => x[0] > st) || [st + 30, "🌟", "Pacote Lendário grátis"],
      pv = STRK.filter((x) => x[0] <= st).pop(),
      base = pv ? pv[0] : 0,
      wk = rtWeek(),
      good = wk.filter((x) => x.n >= 2).length,
      wkDone = PB.wk === wkKey(),
      mins = (PB.log || []).filter((l) => dkey(new Date(l.t)) === today()).reduce((a, l) => a + (l.m || 0), 0);
    return `<div class="rtx">
      <div class="rtc"><h3>🔥 Sequência: ${st} dia${st === 1 ? "" : "s"}</h3><div class="fpbar"><i style="width:${Math.round(((st - base) / (nx[0] - base)) * 100)}%"></i></div><small>Próximo prémio aos ${nx[0]} dias: ${nx[1]} ${nx[2]}.${PB.fz && PB.fz.w === wkKey() ? " 🧊 Dia de descanso desta semana já usado." : " 🧊 Se falhares um dia, o descanso da semana guarda a sequência."}</small></div>
      <div class="rtc"><h3>📅 Semana produtiva: ${good}/5</h3><div class="rtw">${wk.map((x) => `<span class="${x.n >= 2 ? "ok" : x.n ? "half" : ""} ${x.today ? "tdy" : ""} ${x.fut ? "fut" : ""}"><b>${x.d}</b><i>${x.n || ""}</i></span>`).join("")}</div><small>${wkDone ? "✅ Baú da semana recebido: 1 Pacote Dourado e 1 500 €." : "5 dias com 2 ou mais atividades dão 1 Pacote Dourado e 1 500 €."}</small></div>
      <div class="rtc"><h3>⏱️ Hoje: ${mins} min</h3><small>As sessões com cronómetro dão ✨ 10 de pó extra. A primeira atividade antes das 9h dá 🌅 300 € de madrugador.</small>${(PB.lg || 0) > 0 ? `<button class="hgo" data-rtlg>🌟 Abrir Pacote Lendário (${PB.lg})</button>` : ""}</div>
    </div>`;
  }
  function rtCustom() {
    const cu = PB.cu || [];
    return `<div class="rcu"><h3 class="hq">🧩 Os meus hábitos</h3><p class="hbase">Junta até 4 hábitos teus (por exemplo, o curso, a skincare ou o inglês). Contam como as outras atividades.</p>${cu.length < 4 ? `<div class="rcf"><input id="rcE" maxlength="2" placeholder="⭐" aria-label="Emoji"><input id="rcN" maxlength="24" placeholder="Nome do hábito" aria-label="Nome do hábito"><select id="rcM" aria-label="Minutos"><option value="0">Sem cronómetro</option><option value="15">15 min</option><option value="20">20 min</option><option value="25">25 min</option><option value="30" selected>30 min</option><option value="45">45 min</option><option value="60">60 min</option></select><button class="bb buy" data-rcadd>➕ Juntar</button></div>` : ""}${cu.length ? `<div class="rcl">${cu.map((a) => `<span>${esc(a.e)} ${esc(a.n)}${a.min ? ` · ${a.min} min` : ""}<button data-rcdel="${a.k}" aria-label="Apagar ${esc(a.n)}">✕</button></span>`).join("")}</div>` : ""}</div>`;
  }
  function rtCheer(a) {
    const P = comPeople().filter((c) => c.f === "V" || c.f === "B" || c.f === "U");
    const c = P.length ? P[Math.floor(Math.random() * P.length)] : null;
    if (!c) return "";
    const L = [
      "Boa! Um dia produtivo vale mais do que um cofre aberto.",
      `${a.n}? Assim é que se faz. A equipa Venera quer gente assim.`,
      "Continua. Cada pacote destes vem de trabalho a sério.",
      "Grande! Amanhã há mais.",
      "Isto sim, é um golpe bem dado: no tempo perdido.",
    ];
    return `<div class="rcheer"><span class="cav">${pic(c)}</span><div><b>${esc(c.nm)}</b><p>${esc(L[Math.floor(Math.random() * L.length)])}</p></div></div>`;
  }
  function rtAfter(timed) {
    const extra = [];
    if (timed) {
      PO += 10;
      extra.push("✨ +10 de pó pela sessão com cronómetro");
    }
    if (PB.day.n === 1 && new Date().getHours() < 9) {
      euros += 300;
      extra.push("🌅 +300 € de madrugador");
    }
    const wk = rtWeek();
    if (PB.wk !== wkKey() && wk.filter((x) => x.n >= 2).length >= 5) {
      PB.wk = wkKey();
      PB.g++;
      euros += 1500;
      extra.push("📅 Semana produtiva: Pacote Dourado e 1 500 €");
    }
    return extra;
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const cs = t.closest("[data-cms]");
    if (cs) {
      cmSet(cs.dataset.cms);
      sfx("click");
      return;
    }
    const cv = t.closest("[data-cv]");
    if (cv) {
      view(+cv.dataset.cv);
      return;
    }
    const mb = t.closest("[data-mbc]");
    if (mb) {
      mbClaim(+mb.dataset.mbc);
      return;
    }
    const ap = t.closest("[data-cfgap]");
    if (ap) {
      CFG.ap = ap.dataset.cfgap;
      cfgSave();
      apApply();
      cfgUI();
      sfx("click");
      return;
    }
    const sa = t.closest("[data-cfgsat]");
    if (sa) {
      satSet(sa.dataset.cfgsat === "1");
      cfgUI();
      sfx("click");
      return;
    }
    const sn = t.closest("[data-cfgsnd]");
    if (sn) {
      sndOn = sn.dataset.cfgsnd === "1";
      try {
        localStorage.setItem("invictaSom", sndOn ? "1" : "0");
      } catch (e2) {}
      sndBtn();
      cfgUI();
      if (sndOn) sfx("coin");
      return;
    }
    const co = t.closest("[data-cfgo]");
    if (co) {
      const k = co.dataset.cfgo;
      if (k === "fp") {
        FP.show = 1;
        siSet("hoje");
        fpUI(true);
        setTimeout(() => $("fpBox").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      } else if (k === "guia") siSet("historia");
      else if (k === "est") {
        siSet("cfg");
        setTimeout(() => $("estCfg").scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
      else {
        wStep = 0;
        welcome();
        $("dWelcome").showModal();
      }
      return;
    }
    const bk = t.closest("[data-bk]");
    if (bk) {
      const k = bk.dataset.bk;
      if (k === "copy") {
        bkEnsure();
        const v = bkFmt(BK.code);
        (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
          .then(() => toast("📋 Código copiado. Guarda-o nas Notas.", "ok"))
          .catch(() => toast("O teu código: " + v));
        BK.seen = true;
        bkStore();
        cfgBkUI();
      } else if (k === "save") {
        BK = bkEnsure();
        BK.seen = true;
        bkStore();
        cfgBkUI();
        bkPush(true).then((ok) => {
          cfgBkUI();
          if (ok) toast("☁️ Cópia guardada na nuvem.", "ok");
        });
        cfgBkUI();
      } else if (k === "auto") {
        bkEnsure();
        BK.auto = !BK.auto;
        bkStore();
        cfgBkUI();
      } else if (k === "look") bkLook(false);
      else if (k === "prev") bkLook(true);
      else if (k === "restore") bkRestore();
      return;
    }
    const fg = t.closest("[data-fpgo]");
    if (fg) {
      const x = fpList().find((y) => y[0] === fg.dataset.fpgo);
      if (x) x[4]();
      return;
    }
    if (t.closest("[data-fpclaim]")) {
      if (FP.done || !fpList().every((x) => x[3]())) return;
      FP.done = true;
      PB.g++;
      euros += 2000;
      save();
      hud();
      pbUI();
      fpUI(true);
      sfx("Lendária");
      toast("🏁 Primeiros passos concluídos! +1 Pacote Dourado e 2 000 €.", "ok");
      return;
    }
    if (t.closest("[data-fphide]")) {
      FP.show = 0;
      fpUI();
      return;
    }
    if (t.closest("[data-rtlg]")) {
      if (!(PB.lg > 0)) return;
      PB.lg--;
      save();
      openPack("legend");
      rotGrid();
      return;
    }
    if (t.closest("[data-rcadd]")) {
      const n = ($("rcN").value || "").trim(),
        em = ($("rcE").value || "").trim() || "⭐",
        m = +$("rcM").value || 0;
      if (n.length < 2) {
        toast("Escreve o nome do hábito.");
        return;
      }
      PB.cu = PB.cu || [];
      if (PB.cu.length >= 4) return;
      PB.cu.push({ k: "cu" + Date.now().toString(36), e: [...em].slice(0, 2).join(""), n, s: n.toLowerCase(), d: m ? `${m} minutos de ${n.toLowerCase()}` : n, min: m, ph: `O que fizeste em «${n}»?` });
      save();
      rotGrid();
      sfx("click");
      return;
    }
    const rd = t.closest("[data-rcdel]");
    if (rd) {
      if (PB.tm && PB.tm.k === rd.dataset.rcdel) return toast("Esse hábito tem uma sessão a decorrer.");
      PB.cu = (PB.cu || []).filter((a) => a.k !== rd.dataset.rcdel);
      save();
      rotGrid();
      return;
    }
  });
  $("cfgBtn").addEventListener("click", () => {
    go("inicio");
    siSet("cfg");
    window.scrollTo(0, 0);
  });
  $("dustBtn").addEventListener("click", dust);
  {
    const ci = $("bkCode");
    if (ci)
      ci.addEventListener("input", () => {
        const v = bkClean(ci.value).slice(0, 12);
        ci.value = bkFmt(v);
        if (bkFound && bkFound.code !== v) {
          bkFound = null;
          bkFoundUI();
        }
      });
  }
  try {
    MS.l.forEach((m) => {
      if ((m.k === "golpe" || m.k === "plano") && m.n > 1) m.n = 1;
    });
  } catch (e) {}
  cfgUI();
  fpUI();
  comDot();
  if (location.hash.slice(1) === "colecao") cmSet(CMSUB);
  try {
    if (!localStorage.getItem("invictaV11")) {
      localStorage.setItem("invictaV11", "1");
      setTimeout(function w7() {
        const o = $("opening");
        if (o && !o.hidden) return setTimeout(w7, 900);
        toast("🆕 Invicta 11: ⚙️ Definições com cópia na nuvem e fundo escuro, 1 golpe por semana, Comunidade na Coleção, negócio grátis todos os dias 21 e uma Rotina nova.", "ok");
      }, 2400);
    }
  } catch (e) {}
  /* --- Invicta 11.1: sala da cave --- */
  function opCard(k) {
    return D.find((c) => c.kind === "opc" && c.lk.op === k) || null;
  }
  function opHave(k) {
    const oc = opCard(k);
    return !!(oc && cnt[oc.i]);
  }
  function opLvM(k) {
    const oc = opCard(k);
    return oc && cnt[oc.i] ? 1 + 0.15 * (lvl(oc) - 1) : 1;
  }
  function chefeF(ch) {
    const c = ch != null && D[ch] && cnt[ch] && !D[ch].kind ? D[ch] : null;
    if (!c) return { k: 1, h: 1, c: null };
    const e = est(c),
      sp = spOf(c);
    let k = 1 + 0.015 * (e[2] + e[3]),
      h = Math.max(0.6, 1 - 0.025 * e[0]);
    if (sp === "hacker") k *= 1.1;
    if (sp === "cofre") k *= 1.08;
    if (sp === "musculo") k *= 1.05;
    if (sp === "cerebro" || sp === "disfarce" || sp === "vigia") h *= 0.88;
    return { k, h, c };
  }
  function opCalc(c, op, ch, rt) {
    const o = OPT[op],
      R = RIT[rt] || RIT.nor,
      f = chefeF(ch);
    return {
      inc: Math.round(c.bz.inc * o.k * (1 + 0.2 * (lvl(c) - 1)) * mgrMult(c) * cvM(c, "k") * opLvM(op) * f.k * R[2] * (1 + 0.12 * lkCount(c)) * (mhToday().op || 1)),
      heat: +(o.h * Math.max(0.55, 1 - mgrS(c, 0) * 0.03) * cvM(c, "h") * f.h * R[3] * (1 + 0.04 * lkCount(c))).toFixed(2),
    };
  }
  function chefeOf(ci) {
    for (const k in BX) if (BX[k] && BX[k].ch === ci && biz[k] && BX[k].op) return D[+k];
    return null;
  }
  const pct = (x) => (x >= 1 ? "+" : "−") + Math.abs(Math.round((x - 1) * 100)) + "%";
  function opBuilder(i) {
    const c = D[i];
    if (!biz[i]) return;
    bzCur = i;
    bzMode = "op";
    const b = BX[i] || {};
    if (!OPW || OPW.i !== i) {
      OPW = { i, op: b.op && OPT[b.op] ? b.op : null, ch: b.ch != null ? b.ch : null, rt: b.rt || "nor" };
      if (!OPW.op) {
        const av = Object.keys(OPT).filter((k) => opHave(k) && rank() >= OPT[k].rk && (!OPT[k].z || OPT[k].z.includes(c.pl)));
        if (av.length === 1) OPW.op = av[0];
      }
    }
    const W = OPW,
      ops = Object.entries(OPT)
        .filter(([k, o]) => !o.z || o.z.includes(c.pl))
        .sort((a, z) => (opHave(z[0]) ? 1 : 0) - (opHave(a[0]) ? 1 : 0) || (z[1].z ? 1 : 0) - (a[1].z ? 1 : 0) || a[1].k - z[1].k),
      cur = b.op && OPT[b.op] ? b.op : null;
    let h = `<div class="bzh"><span class="bico" style="--bc:${c.lk.col}">${c.lk.em}</span><div><small>📍 ${esc(c.pl)} · 🕳️ Cave</small><h2 class="hti">Sala da cave</h2></div></div>`;
    const steps = [
      ["1", "Operação", !!W.op],
      ["2", "Chefe", W.ch != null],
      ["3", "Ritmo", true],
      ["4", "Melhorias", cvList(c).length > 0],
      ["5", "Cão", !!dogCv(c)],
    ];
    h += `<div class="opst">${steps.map(([n, t, ok]) => `<span class="${ok ? "ok" : ""}"><b>${ok ? "✓" : n}</b>${t}</span>`).join("")}</div>`;
    const mine = ops.filter(([k]) => opHave(k)),
      lockd = ops.filter(([k]) => !opHave(k));
    h += `<h3 class="hq">1. Escolhe a operação</h3><p class="hbase">Cada operação precisa da carta dela. As cartas de operação saem nos pacotes e no mercado negro. As que têm 📍 só existem nesta zona.</p><div class="opl">${
      mine
        .map(([k, o]) => {
          const oc = opCard(k),
            rok = rank() >= o.rk,
            cl = opCalc(c, k, W.ch, W.rt);
          return `<button class="opo ${W.op === k ? "on" : ""} ${rok ? "" : "lk"}" data-opk="${k}"><span class="opic">${o.n.split(" ")[0]}</span><span class="opt"><b>${esc(o.n.split(" ").slice(1).join(" "))}${cur === k ? " · em curso" : ""}</b><small>${o.z ? "📍 Só aqui · " : ""}${oc ? esc(oc.r) : ""}${oc && lvl(oc) > 1 ? ` · Nível ${lvl(oc)}` : ""}</small><small class="opv">💵 ${eur(cl.inc)}/h · 🕵️ +${cl.heat.toLocaleString("pt-PT")}/h${rok ? "" : ` · 🔒 ${RANKS[o.rk][1]}`}</small></span>${W.op === k ? "<em>✓</em>" : ""}</button>`;
        })
        .join("") || `<p class="eqb">Ainda não tens cartas de operação para esta cave.</p>`
    }</div>${
      lockd.length
        ? `<details class="oplk"><summary>🔒 Mais ${lockd.length} operações por desbloquear</summary><div class="oplg">${lockd
            .map(([k, o]) => {
              const oc = opCard(k);
              return `<button class="opz" data-opk="${k}"><span>${o.n.split(" ")[0]}</span><b>${esc(o.n.split(" ").slice(1).join(" "))}</b><small>${oc ? esc(oc.r) : ""}${o.z ? " · 📍" : ""}</small></button>`;
            })
            .join("")}</div></details>`
        : ""
    }`;
    const cands = D.filter((x) => !x.kind && cnt[x.i] && x.f !== "L" && (x.f !== "S" || (x.lk && x.lk.anti)) && (!chefeOf(x.i) || chefeOf(x.i).i === i))
      .map((x) => ({ x, f: chefeF(x.i) }))
      .sort((a, z) => z.f.k / z.f.h - a.f.k / a.f.h)
      .slice(0, 12);
    h += `<h3 class="hq">2. Escolhe o chefe da cave</h3><p class="hbase">Condução e Lábia vendem mais. Astúcia esconde a operação. Hackers, arrombadores e cérebros têm bónus.</p><div class="eql opch">${cands
      .map(({ x, f }) => `<button class="eqo ${W.ch === x.i ? "on" : ""}" data-opch="${x.i}"><span class="im">${pic(x)}</span><span><b>${esc(x.nm)}</b><small>${(SPC[spOf(x)] || ["⭐"])[0]} ${pct(f.k)} lucro · ${pct(f.h)} investigação</small></span>${W.ch === x.i ? "<em>✓</em>" : ""}</button>`)
      .join("") || `<p class="eqb">Precisas de cartas de pessoas para chefiar a cave.</p>`}${W.ch != null ? `<button class="bb" data-opch="-1">Sem chefe</button>` : ""}</div>`;
    h += `<h3 class="hq">3. Escolhe o ritmo</h3><div class="oprt">${Object.entries(RIT)
      .map(([k, r]) => `<button class="cfgb ${W.rt === k ? "on" : ""}" data-oprt="${k}"><em>${r[0]}</em><b>${r[1]}</b><small>${r[2] === 1 ? "Lucro e investigação normais" : `${pct(r[2])} lucro · ${pct(r[3])} investigação`}</small><small class="rtd">${r[4]}</small></button>`)
      .join("")}</div>`;
    const cv = cvList(c);
    h += `<h3 class="hq">4. Melhorias da cave</h3><div class="opcv">${[0, 1]
      .map((s) => {
        const x = cv[s] != null ? D[cv[s]] : null;
        return `<span class="${x ? "on" : ""}">${x ? `${x.lk.ic} ${esc(x.nm)}<small>${esc(x.role)}</small>` : `➕ Lugar ${s + 1} vazio<small>Põe uma carta de caves</small>`}</span>`;
      })
      .join("")}</div><button class="bb" data-opcv="${i}">🧱 Trocar melhorias</button><h3 class="hq">5. Cão de guarda</h3>${dogOwned().length ? `<select class="dogsel" data-dogcv="${i}" aria-label="Cão de guarda"><option value="-1">Sem cão</option>${dogOwned().map((d) => `<option value="${d.i}" ${DG.cv[i] === d.i ? "selected" : ""}>${esc(d.nm)} · Mordida ${est(d)[1]} · Faro ${est(d)[0]}${dogPost(d.i) && dogPost(d.i) !== "cv:" + i ? " · está noutro posto" : ""}</option>`).join("")}</select><p class="hbase">Mordida e Lealdade defendem a cave dos Corvos. Com Faro 7 ou mais, o cão fareja uma pista extra quando há uma toupeira.</p>` : `<p class="hbase">Ainda não tens cães. Saem nos pacotes.</p>`}`;
    if (W.op) {
      const o = OPT[W.op],
        cl = opCalc(c, W.op, W.ch, W.rt),
        oth = BIZ.filter((x) => x.i !== i && opOn(x)).reduce((a, x) => a + opHeat(x), 0),
        net = (oth + cl.heat) * (cnt[BEA] ? 0.85 : 1) - 1.5,
        hrs = net > 0 ? (100 - POL.pj) / net : Infinity,
        same = cur === W.op,
        free = !same && !ST.op1,
        cost = same ? 0 : free ? 0 : o.cost,
        have = opHave(W.op),
        rok = rank() >= o.rk,
        ok = have && rok && euros >= cost;
      h += `<div class="opsum"><h3>📋 Resumo</h3><div class="opg"><div><small>💵 Sujo por hora</small><b>${eur(cl.inc)}</b></div><div><small>🕵️ Investigação</small><b>+${cl.heat.toLocaleString("pt-PT")}/h</b></div><div><small>🚨 Rusga se nada mudar</small><b>${hrs === Infinity ? "Não chega" : hrs < 1 ? "Menos de 1 h" : "≈ " + Math.round(hrs) + " h"}</b></div><div><small>💶 Montagem</small><b>${same ? "Já montada" : free ? "Grátis" : eur(cost)}</b></div></div>${free ? `<p class="hbase">🎁 A primeira operação é por conta da casa.</p>` : ""}${!have ? `<p class="hbase">🔒 Falta a carta desta operação.</p>` : !rok ? `<p class="hbase">🔒 Precisas de ser ${RANKS[o.rk][1]}.</p>` : euros < cost ? `<p class="hbase">Faltam ${eur(cost - euros)} limpos.</p>` : ""}<button class="hgo" data-opgo ${ok ? "" : "disabled"}>${same ? "💾 Guardar alterações" : `☠️ Montar ${esc(o.n.split(" ").slice(1).join(" "))}`}</button></div>`;
    } else h += `<p class="hbase opnone">Escolhe uma operação para veres quanto rende.</p>`;
    h += `<div class="hrow2">${cur ? `<button class="bb" data-bzop="">🧹 Desmontar a operação</button>` : ""}<button class="bb" data-bzback>Voltar</button></div>`;
    $("bzBox").innerHTML = h;
    if (!$("dBiz").open) {
      try {
        $("dBiz").showModal();
      } catch (e) {}
    }
  }
  function opGo() {
    const W = OPW;
    if (!W || !W.op) return;
    const c = D[W.i],
      o = OPT[W.op],
      b = (BX[W.i] = BX[W.i] || {}),
      same = b.op === W.op,
      free = !same && !ST.op1,
      cost = same ? 0 : free ? 0 : o.cost;
    if (!opHave(W.op)) return toast(`🔒 Precisas da carta «${o.n.split(" ").slice(1).join(" ")}».`);
    if (rank() < o.rk) return toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
    if (euros < cost) return toast(`Precisas de ${eur(cost)} limpos para montar a operação.`);
    euros -= cost;
    if (!same) {
      b.op = W.op;
      b.ot = Date.now();
      delete b.off;
      ST.op1 = 1;
      ST.ops = (ST.ops || 0) + 1;
    }
    if (W.ch != null) b.ch = W.ch;
    else delete b.ch;
    b.rt = W.rt;
    save();
    hud();
    zone();
    ach();
    polUI();
    if (NSUB === "caves") caveUI();
    if (same) {
      toast(`💾 Cave do ${c.nm} atualizada: ${eur(opInc(c))} sujos por hora.`, "ok");
      opBuilder(W.i);
      return;
    }
    const f = chefeF(b.ch),
      st = ["🪟 Tapar as janelas da cave", "📦 Descarregar o material", f.c ? `👤 ${f.c.nm} assume o comando` : "👤 O gerente fica de olho", `${RIT[b.rt][0]} Ritmo: ${RIT[b.rt][1].toLowerCase()}`, "💡 Acender as luzes e trancar a porta", `✅ A funcionar: ${eur(opInc(c))} sujos por hora`];
    $("bzBox").innerHTML = `<div class="opanim"><div class="opbig">${o.n.split(" ")[0]}</div><h2 class="hti">${esc(o.n.split(" ").slice(1).join(" "))}</h2><p class="hbase">Cave do ${esc(c.nm)} · 📍 ${esc(c.pl)}</p><ol class="opsteps">${st.map((x, k) => `<li style="animation-delay:${(0.25 + k * 0.55).toFixed(2)}s">${esc(x)}</li>`).join("")}</ol><div class="hrow2"><button class="hgo" data-opdone>🕳️ Ver as caves</button><button class="bb" data-opmgr="${W.i}">🛠️ Gerir a cave</button></div></div>`;
    sfx("lock");
    setTimeout(() => sfx("Lendária"), 3200);
    OPW = null;
  }
  function opGift() {
    if (ST.opg) return;
    let best = null;
    BIZ.filter((c) => biz[c.i] && hasCave(c)).forEach((c) => {
      Object.entries(OPT).forEach(([k, o]) => {
        if (o.z && o.z.includes(c.pl) && o.rk <= rank() && (!best || o.k > OPT[best].k)) best = k;
      });
    });
    const k = best || "falso",
      oc = opCard(k);
    if (!oc) return;
    cnt[oc.i] = Math.max(1, cnt[oc.i] || 0);
    ST.opg = 1;
    save();
    album();
    setTimeout(function w8() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w8, 900);
      toast(`🎁 Presente: carta de operação «${oc.nm}». A primeira operação é por conta da casa: Negócios → Caves → Montar operação.`, "ok");
    }, 3000);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ok = t.closest("[data-opk]");
    if (ok && OPW) {
      const k = ok.dataset.opk,
        o = OPT[k];
      if (!opHave(k)) {
        const oc = opCard(k);
        toast(`🔒 Falta a carta «${oc ? oc.nm : k}»${oc ? ` (${oc.r})` : ""}. Sai nos pacotes e no mercado negro.`);
        return;
      }
      if (rank() < o.rk) {
        toast(`🔒 Precisas de ser ${RANKS[o.rk][1]} para montar isto.`);
        return;
      }
      OPW.op = k;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    const oh = t.closest("[data-opch]");
    if (oh && OPW) {
      const v = +oh.dataset.opch;
      OPW.ch = v >= 0 ? v : null;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    const orr = t.closest("[data-oprt]");
    if (orr && OPW) {
      OPW.rt = orr.dataset.oprt;
      sfx("click");
      opBuilder(OPW.i);
      return;
    }
    if (t.closest("[data-opgo]")) {
      opGo();
      return;
    }
    const ocv = t.closest("[data-opcv]");
    if (ocv) {
      const i = +ocv.dataset.opcv;
      $("dBiz").close();
      CVP = { b: i, s: 0 };
      go("negocios");
      negSet("caves");
      setTimeout(() => {
        const x = $("cv" + i);
        if (x) x.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
      return;
    }
    if (t.closest("[data-opdone]")) {
      $("dBiz").close();
      go("negocios");
      negSet("caves");
      return;
    }
    const om = t.closest("[data-opmgr]");
    if (om) {
      OPW = null;
      opBuilder(+om.dataset.opmgr);
      return;
    }
  });
  $("dBiz").addEventListener("close", () => {
    OPW = null;
  });
  opGift();
  /* ===== Invicta 11.2: submundo das caves ===== */
  function bairroOf(c) {
    return IMPB.find((b) => b[3].includes(c.pl)) || null;
  }
  function impStat() {
    const cv = BIZ.filter((c) => hasCave(c)),
      tot = IMPB.filter((b) => cv.some((c) => b[3].includes(c.pl))),
      on = tot.filter((b) => cv.some((c) => biz[c.i] && BX[c.i] && BX[c.i].op && b[3].includes(c.pl)));
    return { tot, on };
  }
  function impTitle() {
    const { tot, on } = impStat();
    if (!on.length) return ["🌫️", "Sem império"];
    if (on.length === tot.length) return ["👑", "Imperador da Invicta Obscura"];
    const t = IMPT.filter((x) => on.length >= x[0]).pop();
    return [t[1], t[2]];
  }
  function lkCount(c) {
    if (!BX[c.i] || !BX[c.i].op) return 0;
    let n = 0;
    for (const k in OB.lk) {
      const [a, b] = k.split("-").map(Number),
        o = a === c.i ? b : b === c.i ? a : null;
      if (o != null && biz[o] && BX[o] && BX[o].op) n++;
    }
    return Math.min(3, n);
  }
  function obLog(e, m) {
    OB.log.unshift({ t: Date.now(), e, m });
    OB.log = OB.log.slice(0, 15);
  }
  function obActive() {
    return BIZ.filter((c) => opOn(c));
  }
  function cvPause(c, h) {
    const b = BX[c.i];
    if (!b || !b.op) return;
    const o = Math.floor(opPend(c));
    if (o > 0) sujo += o;
    b.pz = Date.now() + h * 36e5;
    b.ot = b.pz;
  }
  function cvLose(c, f) {
    const b = BX[c.i];
    if (!opOn(c)) return 0;
    const p = opPend(c),
      inc = opInc(c) || 1,
      keep = p * (1 - f);
    b.ot = Date.now() - (keep / inc) * 36e5;
    return Math.floor(p - keep);
  }
  function cvShut(c, h) {
    const b = BX[c.i];
    if (!b) return;
    b.off = Date.now() + h * 36e5 * cvM(c, "rs");
    b.ot = b.off;
  }
  /* --- eventos --- */
  function evP(fx, c) {
    return typeof fx.p === "function" ? fx.p(c) : fx.p;
  }
  function evFail(c, f) {
    const pr = [];
    if (f.pj) {
      POL.pj = Math.min(100, POL.pj + f.pj);
      pr.push(`🕵️ +${f.pj}% de investigação`);
    }
    if (f.close) {
      cvShut(c, f.close);
      pr.push(`cave fechada ${f.close} h`);
    }
    if (f.lose) {
      const l = cvLose(c, f.lose);
      pr.push(`perdeste ${eur(l)} sujos`);
    }
    if (f.star) {
      wanted = wUp(wanted + 1);
      maxW = Math.max(maxW, wanted);
      pr.push("⭐ +1 estrela de procurado");
    }
    return `${f.m || "Correu mal."} ${pr.join(" · ")}.`;
  }
  function evSpawn() {
    const l = obActive().filter((c) => !OB.ev.some((e) => e.b === c.i));
    if (!l.length) return false;
    const c = l[Math.floor(Math.random() * l.length)],
      used = OB.ev.map((e) => e.k),
      pool = CEV.filter((e) => !used.includes(e.k)),
      E = pool[Math.floor(Math.random() * pool.length)];
    OB.ev.push({ id: Date.now().toString(36) + Math.floor(Math.random() * 99), k: E.k, b: c.i, t: Date.now(), x: Date.now() + 12 * 36e5 });
    toast(`${E.e} ${E.t} na cave do ${c.nm}. Vai a Negócios → Caves.`);
    sfx("alarm");
    return true;
  }
  function evDo(id, ch) {
    const ev = OB.ev.find((e) => e.id === id);
    if (!ev) return;
    const E = CEV.find((x) => x.k === ev.k),
      c = D[ev.b],
      o = E.o.find((x) => x[0] === ch),
      fx = o[4];
    let msg = "";
    if (fx.cost) {
      if (fx.dirty) {
        if (sujo < fx.cost) return toast(`Precisas de ${eur(fx.cost)} sujos.`);
        sujo -= fx.cost;
      } else {
        if (euros < fx.cost) return toast(`Precisas de ${eur(fx.cost)} limpos.`);
        euros -= fx.cost;
      }
      msg = fx.ok;
    } else if (fx.pause) {
      cvPause(c, fx.pause);
      msg = `A cave fica parada ${fx.pause} h. O sujo já feito foi recolhido.`;
    } else {
      if (Math.random() < evP(fx, c)) {
        msg = fx.win;
        if (fx.gain) {
          const g = Math.round(opInc(c) * fx.gain);
          sujo += g;
          msg += ` +${eur(g)} sujos.`;
        }
      } else msg = evFail(c, fx.fail);
    }
    OB.ev = OB.ev.filter((e) => e.id !== id);
    OB.s.ev = (OB.s.ev || 0) + 1;
    obLog(E.e, `${c.nm}: ${msg}`);
    save();
    hud();
    polUI();
    ach();
    obRefresh();
    toast(`${E.e} ${msg}`, /Correu mal|perdeste|fechada|estrela|investigação/.test(msg) ? "" : "ok");
  }
  /* --- toupeira --- */
  function moClues(cu, inn) {
    const C = D[cu],
      out = [];
    for (const xi of inn) {
      const X = D[xi],
        op = [];
      if (C.f !== X.f && F[X.f]) op.push(`A toupeira não é de ${F[X.f].e} ${F[X.f].n}.`);
      const sc = spOf(C),
        sx = spOf(X);
      if (sc !== sx && SPC[sx]) op.push(`A toupeira não tem a especialidade ${SPC[sx][0]} ${SPC[sx][1]}.`);
      if (C.r !== X.r) op.push(`A carta da toupeira não é ${X.r}.`);
      const ec = est(C),
        ex = est(X);
      for (let k = 0; k < 4; k++) if (ec[k] !== ex[k]) op.push(`A toupeira tem ${ec[k] > ex[k] ? "mais" : "menos"} ${STN[k]} do que ${X.nm}.`);
      if (!op.length) return null;
      out.push(op[Math.floor(Math.random() * op.length)]);
    }
    return out;
  }
  function moSpawn() {
    const l = obActive();
    if (!l.length) return false;
    const c = l[Math.floor(Math.random() * l.length)],
      b = BX[c.i],
      P = D.filter((x) => !x.kind && cnt[x.i] && x.f !== "V" && x.f !== "L" && x.f !== "VG");
    if (P.length < 3) return false;
    for (let tries = 0; tries < 8; tries++) {
      const sus = [];
      if (b.ch != null && cnt[b.ch] && D[b.ch].f !== "V" && D[b.ch].f !== "L" && D[b.ch].f !== "VG") sus.push(b.ch);
      while (sus.length < 3) {
        const x = P[Math.floor(Math.random() * P.length)].i;
        if (!sus.includes(x)) sus.push(x);
      }
      sus.sort(() => Math.random() - 0.5);
      const cul = sus[Math.floor(Math.random() * 3)],
        cl = moClues(
          cul,
          sus.filter((x) => x !== cul),
        );
      if (!cl) continue;
      const sn = dogCv(c) && (est(dogCv(c))[0] >= 7 || dtLv(dogCv(c).i, "f") >= 2);
      OB.mo = { b: c.i, t: Date.now(), x: Date.now() + 24 * 36e5, sus, cul, cl, n: sn ? 2 : 1, w: 0, dog: sn ? dogCv(c).i : null };
      if (!sn && catOn()) {
        OB.mo.n = 2;
        OB.mo.cat = catOn().i;
      }
      toast(`🐀 Há uma toupeira da PJI na cave do ${c.nm}.${sn ? ` O ${dogCv(c).nm} farejou logo uma pista extra.` : catOn() ? ` O ${catOn().nm} ouviu uma conversa e trouxe uma pista.` : ""} Descobre quem é antes da rusga.`);
      sfx("alarm");
      return true;
    }
    return false;
  }
  function moAccuse(i) {
    const m = OB.mo;
    if (!m) return;
    const c = D[m.b],
      x = D[i];
    if (i === m.cul) {
      POL.pj = Math.max(0, POL.pj - 20);
      sujo += 1000;
      OB.s.mo = (OB.s.mo || 0) + 1;
      OB.mo = null;
      OB.mt = Date.now() + (6 + Math.random() * 2) * 864e5;
      const msg = `Era ${x.nm}! A toupeira foi despachada para Vigo antes de falar com a PJI. 🕵️ −20% de investigação e +${eur(1000)} sujos que ela tinha escondidos.`;
      obLog("🐀", msg);
      toast("🐀 " + msg, "ok");
      sfx("Lendária");
    } else {
      m.w++;
      if (m.w >= 2) {
        moFail("errou");
        return;
      }
      POL.pj = Math.min(100, POL.pj + 10);
      toast(`😠 ${x.nm} não era a toupeira e ficou ofendido. 🕵️ +10% de investigação. Só tens mais uma tentativa.`);
      sfx("fail");
    }
    save();
    hud();
    polUI();
    ach();
    obRefresh();
  }
  function moFail(why) {
    const m = OB.mo;
    if (!m) return;
    const c = D[m.b],
      x = D[m.cul];
    cvShut(c, 12);
    POL.pj = Math.min(100, POL.pj + 25);
    OB.s.mof = (OB.s.mof || 0) + 1;
    OB.mo = null;
    OB.mt = Date.now() + (6 + Math.random() * 2) * 864e5;
    insAdd(15);
    const msg = `${why === "errou" ? "Acusaste as pessoas erradas." : "O tempo acabou."} A toupeira era ${x.nm}, que entregou tudo à Judiciária. A cave do ${c.nm} fica fechada 12 horas e a investigação subiu 25%.`;
    obLog("🐀", msg);
    save();
    hud();
    polUI();
    obRefresh();
    polDlg("raid", msg);
  }
  /* --- Corvos atrás das caves --- */
  function crDef(c, ch) {
    const b = BX[c.i] || {},
      f = chefeF(b.ch);
    let d = 15;
    if (f.c) {
      const e = est(f.c),
        sp = spOf(f.c);
      d = 20 + e[1] * 6 + e[0] * 3 + (sp === "musculo" ? 15 : 0) + (sp === "tiro" ? 10 : 0);
    }
    d += cvList(c).length * 5 + lkCount(c) * 8 + ((BS.lv || {}).ars || 0) * 5;
    const dg = dogCv(c);
    if (dg) d += est(dg)[1] * 2 + est(dg)[3] + dtLv(dg.i, "m") * 4;
    if (setOn("dg")) d += 10;
    if (ch === "ref") d += 30;
    return Math.round(d);
  }
  function crSpawn() {
    const l = obActive().sort((a, z) => opInc(z) - opInc(a));
    if (!l.length) return false;
    const c = l[0];
    OB.cr = { b: c.i, t: Date.now(), at: Date.now() + 3 * 36e5, ch: "", str: Math.round(45 + Math.random() * 40 + Math.min(30, (RV.w || 0) * 3)) };
    toast(`🐦‍⬛ Os Corvos andam a rondar a cave do ${c.nm}. Atacam daqui a 3 horas.`);
    sfx("alarm");
    return true;
  }
  function crChoose(ch) {
    const r = OB.cr;
    if (!r || r.ch) return;
    const c = D[r.b];
    if (ch === "ref") {
      if (euros < 600) return toast("Reforçar a guarda custa 600 € limpos.");
      euros -= 600;
    }
    if (ch === "esv") cvPause(c, 3);
    r.ch = ch;
    save();
    hud();
    obRefresh();
    toast(ch === "ref" ? "💪 Mais gente à porta da cave. Que venham." : ch === "esv" ? "📦 Cave esvaziada. Os Corvos vão encontrar caixas vazias." : "🎲 O chefe da cave trata do assunto.", "ok");
  }
  function crResolve() {
    const r = OB.cr,
      c = D[r.b],
      f = chefeF((BX[c.i] || {}).ch);
    let msg;
    if (r.ch === "esv") {
      msg = `Os Corvos entraram na cave do ${c.nm} e encontraram-na vazia. Foram-se embora de mãos a abanar.`;
      OB.s.crd = (OB.s.crd || 0) + 1;
    } else {
      const d = crDef(c, r.ch);
      if (d >= r.str) {
        sujo += 600;
        msg = `${f.c ? f.c.nm : "A guarda da cave"} defendeu a cave do ${c.nm} (🛡️ ${d} contra ⚔️ ${r.str}). Os Corvos fugiram e deixaram ${eur(600)} sujos para trás.`;
        OB.s.crd = (OB.s.crd || 0) + 1;
      } else {
        const l = cvLose(c, 0.6);
        msg = `Os Corvos entraram na cave do ${c.nm} (⚔️ ${r.str} contra 🛡️ ${d}) e levaram ${eur(l)} da produção.`;
        OB.s.crl = (OB.s.crl || 0) + 1;
      }
    }
    OB.cr = null;
    OB.ct = Date.now() + (4 + Math.random() * 2) * 864e5;
    obLog("🐦‍⬛", msg);
    toast("🐦‍⬛ " + msg, /defendeu|vazia/.test(msg) ? "ok" : "");
  }
  /* --- rotas de distribuição --- */
  function rtDist(a, b) {
    const A = D[a].bz,
      B = D[b].bz;
    return Math.hypot(A.x - B.x, A.y - B.y) / 50;
  }
  function rtVeh(vi) {
    if (vi == null || vi < 0 || !cnt[vi]) return { sp: 1, ds: 0, n: "🚐 Carrinha da cave", c: null };
    const v = D[vi],
      s = est(v);
    return { sp: Math.max(0.55, 1 - 0.05 * (s[0] - 5)), ds: 0.015 * (s[2] - 5), n: `${(v.lk && v.lk.em) || "🚗"} ${v.nm}`, c: v };
  }
  function rtPlan(a, b, vi) {
    const km = rtDist(a, b),
      V = rtVeh(vi),
      c = D[a],
      RIO = ["Ribeira", "Gaia", "Afurada", "Foz", "Avintes", "Leixões", "Matosinhos", "Praia da Madalena", "Palácio de Cristal"],
      body = V.c ? V.c.lk.body : "",
      boat = ["boat", "speed", "jet"].includes(body),
      river = RIO.includes(D[a].pl) && RIO.includes(D[b].pl),
      moto = ["moto", "vespa", "scoot", "bike"].includes(body) && km < 6,
      dur = Math.max(5, Math.round((8 + km * 2.2) * V.sp * (moto ? 0.6 : 1))) * 6e4,
      cargo = Math.round(opInc(c) * (1.5 + km / 8) * (BX[b] && BX[b].op ? 1.15 : 1) * (boat && river ? 1.2 : 1)),
      risk = Math.max(0.03, Math.min(0.6, (0.05 + km * 0.006 + wanted * 0.04 + (POL.gni || 0) / 400 - V.ds - (lkCount(c) ? 0.02 : 0) - (moto ? 0.03 : 0) + (mhToday().rt || 0)) * (boat && river ? 0.5 : 1)));
    return { km, dur, cargo, risk, V, boat, river, moto, bad: boat && !river ? "🌊 Os barcos só fazem rotas entre zonas à beira-rio." : "" };
  }
  function rtBusy(a) {
    return OB.rt.some((r) => r.a === a) || (OB.rc[a] || 0) > Date.now();
  }
  function rtSend() {
    const { a, b, v } = RTW;
    if (a == null || b == null || a === b) return;
    if (OB.rt.length >= 2) return toast("Só há duas carrinhas. Espera que uma chegue.");
    if (!opOn(D[a])) return toast("A cave de origem tem de estar a funcionar.");
    if (rtBusy(a)) return toast("Essa cave já mandou uma carrinha há pouco.");
    if (v >= 0 && (OB.vc[v] || 0) > Date.now()) return toast("Esse veículo está apreendido.");
    const P = rtPlan(a, b, v),
      zs = [D[a].pl, D[b].pl];
    if (P.bad) return toast(P.bad);
    OB.rt.push({ a, b, v: v >= 0 ? v : null, t: Date.now(), d: P.dur, cg: P.cargo, rk: +P.risk.toFixed(3), ok: Math.random() >= P.risk, z: zs[Math.floor(Math.random() * 2)] });
    OB.rc[a] = Date.now() + 4 * 36e5;
    RTW = { a: null, b: null, v: -1 };
    save();
    sfx("go");
    toast(`🚐 A carrinha saiu do ${D[a].nm} para o ${D[b].nm}. Chega daqui a ${Math.round(P.dur / 6e4)} min.`, "ok");
    rtUI();
    if (MSUB === "mapa") markers();
  }
  function rtResolve() {
    let ch = false;
    OB.rt = OB.rt.filter((r) => {
      if (Date.now() < r.t + r.d) return true;
      ch = true;
      const a = D[r.a],
        b = D[r.b];
      let msg;
      if (r.ok) {
        sujo += r.cg;
        OB.s.rt = (OB.s.rt || 0) + 1;
        msg = `A carrinha do ${a.nm} chegou ao ${b.nm} e entregou tudo: +${eur(r.cg)} sujos.`;
        obLog("🚐", msg);
        toast("🚐 " + msg, "ok");
      } else {
        POL.gni = Math.min(100, (POL.gni || 0) + 20);
        wanted = wUp(wanted + 1);
        maxW = Math.max(maxW, wanted);
        if (r.v != null) OB.vc[r.v] = Date.now() + 24 * 36e5;
        insAdd(10);
        OB.s.rtc = (OB.s.rtc || 0) + 1;
        msg = `O piquete mandou parar a carrinha perto de ${r.z}. Perdeste a carga de ${eur(r.cg)}${r.v != null ? ` e ${D[r.v].nm} fica apreendido 24 h` : ""}. ⭐ +1 estrela.`;
        obLog("🚓", msg);
        toast("🚓 " + msg);
        sfx("alarm");
      }
      return false;
    });
    return ch;
  }
  function rtUI() {
    const el = $("rtBox");
    if (!el) return;
    const caves = BIZ.filter((c) => biz[c.i] && BX[c.i] && BX[c.i].op),
      own = BIZ.filter((c) => biz[c.i]);
    let h = `<h3 class="hq">🚐 Rotas de distribuição</h3><p class="hbase">Manda a mercadoria de uma cave numa carrinha para outro negócio teu. Quanto mais longe, mais paga, mas o piquete pode mandar parar. Há duas carrinhas e cada cave só manda uma de 4 em 4 horas.</p>`;
    if (OB.rt.length)
      h += `<div class="rtl">${OB.rt
        .map((r) => {
          const p = Math.min(1, (Date.now() - r.t) / r.d);
          return `<div class="rtr"><b>🚐 ${esc(D[r.a].nm)} → ${esc(D[r.b].nm)}</b><small>${r.v != null ? esc(D[r.v].nm) + " · " : ""}carga ${eur(r.cg)} · risco ${Math.round(r.rk * 100)}% · chega daqui a ${obLeft(r.t + r.d)}</small><div class="fpbar"><i style="width:${Math.round(p * 100)}%"></i></div></div>`;
        })
        .join("")}</div>`;
    if (!caves.length) {
      h += `<p class="rvcalm">Precisas de uma cave com operação montada para mandar carrinhas.</p>`;
    } else if (own.length < 2) {
      h += `<p class="rvcalm">Precisas de outro negócio para onde mandar a mercadoria.</p>`;
    } else {
      const W = RTW;
      if (W.a == null || !caves.some((c) => c.i === W.a)) W.a = (caves.find((c) => !rtBusy(c.i) && opOn(c)) || caves[0]).i;
      const dests = own.filter((c) => c.i !== W.a).sort((x, z) => rtDist(W.a, x.i) - rtDist(W.a, z.i));
      if (W.b == null || W.b === W.a || !dests.some((c) => c.i === W.b)) W.b = dests[Math.min(dests.length - 1, 2)].i;
      const cars = D.filter((x) => x.f === "car" && cnt[x.i]).sort((x, z) => est(z)[0] + est(z)[2] - est(x)[0] - est(x)[2]).slice(0, 8),
        P = rtPlan(W.a, W.b, W.v),
        busy = rtBusy(W.a),
        imp = W.v >= 0 && (OB.vc[W.v] || 0) > Date.now();
      h += `<div class="rtp"><label>Origem<select id="rtA">${caves.map((c) => `<option value="${c.i}" ${c.i === W.a ? "selected" : ""}>🕳️ ${esc(c.nm)}${rtBusy(c.i) ? " · ⏳" : !opOn(c) ? " · parada" : ""}</option>`).join("")}</select></label><label>Destino<select id="rtB">${dests.map((c) => `<option value="${c.i}" ${c.i === W.b ? "selected" : ""}>${c.lk.em} ${esc(c.nm)} · ${rtDist(W.a, c.i).toFixed(1).replace(".", ",")} km</option>`).join("")}</select></label><label>Veículo<select id="rtV"><option value="-1">🚐 Carrinha da cave</option>${cars.map((x) => `<option value="${x.i}" ${x.i === W.v ? "selected" : ""}>${esc(x.nm)} · ${STL.car[0]} ${est(x)[0]} · ${STL.car[2]} ${est(x)[2]}${(OB.vc[x.i] || 0) > Date.now() ? " · apreendido" : ""}</option>`).join("")}</select></label></div><div class="opg rtg"><div><small>📏 Distância</small><b>${P.km.toFixed(1).replace(".", ",")} km</b></div><div><small>⏱️ Viagem</small><b>${Math.round(P.dur / 6e4)} min</b></div><div><small>💵 Carga</small><b>${eur(P.cargo)}</b></div><div><small>🚓 Risco de piquete</small><b>${Math.round(P.risk * 100)}%</b></div></div>${P.bad ? `<p class="pwarn">${P.bad}</p>` : P.boat && P.river ? `<p class="hbase">🌊 Rota pelo rio: metade do risco e +20% de carga.</p>` : P.moto ? `<p class="hbase">🛵 Fura o trânsito: mais rápido e menos risco.</p>` : ""}${mhToday().rt ? `<p class="hbase">📰 ${esc(mhToday().t)}: ${mhToday().rt > 0 ? "+" : ""}${Math.round(mhToday().rt * 100)}% de risco hoje.</p>` : ""}<button class="hgo" data-rtgo ${busy || imp || P.bad || OB.rt.length >= 2 || !opOn(D[W.a]) ? "disabled" : ""}>${OB.rt.length >= 2 ? "🚐 As duas carrinhas estão na estrada" : busy ? `⏳ Esta cave volta a mandar daqui a ${obLeft(OB.rc[W.a] || Date.now())}` : imp ? "🚫 Veículo apreendido" : !opOn(D[W.a]) ? "⏸️ A cave está parada" : "🚐 Mandar a carrinha"}</button>`;
    }
    const lg = OB.log.filter((x) => x.e === "🚐" || x.e === "🚓").slice(0, 4);
    if (lg.length) h += `<ul class="obl">${lg.map((x) => `<li>${x.e} ${esc(x.m)}</li>`).join("")}</ul>`;
    el.innerHTML = h;
  }
  /* --- mapa: ligações e carrinhas --- */
  function obMapSVG(k) {
    let s = "";
    for (const key in OB.lk) {
      const [a, b] = key.split("-").map(Number);
      if (!D[a] || !D[b] || !D[a].bz || !D[b].bz) continue;
      s += `<line class="oblk" x1="${D[a].bz.x}" y1="${D[a].bz.y}" x2="${D[b].bz.x}" y2="${D[b].bz.y}" stroke-width="${(5 * k).toFixed(1)}"/>`;
    }
    OB.rt.forEach((r) => {
      const A = D[r.a].bz,
        B = D[r.b].bz,
        p = Math.min(1, (Date.now() - r.t) / r.d),
        x = A.x + (B.x - A.x) * p,
        y = A.y + (B.y - A.y) * p,
        left = Math.max(1, (r.t + r.d - Date.now()) / 1000);
      s += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#18203a" stroke-opacity=".55" stroke-linecap="round" stroke-width="${(9 * k).toFixed(1)}"/><line class="obrt" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke-width="${(5 * k).toFixed(1)}" stroke-dasharray="${(12 * k).toFixed(1)} ${(8 * k).toFixed(1)}"/><g><g transform="scale(${k})"><circle r="15" fill="#18203a"/><text y="6" text-anchor="middle" font-size="16">🚐</text></g><animateMotion dur="${left.toFixed(0)}s" fill="freeze" path="M${x.toFixed(1)} ${y.toFixed(1)} L${B.x} ${B.y}"/></g>`;
    });
    return s;
  }
  /* --- caves: topo com império, problemas, toupeira e Corvos --- */
  function obTop() {
    const { tot, on } = impStat(),
      [te, tn] = impTitle();
    let h = `<div class="imp"><div class="imph"><em>${te}</em><div><small>👑 Império obscuro</small><b>${esc(tn)}</b><small>Operações em ${on.length} de ${tot.length} bairros</small></div></div><div class="impb">${tot
      .map((b) => {
        const ok = on.includes(b);
        return `<span class="${ok ? "on" : ""}">${b[1]} ${esc(b[2])}</span>`;
      })
      .join("")}</div>`;
    const pairs = [];
    tot.forEach((bb) => {
      const cv = BIZ.filter((c) => biz[c.i] && hasCave(c) && BX[c.i] && BX[c.i].op && bb[3].includes(c.pl));
      for (let x = 0; x < cv.length; x++) for (let y = x + 1; y < cv.length; y++) pairs.push([cv[x], cv[y], bb]);
    });
    h += pairs.length
      ? `<div class="impl">${pairs
          .map(([a, b, bb]) => {
            const on2 = !!OB.lk[lkKey(a.i, b.i)];
            return on2
              ? `<span class="lkon">🔗 ${esc(a.nm)} ↔ ${esc(b.nm)} · ligadas</span>`
              : `<button class="bb" data-oblk="${a.i}-${b.i}">🔗 Ligar ${esc(a.nm)} ↔ ${esc(b.nm)} · 3 000 €</button>`;
          })
          .join("")}</div><p class="hbase">Cada túnel entre caves do mesmo bairro dá +12% de lucro a cada uma (até +36%), +8 de defesa contra os Corvos e menos risco nas carrinhas.</p>`
      : `<p class="hbase">Com duas caves a funcionar no mesmo bairro, podes ligá-las por um túnel: +12% de lucro em cada e mais defesa contra os Corvos.</p>`;
    h += `</div>`;
    const al = [];
    OB.ev.forEach((ev) => {
      const E = CEV.find((x) => x.k === ev.k),
        c = D[ev.b];
      if (!E || !c) return;
      al.push(
        `<div class="obe"><div class="obeh"><em>${E.e}</em><div><b>${esc(E.t)}</b><small>Cave do ${esc(c.nm)} · ⏳ ${obLeft(ev.x)} para decidir</small></div></div><p>${esc(E.d(c))}</p><div class="obo">${E.o
          .map((o) => {
            const fx = o[4],
              extra = fx.cost ? ` · ${eur(fx.cost)}${fx.dirty ? " sujos" : ""}` : fx.pause ? ` · parada ${fx.pause} h` : ` · ${Math.round(evP(fx, c) * 100)}% de correr bem`;
            return `<button class="obb ${o[0]}" data-obev="${ev.id}:${o[0]}"><b>${o[1]} ${o[2]}</b><small>${esc(o[3])}${extra}</small></button>`;
          })
          .join("")}</div></div>`,
      );
    });
    if (OB.mo) {
      const m = OB.mo,
        c = D[m.b];
      al.push(
        `<div class="obe mo"><div class="obeh"><em>🐀</em><div><b>Há uma toupeira na cave do ${esc(c.nm)}</b><small>Um informador da PJI está a passar tudo à Judiciária. Descobre quem é antes da rusga · ⏳ ${obLeft(m.x)}</small></div></div><ol class="mocl">${m.cl
          .slice(0, m.n)
          .map((x, k) => `<li>${k === 1 && m.dog != null && D[m.dog] ? `🐕 ${esc(D[m.dog].nm)} farejou: ` : k === 1 && m.cat != null && D[m.cat] ? `🐈 ${esc(D[m.cat].nm)} ouviu: ` : "🔎 "}${esc(x)}</li>`)
          .join("")}</ol>${m.n < m.cl.length ? `<button class="bb" data-mocl>🔎 Pagar a um informador: mais uma pista · 400 €</button>` : ""}<div class="mos">${m.sus
          .map((i) => {
            const x = D[i],
              e = est(x),
              sp = SPC[spOf(x)] || ["⭐", ""];
            return `<button class="mosb" data-moac="${i}"><span class="cav">${pic(x)}</span><b>${esc(x.nm)}</b><small>${F[x.f] ? F[x.f].e + " " + esc(F[x.f].n) : ""}</small><small>${sp[0]} ${esc(sp[1])} · ${esc(x.r)}</small><small>${e.map((v, k) => `${STN[k].slice(0, 3)} ${v}`).join(" · ")}</small></button>`;
          })
          .join("")}</div><p class="hbase">Toca em quem achas que é a toupeira. ${m.w ? "Só tens mais uma tentativa." : "Tens duas tentativas."}</p></div>`,
      );
    }
    if (OB.cr) {
      const r = OB.cr,
        c = D[r.b],
        f = chefeF((BX[c.i] || {}).ch),
        d0 = crDef(c, "");
      al.push(
        `<div class="obe cr"><div class="obeh"><em>🐦‍⬛</em><div><b>Os Corvos vão atacar a cave do ${esc(c.nm)}</b><small>Chegam daqui a ${obLeft(r.at)} · ⚔️ força estimada ${Math.max(10, r.str - 10)}–${r.str + 10}</small></div></div><p>${f.c ? `${esc(f.c.nm)} chefia a cave` : "A cave não tem chefe"}${dogCv(c) ? ` e o ${esc(dogCv(c).nm)} está de guarda` : ""}: 🛡️ defesa ${d0}.${f.c ? "" : " Põe um chefe na sala da cave."}${dogCv(c) ? "" : " Um cão de guarda também ajuda."}</p>${
          r.ch
            ? `<p class="hbase">Escolheste: ${r.ch === "ref" ? `💪 Reforçar a guarda (🛡️ ${crDef(c, "ref")})` : r.ch === "esv" ? "📦 Esvaziar a cave" : "🎲 Deixar o chefe tratar"}.</p>`
            : `<div class="obo"><button class="obb pay" data-obcr="ref"><b>💪 Reforçar a guarda</b><small>+30 de defesa · 600 €</small></button><button class="obb hide" data-obcr="esv"><b>📦 Esvaziar a cave</b><small>Recolhe o sujo e pára 3 h</small></button><button class="obb risk" data-obcr="chefe"><b>🎲 Deixar o chefe tratar</b><small>🛡️ ${d0} contra a força deles</small></button></div>`
        }</div>`,
      );
    }
    if (al.length) h += `<h3 class="hq">🚨 Problemas nas caves <span class="cnt">${al.length}</span></h3><div class="obal">${al.join("")}</div>`;
    const lg = OB.log.slice(0, 6);
    if (lg.length) h += `<details class="obld"><summary>📜 Notícias do submundo</summary><ul class="obl">${lg.map((x) => `<li>${x.e} ${esc(x.m)}</li>`).join("")}</ul></details>`;
    return h;
  }
  function obProblems() {
    return OB.ev.length + (OB.mo ? 1 : 0) + (OB.cr && !OB.cr.ch ? 1 : 0);
  }
  function obDot() {
    const d = $("negDot");
    if (d) d.hidden = !obProblems();
  }
  function obRefresh() {
    if (location.hash.slice(1) === "negocios" && NSUB === "caves") caveUI();
    if (location.hash.slice(1) === "mapa" && MSUB === "mapa") {
      rtUI();
      markers();
    }
    obDot();
  }
  function obAch() {
    const { tot, on } = impStat();
    return [
      ["🕳️", "Primeira operação", "Monta a tua primeira operação numa cave.", (ST.ops || 0) > 0 || BIZ.some((c) => BX[c.i] && BX[c.i].op)],
      ["🏚️", "Patrão de bairro", "Tem operações em 2 bairros.", on.length >= 2],
      ["🦹", "Senhor do submundo", "Tem operações em 3 bairros.", on.length >= 3],
      ["👑", "Imperador da Invicta Obscura", "Tem operações em todos os bairros com caves.", tot.length > 0 && on.length === tot.length],
      ["🔗", "Rede subterrânea", "Liga duas caves do mesmo bairro.", Object.keys(OB.lk).length > 0],
      ["🧯", "Bombeiro de serviço", "Resolve 10 problemas nas caves.", (OB.s.ev || 0) >= 10],
      ["🐀", "Caça à toupeira", "Descobre uma toupeira da PJI.", (OB.s.mo || 0) >= 1],
      ["🛡️", "Ninguém toca na cave", "Defende 3 ataques dos Corvos às caves.", (OB.s.crd || 0) >= 3],
      ["🚐", "Entregas ao domicílio", "Faz 10 entregas sem ser apanhado.", (OB.s.rt || 0) >= 10],
      ["🐕", "Matilha completa", "Junta todos os cães.", D.filter((c) => c.kind === "dog").every((c) => cnt[c.i])],
      ["⚖️", "Absolvidos", "Sai em liberdade de um julgamento.", (ST.abs || 0) >= 1],
      ["⛓️", "Fuga de Custoias", "Foge da prisão de Custoias.", (ST.esc || 0) >= 1],
      ["🔨", "Martelo final", "Ganha um leilão de domingo.", (ST.auw || 0) >= 1],
      ["🎓", "Cão adestrado", "Treina um truque de um cão até ao nível 3.", Object.values(DT.tr).some((x) => Object.values(x || {}).some((v) => v >= 3))],
      ["🐈", "Rede de espiões", "Junta todos os gatos de bairro.", setOn("ct")],
      ["🚋", "Volta para Lisboa", "Ganha um desafio do Alfacinha.", (ST.lxw || 0) >= 1],
      ["🧩", "Colecionador", "Completa três coleções com bónus.", SETS.filter((x) => setOn(x[0])).length >= 3],
      ["🦴", "Guarda de honra", "Tem um cão na base, um numa cave e um nos golpes ao mesmo tempo.", !!dogBase() && !!dogG() && BIZ.some((c) => dogCv(c))],
    ];
  }
  /* --- relógio do submundo --- */
  function obTick() {
    const now = Date.now();
    let ch = false;
    OB.ev.forEach((ev) => {
      if (ev.x > now) return;
      const E = CEV.find((x) => x.k === ev.k),
        c = D[ev.b];
      if (E && c && BX[c.i] && BX[c.i].op) {
        const msg = evFail(c, E.o[2][4].fail);
        obLog(E.e, `${c.nm}: ninguém tratou de «${E.t.toLowerCase()}». ${msg}`);
      }
      ev.dead = 1;
      ch = true;
    });
    OB.ev = OB.ev.filter((e) => !e.dead && biz[e.b] && BX[e.b] && BX[e.b].op);
    const act = obActive().length > 0;
    if (act) {
      if (!OB.et) {
        OB.et = now + 20 * 6e4;
        ch = true;
      } else if (now >= OB.et && OB.ev.length < 2) {
        if (evSpawn()) ch = true;
        OB.et = now + (4.5 + Math.random()) * 864e5;
      }
      if (!OB.mt) {
        OB.mt = now + 10 * 36e5;
        ch = true;
      } else if (now >= OB.mt && !OB.mo) {
        if (moSpawn()) ch = true;
        else OB.mt = now + 6 * 36e5;
      }
      if (!OB.ct) {
        OB.ct = now + 8 * 36e5;
        ch = true;
      } else if (now >= OB.ct && !OB.cr) {
        if (crSpawn()) ch = true;
      }
    }
    if (OB.mo && now >= OB.mo.x) {
      moFail("tempo");
      ch = true;
    }
    if (OB.cr && now >= OB.cr.at) {
      if (BIZ.some((c) => c.i === OB.cr.b && biz[c.i])) crResolve();
      else OB.cr = null;
      ch = true;
    }
    if (rtResolve()) ch = true;
    if (ch) {
      save();
      hud();
      polUI();
      ach();
    }
    obRefresh();
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const ev = t.closest("[data-obev]");
    if (ev) {
      const [id, ch] = ev.dataset.obev.split(":");
      evDo(id, ch);
      return;
    }
    const ma = t.closest("[data-moac]");
    if (ma) {
      moAccuse(+ma.dataset.moac);
      return;
    }
    if (t.closest("[data-mocl]")) {
      if (!OB.mo || OB.mo.n >= OB.mo.cl.length) return;
      if (euros < 400) return toast("A pista custa 400 € limpos.");
      euros -= 400;
      OB.mo.n++;
      save();
      hud();
      obRefresh();
      sfx("click");
      return;
    }
    const cr = t.closest("[data-obcr]");
    if (cr) {
      crChoose(cr.dataset.obcr);
      return;
    }
    const lk = t.closest("[data-oblk]");
    if (lk) {
      const [a, b] = lk.dataset.oblk.split("-").map(Number);
      if (euros < 3000) return toast("Abrir o túnel custa 3 000 € limpos.");
      euros -= 3000;
      OB.lk[lkKey(a, b)] = Date.now();
      obLog("🔗", `Túnel aberto entre ${D[a].nm} e ${D[b].nm}.`);
      save();
      hud();
      ach();
      obRefresh();
      sfx("lock");
      toast(`🔗 ${D[a].nm} e ${D[b].nm} estão ligadas. +12% de lucro em cada.`, "ok");
      return;
    }
    if (t.closest("[data-rtgo]")) {
      rtSend();
      return;
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "rtA") {
      RTW.a = +t.value;
      RTW.b = null;
      rtUI();
    } else if (t.id === "rtB") {
      RTW.b = +t.value;
      rtUI();
    } else if (t.id === "rtV") {
      RTW.v = +t.value;
      rtUI();
    }
  });
  setInterval(obTick, 30000);
  setTimeout(obTick, 2500);
  /* ===== Invicta 11.3: cães ===== */
  function dogOwned() {
    return D.filter((c) => c.kind === "dog" && cnt[c.i]);
  }
  function dogPost(i) {
    if (DG.base === i) return "base";
    if (DG.g === i) return "golpes";
    for (const k in DG.cv) if (DG.cv[k] === i) return "cv:" + k;
    return "";
  }
  function dogFree(i) {
    if (DG.base === i) DG.base = null;
    if (DG.g === i) DG.g = null;
    for (const k in DG.cv) if (DG.cv[k] === i) delete DG.cv[k];
  }
  function dogSet(i, post) {
    if (!dogOk(i)) return;
    dogFree(i);
    if (post === "base") DG.base = i;
    else if (post === "golpes") DG.g = i;
    else if (post && post.startsWith("cv:")) DG.cv[post.slice(3)] = i;
    save();
    ach();
    golpes();
    if (MSUB === "base") baseUI();
    if (NSUB === "caves") caveUI();
    if (GSUB === "plan") planUI();
    if (OPW && $("dBiz").open) opBuilder(OPW.i);
    const d = D[i];
    toast(
      post === "base"
        ? `🏠 ${d.nm} está a guardar a base.`
        : post === "golpes"
          ? `🎯 ${d.nm} vai nos golpes: +${dogB()}% e ajuda na fuga.`
          : post
            ? `🕳️ ${d.nm} está a guardar a cave do ${D[+post.slice(3)].nm}.`
            : `💤 ${d.nm} está a descansar.`,
      "ok",
    );
  }
  function dogPostName(i) {
    const p = dogPost(i);
    return p === "base" ? "🏠 A guardar a base" : p === "golpes" ? "🎯 Nos golpes" : p ? `🕳️ Cave do ${D[+p.slice(3)].nm}` : "💤 A descansar";
  }
  function dogSel(i, id) {
    const caves = BIZ.filter((c) => biz[c.i] && hasCave(c)),
      p = dogPost(i);
    return `<select class="dogsel" data-dogsel="${i}" ${id ? `id="${id}"` : ""} aria-label="Posto de ${esc(D[i].nm)}"><option value="">💤 A descansar</option><option value="base" ${p === "base" ? "selected" : ""}>🏠 Guardar a base</option><option value="golpes" ${p === "golpes" ? "selected" : ""}>🎯 Ajudar nos golpes</option>${caves.map((c) => `<option value="cv:${c.i}" ${p === "cv:" + c.i ? "selected" : ""}>🕳️ Guardar a cave do ${esc(c.nm)}</option>`).join("")}</select>`;
  }
  function dogFx(d) {
    const e = est(d);
    return `🏠 Base: −${e[1] * 3}% na rusga, +${Math.round(e[1] * 1.5)} contra os Corvos · 🕳️ Cave: +${e[1] * 2 + e[3] + dtLv(d.i, "m") * 4} de defesa${e[0] >= 7 ? ", fareja toupeiras" : ""} · 🎯 Golpes: +${Math.round((e[2] + e[0]) * 0.3) + dtLv(d.i, "d")}%`;
  }
  function dogPanel() {
    const l = dogOwned(),
      all = D.filter((c) => c.kind === "dog");
    let h = `<h3 class="hq">🐕 Cães da Dupla <span class="cnt">${l.length}/${all.length}</span></h3><p class="hbase">Cada cão tem um posto: guardar a base, guardar uma cave ou ajudar a despistar a polícia nas fugas. Os cães saem nos pacotes.</p>`;
    if (!l.length) return h + `<p class="rvcalm">Ainda não tens cães.</p>`;
    h += `<div class="dogl">${l
      .map((d) => {
        const e = est(d);
        return `<div class="dogr"><button class="dogp" data-cv="${d.i}">${pic(d)}</button><div class="dogt"><b>${esc(d.nm)} <small>${esc(d.r)}</small></b><small>${esc(d.role)}</small><small>${e.map((v, k) => `${STL.dog[k]} ${v}`).join(" · ")}</small><small class="dogfx">${dogFx(d)}</small>${dogSel(d.i)}${dtRow(d)}</div></div>`;
      })
      .join("")}</div>`;
    return h;
  }
  function dogGift() {
    if (ST.dogs) return;
    const r = D.find((c) => c.kind === "dog" && c.nm === "Rolly"),
      p = D.find((c) => c.kind === "dog" && c.nm === "Pituco");
    [r, p].forEach((c) => c && (cnt[c.i] = Math.max(1, cnt[c.i] || 0)));
    if (r && DG.base == null) DG.base = r.i;
    if (p && DG.g == null) DG.g = p.i;
    ST.dogs = 1;
    save();
    album();
    golpes();
    ach();
    setTimeout(function w9() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w9, 900);
      toast("🐕 O Rolly e o Pituco chegaram a casa! O Rolly guarda a base e o Pituco vai nos golpes. Troca os postos em 🗺️ Mapa → Base.", "ok");
    }, 5200);
  }
  document.addEventListener("change", (e) => {
    const s = e.target.closest("[data-dogsel]");
    if (s) dogSet(+s.dataset.dogsel, s.value);
    const g = e.target.closest("#dogPlan");
    if (g) {
      const v = +g.value;
      if (v >= 0) dogSet(v, "golpes");
      else if (DG.g != null) dogSet(DG.g, "");
    }
    const cvd = e.target.closest("[data-dogcv]");
    if (cvd) {
      const ci = +cvd.dataset.dogcv,
        v = +cvd.value;
      if (v >= 0) dogSet(v, "cv:" + ci);
      else if (DG.cv[ci] != null) dogSet(DG.cv[ci], "");
    }
  });
  dogGift();
  /* ===== Invicta 12 ===== */
  /* --- jornal da invicta --- */
  function mhToday() {
    const R = seedRand(today() + "jornal");
    return MHL[Math.floor(R() * MHL.length)];
  }
  function mhB(g) {
    const m = mhToday();
    return (m.h || 0) + (m.z && g && m.z.includes(g.pl) ? m.zb : 0);
  }
  /* --- bónus extra dos golpes --- */
  function plcB(g) {
    if (!g) return 0;
    return Math.min(
      8,
      D.filter((c) => c.kind === "plc" && cnt[c.i] && c.lk.z.includes(g.pl)).reduce((a, c) => a + c.lk.b, 0),
    );
  }
  function disfN(t) {
    return (t || []).filter((x) => x.c && !x.c.kind && EQ[x.c.i] && EQ[x.c.i].gear != null && D[EQ[x.c.i].gear] && D[EQ[x.c.i].gear].role === "Disfarce" && cnt[EQ[x.c.i].gear]).length;
  }
  function disfB(t) {
    return Math.min(8, Math.round(disfN(t) * 2 * (mhToday().dx || 1)));
  }
  function jtFood() {
    return JT.f != null && D[JT.f] && cnt[JT.f] && D[JT.f].kind === "food" ? D[JT.f] : null;
  }
  function jtB() {
    const f = jtFood();
    if (!f) return 0;
    return ({ Comum: 1, Rara: 2, Épica: 3, Lendária: 4, Mítica: 4 }[f.r] || 1) + (PORTO.includes(f.nm) ? 1 : 0) + (setOn("pf") ? 2 : 0);
  }
  function setB() {
    return (setOn("vf") ? 3 : 0) + (setOn("pl") ? 2 : 0) + (setOn("hv") ? 2 : 0) + (setOn("vgs") ? 3 : 0) + (setOn("nts") ? 2 : 0);
  }
  function insKnow() {
    const b = D.find((c) => c.nm === "Brás Cardoso");
    return !!(b && cnt[b.i]);
  }
  function insB() {
    const v = INS.lv >= 100 ? -12 : INS.lv >= 60 ? -5 : 0;
    return insKnow() ? Math.round(v / 2) : v;
  }
  function catB() {
    const c = catOn();
    return c ? (est(c)[0] >= 8 ? 3 : 2) : 0;
  }
  function x12B(g, t) {
    const v = [mhB(g), plcB(g), disfB(t), jtB(), setB(), catB()],
      pos = v.filter((x) => x > 0).reduce((a, x) => a + x, 0),
      neg = v.filter((x) => x < 0).reduce((a, x) => a + x, 0);
    return Math.min(12, pos) + neg + insB();
  }
  /* --- treino de cães --- */
  function dtLv(i, k) {
    return ((DT.tr[i] || {})[k] || 0) | 0;
  }
  function dtArr(i) {
    return [dtLv(i, "f"), dtLv(i, "m"), dtLv(i, "d"), 0];
  }
  function dtLevel(i) {
    return 1 + dtLv(i, "f") + dtLv(i, "m") + dtLv(i, "d");
  }
  function dtStart(i, k) {
    if (!dogOk(i)) return;
    if (DT.cur) return toast(`🎓 O canil está ocupado com o ${D[DT.cur.i].nm}.`);
    const l = dtLv(i, k);
    if (l >= 3) return;
    const [cost, h] = TRC[l];
    if (euros < cost) return toast(`O treino custa ${eur(cost)} limpos.`);
    euros -= cost;
    DT.cur = { i, k, end: Date.now() + h * 36e5 };
    save();
    hud();
    if (MSUB === "base") baseUI();
    toast(`🎓 ${D[i].nm} começou a treinar ${TRK[k][1].toLowerCase()}. Fica pronto daqui a ${h} h.`, "ok");
  }
  function dtTick() {
    if (!DT.cur || Date.now() < DT.cur.end) return false;
    const { i, k } = DT.cur;
    DT.tr[i] = DT.tr[i] || {};
    DT.tr[i][k] = (DT.tr[i][k] || 0) + 1;
    DT.cur = null;
    toast(`🎓 ${D[i].nm} aprendeu a ${TRK[k][1].toLowerCase()} melhor: nível ${DT.tr[i][k]}. ${D[i].nm} está agora no nível ${dtLevel(i)}.`, "ok");
    return true;
  }
  function dtRow(d) {
    const cur = DT.cur && DT.cur.i === d.i ? DT.cur : null;
    return `<div class="dtr"><small class="dtl">🎓 Nível ${dtLevel(d.i)}${cur ? ` · a treinar ${TRK[cur.k][1].toLowerCase()} · ${obLeft(cur.end)}` : ""}</small><div class="dtk">${Object.entries(TRK)
      .map(([k, v]) => {
        const l = dtLv(d.i, k),
          nx = l < 3 ? TRC[l] : null;
        return `<button class="dtb ${l ? "on" : ""}" data-dtr="${d.i}:${k}" ${!nx || DT.cur ? "disabled" : ""} title="${esc(v[3])}"><b>${v[0]} ${v[1]}</b><small>${"★".repeat(l)}${"☆".repeat(3 - l)}</small><small>${nx ? `${eur(nx[0])} · ${nx[1]} h` : "Máximo"}</small></button>`;
      })
      .join("")}</div></div>`;
  }
  /* --- gatos espiões --- */
  function catOn() {
    const i = CTS.on;
    return i != null && D[i] && cnt[i] && D[i].kind === "cat" ? D[i] : null;
  }
  function catPanel() {
    const l = D.filter((c) => c.kind === "cat" && cnt[c.i]),
      all = D.filter((c) => c.kind === "cat"),
      c = catOn();
    let h = `<h3 class="hq">🐈 Gato de serviço <span class="cnt">${l.length}/${all.length}</span></h3><p class="hbase">O gato de serviço espia para a Dupla: faz o reconhecimento dos golpes de graça, ouve pistas sobre toupeiras, descobre até onde o rival licita no leilão e baralha o inspetor.</p>`;
    if (!l.length) return h + `<p class="rvcalm">Ainda não tens gatos. Saem nos pacotes.</p>`;
    h += `<div class="dogl">${l
      .map((x) => {
        const e = est(x);
        return `<div class="dogr ${c && c.i === x.i ? "duty" : ""}"><button class="dogp" data-cv="${x.i}">${pic(x)}</button><div class="dogt"><b>${esc(x.nm)} <small>${esc(x.r)}</small></b><small>${esc(x.role)}</small><small>${e.map((v, k) => `${STL.cat[k]} ${v}`).join(" · ")}</small>${c && c.i === x.i ? `<button class="bb" data-catoff>😴 Tirar de serviço</button>` : `<button class="bb buy" data-caton="${x.i}">🕵️ Pôr de serviço</button>`}</div></div>`;
      })
      .join("")}</div>`;
    return h;
  }
  /* --- inspetor Brás Cardoso --- */
  function insAdd(v) {
    INS.lv = Math.max(0, Math.min(100, INS.lv + v * (catOn() ? 0.7 : 1)));
  }
  function insTick() {
    const now = Date.now();
    if (!INS.t) INS.t = now;
    const d = (now - INS.t) / 864e5;
    INS.t = now;
    if (d > 0) INS.lv = Math.max(0, INS.lv - 4 * d);
  }
  function insLine() {
    const l = Math.round(INS.lv);
    return `<div class="insb ${l >= 100 ? "hot" : l >= 60 ? "warm" : ""}"><span>🕵️ Inspetor Brás «O Cão de Caça»</span><i><s style="width:${l}%"></s></i><small>${l >= 100 ? `Está à vossa espera: ${insB()}% nos golpes e, se falharem, vão de certeza a tribunal.` : l >= 60 ? `Anda perto: ${insB()}% nos golpes.` : "Ainda não vos encontrou."}${insKnow() ? " Conheces os métodos dele: metade do efeito." : ""}</small>${l > 0 ? `<button class="bb" data-insfk ${euros < 1500 || (INS.fk || 0) > Date.now() ? "disabled" : ""}>🗂️ Plantar pistas falsas · 1 500 € (−25)${(INS.fk || 0) > Date.now() ? ` · daqui a ${obLeft(INS.fk)}` : ""}</button>` : ""}</div>`;
  }
  /* --- tribunal --- */
  const JGL = {
    of: ["👨‍⚖️", "Defensor oficioso", 0, 0, "Grátis, mas mal leu o processo."],
    lp: ["👩‍💼", "Dra. Lurdes Pires", 2000, 12, "Advogada do bairro, conhece os juízes todos."],
    pa: ["🐆", "Dr. Albano «O Pantera»", 7500, 25, "O advogado mais caro do Porto. Nunca perdeu um caso em direto na televisão."],
  };
  const JGB = {
    no: ["🙅", "Sem suborno", 0, 0, 0],
    of: ["📁", "Oficial de justiça", 3000, 12, 0.15],
    jz: ["⚖️", "O juiz", 10000, 28, 0.3],
  };
  function jgJudge() {
    const j = D.find((c) => c.nm === "Mário Teixeira");
    return !!(j && cnt[j.i]);
  }
  function jgCalc() {
    const b = BEA > -1 && cnt[BEA],
      law = JG.law === "bea" ? 20 : JGL[JG.law][3],
      wit = (JG.wit || []).reduce((a, i) => {
        const l = est(D[i])[3];
        return a + (l < 4 ? -6 : Math.round(l * 1.5));
      }, 0),
      br = JGB[JG.br],
      brv = br[3] + (JG.br === "jz" && jgJudge() ? 10 : 0),
      base = 30 - wanted * 4 - (INS.lv >= 100 ? 10 : 0);
    return { b, law, wit, brv, risk: JG.br === "jz" && jgJudge() ? 0.1 : br[4], ch: Math.max(5, Math.min(90, base + law + wit + brv)), base };
  }
  function jgOpen() {
    if (!JG) return;
    const g = GO.find((x) => x.id === JG.g),
      k = jgCalc(),
      lawOpts = Object.entries(JGL).concat(k.b ? [["bea", ["👩‍⚖️", D[BEA].nm, 0, 20, "A tua advogada de confiança. Não cobra à Dupla."]]] : []),
      wits = D.filter((c) => !c.kind && cnt[c.i] && c.f !== "V" && c.f !== "L")
        .sort((a, z) => est(z)[3] - est(a)[3])
        .slice(0, 8);
    let h = `<div class="jgh"><em>⚖️</em><div><small>Tribunal de São João Novo</small><h2 class="hti">A Dupla Venera vai a julgamento</h2><small>Acusados do golpe «${esc(g ? g.n : "")}»${jgJudge() ? " · Conheces o juiz Mário Teixeira" : ""}</small></div></div>`;
    h += `<h3 class="hq">1. Advogado</h3><div class="jgo">${lawOpts
      .map(([kk, v]) => `<button class="obb ${JG.law === kk ? "sel" : ""}" data-jglaw="${kk}"><b>${v[0]} ${esc(v[1])}</b><small>${v[2] ? eur(v[2]) + " limpos · " : "Grátis · "}+${v[3]}%</small><small>${esc(v[4])}</small></button>`)
      .join("")}</div>`;
    h += `<h3 class="hq">2. Testemunhas <span class="cnt">${(JG.wit || []).length}/2</span></h3><p class="hbase">Quem tem boa Lábia convence o juiz. Quem tem menos de 4 atrapalha-se.</p><div class="jgw">${wits
      .map((c) => {
        const on = (JG.wit || []).includes(c.i),
          l = est(c)[3];
        return `<button class="mosb ${on ? "sel" : ""}" data-jgwit="${c.i}"><span class="cav">${pic(c)}</span><b>${esc(c.nm)}</b><small>Lábia ${l} · ${l < 4 ? "−6%" : "+" + Math.round(l * 1.5) + "%"}</small></button>`;
      })
      .join("") || `<p class="eqb">Não tens ninguém para testemunhar.</p>`}</div>`;
    h += `<h3 class="hq">3. Suborno</h3><div class="jgo">${Object.entries(JGB)
      .map(([kk, v]) => `<button class="obb ${JG.br === kk ? "sel" : ""}" data-jgbr="${kk}"><b>${v[0]} ${v[1]}</b><small>${v[2] ? eur(v[2]) + " sujos · +" + (v[3] + (kk === "jz" && jgJudge() ? 10 : 0)) + "%" : "Sem risco"}</small>${v[4] ? `<small>${Math.round((kk === "jz" && jgJudge() ? 0.1 : v[4]) * 100)}% de ser descoberto</small>` : ""}</button>`)
      .join("")}</div>`;
    h += `<div class="opsum"><h3>🔨 Hipóteses de absolvição: ${k.ch}%</h3><small>Começa em ${k.base}% (estrelas e inspetor) · advogado +${k.law}% · testemunhas ${k.wit >= 0 ? "+" : ""}${k.wit}% · suborno +${k.brv}%</small><small>Se não forem absolvidos, ainda há 20% de hipóteses de pena suspensa com multa. Senão, vão para Custoias 3 dias.</small><button class="hgo" data-jggo>🔨 Ouvir a sentença</button></div>`;
    $("jgBox").innerHTML = h;
    if (!$("dJg").open)
      try {
        $("dJg").showModal();
      } catch (e) {}
  }
  function jgGo() {
    if (!JG) return;
    const k = jgCalc(),
      law = JG.law === "bea" ? 0 : JGL[JG.law][2],
      br = JGB[JG.br];
    if (euros < law) return toast(`O advogado custa ${eur(law)} limpos.`);
    if (sujo < br[2]) return toast(`O suborno precisa de ${eur(br[2])} sujos.`);
    euros -= law;
    sujo -= br[2];
    let ch = k.ch,
      found = false;
    if (br[2] && Math.random() < k.risk) {
      found = true;
      ch = Math.max(2, ch - (JG.br === "jz" ? 35 : 25));
    }
    const r = Math.random() * 100;
    let res, msg;
    if (r < ch) {
      res = "abs";
      wanted = Math.max(0, wanted - 1);
      ST.abs = (ST.abs || 0) + 1;
      msg = "Absolvidos! A Dupla sai pela porta da frente do tribunal, de sorriso na cara. −1 estrela de procurado.";
    } else if (r < ch + 20) {
      res = "sus";
      const f = Math.min(euros, 3000);
      euros -= f;
      msg = `Pena suspensa. Pagam ${eur(f)} de multa e saem em liberdade, mas o juiz não gostou nada de vos ver.`;
    } else {
      res = "pr";
      PR = { on: 1, t: Date.now(), until: Date.now() + 3 * 864e5, next: Date.now(), tries: 0 };
      msg = "Condenados! A Dupla vai para a prisão de Custoias durante 3 dias. Enquanto lá estiverem, os negócios rendem metade, as caves param e não há golpes. A não ser que fujam…";
    }
    if (found) msg = `🚨 O suborno foi descoberto em pleno julgamento! ${msg}`;
    JG = null;
    obLog("⚖️", msg);
    save();
    hud();
    golpes();
    ach();
    sfx(res === "abs" ? "Lendária" : "alarm");
    $("jgBox").innerHTML = `<div class="cine pcine ${res === "pr" ? "raid" : ""}"><div class="lbx t"></div><svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="${res === "abs" ? "#1f4d2e" : res === "sus" ? "#4d3a1f" : "#3a0d1a"}"/><text x="180" y="105" text-anchor="middle" font-size="70">${res === "abs" ? "🕊️" : res === "sus" ? "💶" : "⛓️"}</text></svg><div class="lbx b"></div><div class="stamp">${res === "abs" ? "ABSOLVIDOS" : res === "sus" ? "PENA SUSPENSA" : "CONDENADOS"}</div></div><p class="hp">${esc(msg)}</p>${res === "pr" ? `<button class="hgo" data-prgo>⛓️ Ir para Custoias</button>` : `<button class="hgo" data-jgclose>Continuar</button>`}`;
  }
  /* --- prisão de Custoias --- */
  const PRG0 = () => ({ st: 0, lives: 2, route: "tunel", helper: null, run: false });
  let PRG = null;
  const PRR = {
    tunel: ["🥄", "Túnel com a colher", ["Escavar o último metro", "Passar por baixo do pátio", "Sair no esgoto da rua"], "Zeca Colher"],
    roupa: ["🧺", "Camião da lavandaria", ["Esconder no cesto da roupa", "Passar o portão no camião", "Saltar com o camião em andamento"], "Big Gil"],
    lencol: ["🪢", "Corda de lençóis", ["Serrar as grades da janela", "Descer pela corda", "Saltar o muro de fora"], "Tó Lençol"],
  };
  function prGuard() {
    const G = ["Guarda Ferraz", "Guarda Lurdes", "Chefe Santos"],
      n = G[Math.floor(Date.now() / (4 * 36e5)) % 3];
    return D.find((c) => c.nm === n);
  }
  function prZone() {
    const g = prGuard(),
      h = PRG && PRG.helper != null ? D[PRG.helper] : null;
    let z = 22;
    if (h) z += h.nm === PRR[PRG.route][3] ? 14 : h.nm === "Mestre Chaves" ? 10 : 6;
    if (setOn("cs")) z += 10;
    if (g) {
      z += g.nm === "Guarda Ferraz" ? -6 : g.nm === "Chefe Santos" ? -4 : 4;
      if (cnt[g.i]) z += 6;
    }
    return Math.max(10, Math.min(60, z));
  }
  function prUI() {
    if (!PR.on) return;
    if (!PRG) PRG = PRG0();
    const g = prGuard(),
      helpers = D.filter((c) => c.f === "cus" && cnt[c.i]),
      cd = (PR.next || 0) > Date.now();
    let h = `<div class="jgh"><em>⛓️</em><div><small>Estabelecimento Prisional de Custoias</small><h2 class="hti">Plano de fuga</h2><small>Pena até ${new Date(PR.until).toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" })} às ${new Date(PR.until).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}</small></div></div>`;
    if (PRG.run) {
      const R = PRR[PRG.route];
      h += `<div class="prg"><p class="hbase">${R[0]} ${esc(R[1])} · Passo ${PRG.st + 1} de 3 · ${"❤️".repeat(PRG.lives)}${"🖤".repeat(2 - PRG.lives)}</p><h3>${esc(R[2][PRG.st])}</h3><div class="prbar" id="prBar"><i class="prz" style="left:${PRG.zx}%;width:${PRG.z}%"></i><b class="prc" id="prC"></b></div><p class="hbase">Toca em «Agora!» quando o cursor estiver na zona verde. ${g ? `O ${esc(g.nm)} anda a fazer a ronda.` : ""}</p><button class="hgo prnow" data-prnow>Agora!</button></div>`;
      $("jgBox").innerHTML = h;
      prLoop();
      return;
    }
    h += `<p class="hbase">De serviço: ${g ? `<b>${esc(g.nm)}</b> (${g.nm === "Guarda Ferraz" ? "nunca dorme: mais difícil" : g.nm === "Chefe Santos" ? "tem as chaves todas: difícil" : "distrai-se com as novelas: mais fácil"})${cnt[g.i] ? " · deve-te um favor e faz vista grossa" : ""}` : "ninguém"}.</p>`;
    h += `<h3 class="hq">1. Por onde fogem?</h3><div class="jgo">${Object.entries(PRR)
      .map(([k, r]) => `<button class="obb ${PRG.route === k ? "sel" : ""}" data-prroute="${k}"><b>${r[0]} ${esc(r[1])}</b><small>Ideal com ${esc(r[3])}</small></button>`)
      .join("")}</div>`;
    h += `<h3 class="hq">2. Quem ajuda?</h3><div class="jgw">${helpers
      .map((c) => `<button class="mosb ${PRG.helper === c.i ? "sel" : ""}" data-prhelp="${c.i}"><span class="cav">${pic(c)}</span><b>${esc(c.nm)}</b><small>${esc(c.nk)}</small></button>`)
      .join("") || `<p class="eqb">Não tens colegas de cela. As cartas da ⛓️ Malta de Custoias saem nos pacotes.</p>`}</div>`;
    h += `<div class="opsum"><h3>🟩 Zona segura: ${prZone()}%</h3><small>Três passos. Tens duas vidas: se falhares duas vezes, apanham-vos e a pena aumenta um dia.</small><button class="hgo" data-prstart ${cd ? "disabled" : ""}>${cd ? `⏳ Próxima tentativa daqui a ${obLeft(PR.next)}` : "🏃 Tentar fugir"}</button><button class="bb" data-jgclose>Esperar na cela</button></div>`;
    $("jgBox").innerHTML = h;
  }
  function prOpen() {
    if (!PR.on) return;
    prUI();
    if (!$("dJg").open)
      try {
        $("dJg").showModal();
      } catch (e) {}
  }
  function prNewStage() {
    PRG.z = prZone() - PRG.st * 3;
    PRG.zx = Math.round(5 + Math.random() * (90 - PRG.z));
    PRG.t0 = performance.now();
    PRG.sp = 0.8 + PRG.st * 0.3;
  }
  function prPos() {
    const f = (((performance.now() - PRG.t0) / 1000) * PRG.sp) % 2;
    return (f < 1 ? f : 2 - f) * 100;
  }
  function prLoop() {
    const c = $("prC");
    if (!c || !PRG || !PRG.run) return;
    c.style.left = prPos() + "%";
    requestAnimationFrame(prLoop);
  }
  function prNow() {
    if (!PRG || !PRG.run) return;
    const p = prPos(),
      ok = p >= PRG.zx && p <= PRG.zx + PRG.z;
    if (ok) {
      sfx("click");
      PRG.st++;
      if (PRG.st >= 3) {
        PRG.run = false;
        PR = { on: 0 };
        wanted = wUp(wanted + 1);
        maxW = Math.max(maxW, wanted);
        ST.esc = (ST.esc || 0) + 1;
        obLog("⛓️", "A Dupla fugiu de Custoias! Toda a polícia do Porto anda à procura deles.");
        save();
        hud();
        golpes();
        ach();
        sfx("Lendária");
        $("jgBox").innerHTML = `<div class="cine pcine"><div class="lbx t"></div><svg class="scn" viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="#10142c"/><text x="180" y="108" text-anchor="middle" font-size="70">🏃‍♀️🏃‍♂️</text></svg><div class="lbx b"></div><div class="stamp">FUGIRAM!</div></div><p class="hp">A Dupla Venera fugiu de Custoias! Estão livres, mas com mais uma estrela de procurado.</p><button class="hgo" data-jgclose>Continuar</button>`;
        return;
      }
      prNewStage();
      prUI();
    } else {
      PRG.lives--;
      sfx("fail");
      if (PRG.lives <= 0) {
        PRG.run = false;
        PR.until += 864e5;
        PR.next = Date.now() + 4 * 36e5;
        PR.tries = (PR.tries || 0) + 1;
        save();
        toast("🚨 Apanhados a meio da fuga! Mais um dia de pena. Podes tentar outra vez daqui a 4 horas.");
        prUI();
        return;
      }
      toast("😬 Por pouco! O guarda olhou para trás. Tenta outra vez.");
      prNewStage();
      prUI();
    }
  }
  function prTick() {
    if (PR.on && Date.now() >= PR.until) {
      PR = { on: 0 };
      wanted = 0;
      obLog("⛓️", "A Dupla cumpriu a pena e saiu de Custoias com a ficha limpa.");
      toast("🔓 A Dupla cumpriu a pena e saiu de Custoias. Ficha limpa: 0 estrelas.", "ok");
      return true;
    }
    return false;
  }
  function prBanner() {
    if (!PR.on) return "";
    return `<div class="hxb"><em>⛓️</em><div><strong>A Dupla está presa em Custoias</strong><small>Sai a ${new Date(PR.until).toLocaleDateString("pt-PT", { weekday: "long", day: "numeric" })} às ${new Date(PR.until).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}. Os negócios rendem metade e as caves estão paradas.</small><button class="bb" data-propen>🏃 Plano de fuga</button></div></div>`;
  }
  /* --- leilão de domingo --- */
  function auWin() {
    const d = new Date();
    return d.getDay() === 0 && d.getHours() >= 19;
  }
  function auNext() {
    const d = new Date(),
      n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + ((7 - d.getDay()) % 7), 19, 0, 0);
    if (n <= d) n.setDate(n.getDate() + 7);
    return n;
  }
  function auEnsure() {
    if (!auWin() || AU.wk === wkKey()) return false;
    const ok = (c) => !["sec", "trof", "brand", "event", "opc"].includes(c.kind) && c.r !== "Mítica" && c.r !== "Secreta" && !(c.lk && c.lk.law) && c.f !== "L" && !c.hx && !c.ed;
    let pool = D.filter((c) => ok(c) && !cnt[c.i] && c.r === "Lendária");
    if (!pool.length) pool = D.filter((c) => ok(c) && !cnt[c.i] && c.r === "Épica");
    if (!pool.length) pool = D.filter((c) => ok(c) && c.r === "Lendária");
    const lot = pool[Math.floor(Math.random() * pool.length)],
      wk = wkKey(),
      rv = parseInt(wk.replace(/\D/g, "").slice(-2), 10) % 2 ? "lx" : "corvos",
      base = { Lendária: 8000, Épica: 3500, Rara: 1500 }[lot.r] || 3000;
    AU = { wk, lot: lot.i, rv, st: Math.round((base * 0.6) / 500) * 500, bid: Math.round((base * 0.6) / 500) * 500, by: "", max: Math.round((base * (0.9 + Math.random() * 0.9) * (rv === "lx" ? 1.15 : 1)) / 100) * 100, done: 0, res: "", log: [] };
    toast(`🔨 O leilão do mercado negro abriu! Hoje há ${lot.nm} (${lot.r}). Vai à 🛒 Loja → Mercado negro.`, "ok");
    return true;
  }
  function auRv() {
    return AU.rv === "lx" ? ["🚋", "Duarte «O Alfacinha»"] : ["🐦‍⬛", "Vítor Corvo"];
  }
  function auBid(step) {
    if (!auWin() || AU.wk !== wkKey() || AU.done) return;
    const nb = AU.by ? AU.bid + step : AU.st;
    if (sujo < nb) return toast(`Precisas de ${eur(nb)} sujos para licitar.`);
    const [re, rn] = auRv();
    AU.bid = nb;
    AU.by = "me";
    AU.log.unshift(`🙋 Tu: ${eur(nb)}`);
    if (AU.max > nb) {
      const rb = Math.min(AU.max, nb + [500, 1000, 1500][Math.floor(Math.random() * 3)]);
      AU.bid = rb;
      AU.by = "rv";
      AU.log.unshift(`${re} ${rn}: ${eur(rb)}`);
      sfx("click");
    } else {
      AU.done = 1;
      AU.res = "win";
      sujo -= nb;
      cnt[AU.lot] = (cnt[AU.lot] || 0) + 1;
      ST.auw = (ST.auw || 0) + 1;
      AU.log.unshift(`🔨 ${rn} desistiu. Vendido à Dupla por ${eur(nb)}!`);
      obLog("🔨", `Ganhaste ${D[AU.lot].nm} no leilão por ${eur(nb)} sujos.`);
      album();
      ach();
      sfx("Lendária");
      toast(`🔨 Vendido! ${D[AU.lot].nm} é teu por ${eur(nb)} sujos.`, "ok");
    }
    AU.log = AU.log.slice(0, 8);
    save();
    hud();
    auUI();
  }
  function auQuit() {
    if (AU.done) return;
    const [re, rn] = auRv();
    AU.done = 1;
    AU.res = "lose";
    AU.log.unshift(`${re} ${rn} levou a carta por ${eur(AU.bid)}.`);
    obLog("🔨", `${rn} ganhou o leilão de domingo.`);
    save();
    auUI();
  }
  function auSpy() {
    const c = catOn();
    if (setOn("ct")) return `🐈 Os gatos do bairro ouviram tudo: o rival não passa dos ${eur(AU.max)}.`;
    if (c && est(c)[0] >= 8) return `🐈 ${c.nm} espiou: o rival não deve passar dos ${eur(Math.round((AU.max * 1.1) / 500) * 500)}.`;
    if (c) return `🐈 ${c.nm} espiou: o rival traz entre ${eur(Math.round((AU.max * 0.75) / 500) * 500)} e ${eur(Math.round((AU.max * 1.25) / 500) * 500)}.`;
    return "";
  }
  function auUI() {
    const el = $("auBox");
    if (!el) return;
    if (AU.wk && AU.wk !== wkKey() && !AU.done) {
      AU.done = 1;
      AU.res = "lose";
    }
    if (auWin() && AU.wk === wkKey()) {
      const c = D[AU.lot],
        [re, rn] = auRv();
      el.innerHTML = `<div class="auc"><div class="auh"><em>🔨</em><div><b>Leilão de domingo à noite</b><small>Paga-se em dinheiro sujo · ${re} Contra ${esc(rn)} · fecha à meia-noite</small></div></div><div class="aug"><div class="aucard">${front(c)}</div><div class="aus"><small>Lance atual</small><b>${AU.by ? eur(AU.bid) : "—"}</b><small>${AU.by === "rv" ? `${re} ${esc(rn)} está a ganhar` : AU.by === "me" ? "Estás a ganhar" : `Base: ${eur(AU.st)}`}</small>${auSpy() ? `<p class="auspy">${esc(auSpy())}</p>` : ""}${
        AU.done
          ? `<p class="hp">${AU.res === "win" ? "🏆 A carta é tua!" : `😤 ${esc(rn)} levou a carta.`}</p>`
          : `<div class="aub">${AU.by ? [500, 1000, 2500].map((s) => `<button class="bb buy" data-aubid="${s}">+${eur(s)}</button>`).join("") : `<button class="bb buy" data-aubid="0">🙋 Abrir com ${eur(AU.st)}</button>`}<button class="bb" data-auquit>🏳️ Desistir</button></div>`
      }</div></div>${AU.log.length ? `<ul class="obl">${AU.log.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
    } else {
      const n = auNext(),
        last = AU.wk ? (AU.res === "win" ? `Último leilão: ganhaste ${D[AU.lot].nm}.` : AU.res === "lose" ? `Último leilão: ${auRv()[1]} levou ${D[AU.lot].nm}.` : "") : "";
      el.innerHTML = `<div class="auc off"><div class="auh"><em>🔨</em><div><b>Leilão de domingo à noite</b><small>Todos os domingos das 19h à meia-noite há uma carta rara a leilão, contra os Corvos ou os Alfacinhas. Paga-se em sujo. Abre daqui a ${obLeft(n.getTime())}.${last ? " " + esc(last) : ""}</small></div></div></div>`;
    }
  }
  /* --- desafio semanal do Alfacinha --- */
  const LXT = {
    rt: ["🚐", "Faz 3 entregas de carrinha sem seres apanhado", () => OB.s.rt || 0, 3],
    rot: ["⚡", "Ganha 8 pacotes na Rotina", () => PB.tot || 0, 8],
    pk: ["🎴", "Abre 12 pacotes", () => packs || 0, 12],
    heist: ["🎯", "Faz o golpe da semana com sucesso", () => ST.win || 0, 1],
    gym: ["🏋️", "Treina 4 vezes no ginásio", () => ST.gym || 0, 4],
    au: ["🔨", "Ganha o leilão de domingo", () => ST.auw || 0, 1],
  };
  function lxTick() {
    const wk = wkKey();
    if (LX.wk === wk) {
      if (!LX.done && LXT[LX.k] && LXT[LX.k][2]() - LX.b >= LXT[LX.k][3]) {
        LX.done = 1;
        LX.res = "win";
        PB.g++;
        euros += 2000;
        ST.lxw = (ST.lxw || 0) + 1;
        obLog("🚋", "Ganhaste o desafio do Alfacinha: +1 Pacote Dourado e 2 000 €.");
        toast("🚋 Ganhaste o desafio do Alfacinha! +1 Pacote Dourado e 2 000 €. Ele voltou para Lisboa de cabeça baixa.", "ok");
        return true;
      }
      return false;
    }
    if (LX.wk && !LX.done) {
      const f = Math.min(euros, 1000);
      euros -= f;
      obLog("🚋", `Perdeste o desafio do Alfacinha e pagaste ${eur(f)} da aposta.`);
      toast(`🚋 O Alfacinha ganhou a aposta da semana passada. Pagaste ${eur(f)}.`);
    }
    const ks = Object.keys(LXT),
      k = ks[Math.floor(Math.random() * ks.length)];
    LX = { wk, k, b: LXT[k][2](), done: 0, res: "" };
    return true;
  }
  function lxCard() {
    if (!LX.wk || !LXT[LX.k]) return "";
    const t = LXT[LX.k],
      p = Math.min(t[3], Math.max(0, t[2]() - LX.b));
    return `<button class="tdc ${LX.done ? "ok" : "todo"}" data-td="lx"><em>🚋</em><strong>Desafio do Alfacinha</strong><small>${LX.done ? "Ganhaste esta semana" : `${t[0]} ${esc(t[1])} · ${p}/${t[3]}`}</small></button>`;
  }
  /* --- coleções com bónus --- */
  function setsHTML() {
    return `<h3 class="hq">🧩 Coleções com bónus</h3><div class="sets">${SETS.map(([k, e, n, f, d]) => {
      const l = D.filter(f),
        h = l.filter((c) => cnt[c.i]).length,
        ok = l.length && h === l.length;
      return `<div class="set ${ok ? "on" : ""}"><b>${e} ${esc(n)}</b><small>${h}/${l.length} · ${esc(d)}</small><i><s style="width:${l.length ? Math.round((h / l.length) * 100) : 0}%"></s></i></div>`;
    }).join("")}</div>`;
  }
  /* --- eventos --- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const dr = t.closest("[data-dtr]");
    if (dr) {
      const [i, k] = dr.dataset.dtr.split(":");
      dtStart(+i, k);
      return;
    }
    const co = t.closest("[data-caton]");
    if (co) {
      CTS.on = +co.dataset.caton;
      save();
      if (MSUB === "base") baseUI();
      toast(`🐈 ${D[CTS.on].nm} está de serviço. Ouvidos atentos.`, "ok");
      return;
    }
    if (t.closest("[data-catoff]")) {
      CTS.on = null;
      save();
      if (MSUB === "base") baseUI();
      return;
    }
    if (t.closest("[data-insfk]")) {
      if (euros < 1500 || (INS.fk || 0) > Date.now()) return;
      euros -= 1500;
      INS.lv = Math.max(0, INS.lv - 25);
      INS.fk = Date.now() + 864e5;
      save();
      hud();
      golpes();
      toast("🗂️ Pistas falsas plantadas. O Inspetor Brás foi atrás de um fantasma para Gaia.", "ok");
      return;
    }
    const jl = t.closest("[data-jglaw]");
    if (jl && JG) {
      JG.law = jl.dataset.jglaw;
      jgOpen();
      return;
    }
    const jw = t.closest("[data-jgwit]");
    if (jw && JG) {
      const i = +jw.dataset.jgwit;
      JG.wit = JG.wit || [];
      if (JG.wit.includes(i)) JG.wit = JG.wit.filter((x) => x !== i);
      else if (JG.wit.length < 2) JG.wit.push(i);
      jgOpen();
      return;
    }
    const jb = t.closest("[data-jgbr]");
    if (jb && JG) {
      JG.br = jb.dataset.jgbr;
      jgOpen();
      return;
    }
    if (t.closest("[data-jggo]")) {
      jgGo();
      return;
    }
    if (t.closest("[data-jgclose]")) {
      PRG = null;
      $("dJg").close();
      return;
    }
    if (t.closest("[data-prgo]") || t.closest("[data-propen]")) {
      PRG = null;
      prOpen();
      return;
    }
    const prr = t.closest("[data-prroute]");
    if (prr && PRG) {
      PRG.route = prr.dataset.prroute;
      prUI();
      return;
    }
    const prh = t.closest("[data-prhelp]");
    if (prh && PRG) {
      const i = +prh.dataset.prhelp;
      PRG.helper = PRG.helper === i ? null : i;
      prUI();
      return;
    }
    if (t.closest("[data-prstart]")) {
      if (!PR.on || (PR.next || 0) > Date.now()) return;
      PRG.run = true;
      PRG.st = 0;
      PRG.lives = 2;
      prNewStage();
      prUI();
      return;
    }
    if (t.closest("[data-prnow]")) {
      prNow();
      return;
    }
    const ab = t.closest("[data-aubid]");
    if (ab) {
      auBid(+ab.dataset.aubid);
      return;
    }
    if (t.closest("[data-auquit]")) {
      auQuit();
      return;
    }
  });
  document.addEventListener("change", (e) => {
    const j = e.target.closest("#jtSel");
    if (j) {
      const v = +j.value;
      JT.f = v >= 0 ? v : null;
      save();
      golpes();
      planUI();
      if (JT.f != null) toast(`🍽️ Jantar de equipa: ${D[JT.f].nm}. Energia para o golpe: +${jtB()}%.`, "ok");
    }
  });
  $("dJg").addEventListener("close", () => {
    if (PRG) PRG.run = false;
  });
  function x12Tick() {
    let ch = false;
    insTick();
    if (dtTick()) ch = true;
    if (prTick()) ch = true;
    if (auEnsure()) ch = true;
    if (lxTick()) ch = true;
    if (ch) {
      save();
      hud();
      golpes();
      ach();
    }
    if (location.hash.slice(1) === "loja" && LSUB === "mn") auUI();
    if (location.hash.slice(1) === "mapa" && MSUB === "base" && DT.cur) baseUI();
  }
  if (!ST.v12) {
    const now = Date.now();
    OB.et = now + (4.5 + Math.random()) * 864e5;
    OB.mt = Math.max(OB.mt || 0, now + 6 * 864e5);
    OB.ct = Math.max(OB.ct || 0, now + 4 * 864e5);
    ST.v12 = 1;
    save();
  }
  setInterval(x12Tick, 30000);
  setTimeout(() => {
    x12Tick();
    if (JG) jgOpen();
  }, 3000);
  /* ================= Invicta 13: Natal, Velha Guarda e minijogos ================= */
  function xmasArt(c, u) {
    const k = c.lk.xm,
      snow = Array.from(
        { length: 28 },
        (_, j) =>
          `<circle cx="${(rnd(j * 7 + c.i) * 200).toFixed(0)}" cy="${(rnd(j * 11 + c.i * 3) * 240).toFixed(0)}" r="${(0.8 + rnd(j * 5 + c.i) * 1.8).toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd(j + c.i * 2) * 0.5).toFixed(2)}"/>`,
      ).join("");
    let s = `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}x" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a3a"/><stop offset=".62" stop-color="#2a1030"/><stop offset="1" stop-color="#5a0f22"/></linearGradient><radialGradient id="${u}g" cx=".5" cy=".58" r=".55"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient><linearGradient id="${u}au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7514"/><stop offset=".5" stop-color="#ffe38a"/><stop offset="1" stop-color="#b98a1c"/></linearGradient><linearGradient id="${u}tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bb673"/><stop offset="1" stop-color="#0f5a2e"/></linearGradient></defs><rect width="200" height="240" fill="url(#${u}x)"/><circle cx="100" cy="140" r="120" fill="url(#${u}g)"/><g>${snow}</g>`;
    const plate = (y) =>
      `<ellipse cx="100" cy="${y + 7}" rx="88" ry="30" fill="#000" opacity=".3"/><ellipse cx="100" cy="${y}" rx="88" ry="30" fill="#f6f2ea"/><ellipse cx="100" cy="${y - 2}" rx="70" ry="21" fill="#e9e2d6"/><ellipse cx="100" cy="${y}" rx="84" ry="28" fill="none" stroke="#1f4e9c" stroke-width="2.5" opacity=".65"/>`;
    const dots = (n, x0, y0, w, h, col, r, seed) =>
      `<g fill="${col}">${Array.from({ length: n }, (_, j) => `<circle cx="${(x0 + rnd(seed + j * 3) * w).toFixed(1)}" cy="${(y0 + rnd(seed + j * 7 + 1) * h).toFixed(1)}" r="${r}"/>`).join("")}</g>`;
    const lights = (pts) =>
      pts.map(([x, y], j) => `<circle class="xtw" cx="${x}" cy="${y}" r="3.4" fill="${["#ff3b3b", "#ffd166", "#4cc9f0", "#f72585", "#7dffb5"][j % 5]}" style="animation-delay:${((j * 0.37) % 2).toFixed(2)}s"/>`).join("");
    const A = {
      bac: () =>
        plate(176) +
        `<g><path d="M38 172q8-24 32-16q-2 20-32 16Z" fill="#2f7d3a"/><path d="M46 184q14-18 32-8q-10 16-32 8Z" fill="#3f9a4a"/><path d="M44 172q12-6 22-12M54 182q10-4 18-8" stroke="#a6d98a" stroke-width="1.5" fill="none" opacity=".7"/></g><g fill="#f2d27a" stroke="#c9a24a" stroke-width="1.5"><ellipse cx="146" cy="166" rx="16" ry="11"/><ellipse cx="160" cy="180" rx="13" ry="9"/><ellipse cx="132" cy="184" rx="12" ry="8"/></g><ellipse cx="66" cy="192" rx="13" ry="8.5" fill="#fff"/><circle cx="66" cy="192" r="5.2" fill="#f2b632"/><path d="M72 150q28-20 62-6q8 12 2 24q-32 14-62 4q-10-10-2-22Z" fill="#f4ede0" stroke="#d8c8ae" stroke-width="2"/><path d="M78 152q26-13 54-4" stroke="#e0b86a" stroke-width="5" fill="none" opacity=".75"/><g stroke="#d8c8ae" stroke-width="1.5" fill="none">${[88, 100, 112, 124].map((x) => `<path d="M${x} 150q4 8 0 18"/>`).join("")}</g><path d="M66 162q32 12 70-2" stroke="#e8c23a" stroke-width="3" fill="none" opacity=".6"/><g fill="#f6e7c8" stroke="#c9a24a" stroke-width=".8"><ellipse cx="104" cy="142" rx="3" ry="2"/><ellipse cx="92" cy="146" rx="2.6" ry="1.8"/></g>`,
      rab: () =>
        plate(184) +
        [
          [0, 0, -8],
          [12, -16, 6],
          [-10, -30, -4],
        ]
          .map(
            ([dx, dy, r]) =>
              `<g transform="translate(${100 + dx} ${168 + dy}) rotate(${r})"><rect x="-46" y="-15" width="92" height="34" rx="12" fill="#a4561a"/><rect x="-42" y="-20" width="84" height="31" rx="11" fill="#e3a14a"/><path d="M-34-8q34-9 68 0" stroke="#f6d08a" stroke-width="4" fill="none" opacity=".7"/></g>`,
          )
          .join("") +
        dots(40, 50, 128, 100, 50, "#fff", 1.3, 11) +
        dots(26, 54, 132, 92, 44, "#7a3b12", 1.1, 29) +
        `<path d="M150 196q10-6 20 0" stroke="#d98c2a" stroke-width="4" fill="none" opacity=".7"/>`,
      bolo: () =>
        plate(186) +
        `<ellipse cx="100" cy="170" rx="72" ry="30" fill="#9c5a1c"/><ellipse cx="100" cy="163" rx="72" ry="30" fill="#d9944a"/><ellipse cx="100" cy="162" rx="27" ry="10" fill="#8a4a14"/><ellipse cx="100" cy="164" rx="24" ry="8" fill="#e9e2d6"/>` +
        Array.from({ length: 14 }, (_, j) => {
          const a = (j / 14) * Math.PI * 2,
            x = 100 + 49 * Math.cos(a),
            y = 163 + 20 * Math.sin(a);
          return `<rect x="${(x - 5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="10" height="7" rx="2.5" fill="${["#d62828", "#2bb673", "#f77f00", "#ffd166"][j % 4]}" transform="rotate(${((j * 37) % 60) - 30} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }).join("") +
        dots(34, 34, 140, 132, 46, "#fff", 1.2, 53) +
        `<ellipse cx="156" cy="204" rx="8" ry="5" fill="#8a5a2a"/><path d="M151 203q5-3 10 0" stroke="#b5814a" stroke-width="1.2" fill="none"/>`,
      emb: () =>
        `<ellipse cx="100" cy="208" rx="72" ry="12" fill="#000" opacity=".35"/><rect x="40" y="104" width="120" height="100" rx="6" fill="#b50f2a"/><rect x="34" y="88" width="132" height="26" rx="6" fill="#e0243f"/><rect x="92" y="88" width="16" height="116" fill="url(#${u}au)"/><rect x="40" y="132" width="120" height="13" fill="url(#${u}au)" opacity=".9"/><path d="M100 88q-30-34-44-14q-6 14 44 14Z" fill="url(#${u}au)"/><path d="M100 88q30-34 44-14q6 14-44 14Z" fill="url(#${u}au)"/><path d="M150 88V52" stroke="#aeb4bd" stroke-width="3"/><circle class="xblink" cx="150" cy="50" r="5.5" fill="#ff3b3b"/><g transform="rotate(-8 76 172)"><rect x="48" y="160" width="58" height="24" rx="4" fill="#f6f2ea"/><text x="77" y="176" text-anchor="middle" font-size="9" font-weight="800" font-family="Inter,sans-serif" fill="#b50f2a">NÃO ABRIR</text></g>`,
      cam: () =>
        `<path d="M58 54l42 12 42-12 36 42-18 22-16-12v100H56V106l-16 12-18-22Z" fill="#b5122b"/><path d="M80 58q20 16 40 0" stroke="#1f8a4c" stroke-width="8" fill="none"/><rect x="56" y="104" width="88" height="18" fill="#f4f4f2"/><path d="M56 122l11-14 11 14 11-14 11 14 11-14 11 14 11-14 11 14" fill="#1f8a4c"/><rect x="56" y="190" width="88" height="14" fill="#f4f4f2"/><path d="M56 190l11 12 11-12 11 12 11-12 11 12 11-12 11 12 11-12" fill="#1f8a4c"/><g fill="#f4f4f2">${[
          [78, 150],
          [122, 150],
          [100, 170],
        ]
          .map(([x, y]) => `<path d="M${x} ${y - 10}v20M${x - 9} ${y - 5}l18 10M${x - 9} ${y + 5}l18-10" stroke="#f4f4f2" stroke-width="2.6" stroke-linecap="round"/>`)
          .join("")}</g><path d="M40 118l-16 70h16l14-60Z" fill="#9c0f24"/><path d="M160 118l16 70h-16l-14-60Z" fill="#9c0f24"/>`,
      arv: () =>
        `<g fill="#16213f"><rect x="0" y="146" width="44" height="94"/><rect x="156" y="138" width="44" height="102"/><rect x="58" y="104" width="84" height="136"/><rect x="88" y="52" width="24" height="56"/><path d="M84 54l16-18 16 18Z"/></g><g fill="#ffd38a" opacity=".35">${[66, 80, 120, 134].map((x) => `<rect x="${x}" y="118" width="6" height="9"/><rect x="${x}" y="140" width="6" height="9"/>`).join("")}</g><rect x="92" y="196" width="16" height="22" fill="#5a3415"/><path d="M100 50L64 104h18L52 146h22L40 198h120l-34-52h22l-30-42h18Z" fill="url(#${u}tr)"/><path d="M70 100q30 16 60 0M60 142q40 18 80 0M48 192q52 20 104 0" stroke="url(#${u}au)" stroke-width="2.6" fill="none"/>${lights([
          [84, 96],
          [100, 104],
          [116, 96],
          [72, 136],
          [92, 148],
          [110, 148],
          [128, 136],
          [58, 184],
          [80, 196],
          [100, 200],
          [120, 196],
          [142, 184],
          [100, 78],
          [88, 122],
          [114, 122],
          [70, 166],
          [132, 166],
        ])}<path d="M100 30l4.2 9 9.8 1.2-7.2 6.8 1.9 9.6L100 52l-8.7 4.6 1.9-9.6-7.2-6.8 9.8-1.2Z" fill="url(#${u}au)"/><rect y="216" width="200" height="24" fill="#e9eef7" opacity=".85"/>`,
      pres: () =>
        `<g stroke="#ffe38a" stroke-width="1.4" opacity=".55">${[0, 45, 90, 135].map((a) => `<path d="M100 22v36" transform="rotate(${a} 100 40)"/>`).join("")}</g><path d="M100 26l4 9 9.6 1.2-7 6.6 1.8 9.4L100 48l-8.4 4.2 1.8-9.4-7-6.6 9.6-1.2Z" fill="url(#${u}au)"/><path d="M34 122L100 78L166 122Z" fill="#6b3a1f"/><path d="M34 122L100 78L166 122" stroke="#3a2010" stroke-width="3" fill="none"/><rect x="46" y="120" width="108" height="74" fill="#2a1a10"/><rect x="46" y="120" width="7" height="74" fill="#7a4a24"/><rect x="147" y="120" width="7" height="74" fill="#7a4a24"/><g fill="#e9c98a" opacity=".5">${dots(18, 50, 186, 100, 8, "#e9c98a", 1.6, 91)}</g><path d="M66 194q0-40 13-42q13 2 13 42Z" fill="#2f6fde"/><circle cx="79" cy="146" r="8" fill="#f0c8a8"/><path d="M71 146q8-12 16 0" fill="#2f6fde"/><path d="M118 194q0-46 14-48q14 2 14 48Z" fill="#7a4a24"/><circle cx="132" cy="140" r="8" fill="#e0b48f"/><path d="M124 136q8-6 16 0" stroke="#5a3b22" stroke-width="3" fill="none"/><path d="M90 194h28l-4-12h-20Z" fill="#c98a2b"/><ellipse cx="104" cy="182" rx="8" ry="4.5" fill="#f6f2ea"/><circle cx="104" cy="179" r="3" fill="#f0c8a8"/><rect y="194" width="200" height="46" fill="#14213d"/><path d="M0 214q50-8 100 0t100 0M0 228q50-8 100 0t100 0" stroke="#2f8fb0" stroke-width="2.4" fill="none" opacity=".55"/>`,
      van: () =>
        `<g fill="#16213f"><rect x="0" y="120" width="34" height="80"/><rect x="164" y="104" width="36" height="96"/></g><ellipse cx="100" cy="200" rx="88" ry="10" fill="#000" opacity=".35"/><g transform="translate(0 6)"><rect x="40" y="62" width="34" height="26" rx="3" fill="#2bb673"/><rect x="54" y="62" width="6" height="26" fill="#ffd166"/><rect x="78" y="54" width="40" height="34" rx="3" fill="#c8102e"/><rect x="94" y="54" width="8" height="34" fill="#ffd166"/><rect x="122" y="68" width="26" height="20" rx="3" fill="#4cc9f0"/><rect x="133" y="68" width="5" height="20" fill="#f4f4f2"/><path d="M98 54q-10-12-16-4q2 6 16 4ZM98 54q10-12 16-4q-2 6-16 4Z" fill="#ffd166"/></g><path d="M20 186V104q0-10 10-10h104l28 34h16q8 0 8 10v48Z" fill="#f4f6f9"/><path d="M136 100l24 28h-24Z" fill="#bfe3ff"/><rect x="20" y="140" width="166" height="11" fill="#c8102e"/><rect x="70" y="94" width="13" height="92" fill="#c8102e"/><path d="M76 140q-18-20-28-8q2 12 28 8ZM76 140q18-20 28-8q-2 12-28 8Z" fill="#e0243f"/><text x="118" y="176" text-anchor="middle" font-size="12" font-weight="800" font-family="Righteous,Inter,sans-serif" fill="#c8102e" letter-spacing="1">PRENDAS</text><rect x="174" y="154" width="10" height="6" rx="2" fill="#ffd166"/>${wheel(52, 188, 15)}${wheel(150, 188, 15)}`,
    };
    s += (A[k] || A.emb)();
    return s + `</svg>`;
  }
  /* --- motor dos minijogos novos --- */
  function cdist(a, b) {
    const d = Math.abs(a - b) % 40;
    return Math.min(d, 40 - d);
  }
  function wRule(w) {
    const nOf = (c) => w.filter((x) => x === c).length,
      first = (c) => w.indexOf(c),
      last = (c) => w.lastIndexOf(c),
      nm = (c) => WCOL[c][0],
      R = [];
    for (let c = 0; c < WCOL.length; c++) {
      const n = nOf(c);
      if (n === 1) R.push({ t: `Corta o único fio ${nm(c)}.`, a: first(c), h: 0 });
      if (n === 1 && first(c) < w.length - 1) R.push({ t: `Corta o fio que está logo abaixo do fio ${nm(c)}.`, a: first(c) + 1, h: 1 });
      if (n >= 2) R.push({ t: `Há mais do que um fio ${nm(c)}. Corta o último.`, a: last(c), h: 1 });
      if (n >= 2) R.push({ t: `Corta o segundo fio ${nm(c)} a contar de cima.`, a: w.indexOf(c, first(c) + 1), h: 1 });
      if (n === 0 && w.length >= 3) R.push({ t: `Se não houver nenhum fio ${nm(c)}, corta o terceiro fio. Se houver, corta o primeiro.`, a: 2, h: 2 });
    }
    const r = nOf(0),
      b = nOf(1);
    if (r >= 1 && b >= 1) R.push({ t: "Se houver mais fios vermelhos do que azuis, corta o primeiro vermelho. Se não, corta o último azul.", a: r > b ? first(0) : last(1), h: 2 });
    return R;
  }
  function mgWires(el, o, done) {
    const n = o.n || 4;
    let w = [],
      R = [];
    for (let tries = 0; tries < 50 && !R.length; tries++) {
      w = Array.from({ length: n }, () => Math.floor(Math.random() * WCOL.length));
      R = wRule(w).filter((x) => x.h >= (o.hard ? 1 : 0));
    }
    if (!R.length) R = wRule(w);
    const rule = R[Math.floor(Math.random() * R.length)],
      wrong = w.map((_, k) => k).filter((k) => k !== rule.a),
      safe = o.safe ? wrong[Math.floor(Math.random() * wrong.length)] : -1,
      T = o.time * 1000,
      me = (MG = { k: "w", t0: performance.now(), end: false });
    const wave = () => {
      const a = Math.random() * 16 - 8,
        b = Math.random() * 16 - 8;
      return [`M8 20C44 ${(20 + a).toFixed(1)} 96 ${(20 - a).toFixed(1)} 150 20`, `M150 20C204 ${(20 + b).toFixed(1)} 256 ${(20 - b).toFixed(1)} 292 20`];
    };
    el.innerHTML = `<div class="mgw"><div class="mgnote"><b>📝 Nota do técnico</b><p>${esc(rule.t)}</p></div><div class="mgtime" aria-hidden="true"><i id="mgT"></i></div><div class="wbox">${w
      .map((c, k) => {
        const [p1, p2] = wave();
        return `<button class="wire${k === safe ? " safe" : ""}" data-wire="${k}" style="--wc:${WCOL[c][1]}" aria-label="Fio ${k + 1}, ${WCOL[c][0]}${k === safe ? ". O Nuno diz que não é este" : ""}"><span class="wn">${k + 1}</span><svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><g class="wl"><path d="${p1}" class="wo"/><path d="${p1}" class="wc"/></g><g class="wr"><path d="${p2}" class="wo"/><path d="${p2}" class="wc"/></g></svg>${k === safe ? `<span class="wsafe">🔧 este não</span>` : ""}</button>`;
      })
      .join("")}</div><div class="vres" id="mgR" aria-live="polite">Lê a nota e corta um fio.</div></div>`;
    const bar = el.querySelector("#mgT");
    const fin = (ok, k, why) => {
      if (me.end) return;
      me.end = true;
      if (MG === me) MG = null;
      el.querySelectorAll("[data-wire]").forEach((b) => (b.disabled = true));
      if (k != null) {
        const b = el.querySelector(`[data-wire="${k}"]`);
        if (b) b.classList.add("cut", ok ? "good" : "bad");
      }
      if (!ok) {
        const ab = el.querySelector(`[data-wire="${rule.a}"]`);
        if (ab) ab.classList.add("ans");
      }
      done({ ok, fast: ok && performance.now() - me.t0 < T * 0.5, why });
    };
    me.cut = (k) => {
      sfx("click");
      fin(k === rule.a, k, k === rule.a ? "" : "wrong");
    };
    const tick = (now) => {
      if (me.end) return;
      if (!el.isConnected) {
        me.end = true;
        if (MG === me) MG = null;
        return;
      }
      const f = Math.max(0, 1 - (now - me.t0) / T);
      bar.style.width = (f * 100).toFixed(1) + "%";
      bar.classList.toggle("low", f < 0.3);
      if (f <= 0) return fin(false, null, "time");
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function mgCombo(el, o, done) {
    const n = o.n || 3,
      tol = o.tol || 0,
      R = o.R || 5,
      T = o.time * 1000,
      tg = [];
    while (tg.length < n) {
      const v = Math.floor(Math.random() * 40);
      if (!tg.length || cdist(v, tg[tg.length - 1]) >= 8) tg.push(v);
    }
    const start = Math.floor(Math.random() * 40);
    const me = (MG = { k: "c", rot: -start * 9, val: start, j: 0, res: [], t0: performance.now(), end: false });
    const ticks = Array.from(
      { length: 40 },
      (_, k) =>
        `<path d="M110 12v${k % 5 ? 7 : 13}" stroke="#c9ced8" stroke-width="${k % 5 ? 1.5 : 2.6}" transform="rotate(${k * 9} 110 110)"/>${k % 5 ? "" : `<text x="110" y="40" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter,sans-serif" fill="#e6e9f2" transform="rotate(${k * 9} 110 110)">${k}</text>`}`,
    ).join("");
    const grip = Array.from({ length: 24 }, (_, k) => `<path d="M110 54v8" stroke="#5b6488" stroke-width="2" transform="rotate(${k * 15} 110 110)"/>`).join("");
    el.innerHTML = `<div class="mgc"><div class="cslots">${tg.map((_, j) => `<span id="cs${j}" class="${j === 0 ? "on" : ""}">?</span>`).join("")}</div><div class="mgtime" aria-hidden="true"><i id="mgT"></i></div><div class="cdial" id="cdial"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="106" fill="#11141f" stroke="#8a93a8" stroke-width="4"/><g id="cdg" transform="rotate(${me.rot} 110 110)">${ticks}<circle cx="110" cy="110" r="60" fill="#2a3048" stroke="#454d6b" stroke-width="3"/>${grip}</g><path d="M110 3l-9 13h18Z" fill="#ff5d7a"/><circle cx="110" cy="110" r="32" fill="#e6e9f2"/></svg><b class="cnum" id="cnum">${start}</b></div><div class="cear"><span>🩺 Ouvido</span><i><b id="cearB"></b></i><em id="cclk"></em></div><div class="crow"><button class="bb cstep" data-cstep="-1" aria-label="Número anterior">◀</button><button class="hgo" data-cfix>🔒 Fixar</button><button class="bb cstep" data-cstep="1" aria-label="Número seguinte">▶</button></div><div class="vres" id="mgR" aria-live="polite">Roda o disco com o dedo e escuta.</div></div>`;
    const dial = el.querySelector("#cdial"),
      g = el.querySelector("#cdg"),
      bar = el.querySelector("#mgT");
    const upd = (st) => {
      if (me.j >= n) return;
      const d = cdist(me.val, tg[me.j]),
        p = d > R ? 0 : 1 - d / (R + 1);
      el.querySelector("#cnum").textContent = me.val;
      el.querySelector("#cearB").style.width = (p * 100).toFixed(0) + "%";
      dial.classList.toggle("hot", d === 0);
      el.querySelector("#cclk").textContent = d === 0 ? "clique!" : "";
      if (st) tone(d === 0 ? 1700 : 700 + p * 500, d === 0 ? 0.07 : 0.025, "square", d === 0 ? 0.05 : 0.012);
    };
    const set = (rot) => {
      me.rot = rot;
      g.setAttribute("transform", `rotate(${rot.toFixed(1)} 110 110)`);
      const v = (((Math.round(-rot / 9) % 40) + 40) % 40) | 0;
      if (v !== me.val) {
        me.val = v;
        upd(true);
      }
    };
    const fin = (timeout) => {
      if (me.end) return;
      me.end = true;
      if (MG === me) MG = null;
      el.querySelectorAll("[data-cfix],[data-cstep]").forEach((b) => (b.disabled = true));
      dial.classList.remove("hot");
      const ex = me.res.filter((x) => x === "ex").length,
        miss = me.res.filter((x) => x === "miss").length + (timeout ? n - me.res.length : 0);
      tg.forEach((v, j) => {
        const s = el.querySelector("#cs" + j);
        if (s && me.res[j] !== "ex") s.insertAdjacentHTML("beforeend", `<small>${v}</small>`);
      });
      const v = miss === 0 ? (ex === n ? 12 : 8) : miss === 1 && !timeout ? 3 : -6;
      done({ v, ex, miss, timeout });
    };
    me.step = (dir) => set(me.rot - dir * 9);
    me.fix = () => {
      if (me.end) return;
      const d = cdist(me.val, tg[me.j]),
        q = d <= tol ? "ex" : d === tol + 1 ? "near" : "miss";
      me.res.push(q);
      const s = el.querySelector("#cs" + me.j);
      if (s) {
        s.textContent = me.val;
        s.className = q;
      }
      sfx(q === "miss" ? "bad" : "click");
      me.j++;
      if (me.j >= n) return fin(false);
      el.querySelector("#cs" + me.j).classList.add("on");
      const r = el.querySelector("#mgR");
      r.textContent = q === "miss" ? "❌ Não era esse. Vamos ao número seguinte." : q === "near" ? "😬 Quase! Vamos ao número seguinte." : "✅ Clique! Vamos ao número seguinte.";
      r.className = "vres " + (q === "miss" ? "neg" : "pos");
      upd(false);
    };
    let a0 = null;
    const ang = (e) => {
      const r = dial.getBoundingClientRect();
      return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    };
    dial.addEventListener("pointerdown", (e) => {
      if (me.end) return;
      a0 = ang(e);
      try {
        dial.setPointerCapture(e.pointerId);
      } catch (x) {}
      e.preventDefault();
    });
    dial.addEventListener("pointermove", (e) => {
      if (a0 == null || me.end) return;
      const a = ang(e);
      let d = a - a0;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      a0 = a;
      set(me.rot + d);
    });
    const up = () => (a0 = null);
    dial.addEventListener("pointerup", up);
    dial.addEventListener("pointercancel", up);
    upd(false);
    const tick = (now) => {
      if (me.end) return;
      if (!el.isConnected) {
        me.end = true;
        if (MG === me) MG = null;
        return;
      }
      const f = Math.max(0, 1 - (now - me.t0) / T);
      bar.style.width = (f * 100).toFixed(1) + "%";
      bar.classList.toggle("low", f < 0.3);
      if (f <= 0) return fin(true);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    const wi = t.closest("[data-wire]");
    if (wi && MG && MG.k === "w" && !MG.end) {
      MG.cut(+wi.dataset.wire);
      return;
    }
    const cs = t.closest("[data-cstep]");
    if (cs && MG && MG.k === "c" && !MG.end) {
      MG.step(+cs.dataset.cstep);
      return;
    }
    if (t.closest("[data-cfix]") && MG && MG.k === "c" && !MG.end) {
      MG.fix();
      return;
    }
    const tr = t.closest("[data-vgtr]");
    if (tr) {
      vgTrain(tr.dataset.vgtr, tr.dataset.vgpr === "1");
      return;
    }
    const gt = t.closest("[data-vgget]");
    if (gt) {
      const c = D[+gt.dataset.vgget];
      if (c && vgReady(c.nm)) {
        vgGive(c.nm);
        view(c.i);
      }
      return;
    }
    const vv = t.closest("[data-vgv]");
    if (vv) {
      if ($("dMg").open) $("dMg").close();
      view(+vv.dataset.vgv);
      return;
    }
    const gx = t.closest("[data-gsx]");
    if (gx) setTimeout(() => gsSet(gx.dataset.gsx), 60);
    const lx = t.closest("[data-lsx]");
    if (lx) setTimeout(() => lsSet(lx.dataset.lsx), 60);
  });
  /* --- minijogos dentro do golpe --- */
  function vgIn(nm) {
    return !!(H && H.t && crewOf().some((x) => x.c && x.c.nm === nm));
  }
  function mgTime(s) {
    return s + (vgIn("Sónia Soares") ? 4 : 0);
  }
  function hTech() {
    return Math.max(0, ...H.t.filter((x) => x.sl === "gear" && x.c).map((x) => est(x.c)[2]));
  }
  function hWires() {
    hk = null;
    const g = H.g,
      n = Math.min(6, 4 + (g.diff >= 50 ? 1 : 0) + (g.diff >= 75 ? 1 : 0)),
      time = mgTime(Math.max(8, 13 - Math.floor(g.diff / 25)) + spLv("hacker") + (hTech() >= 9 ? 2 : 0)),
      nuno = vgIn("Nuno Venera");
    $("hbox").innerHTML =
      hHead(2) +
      `<p class="hp">Este alarme não tem código: tem fios. Lê a nota do técnico e corta o fio certo antes que o tempo acabe.${nuno ? " O Nuno já riscou um fio errado." : ""}</p><div id="mgBox"></div>`;
    mgWires($("mgBox"), { n, time, hard: g.diff >= 60, safe: nuno }, (r) => {
      const res = $("mgR");
      if (r.ok) {
        const v = r.fast ? 10 : 8;
        H.hb += v;
        VG.c.wires = (VG.c.wires || 0) + 1;
        if (res) {
          res.textContent = `✂️ Fio certo! Alarme desligado. +${v}%`;
          res.className = "vres pos";
        }
        sfx("lock");
        H.log.push(`✂️ Alarme: fio certo cortado${r.fast ? " num instante" : ""}`);
      } else {
        H.hb -= 5;
        H.alert += 20;
        H.clean = false;
        if (res) {
          res.textContent = r.why === "time" ? "⏰ Acabou o tempo! O alarme ficou em modo silencioso. −5%" : "💥 Fio errado! O alarme ficou em modo silencioso. −5%";
          res.className = "vres neg";
        }
        sfx("alarm");
        H.log.push(r.why === "time" ? "✂️ Alarme: acabou o tempo dos fios" : "✂️ Alarme: fio errado");
      }
      later(hVault, 1600);
    });
  }
  function hCombo() {
    dial = null;
    const g = H.g,
      n = g.diff >= 50 || H.lk > 0 ? 3 : 2,
      ale = vgIn("Alessandra Fidalgo"),
      steth = H.t.some((x) => x.c && x.c.nm === "Estetoscópio de Cofre"),
      R = 5 + (steth || hTech() >= 8 ? 2 : 0) + Math.min(3, spLv("cofre")),
      time = mgTime((n === 3 ? 26 : 18) + 2 * spLv("cofre"));
    $("hbox").innerHTML =
      hHead(3) +
      `<p class="hp">Fechadura ${H.lk + 1} de ${H.locks}: disco de combinação. Roda o disco com o dedo e escuta. Quando o 🩺 encher e aparecer “clique!”, carrega em “Fixar”.${ale ? " A Alessandra ouve por ti: um número ao lado também conta." : ""}</p><div id="mgBox"></div>`;
    mgCombo($("mgBox"), { n, time, tol: ale ? 1 : 0, R }, (r) => {
      const res = $("mgR");
      H.lb += r.v;
      if (r.v === 12) H.perfect++;
      if (r.v < 0) {
        H.alert += 15;
        H.clean = false;
      } else VG.c.combo = (VG.c.combo || 0) + 1;
      if (res) {
        res.textContent =
          r.v === 12 ? "🔓 Perfeito! +12%" : r.v === 8 ? "🔓 Aberta! +8%" : r.v === 3 ? "😬 Abriu à justa. +3%" : r.timeout ? "⏰ Acabou o tempo! Disparou um alarme. −6%" : "🚨 Números errados! Disparou um alarme. −6%";
        res.className = "vres " + (r.v > 0 ? "pos" : "neg");
      }
      sfx(r.v > 0 ? "lock" : "alarm");
      H.lk++;
      later(() => {
        if (H.lk < H.locks) hVault();
        else {
          H.log.push(`🔓 Cofre: ${H.locks} fechadura${H.locks > 1 ? "s" : ""}, ${H.perfect} perfeita${H.perfect === 1 ? "" : "s"} (${H.lb >= 0 ? "+" : ""}${H.lb}%)`);
          hEvent();
        }
      }, 1600);
    });
  }
  /* --- Velha Guarda --- */
  function vgCard(nm) {
    return D.find((x) => x.f === "VG" && x.nm === nm);
  }
  function vgHas(nm) {
    const c = vgCard(nm);
    return !!(c && cnt[c.i]);
  }
  function vgProg(m) {
    const p = m.p;
    if (p.k === "gift") return [1, 1];
    if (p.k === "wires" || p.k === "combo") return null;
    if (p.k === "all") return [VGM.filter((x) => x.p.k !== "all" && vgHas(x.nm)).length, 5];
    return [Math.min(p.n, VG.c[p.k] || 0), p.n];
  }
  function vgReady(nm) {
    const m = VGM.find((x) => x.nm === nm),
      pr = m && vgProg(m);
    return !!(pr && pr[0] >= pr[1] && !vgHas(nm));
  }
  function vgGive(nm) {
    const c = vgCard(nm);
    if (!c || cnt[c.i]) return c;
    cnt[c.i] = 1;
    save();
    chips();
    album();
    ach();
    vgUI();
    sfx("Mítica");
    toast(`🌈 ${c.nm} entrou na tua coleção! Passa o dedo pela carta para a veres brilhar.`, "ok");
    return c;
  }
  function vgUI() {
    const el = $("vgBox");
    if (!el) return;
    const own = VGM.filter((m) => vgHas(m.nm)).length,
      fm = (v) => v.toLocaleString("pt-PT");
    el.innerHTML = `<div class="vghd"><b>👑 ${own} de 6 mestres</b><span class="vgbar"><i style="width:${((own / 6) * 100).toFixed(0)}%"></i></span></div><div class="vgl">${VGM.map((m) => {
      const c = vgCard(m.nm);
      if (!c) return "";
      const has = cnt[c.i],
        pr = vgProg(m),
        ready = pr && pr[0] >= pr[1];
      let act = "";
      if (has) act = `<span class="vgok">✅ Na coleção · toca no retrato para a veres</span>`;
      else if (m.p.k === "wires") act = `<button class="bb vgb" data-vgtr="fios" data-vgpr="1">🔧 Fazer a prova</button>`;
      else if (m.p.k === "combo") act = `<button class="bb vgb" data-vgtr="disco" data-vgpr="1">🔐 Fazer a prova</button>`;
      else if (ready) act = `<button class="hgo vgb" data-vgget="${c.i}">🎁 Receber a carta</button>`;
      else act = `<span class="vgpb" aria-hidden="true"><i style="width:${((pr[0] / pr[1]) * 100).toFixed(0)}%"></i></span><small class="vgq">${fm(pr[0])} de ${fm(pr[1])}</small>`;
      return `<div class="vgt ${has ? "has" : ""}"><button class="vgp" ${has ? `data-vgv="${c.i}" aria-label="Ver a carta de ${esc(c.nm)}"` : 'tabindex="-1" aria-hidden="true"'}>${pic(c)}</button><div class="vgx"><b>${esc(c.nm)}</b><small>${esc(c.nk)} · ${esc(c.role)}</small>${has ? "" : `<p>${esc(m.p.t)}</p>`}<p class="vgfx"><span>Na equipa:</span> ${m.e} ${esc(m.fx)}</p>${act}</div></div>`;
    }).join("")}</div>${schHTML()}`;
  }
  function schHTML() {
    const hj = schToday();
    return `<div class="vgsch"><b>🎓 Escola da Velha Guarda</b><p>Todos os minijogos dos golpes, dois por dia. Amanhã são outros. Podes repetir à vontade e a primeira vitória de cada um, hoje, dá ${eur(SCHP)} limpos.</p><div class="schg">${hj
      .map((k) => {
        const G = SCH.find((x) => x.k === k),
          w = schWon(k);
        return `<button class="schb ${w ? "won" : ""}" data-vgtr="${k}" data-vgpr="0"><em>${G.e}</em><b>${esc(G.n)}</b><small>${w ? "✅ Prémio de hoje ganho" : `🎁 ${eur(SCHP)} na primeira vitória`}</small></button>`;
      })
      .join("")}</div><small class="schn">Na Escola: ${SCH.map((x) => x.e).join(" ")} · cada dia dois diferentes</small></div>`;
  }
  function vgTrain(k, prova) {
    if (!prova && !schToday().includes(k)) {
      toast(`🎓 Hoje a Escola treina ${schToday()
        .map((x) => SCH.find((y) => y.k === x).n.toLowerCase())
        .join(" e ")}.`);
      return;
    }
    vgRound({ k, prova: !!prova, round: 0 });
  }
  function vgRound(st) {
    const fios = st.k === "fios",
      G = SCH.find((x) => x.k === st.k) || SCH[2],
      title = st.prova ? (fios ? "🔧 Prova do Nuno: três fios seguidos" : "🔐 Prova da Alessandra: disco de três números") : `${G.e} ${G.n}`,
      sub = st.prova
        ? fios
          ? `Fio ${st.round + 1} de 3. Se errares um, recomeças do primeiro.`
          : "Três números sem errar nenhum. Roda o disco com o dedo e fixa quando ouvires o clique."
        : `Escola da Velha Guarda. ${G.d}${schWon(st.k) ? " O prémio de hoje já está ganho." : ` A primeira vitória de hoje dá ${eur(SCHP)}.`}`;
    $("mgDlg").innerHTML = `<div class="mgh"><h2 class="hti">${title}</h2><p class="hp">${sub}</p></div><div id="mgBox2"></div><div class="mgfoot" id="mgFoot"></div><button class="hx" data-close>Fechar</button>`;
    if (!$("dMg").open) $("dMg").showModal();
    const box = $("mgBox2"),
      say = (ok, msg) => {
        const r = box.querySelector("#mgR") || box.querySelector("#mcMsg");
        if (r) {
          r.textContent = msg;
          r.className = "vres " + (ok ? "pos" : "neg");
        }
        sfx(ok ? "lock" : "bad");
      },
      again = (lab) => {
        $("mgFoot").innerHTML = `<button class="hgo" data-vgtr="${st.k}" data-vgpr="${st.prova ? 1 : 0}">${lab || "🔁 Outra vez"}</button>`;
      },
      won = (nm) => {
        const c = vgGive(nm);
        $("mgFoot").innerHTML = c ? `<button class="hgo" data-vgv="${c.i}">🌈 Ver a carta de ${esc(c.nm)}</button>` : "";
      },
      tres = (ok, msg) => {
        const pz = ok ? schPrize(st.k) : 0;
        say(ok, msg + (pz ? ` +${eur(pz)} do prémio de hoje!` : ""));
        if (pz) toast(`🎓 Prémio da Escola: +${eur(pz)} limpos.`, "ok");
        again();
      };
    if (!st.prova && st.k !== "fios" && st.k !== "disco") {
      if (st.k === "cams") mgCams(box, { T: 2.1 + Math.random() * 0.5 }, (r) => tres(r.ok === r.n, r.ok === r.n ? "🕶️ Passaste as três marcas sem seres visto!" : `🚨 Passaste ${r.ok} de ${r.n} marcas sem seres visto.`));
      else if (st.k === "code") mgCode(box, { len: 4 + (Math.random() < 0.5 ? 1 : 0) }, (r) => tres(r.ok, r.ok ? "💻 Código certo! Alarme desligado." : "❌ Código errado. O alarme ficou em modo silencioso."));
      else if (st.k === "agulha") mgNeedle(box, { arc: 48 + Math.floor(Math.random() * 10), speed: 210 + Math.random() * 60 }, (r) => tres(r.v >= 8, r.v === 12 ? "🔓 Perfeito, mesmo no meio!" : r.v === 8 ? "🔓 Aberta!" : r.v === 3 ? "😬 Por pouco. Não conta como vitória." : "🚨 Disparou o alarme."));
      else if (st.k === "fuga") mgFuga(box, (r) => tres(r.ok, r.ok ? "🏠 Despistaste o piquete!" : "🚨 O piquete apanhou-te."));
      return;
    }
    if (fios)
      mgWires(box, { n: st.prova ? 5 : 4 + Math.floor(Math.random() * 2), time: st.prova ? 12 : 15, hard: st.prova || Math.random() < 0.5 }, (r) => {
        if (!st.prova) return tres(r.ok, r.ok ? (r.fast ? "✂️ Fio certo, e num instante!" : "✂️ Fio certo!") : r.why === "time" ? "⏰ Acabou o tempo." : "💥 Fio errado. O certo está assinalado.");
        if (!r.ok) {
          say(false, (r.why === "time" ? "⏰ Acabou o tempo." : "💥 Fio errado.") + " Recomeça do primeiro fio.");
          return again("🔁 Recomeçar a prova");
        }
        st.round++;
        if (st.round >= 3) {
          say(true, "✂️ Três fios certos seguidos! O Nuno está orgulhoso.");
          return won("Nuno Venera");
        }
        say(true, `✂️ Certo! Já vais em ${st.round} de 3.`);
        setTimeout(() => {
          if ($("dMg").open && $("mgBox2") === box) vgRound(st);
        }, 1300);
      });
    else
      mgCombo(box, { n: 3, time: st.prova ? 30 : 34, tol: 0, R: st.prova ? 5 : 6 }, (r) => {
        const ok = r.miss === 0 && !r.timeout;
        if (st.prova && ok) {
          say(true, "🔓 Abriu à primeira! A Alessandra aprova.");
          return won("Alessandra Fidalgo");
        }
        const m = ok ? (r.v === 12 ? "🔓 Perfeito! Os três números à primeira." : "🔓 Aberto!") : r.timeout ? "⏰ Acabou o tempo. Os números certos estão por baixo." : "❌ Houve números errados. Os certos estão por baixo.";
        if (!st.prova) return tres(ok, m);
        say(ok, m);
        again("🔁 Tentar a prova outra vez");
      });
  }
  function vgIntro() {
    if (ST.v13) return;
    ST.v13 = 1;
    const s = vgCard("Sónia Soares");
    if (s) cnt[s.i] = Math.max(1, cnt[s.i] || 0);
    if (xmOn()) XM.free = (XM.free || 0) + 1;
    save();
    chips();
    album();
    ach();
    setTimeout(function w13() {
      const o = $("opening");
      if (o && !o.hidden) return setTimeout(w13, 900);
      toast(`👑 A Velha Guarda chegou! A Sónia Soares já está na coleção. Vê os outros mestres em 🎯 Golpes → Equipa.${xmOn() ? " 🎄 E tens um Pacote de Natal grátis na Loja." : ""}`, "ok");
    }, 5600);
  }
  /* --- Edição de Natal --- */
  function xmOn() {
    const t = Date.now();
    return t >= XMS && t < XME;
  }
  function xmDay() {
    if (XM.d !== today()) {
      XM.d = today();
      XM.n = 0;
    }
  }
  function xmLeft() {
    return Math.max(0, Math.ceil((XME - Date.now()) / 864e5));
  }
  function xmCan() {
    if (!xmOn()) return false;
    xmDay();
    return XM.free > 0 || (XM.n < XMD && euros >= XMP);
  }
  function xmGift() {
    if (!xmOn()) return;
    const d = new Date();
    if (d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25) && XM.g25 !== d.getFullYear()) {
      XM.g25 = d.getFullYear();
      XM.free = (XM.free || 0) + 2;
      save();
      toast("🎁 Feliz Natal! A Velha Guarda deixou-te 2 Pacotes de Natal grátis na 🛒 Loja.", "ok");
    }
  }
  function xmDraw(miss) {
    const pool = D.filter((c) => c.ed === "natal"),
      cr = {};
    pool.forEach((c) => (cr[c.r] = (cr[c.r] || 0) + 1));
    const src = miss ? pool.filter((c) => !cnt[c.i]) : pool,
      wf = (c) => (XMW[c.r] || 10) / cr[c.r],
      tot = src.reduce((a, c) => a + wf(c), 0);
    let x = Math.random() * tot;
    for (const c of src) {
      x -= wf(c);
      if (x < 0) return c;
    }
    return src[src.length - 1];
  }
  function xmBuy() {
    if (!xmOn()) {
      toast("🎄 A Edição de Natal já terminou.");
      return;
    }
    xmDay();
    let free = false;
    if (XM.free > 0) {
      XM.free--;
      free = true;
    } else {
      if (XM.n >= XMD) {
        toast(`🎄 Já abriste ${XMD} Pacotes de Natal hoje. Amanhã há mais.`);
        return;
      }
      if (euros < XMP) {
        toast(`🎄 O Pacote de Natal custa ${eur(XMP)} limpos.`);
        return;
      }
      euros -= XMP;
      XM.n++;
    }
    XM.op = (XM.op || 0) + 1;
    const got = [xmDraw(), xmDraw(), xmDraw()];
    if (D.some((c) => c.ed === "natal" && !cnt[c.i]) && got.every((c) => cnt[c.i])) got[2] = xmDraw(true);
    packs++;
    const isNew = got.map((c) => {
        const n = !cnt[c.i];
        cnt[c.i] = (cnt[c.i] || 0) + 1;
        return n;
      }),
      shy = got.map((c) => {
        const y = !SH[c.i] && Math.random() < 0.06;
        if (y) {
          SH[c.i] = 1;
          ST.shiny = (ST.shiny || 0) + 1;
        }
        return y;
      });
    save();
    stats();
    album();
    zone();
    golpes();
    ach();
    ficha();
    packStage(got, false);
    PK.isNew = isNew;
    PK.shy = shy;
    PK.xm = 1;
    $("pT").textContent = free ? "🎁 Pacote de Natal grátis" : "🎄 Pacote de Natal";
    const fo = $("foil");
    if (fo) {
      fo.classList.add("xmas");
      const sm = fo.querySelector("small");
      if (sm) sm.textContent = "3 cartas · Edição de Natal";
    }
    mEv("pacote", 1);
    mEv("nova", isNew.filter(Boolean).length);
    xmUI();
    if (!$("dPack").open) $("dPack").showModal();
  }
  function xmUI() {
    const el = $("pkX");
    if (!el) return;
    const on = xmOn();
    el.hidden = !on;
    if (!on) return;
    xmDay();
    const L = D.filter((c) => c.ed === "natal"),
      own = L.filter((c) => cnt[c.i]).length,
      left = xmLeft();
    $("pkXn").textContent = `${own} de ${L.length} cartas de Natal · ${left === 1 ? "último dia" : `faltam ${left} dias`}`;
    const b = el.querySelector('[data-pk="xmas"]');
    if (b) {
      b.textContent = XM.free > 0 ? `🎁 Abrir grátis (${XM.free})` : XM.n >= XMD ? "✅ Já abriste 3 hoje" : `Abrir · ${eur(XMP)}`;
      b.disabled = !xmCan();
    }
  }
  /* --- holográficas: brilham quando o dedo passa por cima --- */
  function holoOff() {
    if (HL) {
      HL.classList.remove("hlon");
      HL = null;
    }
  }
  function holoTouch(e) {
    const p = e.touches && e.touches[0];
    if (!p) return;
    const el = document.elementFromPoint(p.clientX, p.clientY),
      c = el && el.closest(".card.holo:not(.lock),.vgt.has .vgp");
    if (HL && HL !== c) holoOff();
    if (!c) return;
    const r = c.getBoundingClientRect(),
      px = Math.min(1, Math.max(0, (p.clientX - r.left) / r.width)),
      py = Math.min(1, Math.max(0, (p.clientY - r.top) / r.height));
    c.style.setProperty("--hx", (px * 100).toFixed(0) + "%");
    c.style.setProperty("--hy", (py * 100).toFixed(0) + "%");
    c.classList.add("hlon");
    HL = c;
  }
  document.addEventListener("touchstart", holoTouch, { passive: true });
  document.addEventListener("touchmove", holoTouch, { passive: true });
  document.addEventListener("touchend", () => setTimeout(holoOff, 450), { passive: true });
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest && e.target.closest(".card.holo:not(.lock),.vgt.has .vgp");
    if (HL && HL !== c) holoOff();
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--hx", (((e.clientX - r.left) / r.width) * 100).toFixed(0) + "%");
    c.style.setProperty("--hy", (((e.clientY - r.top) / r.height) * 100).toFixed(0) + "%");
    c.classList.add("hlon");
    HL = c;
  });
  $("dMg").addEventListener("close", () => {
    if ($("dMg").open) return;
    if (!$("dHeist").open) MG = null;
    if (MC && MC.tr) MC = null;
    $("mgDlg").innerHTML = "";
    vgUI();
  });
  /* ================= Invicta 13.1: Escola da Velha Guarda com todos os minijogos ================= */
  function schToday() {
    const d = new Date(),
      n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(2026, 0, 1).getTime()) / 864e5),
      a = ((n % 6) + 6) % 6;
    let b = (((n * 2 + 3) % 6) + 6) % 6;
    if (b === a) b = (b + 1) % 6;
    return [SCH[a].k, SCH[b].k];
  }
  function schWon(k) {
    return VG.c.sd === today() && (VG.c.sw || "").split(",").includes(k);
  }
  function schPrize(k) {
    if (VG.c.sd !== today()) {
      VG.c.sd = today();
      VG.c.sw = "";
    }
    if (schWon(k) || !schToday().includes(k)) return 0;
    VG.c.sw = (VG.c.sw ? VG.c.sw + "," : "") + k;
    euros += SCHP;
    save();
    hud();
    return SCHP;
  }
  function mgCams(el, o, done) {
    const n = 3,
      xs = [36, 112, 190, 268],
      T = o.T || 2.3,
      me = { i: 0, ok: 0, busy: false, th: 0, t0: performance.now(), end: false };
    el.innerHTML = `<svg class="cor" viewBox="0 0 320 170" role="img" aria-label="Corredor com uma câmara de vigilância"><rect width="320" height="170" fill="#121729"/><rect width="320" height="18" fill="#0b0f1e"/><g stroke="#1c2340" stroke-width="2">${[60, 120, 180, 240, 300].map((x) => `<path d="M${x} 18V140"/>`).join("")}</g><path d="M0 140H320V170H0Z" fill="#1d2440"/><path class="cone2" d="M160 22L160 140Z" fill="#ffe066" opacity=".26"/>${xs
      .slice(1)
      .map((x, k) => `<g class="mk" data-mk="${k + 1}"><ellipse cx="${x}" cy="148" rx="13" ry="4" fill="none" stroke="#7dffb5" stroke-dasharray="3 3"/></g>`)
      .join(
        "",
      )}<rect x="298" y="70" width="20" height="70" fill="#6b4f2a"/><circle cx="302" cy="106" r="2" fill="#f2c14e"/><rect x="151" y="6" width="18" height="12" rx="3" fill="#8a93a8"/><circle class="rec" cx="160" cy="22" r="4" fill="#ff5d7a"/><g class="thief2" style="transform:translate(${xs[0]}px,140px);transition:transform .6s ease"><circle cy="-36" r="7" fill="#05060d"/><path d="M-8-29h16l3 22h-7l-2 7h-4l-2-7h-7Z" fill="#05060d"/><path d="M-5-38h10" stroke="#ff5d7a" stroke-width="2"/></g></svg><div class="vres" id="mgR" aria-live="polite">Marca 1 de ${n}</div><button class="hgo mgcgo">🕶️ Avançar</button>`;
    const cone = el.querySelector(".cone2"),
      svg = el.querySelector(".cor"),
      r = (a) => (160 + 118 * Math.tan((a * Math.PI) / 180)).toFixed(1);
    const tick = (now) => {
      if (me.end || !el.isConnected) return;
      me.th = 52 * Math.sin(((now - me.t0) / 1000 / T) * 2 * Math.PI);
      cone.setAttribute("d", `M160 22L${r(me.th - 13)} 140L${r(me.th + 13)} 140Z`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    el.querySelector(".mgcgo").addEventListener("click", () => {
      if (me.end || me.busy) return;
      me.busy = true;
      const x = xs[me.i + 1],
        ang = (Math.atan((x - 160) / 118) * 180) / Math.PI,
        seen = Math.abs(ang - me.th) < 15,
        res = el.querySelector("#mgR");
      el.querySelector(".thief2").style.transform = `translate(${x}px,140px)`;
      me.i++;
      if (seen) {
        res.textContent = "🚨 A câmara apanhou-te!";
        res.className = "vres neg";
        sfx("alarm");
        svg.classList.add("caught");
        setTimeout(() => svg.classList.remove("caught"), 700);
      } else {
        me.ok++;
        res.textContent = "✅ Passaste sem ser visto.";
        res.className = "vres pos";
        sfx("click");
      }
      const m = el.querySelector(`[data-mk="${me.i}"]`);
      if (m) m.classList.add(seen ? "bad" : "ok");
      if (me.i >= n) {
        me.end = true;
        el.querySelector(".mgcgo").disabled = true;
        setTimeout(() => done({ ok: me.ok, n }), 500);
      } else setTimeout(() => (me.busy = false), 650);
    });
  }
  function mgCode(el, o, done) {
    const len = o.len || 4,
      seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4)),
      me = { i: 0, on: false, end: false };
    el.innerHTML = `<div class="pads">${PADC.map((c, k) => `<button class="pad" data-pad2="${k}" style="--pc:${c}" disabled aria-label="Botão ${k + 1}">${PADS[k]}</button>`).join("")}</div><div class="kdots">${seq.map(() => "<i></i>").join("")}</div><div class="vres" id="mgR" aria-live="polite">A mostrar o código…</div>`;
    const lit = (k) => {
      const b = el.querySelector(`[data-pad2="${k}"]`);
      if (!b) return;
      b.classList.add("lit");
      tone(PADF[k], 0.3, "square", 0.04);
      setTimeout(() => b.classList.remove("lit"), 380);
    };
    const gap = RM ? 900 : 720;
    seq.forEach((k, j) =>
      setTimeout(() => {
        if (el.isConnected && !me.end) lit(k);
      }, 700 + j * gap),
    );
    setTimeout(
      () => {
        if (!el.isConnected || me.end) return;
        me.on = true;
        el.querySelectorAll("[data-pad2]").forEach((b) => (b.disabled = false));
        el.querySelector("#mgR").textContent = `A tua vez: 0 de ${len}`;
      },
      700 + len * gap,
    );
    const fin = (ok) => {
      me.end = true;
      me.on = false;
      el.querySelectorAll("[data-pad2]").forEach((b) => (b.disabled = true));
      done({ ok });
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pad2]");
      if (!b || !me.on || me.end) return;
      const k = +b.dataset.pad2;
      lit(k);
      if (seq[me.i] === k) {
        me.i++;
        const d = el.querySelectorAll(".kdots i")[me.i - 1];
        if (d) d.className = "ok";
        el.querySelector("#mgR").textContent = `A tua vez: ${me.i} de ${len}`;
        if (me.i === len) fin(true);
      } else fin(false);
    });
  }
  function mgNeedle(el, o, done) {
    const arc = o.arc || 50,
      start = 40 + Math.random() * 260,
      speed = o.speed || 230,
      me = { ang: 0, t0: performance.now(), run: true };
    const R = 80,
      pt = (a) => [100 + R * Math.cos(((a - 90) * Math.PI) / 180), 100 + R * Math.sin(((a - 90) * Math.PI) / 180)],
      arcP = (a0, a1) => {
        const [p, q] = pt(a0),
          [r, s] = pt(a1);
        return `M${p.toFixed(1)} ${q.toFixed(1)}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${r.toFixed(1)} ${s.toFixed(1)}`;
      };
    el.innerHTML = `<div class="vault"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#20263a" stroke="#8a93a8" stroke-width="4"/><circle cx="100" cy="100" r="80" fill="none" stroke="#343c55" stroke-width="16"/><path d="${arcP(start - 12, start + arc + 12)}" stroke="#f2c94c" stroke-width="16" fill="none"/><path d="${arcP(start, start + arc)}" stroke="#2bb673" stroke-width="16" fill="none"/><path d="${arcP(start + arc / 3, start + (arc * 2) / 3)}" stroke="#7dffb5" stroke-width="16" fill="none"/>${Array.from({ length: 36 }, (_, k) => `<path d="M100 8v${k % 3 ? 6 : 12}" stroke="#8a93a8" stroke-width="2" transform="rotate(${k * 10} 100 100)"/>`).join("")}<g class="needle2"><path d="M100 100L100 22" stroke="#ff5d7a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="12" fill="#e6e9f2"/><circle cx="100" cy="100" r="5" fill="#20263a"/></g></svg><div class="vres" id="mgR" aria-live="polite"></div></div><button class="hgo mgnstop">🔓 Parar</button>`;
    const nd = el.querySelector(".needle2");
    const tick = (now) => {
      if (!me.run || !el.isConnected) return;
      me.ang = (((now - me.t0) / 1000) * speed) % 360;
      nd.setAttribute("transform", `rotate(${me.ang.toFixed(1)} 100 100)`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const stop = () => {
      if (!me.run) return;
      me.run = false;
      el.querySelector(".mgnstop").disabled = true;
      const d = (((me.ang - start) % 360) + 360) % 360;
      const v = d >= arc / 3 && d <= (arc * 2) / 3 ? 12 : d <= arc ? 8 : d >= 360 - 12 || d <= arc + 12 ? 3 : -6;
      done({ v });
    };
    el.querySelector(".mgnstop").addEventListener("click", stop);
    el.querySelector(".vault svg").addEventListener("click", stop);
  }
  function mgFuga(el, done) {
    if (!$("dHeist").open) $("hbox").innerHTML = "";
    const d = duoObj(DUOS[Math.floor(Math.random() * DUOS.length)]),
      pl = ["Baixa", "Ribeira", "Boavista", "Matosinhos", "Gaia", "Serra de Valongo"][Math.floor(Math.random() * 6)];
    mcStart(d, `Treino na Escola: o piquete está em ${pl}. Leva a carrinha ao esconderijo.`, { el, pl, done });
  }
  if (R12) {
    const r = R12;
    R12 = null;
    try {
      if (r.dt) DT = Object.assign(DT, r.dt);
      if (r.jg) JG = r.jg;
      if (r.pr) PR = Object.assign(PR, r.pr);
      if (r.au) AU = r.au;
      if (r.cts) CTS = r.cts;
      if (r.ins) INS = Object.assign(INS, r.ins);
      if (r.lx) LX = r.lx;
      if (r.jt) JT = r.jt;
      if (r.xm) XM = Object.assign(XM, r.xm);
      if (r.vg && r.vg.c) VG.c = Object.assign(VG.c, r.vg.c);
    } catch (e) {}
    save();
    try {
      hud();
      route();
    } catch (e) {}
  }
  vgIntro();
  xmGift();
  xmUI();
  vgUI();
  loadPH().then(() => {
    if (PH.size) {
      album();
      zone();
      golpes();
    }
  });
}
