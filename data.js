// Treinos padrão, vindos do documento "Treino full-body em casa — 3x por semana".
// O app usa isto quando a pessoa ainda não editou nada; as edições ficam salvas à parte.
window.DEFAULTS = {
  sched: { 1: 'A', 3: 'B', 5: 'C' }, // 0 = domingo … 6 = sábado
  plans: [
    {
      id: 'A', name: 'Treino A', color: '#f05a0e',
      focus: 'Agachamento, supino reto, remada unilateral, extensora',
      exercises: [
        { id: 'a1', name: 'Agachamento goblet com halter', sets: 3, reps: '10–15', note: 'descida de 3 segundos · 1 halter de 10 kg', img: 'a1',
          steps: ['Segure um halter na vertical, junto ao peito, com as duas mãos.', 'Pés um pouco mais abertos que o quadril, pontas levemente para fora.', 'Desça sentando entre os calcanhares, peito aberto e costas retas, até a coxa ficar paralela ao chão (ou o mais baixo que conseguir sem arredondar a lombar).', 'Pause 1 segundo e suba empurrando o chão com o pé inteiro.'],
          care: 'joelhos acompanham a direção das pontas dos pés, sem cair para dentro.' },
        { id: 'a2', name: 'Supino reto com halteres', sets: 3, reps: '8–12', note: 'banco reto', img: 'a2',
          steps: ['Deite no banco com um halter em cada mão, pés firmes no chão.', 'Comece com os braços estendidos acima do peito.', 'Desça os halteres até a altura do peito, cotovelos a cerca de 45° do corpo (não abertos em “T”).', 'Empurre de volta para cima, aproximando levemente os halteres no topo.'],
          care: 'mantenha as escápulas “guardadas” para trás e para baixo, sem tirar os ombros do banco.' },
        { id: 'a3', name: 'Remada unilateral com halter apoiado no banco', sets: 3, reps: '10–12 cada lado', note: '', img: 'a3',
          steps: ['Apoie a mão e o joelho esquerdos no banco; pé direito no chão.', 'Costas retas, quase paralelas ao chão, halter na mão direita com o braço estendido.', 'Puxe o halter em direção ao quadril, levando o cotovelo para trás e perto do corpo.', 'Aperte as costas 1 segundo no topo e desça controlando. Troque de lado.'],
          care: 'não gire o tronco para ajudar a puxar.' },
        { id: 'a4', name: 'Elevação lateral', sets: 3, reps: '12–15', note: 'carga leve (3 a 6 kg)', img: 'a4',
          steps: ['Em pé, um halter em cada mão ao lado do corpo, cotovelos levemente dobrados.', 'Eleve os braços para os lados até a altura dos ombros, como se derramasse água de uma jarra.', 'Desça devagar, em 2 a 3 segundos.'],
          care: 'não balance o corpo nem encolha os ombros em direção às orelhas.' },
        { id: 'a5', name: 'Cadeira extensora no banco', sets: 3, reps: '12–15', note: 'pausa de 1 segundo no topo', img: 'a5',
          steps: ['Encaixe anilhas no suporte das pernas do banco (ou use o elástico).', 'Sente na ponta do banco, com a parte de trás dos joelhos na beirada e os tornozelos atrás do rolo da frente.', 'Estenda as pernas até ficarem retas, contraindo a coxa.', 'Segure 1 segundo e desça devagar.'],
          care: 'segure nas laterais do banco para não levantar o quadril.' },
        { id: 'a6', name: 'Prancha', sets: 3, reps: '30–45 segundos', note: '', img: 'a6',
          steps: ['Apoie os antebraços no chão, cotovelos abaixo dos ombros.', 'Estenda as pernas e apoie as pontas dos pés.', 'Mantenha o corpo em linha reta da cabeça aos calcanhares, contraindo abdômen e glúteos.'],
          care: 'não deixe o quadril cair nem empinar.' }
      ]
    },
    {
      id: 'B', name: 'Treino B', color: '#2a7de1',
      focus: 'Terra romeno, supino inclinado, remada com barra, búlgaro',
      exercises: [
        { id: 'b1', name: 'Levantamento terra romeno com barra', sets: 3, reps: '10–12', note: 'descida de 3 segundos · barra montada (até ~20 kg)', img: 'b1',
          steps: ['Em pé, barra na frente das coxas, pegada na largura dos ombros, joelhos levemente dobrados.', 'Empurre o quadril para trás, deixando a barra deslizar rente às coxas até a altura das canelas.', 'Pare quando sentir o alongamento atrás da coxa, sem arredondar as costas.', 'Volte empurrando o quadril para frente e contraindo os glúteos.'],
          care: 'coluna neutra o tempo todo; a barra nunca se afasta das pernas.' },
        { id: 'b2', name: 'Supino inclinado com halteres', sets: 3, reps: '10–12', note: 'banco a 30–45°', img: 'b2',
          steps: ['Ajuste o encosto do banco na inclinação baixa (30 a 45°).', 'Deite com um halter em cada mão, braços estendidos acima da parte de cima do peito.', 'Desça os halteres até a linha do peito, cotovelos a cerca de 45° do corpo.', 'Empurre de volta para cima.'],
          care: 'pés firmes no chão e lombar apoiada no encosto.' },
        { id: 'b3', name: 'Remada curvada com barra', sets: 3, reps: '10–12', note: '', img: 'b3',
          steps: ['Em pé, segure a barra com as palmas para baixo, mãos na largura dos ombros.', 'Incline o tronco à frente uns 45°, joelhos dobrados, costas retas, barra pendurada abaixo dos ombros.', 'Puxe a barra em direção ao umbigo, levando os cotovelos para trás.', 'Aperte as costas 1 segundo e desça controlando.'],
          care: 'não use impulso do tronco; se a lombar cansar antes das costas, apoie o peito no banco inclinado e use halteres.' },
        { id: 'b4', name: 'Agachamento búlgaro', sets: 3, reps: '8–10 cada perna', note: 'halteres de 5 a 10 kg', img: 'b4',
          steps: ['Fique de costas para o banco, a cerca de dois passos dele, e apoie o peito do pé de trás no assento.', 'Com um halter em cada mão, desça dobrando o joelho da frente até a coxa ficar quase paralela ao chão.', 'Suba empurrando com o calcanhar da perna da frente.', 'Faça todas as repetições de um lado e troque.'],
          care: 'comece sem peso até achar a distância certa do banco; o joelho da frente não deve ir muito à frente da ponta do pé.' },
        { id: 'b5', name: 'Rosca Scott', sets: 3, reps: '10–12', note: 'no apoio do banco', img: 'b5',
          steps: ['Sente no banco com a parte de trás dos braços apoiada na almofada do Scott.', 'Segure a barra (ou um halter) com as palmas para cima, braços quase estendidos.', 'Suba a carga dobrando os cotovelos, sem tirar os braços da almofada.', 'Desça devagar até quase estender, sem travar o cotovelo.'],
          care: 'na descida, controle o peso; é aqui que o cotovelo pode se machucar.' },
        { id: 'b6', name: 'Elevação de pernas deitado no banco', sets: 3, reps: '10–15', note: '', img: 'b6',
          steps: ['Deite de costas no banco reto e segure firme atrás da cabeça, na borda ou no apoio.', 'Pernas estendidas (ou levemente dobradas para facilitar), começando quase na linha do banco.', 'Eleve as pernas até apontarem para o teto, tirando levemente o quadril do banco no final.', 'Desça devagar sem deixar a lombar sair do banco.'],
          care: 'se sentir a lombar, dobre os joelhos.' }
      ]
    },
    {
      id: 'C', name: 'Treino C', color: '#0f9d8a',
      focus: 'Desenvolvimento, pullover, flexora, ponte de glúteo',
      exercises: [
        { id: 'c1', name: 'Agachamento sumô com halter', sets: 3, reps: '12–15', note: 'descida de 3 segundos · 1 halter de 10 kg', img: 'c1',
          steps: ['Pés bem afastados (mais que a largura dos ombros), pontas viradas para fora.', 'Segure um halter com as duas mãos, braços estendidos à frente do quadril.', 'Desça dobrando os joelhos para os lados, tronco ereto, até o halter quase tocar o chão.', 'Suba contraindo glúteos e parte interna das coxas.'],
          care: 'joelhos sempre na direção das pontas dos pés.' },
        { id: 'c2', name: 'Desenvolvimento com halteres sentado', sets: 3, reps: '8–12', note: 'encosto do banco quase vertical (75–90°)', img: 'c2',
          steps: ['Sente com as costas apoiadas no encosto, um halter em cada mão na altura dos ombros, palmas para frente.', 'Empurre os halteres para cima até quase estender os braços.', 'Desça devagar até a altura das orelhas ou do queixo.'],
          care: 'não arqueie a lombar para empurrar; contraia o abdômen.' },
        { id: 'c3', name: 'Pullover com halter', sets: 3, reps: '10–12', note: 'banco reto', img: 'c3',
          steps: ['Deite no banco e segure um halter com as duas mãos acima do peito, braços quase estendidos.', 'Leve o halter para trás da cabeça num arco, cotovelos levemente dobrados, até sentir alongar o peito e as costas.', 'Volte pelo mesmo arco até acima do peito.'],
          care: 'só desça até onde os ombros ficam confortáveis; costelas “fechadas”, sem arquear as costas.' },
        { id: 'c4', name: 'Mesa flexora no banco', sets: 3, reps: '12–15', note: 'pausa de 1 segundo no topo', img: 'c4',
          steps: ['Deite de bruços no banco reto com os joelhos logo após a borda e os calcanhares sob o rolo de trás.', 'Segure no banco e dobre os joelhos, trazendo os calcanhares em direção aos glúteos.', 'Segure 1 segundo e desça devagar.'],
          care: 'quadril colado no banco; se o equipamento não tiver flexora, use o elástico preso a algo fixo.' },
        { id: 'c5', name: 'Tríceps francês com halter', sets: 3, reps: '10–12', note: 'deitado no banco', img: 'c5',
          steps: ['Deite no banco segurando um halter com as duas mãos acima do peito, braços estendidos.', 'Mantendo os cotovelos apontados para o teto, dobre-os e leve o halter para trás da cabeça.', 'Estenda os cotovelos voltando à posição inicial.'],
          care: 'os cotovelos não devem abrir para os lados.' },
        { id: 'c6', name: 'Ponte de glúteo com apoio no banco (hip thrust)', sets: 3, reps: '12–15', note: 'pausa de 2 segundos no topo', img: 'c6',
          steps: ['Sente no chão com a parte de cima das costas apoiada na lateral do banco.', 'Apoie a barra (com uma toalha dobrada) ou um halter sobre o quadril; pés firmes no chão, joelhos dobrados.', 'Suba o quadril até o tronco ficar alinhado com as coxas, contraindo forte os glúteos.', 'Segure 2 segundos e desça.'],
          care: 'no topo, o queixo fica levemente para baixo e as costelas não abrem.' }
      ]
    }
  ],
  warmup: [
    ['Marcha ou polichinelo', '2 minutos, para esquentar o corpo.'],
    ['Rotação de ombros e braços', '10 para frente e 10 para trás.'],
    ['Agachamento sem peso', '10 repetições lentas.'],
    ['Dobradiça de quadril (bom-dia sem peso)', '10 repetições, mãos na cintura, empurrando o quadril para trás.'],
    ['Remada e abertura com elástico do banco', '15 repetições leves.'],
    ['Série de aproximação', 'no primeiro exercício do dia, faça 1 série de 10 com metade da carga.']
  ],
  // Ilustrações disponíveis para escolher ao editar um exercício
  images: {
    a1: 'Agachamento goblet', a2: 'Supino reto', a3: 'Remada unilateral', a4: 'Elevação lateral', a5: 'Extensora', a6: 'Prancha',
    b1: 'Terra romeno', b2: 'Supino inclinado', b3: 'Remada curvada', b4: 'Agachamento búlgaro', b5: 'Rosca Scott', b6: 'Elevação de pernas',
    c1: 'Agachamento sumô', c2: 'Desenvolvimento', c3: 'Pullover', c4: 'Mesa flexora', c5: 'Tríceps francês', c6: 'Ponte de glúteo'
  }
};
