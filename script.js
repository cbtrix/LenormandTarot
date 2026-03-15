// =============================================
// BARALHO LENORMAND — todos os 36 arcanos
// =============================================
const DECK = [
  {
    id: 1, name: 'O Cavaleiro', symbol: '🐴',
    keywords: ['notícias', 'velocidade', 'mensagem'],
    meaning: 'Novidades chegam rapidamente. Uma mensagem importante está a caminho. Movimento e dinamismo caracterizam o momento.',
    love: 'Um pretendente ou admirador se aproxima. Notícias sentimentais chegam logo.',
    work: 'Proposta ou oferta de trabalho surge. Ação rápida é necessária.',
    health: 'Energia elevada. Momento propício para iniciar tratamentos.',
    synthesis: ['novidade', 'velocidade', 'aproximação']
  },
  {
    id: 2, name: 'O Trevo', symbol: '🍀',
    keywords: ['sorte', 'oportunidade', 'pequenas alegrias'],
    meaning: 'Pequenas fortunas e bênçãos do cotidiano. Sorte passageira mas genuína. Aproveite os momentos simples.',
    love: 'Pequenos gestos de carinho trazem felicidade. Romance leve e descontraído.',
    work: 'Oportunidade pequena mas útil surge. Não a subestime.',
    health: 'Recuperação favorável. Ânimo e disposição retornam.',
    synthesis: ['sorte', 'leveza', 'alegria']
  },
  {
    id: 3, name: 'O Navio', symbol: '⛵',
    keywords: ['viagem', 'distância', 'comércio'],
    meaning: 'Jornadas, deslocamentos e negócios à distância. O horizonte se expande. Mudanças vindas de longe.',
    love: 'Relacionamento à distância ou com estrangeiro. Separação temporária.',
    work: 'Negócios internacionais ou viagem a trabalho. Comércio promissor.',
    health: 'Mudança de ares pode ser benéfica. Considere tratamentos alternativos.',
    synthesis: ['movimento', 'expansão', 'distância']
  },
  {
    id: 4, name: 'A Casa', symbol: '🏠',
    keywords: ['lar', 'segurança', 'família'],
    meaning: 'Estabilidade, proteção e raízes. O ambiente doméstico está em foco. Propriedade e pertencimento.',
    love: 'União estável e vida a dois. Desejo de formar família ou morar junto.',
    work: 'Negócio próprio ou trabalho em casa. Ambiente profissional estável.',
    health: 'Cuidados no próprio lar. Conforto e recuperação em ambiente familiar.',
    synthesis: ['estabilidade', 'lar', 'proteção']
  },
  {
    id: 5, name: 'A Árvore', symbol: '🌳',
    keywords: ['saúde', 'crescimento', 'raízes'],
    meaning: 'Crescimento lento e sólido. Saúde e vitalidade. Conexão com ancestrais e origens. Paciência.',
    love: 'Relacionamento duradouro com raízes profundas. Amor que amadurece com o tempo.',
    work: 'Carreira sólida que cresce gradualmente. Investimentos de longo prazo.',
    health: 'Saúde geral em evidência. Trate o corpo com cuidado e paciência.',
    synthesis: ['crescimento', 'saúde', 'paciência']
  },
  {
    id: 6, name: 'As Nuvens', symbol: '☁️',
    keywords: ['confusão', 'incerteza', 'obstáculo'],
    meaning: 'Situação nebulosa e confusa. Falta de clareza temporária. A tempestade passa — espere.',
    love: 'Mal-entendidos e insegurança no relacionamento. Comunicação precisa melhorar.',
    work: 'Incerteza profissional. Adie decisões importantes até a visão ficar clara.',
    health: 'Diagnóstico incerto ou período de baixa energia. Busque segunda opinião.',
    synthesis: ['confusão', 'espera', 'transitoriedade']
  },
  {
    id: 7, name: 'A Serpente', symbol: '🐍',
    keywords: ['sabedoria', 'traição', 'desejo'],
    meaning: 'Pessoa inteligente porém manipuladora nas redondezas. Desejo intenso. Intuição aguçada.',
    love: 'Atração intensa mas possível traição. Ciúme e possessividade surgem.',
    work: 'Colega invejoso ou competição desleal. Fique atento às suas costas.',
    health: 'Tensão acumulada que precisa ser liberada. Cuide do sistema nervoso.',
    synthesis: ['cuidado', 'desejo', 'inteligência']
  },
  {
    id: 8, name: 'O Caixão', symbol: '⚰️',
    keywords: ['fim', 'transformação', 'renascimento'],
    meaning: 'Encerramento de um ciclo. Transformação profunda. O que termina abre espaço para o novo.',
    love: 'Fim de relacionamento ou de uma fase do amor. Deixe ir para recomeçar.',
    work: 'Término de emprego ou projeto. Mudança de carreira se aproxima.',
    health: 'Período de cura — algo precisa morrer para o corpo se renovar.',
    synthesis: ['encerramento', 'transformação', 'renovação']
  },
  {
    id: 9, name: 'O Buquê', symbol: '💐',
    keywords: ['presente', 'beleza', 'reconhecimento'],
    meaning: 'Presente, elogio e reconhecimento chegam. Felicidade genuína. Momentos de alegria e gratidão.',
    love: 'Romance floresce. Galanteios, presentes e momentos encantadores.',
    work: 'Reconhecimento público do seu trabalho. Recompensa ou bônus a caminho.',
    health: 'Saúde em flor. Beleza interior e exterior em evidência.',
    synthesis: ['alegria', 'reconhecimento', 'presentes']
  },
  {
    id: 10, name: 'A Foice', symbol: '⚔️',
    keywords: ['decisão', 'corte', 'colheita'],
    meaning: 'Decisão cortante e definitiva. Colha o que plantou. Elimine o que não serve mais.',
    love: 'Decisão drástica no amor. Corte necessário com o passado.',
    work: 'Hora de colher resultados ou tomar decisão definitiva na carreira.',
    health: 'Intervenção necessária. Corte hábitos prejudiciais à saúde.',
    synthesis: ['decisão', 'corte', 'colheita']
  },
  {
    id: 11, name: 'O Chicote', symbol: '🔥',
    keywords: ['conflito', 'repetição', 'energia'],
    meaning: 'Conflitos repetitivos e discussões intensas. Energia que precisa de direção. Padrões que se repetem.',
    love: 'Brigas e tensão no relacionamento. Ciclo negativo se repete.',
    work: 'Ambiente de trabalho conflituoso. Esforço intenso e repetitivo.',
    health: 'Inflamação ou dor crônica. Evite estresse excessivo.',
    synthesis: ['conflito', 'intensidade', 'padrão']
  },
  {
    id: 12, name: 'Os Pássaros', symbol: '🐦',
    keywords: ['conversa', 'ansiedade', 'casal'],
    meaning: 'Muita conversa e troca de ideias. Casal de idosos ou parceiros estabelecidos. Pensamentos ansiosos.',
    love: 'Casal unido pela comunicação. Diálogo constante — às vezes em excesso.',
    work: 'Reuniões, negociações e muito diálogo. Comunicação é a chave.',
    health: 'Ansiedade e nervosismo em alta. Cuide da mente e respire.',
    synthesis: ['comunicação', 'casal', 'agitação']
  },
  {
    id: 13, name: 'A Criança', symbol: '🧒',
    keywords: ['início', 'inocência', 'novo'],
    meaning: 'Começos frescos e inocentes. Algo novo e pequeno nasce. Abertura para o aprendizado.',
    love: 'Novo amor ou fase de romance inicial. Ingenuidade e pureza nos sentimentos.',
    work: 'Novo emprego, projeto iniciante ou retorno aos estudos.',
    health: 'Período de cura e renascimento. Trate seu corpo com gentileza.',
    synthesis: ['início', 'novidade', 'inocência']
  },
  {
    id: 14, name: 'A Raposa', symbol: '🦊',
    keywords: ['astúcia', 'engano', 'adaptação'],
    meaning: 'Astúcia e sagacidade são necessárias. Alguém pode estar enganando você — ou é você quem se ilude.',
    love: 'Desconfie de aparências. Alguém pode não ser quem diz ser.',
    work: 'Necessário ser estratégico. Cuidado com colegas oportunistas.',
    health: 'Sintomas que enganam. Busque diagnóstico preciso e desconfie do óbvio.',
    synthesis: ['astúcia', 'cuidado', 'estratégia']
  },
  {
    id: 15, name: 'O Urso', symbol: '🐻',
    keywords: ['força', 'autoridade', 'proteção'],
    meaning: 'Figura de autoridade e proteção. Força bruta mas protetora. Poder e liderança em jogo.',
    love: 'Parceiro protetor e forte. Cuidado com o ciúme possessivo.',
    work: 'Chefe ou mentor em destaque. Momento de demonstrar liderança.',
    health: 'Força física e imunidade elevadas. Cuide do peso e da pressão.',
    synthesis: ['força', 'autoridade', 'proteção']
  },
  {
    id: 16, name: 'As Estrelas', symbol: '⭐',
    keywords: ['esperança', 'guia', 'inspiração'],
    meaning: 'Esperança e inspiração iluminam o caminho. Sonhos que podem se tornar realidade. Orientação divina.',
    love: 'Amor ideal e romântico. Almas gêmeas e conexões espirituais.',
    work: 'Sucesso e reconhecimento a caminho. Siga sua estrela guia.',
    health: 'Período favorável para cura holística e espiritual.',
    synthesis: ['esperança', 'inspiração', 'guia']
  },
  {
    id: 17, name: 'A Cegonha', symbol: '🦢',
    keywords: ['mudança', 'nascimento', 'transição'],
    meaning: 'Grande mudança se aproxima. Novo ciclo de vida nasce. Transformação positiva e esperada.',
    love: 'Novo início no amor. Possibilidade de gravidez ou chegada de bebê.',
    work: 'Mudança de emprego ou promoção. Nova fase profissional começa.',
    health: 'Boa notícia sobre saúde. Gravidez ou renovação física.',
    synthesis: ['mudança', 'renascimento', 'transição']
  },
  {
    id: 18, name: 'O Cão', symbol: '🐕',
    keywords: ['amizade', 'lealdade', 'confiança'],
    meaning: 'Amigo fiel e leal está presente. Confiança que não decepciona. Apoio incondicional.',
    love: 'Relacionamento baseado em amizade e lealdade profunda.',
    work: 'Colega ou sócio de confiança. Trabalho em equipe harmônico.',
    health: 'Apoio emocional de amigos favorece a cura.',
    synthesis: ['lealdade', 'amizade', 'confiança']
  },
  {
    id: 19, name: 'A Torre', symbol: '🏰',
    keywords: ['solidão', 'instituição', 'isolamento'],
    meaning: 'Solidão escolhida ou imposta. Grandes instituições, leis e estruturas. Isolamento temporário.',
    love: 'Solidão no amor. Barreiras emocionais dificultam a intimidade.',
    work: 'Empresa grande, governo ou carreira solitária. Limite de crescimento.',
    health: 'Isolamento que afeta a saúde mental. Busque conexão.',
    synthesis: ['isolamento', 'estrutura', 'solidão']
  },
  {
    id: 20, name: 'O Jardim', symbol: '🌻',
    keywords: ['social', 'público', 'comunidade'],
    meaning: 'Vida social ativa e encontros públicos. Comunidade e eventos. Sua imagem pública está em jogo.',
    love: 'Romance começa em eventos sociais. Relacionamento exposto ao público.',
    work: 'Networking e visibilidade profissional. Trabalho com o público.',
    health: 'Atividades ao ar livre e em grupo beneficiam a saúde.',
    synthesis: ['socialização', 'público', 'comunidade']
  },
  {
    id: 21, name: 'A Montanha', symbol: '⛰️',
    keywords: ['obstáculo', 'desafio', 'perseverança'],
    meaning: 'Grande obstáculo no caminho. Superar requer perseverança. O desafio forma o caráter.',
    love: 'Dificuldades sérias no relacionamento. Resistência de terceiros.',
    work: 'Bloqueio profissional temporário. Perseverança trará resultado.',
    health: 'Doença séria que exige determinação para superar.',
    synthesis: ['obstáculo', 'desafio', 'força']
  },
  {
    id: 22, name: 'Os Caminhos', symbol: '🔀',
    keywords: ['escolha', 'decisão', 'bifurcação'],
    meaning: 'Cruzamento de caminhos e escolha inevitável. Duas direções, apenas uma pode ser seguida. Decida.',
    love: 'Escolha entre dois pretendentes ou dois caminhos no amor.',
    work: 'Decisão de carreira importante. Dois caminhos profissionais se abrem.',
    health: 'Decisão sobre tratamento. Duas opções — confie na sua intuição.',
    synthesis: ['escolha', 'decisão', 'bifurcação']
  },
  {
    id: 23, name: 'Os Ratos', symbol: '🐀',
    keywords: ['perda', 'furto', 'deterioração'],
    meaning: 'Algo está sendo drenado lentamente. Perdas e desgastes acumulados. Cuide do que tem valor.',
    love: 'Desgaste no relacionamento. Pequenas mentiras corroem a confiança.',
    work: 'Perdas financeiras ou furto de ideias. Proteja seu trabalho.',
    health: 'Energia se esvaindo. Cuide da alimentação e sono.',
    synthesis: ['perda', 'desgaste', 'cuidado']
  },
  {
    id: 24, name: 'O Coração', symbol: '❤️',
    keywords: ['amor', 'emoção', 'sentimento'],
    meaning: 'Amor em toda a sua profundidade. Sentimentos intensos e verdadeiros. O coração fala mais alto.',
    love: 'Amor genuíno e apaixonado. Declaração de sentimentos. Parceria do coração.',
    work: 'Trabalhe com o que ama. Paixão pelo que faz traz sucesso.',
    health: 'Saúde do coração em foco. Cuide das emoções para cuidar do corpo.',
    synthesis: ['amor', 'emoção', 'paixão']
  },
  {
    id: 25, name: 'O Anel', symbol: '💍',
    keywords: ['compromisso', 'contrato', 'aliança'],
    meaning: 'Compromisso formal e aliança duradoura. Contratos assinados. União selada.',
    love: 'Noivado, casamento ou compromisso sério. O amor se formaliza.',
    work: 'Contrato importante firmado. Parceria profissional de longo prazo.',
    health: 'Comprometimento com rotina de saúde. Tratamento de longa duração.',
    synthesis: ['compromisso', 'contrato', 'aliança']
  },
  {
    id: 26, name: 'Os Livros', symbol: '📚',
    keywords: ['segredo', 'estudo', 'conhecimento'],
    meaning: 'Conhecimento oculto e segredos guardados. Estudo e pesquisa são necessários. Revelação futura.',
    love: 'Segredos no relacionamento. Algo ainda não foi revelado. Paciência.',
    work: 'Estudo e qualificação são essenciais agora. Informação privilegiada.',
    health: 'Diagnóstico ainda incompleto. Pesquise e se informe sobre sua condição.',
    synthesis: ['segredo', 'conhecimento', 'revelação']
  },
  {
    id: 27, name: 'A Carta', symbol: '✉️',
    keywords: ['mensagem', 'notícia', 'documento'],
    meaning: 'Mensagem, carta ou documento importante chega. Comunicação escrita em destaque.',
    love: 'Mensagem de amor ou notícia sentimental. Declaração por escrito.',
    work: 'Contrato, proposta ou resposta oficial a caminho.',
    health: 'Resultado de exame ou laudo médico chega em breve.',
    synthesis: ['mensagem', 'documento', 'notícia']
  },
  {
    id: 28, name: 'O Homem', symbol: '🧔',
    keywords: ['homem', 'consultante', 'masculino'],
    meaning: 'Figura masculina central na questão. Pode representar o próprio consultante ou homem importante.',
    love: 'O homem da situação amorosa. Características do parceiro.',
    work: 'Colega, chefe ou sócio masculino em destaque.',
    health: 'Saúde do homem em foco. Atenção à saúde masculina.',
    synthesis: ['masculino', 'protagonista', 'força']
  },
  {
    id: 29, name: 'A Mulher', symbol: '👩',
    keywords: ['mulher', 'consultante', 'feminino'],
    meaning: 'Figura feminina central na questão. Pode representar a própria consultante ou mulher importante.',
    love: 'A mulher da situação amorosa. Características da parceira.',
    work: 'Colega, chefe ou sócia feminina em destaque.',
    health: 'Saúde da mulher em foco. Atenção à saúde feminina.',
    synthesis: ['feminino', 'protagonista', 'intuição']
  },
  {
    id: 30, name: 'Os Lírios', symbol: '🌷',
    keywords: ['paz', 'maturidade', 'pureza'],
    meaning: 'Paz e harmonia chegam após o esforço. Maturidade e sabedoria da experiência. Pureza de intenção.',
    love: 'Amor maduro, tranquilo e harmonioso. Estabilidade sentimental.',
    work: 'Carreira madura e respeitada. Trabalho com ética e harmonia.',
    health: 'Período de paz e recuperação tranquila. Saúde estável.',
    synthesis: ['paz', 'harmonia', 'maturidade']
  },
  {
    id: 31, name: 'O Sol', symbol: '☀️',
    keywords: ['sucesso', 'clareza', 'vitalidade'],
    meaning: 'Grande sucesso e clareza total. Energia vital no seu pico. Tudo que estava escuro se ilumina.',
    love: 'Amor radiante e feliz. Período de ouro no relacionamento.',
    work: 'Sucesso pleno, reconhecimento e prosperidade. Brilhe!',
    health: 'Saúde excelente e energia abundante. Período de grande vitalidade.',
    synthesis: ['sucesso', 'clareza', 'vitalidade']
  },
  {
    id: 32, name: 'A Lua', symbol: '🌙',
    keywords: ['fama', 'intuição', 'emoção'],
    meaning: 'Reconhecimento público e fama. Emoções profundas e intuição aguçada. O inconsciente fala.',
    love: 'Amor profundo e emocional. Intuição guia o coração. Romance intenso.',
    work: 'Reconhecimento na carreira criativa. Trabalho com arte ou mistério.',
    health: 'Saúde emocional em foco. Ciclos hormonais e sono merecem atenção.',
    synthesis: ['intuição', 'emoção', 'fama']
  },
  {
    id: 33, name: 'A Chave', symbol: '🗝️',
    keywords: ['solução', 'destino', 'abertura'],
    meaning: 'A solução existe e está ao seu alcance. Porta se abre. O destino favorece. Acesso concedido.',
    love: 'Chave para o coração do outro encontrada. Relacionamento desbloqueado.',
    work: 'Solução para o problema profissional está clara. Porta de oportunidade se abre.',
    health: 'Descoberta do que estava impedindo a cura. Tratamento eficaz encontrado.',
    synthesis: ['solução', 'abertura', 'destino']
  },
  {
    id: 34, name: 'O Peixe', symbol: '🐟',
    keywords: ['dinheiro', 'fluxo', 'abundância'],
    meaning: 'Fluxo financeiro favorável. Abundância e prosperidade material. Negócios fluem bem.',
    love: 'Amor abundante e generoso. Parceiro que proporciona segurança material.',
    work: 'Finanças positivas. Negócios e investimentos fluem bem.',
    health: 'Fluidos corporais e circulação em foco. Hidrate-se e cuide do metabolismo.',
    synthesis: ['abundância', 'fluxo', 'prosperidade']
  },
  {
    id: 35, name: 'A Âncora', symbol: '⚓',
    keywords: ['estabilidade', 'perseverança', 'fixação'],
    meaning: 'Estabilidade conquistada com esforço. Perseverança que finalmente encontra porto seguro.',
    love: 'Relacionamento estável e duradouro. Amor que ancora e sustenta.',
    work: 'Posição profissional sólida e segura. Emprego estável por muito tempo.',
    health: 'Estabilidade na saúde após período difícil. Persistência cura.',
    synthesis: ['estabilidade', 'segurança', 'persistência']
  },
  {
    id: 36, name: 'A Cruz', symbol: '✝️',
    keywords: ['fardo', 'destino', 'sacrifício'],
    meaning: 'Fardo inevitável que deve ser carregado. Karma e destino em ação. Sacrifício que transforma.',
    love: 'Sacrifício pelo amor. Relacionamento que exige dedicação total.',
    work: 'Trabalho árduo e responsabilidade pesada. Vocação versus obrigação.',
    health: 'Condição crônica que exige aceitação e adaptação.',
    synthesis: ['fardo', 'destino', 'sacrifício']
  }
];

// =============================================
// TIPOS DE TIRAGEM
// =============================================
const SPREADS = {
  single: {
    name: 'Carta do Dia',
    count: 1,
    positions: ['Mensagem do Dia'],
    instruction: 'Clique na carta para revelá-la',
    description: 'Reflexão e foco para o dia de hoje'
  },
  three: {
    name: 'Linha do Tempo',
    count: 3,
    positions: ['Passado', 'Presente', 'Futuro'],
    instruction: 'Clique nas cartas da esquerda para a direita',
    description: 'Entenda de onde veio, onde está e para onde vai'
  },
  cross: {
    name: 'Cruz das 5',
    count: 5,
    positions: ['Base', 'Acima', 'Esquerda', 'Centro', 'Direita'],
    instruction: 'Revele as cartas uma a uma',
    description: 'Visão completa da situação e seus fatores'
  },
  grand: {
    name: 'Grand Tableau',
    count: 36,
    positions: null,
    instruction: 'Revele todas as cartas — clique em qualquer uma',
    description: 'O mapa completo da sua vida'
  }
};

// =============================================
// ESTADO DA APLICAÇÃO
// =============================================
let currentSpread   = null;   // tipo de tiragem ativo
let drawnCards      = [];     // cartas sorteadas
let revealedCount   = 0;      // quantas foram viradas
let currentReadingData = null; // dados para salvar

// =============================================
// PARTÍCULAS DE FUNDO
// =============================================
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.3,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    a: Math.random()
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${p.a * 0.5})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }

  draw();
  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

initParticles();

// =============================================
// NAVEGAÇÃO ENTRE TELAS
// =============================================
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  if (name === 'history') renderHistory();
  window.scrollTo(0, 0);
}

// =============================================
// INICIAR LEITURA
// =============================================
function startReading(spreadType) {
  currentSpread  = spreadType;
  revealedCount  = 0;
  const spread   = SPREADS[spreadType];

  // Embaralha e retira as cartas necessárias
  const shuffled = [...DECK].sort(() => Math.random() - 0.5);
  drawnCards     = shuffled.slice(0, spread.count);

  // Atualiza o header
  document.getElementById('reading-title').textContent       = spread.name;
  document.getElementById('reading-instruction').textContent = spread.instruction;

  // Esconde interpretação anterior
  const interp = document.getElementById('interpretation');
  interp.classList.add('hidden');

  // Renderiza as cartas
  renderSpread();

  showScreen('reading');
}

// =============================================
// RENDERIZAR CARTAS NO LAYOUT
// =============================================
function renderSpread() {
  const area = document.getElementById('spread-area');
  area.className = 'spread-area';

  if (currentSpread === 'cross') {
    area.classList.add('layout-cross');
    renderCross(area);
  } else if (currentSpread === 'grand') {
    area.classList.add('layout-grand');
    renderGrand(area);
  } else {
    area.innerHTML = drawnCards.map((card, i) =>
      buildCardHTML(card, i, SPREADS[currentSpread].positions[i])
    ).join('');
  }
}

// Layout Cruz das 5 (posição em grid)
function renderCross(area) {
  const positions = ['base', 'top', 'left', 'center', 'right'];
  const posNames  = ['Base', 'Influências acima', 'Passado', 'Centro', 'Futuro'];
  const areas     = ['. bottom .', '. top .', 'left center right', '', ''];

  area.innerHTML = drawnCards.map((card, i) => `
    <div class="card-wrap" style="grid-area: ${
      ['bottom','top','left','center','right'][i]
    }">
      ${buildCardInner(card, i)}
      <div class="pos-label">${posNames[i]}</div>
    </div>`).join('');
}

// Grand Tableau — 9 colunas × 4 linhas
function renderGrand(area) {
  area.innerHTML = drawnCards.map((card, i) => `
    <div class="card-scene small" id="scene-${i}" onclick="flipCard(${i})">
      <div class="card-inner" id="card-${i}">
        <div class="card-face card-back">
          <span class="card-back-sigil">✦</span>
        </div>
        <div class="card-face card-front" onclick="if(this.closest('.card-inner').classList.contains('flipped')) openCardModal(${card.id - 1})">
          <div class="card-number">${card.id}</div>
          <div class="card-symbol">${card.symbol}</div>
          <div class="card-name-text">${card.name}</div>
        </div>
      </div>
    </div>`).join('');
}

// Constrói o HTML de uma carta com label posicional
function buildCardHTML(card, index, posLabel) {
  return `
    <div class="card-wrap">
      ${buildCardInner(card, index)}
      ${posLabel ? `<div class="pos-label">${posLabel}</div>` : ''}
    </div>`;
}

// Constrói apenas o card-scene
function buildCardInner(card, index) {
  return `
    <div class="card-scene" id="scene-${index}" onclick="flipCard(${index})">
      <div class="card-inner" id="card-${index}">
        <div class="card-face card-back">
          <span class="card-back-sigil">✦</span>
        </div>
        <div class="card-face card-front" onclick="if(this.closest('.card-inner').classList.contains('flipped')) { event.stopPropagation(); openCardModal(${card.id - 1}); }">
          <div class="card-number">Nº ${card.id}</div>
          <div class="card-symbol">${card.symbol}</div>
          <div class="card-name-text">${card.name}</div>
          <div class="card-keywords-text">${card.keywords.join(' · ')}</div>
        </div>
      </div>
    </div>`;
}

// =============================================
// VIRAR CARTA
// =============================================
function flipCard(index) {
  const inner = document.getElementById('card-' + index);
  if (!inner || inner.classList.contains('flipped')) return;

  inner.classList.add('flipped');
  revealedCount++;

  const total = drawnCards.length;
  const countToShow = currentSpread === 'grand' ? Math.ceil(total * 0.6) : total;

  document.getElementById('reading-instruction').textContent =
    revealedCount >= total
      ? 'Clique em uma carta para ver os detalhes'
      : `${revealedCount} de ${total} reveladas`;

  // Mostra interpretação quando suficientes cartas foram viradas
  if (revealedCount >= countToShow) {
    setTimeout(() => showInterpretation(), 500);
  }
}

// =============================================
// INTERPRETAÇÃO
// =============================================
function showInterpretation() {
  const spread = SPREADS[currentSpread];
  const interp = document.getElementById('interpretation');
  const body   = document.getElementById('interp-body');

  // Para Grand Tableau, usa as primeiras 9 cartas como interpretação
  const cardsForInterp = currentSpread === 'grand' ? drawnCards.slice(0, 9) : drawnCards;

  let html = '';

  cardsForInterp.forEach((card, i) => {
    const posName = spread.positions ? spread.positions[i] : `Posição ${i + 1}`;
    html += `
      <div class="interp-card">
        <div class="interp-pos">${posName.toUpperCase()}</div>
        <div class="interp-card-name">${card.symbol} ${card.name}</div>
        <div class="interp-card-keys">${card.keywords.join(' · ')}</div>
        <div class="interp-card-text">${card.meaning}</div>
      </div>`;
  });

  // Síntese baseada nas combinações
  const synthesis = generateSynthesis(cardsForInterp);
  html += `
    <div class="interp-synthesis">
      <h4>SÍNTESE DA TIRAGEM</h4>
      <p>${synthesis}</p>
    </div>`;

  body.innerHTML = html;
  interp.classList.remove('hidden');

  // Salva dados para uso posterior
  currentReadingData = {
    spread: spread.name,
    cards: cardsForInterp,
    synthesis,
    date: new Date().toISOString()
  };

  interp.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Gera texto de síntese baseado nas energias das cartas
function generateSynthesis(cards) {
  const themes = cards.flatMap(c => c.synthesis);

  const positives = ['sucesso', 'amor', 'sorte', 'esperança', 'paz', 'clareza', 'abundância', 'solução', 'alegria', 'estabilidade'];
  const challenges = ['obstáculo', 'conflito', 'perda', 'confusão', 'cuidado', 'fardo', 'isolamento', 'desgaste'];

  const posCount = themes.filter(t => positives.includes(t)).length;
  const chalCount = themes.filter(t => challenges.includes(t)).length;

  const uniqueThemes = [...new Set(themes)].slice(0, 4).join(', ');

  if (posCount > chalCount * 2) {
    return `A tiragem revela um período de energia positiva e expansão. Os temas centrais de ${uniqueThemes} indicam que o universo está alinhado com seus desejos. O caminho está aberto — avance com confiança e gratidão.`;
  } else if (chalCount > posCount) {
    return `As cartas revelam um período de aprendizado e superação. Os temas de ${uniqueThemes} mostram que há obstáculos a enfrentar — mas cada desafio carrega em si a semente da transformação. A força necessária já existe em você.`;
  } else {
    return `A tiragem mostra um momento de equilíbrio entre desafios e oportunidades. Os temas de ${uniqueThemes} indicam uma fase de transição: o que você semeia agora colherá nos próximos ciclos. Seja intencional com suas escolhas.`;
  }
}

// =============================================
// MODAL DE DETALHE DA CARTA
// =============================================
function openCardModal(deckIndex) {
  const card = DECK[deckIndex];
  document.getElementById('modal-card-symbol').textContent = card.symbol;
  document.getElementById('modal-card-name').textContent   = card.name;
  document.getElementById('modal-card-number').textContent = `Arcano Nº ${card.id} · Lenormand`;
  document.getElementById('modal-meaning').textContent     = card.meaning;
  document.getElementById('modal-love').textContent        = card.love;
  document.getElementById('modal-work').textContent        = card.work;
  document.getElementById('modal-health').textContent      = card.health;

  document.getElementById('modal-keywords').innerHTML = card.keywords
    .map(k => `<span class="kw-tag">${k}</span>`).join('');

  document.getElementById('card-modal').classList.add('open');
}

function closeCardModal(e) {
  if (!e || e.target.id === 'card-modal' || e.currentTarget?.classList?.contains('modal-close')) {
    document.getElementById('card-modal').classList.remove('open');
  }
}

// =============================================
// SALVAR LEITURA
// =============================================
function saveReading() {
  if (!currentReadingData) return;
  const history = JSON.parse(localStorage.getItem('lenormand_history') || '[]');
  history.unshift(currentReadingData);
  // Guarda no máximo 20 leituras
  localStorage.setItem('lenormand_history', JSON.stringify(history.slice(0, 20)));
  showToast('✦ Leitura salva com sucesso!');
}

// =============================================
// COPIAR LEITURA
// =============================================
function copyReading() {
  if (!currentReadingData) return;
  const d = currentReadingData;
  let text = `✦ LEITURA LENORMAND — ${d.spread}\n`;
  text += `${new Date(d.date).toLocaleDateString('pt-BR')}\n\n`;
  d.cards.forEach((card, i) => {
    const pos = SPREADS[currentSpread]?.positions?.[i] || `Posição ${i+1}`;
    text += `${pos.toUpperCase()}: ${card.name}\n${card.meaning}\n\n`;
  });
  text += `SÍNTESE: ${d.synthesis}`;

  navigator.clipboard.writeText(text).then(() => {
    showToast('Copiado para a área de transferência!');
  });
}

// =============================================
// HISTÓRICO
// =============================================
function renderHistory() {
  const history = JSON.parse(localStorage.getItem('lenormand_history') || '[]');
  const list    = document.getElementById('history-list');
  const empty   = document.getElementById('history-empty');

  if (history.length === 0) {
    list.innerHTML   = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  list.innerHTML = history.map((r, i) => `
    <div class="history-item">
      <div class="history-item-header">
        <span class="history-spread-name">✦ ${r.spread}</span>
        <span class="history-date">${new Date(r.date).toLocaleDateString('pt-BR', { day:'2-digit', month:'long', year:'numeric' })}</span>
      </div>
      <div class="history-cards-preview">${r.cards.map(c => c.symbol).join(' ')}</div>
      <div style="font-size:0.75rem;color:var(--muted);margin-bottom:6px">
        ${r.cards.map(c => c.name).join(' · ')}
      </div>
      <div class="history-synthesis">${r.synthesis}</div>
    </div>`).join('');
}

function clearHistory() {
  if (!confirm('Tem certeza que deseja apagar todo o histórico?')) return;
  localStorage.removeItem('lenormand_history');
  renderHistory();
  showToast('Histórico apagado.');
}

// =============================================
// TOAST
// =============================================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}