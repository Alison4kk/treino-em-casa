// Treinos padrão: foco em peito, bíceps, tríceps e abdômen, com um exercício de perna por treino.
// bi: true = fazer em bi-set com o exercício seguinte.
// O app usa isto quando a pessoa ainda não editou nada; as edições ficam salvas à parte.
window.DEFAULTS = {
  sched: { 1: 'A', 3: 'B', 5: 'C' }, // 0 = domingo … 6 = sábado
  plans: [
    {
      id: 'A', name: 'Treino A', color: '#f05a0e',
      focus: 'Supino reto, crucifixo, rosca Scott + tríceps francês, abdômen',
      exercises: [
        { id: 'supino-reto', name: 'Supino reto com halteres', sets: 4, reps: '8–12', note: 'banco reto · descida de 3 segundos', img: 'a2',
          steps: ['Deite no banco com um halter em cada mão, pés firmes no chão.', 'Comece com os braços estendidos acima do peito.', 'Desça os halteres até a altura do peito, cotovelos a cerca de 45° do corpo (não abertos em “T”).', 'Empurre de volta para cima, aproximando levemente os halteres no topo.'],
          care: 'mantenha as escápulas “guardadas” para trás e para baixo, sem tirar os ombros do banco.' },
        { id: 'crucifixo', name: 'Crucifixo reto com halteres', sets: 3, reps: '12–15', note: 'carga leve a média', img: 'crucifixo',
          steps: ['Deite no banco reto com um halter em cada mão, braços estendidos acima do peito e palmas viradas uma para a outra.', 'Com os cotovelos levemente dobrados e fixos, abra os braços em arco até sentir o peito alongar, com os halteres perto da altura do banco.', 'Volte pelo mesmo arco, como se abraçasse uma árvore, e aperte o peito no topo.'],
          care: 'desça só até onde o ombro fica confortável; o cotovelo não dobra mais durante o movimento.' },
        { id: 'rosca-scott', name: 'Rosca Scott com barra', sets: 3, reps: '10–12', note: 'no apoio do banco', img: 'b5', bi: true,
          steps: ['Sente no banco com a parte de trás dos braços apoiada na almofada do Scott.', 'Segure a barra (ou um halter) com as palmas para cima, braços quase estendidos.', 'Suba a carga dobrando os cotovelos, sem tirar os braços da almofada.', 'Desça devagar até quase estender, sem travar o cotovelo.'],
          care: 'na descida, controle o peso; é aqui que o cotovelo pode se machucar.' },
        { id: 'triceps-frances', name: 'Tríceps francês com halteres', sets: 3, reps: '10–12', note: 'deitado no banco', img: 'c5',
          steps: ['Deite no banco com um halter em cada mão, palmas viradas uma para a outra, braços estendidos acima do peito.', 'Mantendo os cotovelos apontados para o teto, dobre-os e leve os halteres para os lados da cabeça.', 'Estenda os cotovelos voltando à posição inicial.'],
          care: 'os cotovelos não devem abrir para os lados.' },
        { id: 'goblet', name: 'Agachamento goblet com halter', sets: 3, reps: '12–15', note: 'descida de 3 segundos · 1 halter de 10 kg', img: 'a1',
          steps: ['Segure um halter na vertical, junto ao peito, com as duas mãos.', 'Pés um pouco mais abertos que o quadril, pontas levemente para fora.', 'Desça sentando entre os calcanhares, peito aberto e costas retas, até a coxa ficar paralela ao chão (ou o mais baixo que conseguir sem arredondar a lombar).', 'Pause 1 segundo e suba empurrando o chão com o pé inteiro.'],
          care: 'joelhos acompanham a direção das pontas dos pés, sem cair para dentro.' },
        { id: 'crunch', name: 'Abdominal crunch', sets: 3, reps: '15–20', note: 'halter no peito quando ficar fácil', img: 'crunch',
          steps: ['Deite de costas no chão com as panturrilhas apoiadas no banco (ou joelhos dobrados e pés no chão).', 'Cruze as mãos no peito ou apoie-as de leve atrás da cabeça, sem puxar o pescoço.', 'Enrole o tronco tirando as escápulas do chão, aproximando as costelas do quadril.', 'Segure 1 segundo e desça devagar.'],
          care: 'a lombar fica no chão; o movimento é curto, não é sentar.' },
        { id: 'prancha', name: 'Prancha', sets: 3, reps: '30–45 segundos', note: '', img: 'a6',
          steps: ['Apoie os antebraços no chão, cotovelos abaixo dos ombros.', 'Estenda as pernas e apoie as pontas dos pés.', 'Mantenha o corpo em linha reta da cabeça aos calcanhares, contraindo abdômen e glúteos.'],
          care: 'não deixe o quadril cair nem empinar.' }
      ]
    },
    {
      id: 'B', name: 'Treino B', color: '#2a7de1',
      focus: 'Supino inclinado, flexão, rosca martelo + mergulho, búlgaro, abdômen',
      exercises: [
        { id: 'supino-inclinado', name: 'Supino inclinado com halteres', sets: 4, reps: '8–12', note: 'banco a 30–45°', img: 'b2',
          steps: ['Ajuste o encosto do banco na inclinação baixa (30 a 45°).', 'Deite com um halter em cada mão, braços estendidos acima da parte de cima do peito.', 'Desça os halteres até a linha do peito, cotovelos a cerca de 45° do corpo.', 'Empurre de volta para cima.'],
          care: 'pés firmes no chão e lombar apoiada no encosto.' },
        { id: 'flexao', name: 'Flexão de braço', sets: 3, reps: 'até faltarem 2 repetições', note: 'mãos no banco facilita · pés no banco dificulta', img: 'flexao',
          steps: ['Mãos no chão um pouco mais abertas que os ombros, corpo em linha reta da cabeça aos calcanhares.', 'Desça o peito até perto do chão, cotovelos a cerca de 45° do corpo.', 'Empurre o chão até estender os braços.'],
          care: 'não deixe o quadril cair; se não sair 8 repetições boas, apoie as mãos no banco ou os joelhos no chão.' },
        { id: 'rosca-martelo', name: 'Rosca martelo com halteres', sets: 3, reps: '10–12', note: 'em pé', img: 'rosca-martelo', bi: true,
          steps: ['Em pé, um halter em cada mão ao lado do corpo, palmas viradas uma para a outra.', 'Dobre os cotovelos e suba os halteres até a altura dos ombros, mantendo as palmas para dentro.', 'Desça devagar até estender os braços.'],
          care: 'cotovelos colados ao corpo e sem balançar o tronco.' },
        { id: 'mergulho', name: 'Mergulho no banco (tríceps)', sets: 3, reps: '10–15', note: 'joelhos dobrados facilita · pernas esticadas dificulta', img: 'mergulho',
          steps: ['Sente na borda do banco com as mãos apoiadas ao lado do quadril, dedos para a frente.', 'Tire o quadril do banco e apoie os pés no chão à frente, joelhos dobrados.', 'Desça dobrando os cotovelos para trás até cerca de 90°, com as costas perto do banco.', 'Empurre até estender os braços.'],
          care: 'não passe de 90° e mantenha os ombros longe das orelhas; se o ombro doer, troque por outro exercício de tríceps.' },
        { id: 'bulgaro', name: 'Agachamento búlgaro', sets: 3, reps: '8–10 cada perna', note: 'halteres de 5 a 10 kg', img: 'b4',
          steps: ['Fique de costas para o banco, a cerca de dois passos dele, e apoie o peito do pé de trás no assento.', 'Com um halter em cada mão, desça dobrando o joelho da frente até a coxa ficar quase paralela ao chão.', 'Suba empurrando com o calcanhar da perna da frente.', 'Faça todas as repetições de um lado e troque.'],
          care: 'comece sem peso até achar a distância certa do banco; o joelho da frente não deve ir muito à frente da ponta do pé.' },
        { id: 'elevacao-pernas', name: 'Elevação de pernas deitado no banco', sets: 3, reps: '12–15', note: '', img: 'b6',
          steps: ['Deite de costas no banco reto e segure firme atrás da cabeça, na borda ou no apoio.', 'Pernas estendidas (ou levemente dobradas para facilitar), começando quase na linha do banco.', 'Eleve as pernas até apontarem para o teto, tirando levemente o quadril do banco no final.', 'Desça devagar sem deixar a lombar sair do banco.'],
          care: 'se sentir a lombar, dobre os joelhos.' },
        { id: 'bicicleta', name: 'Abdominal bicicleta', sets: 3, reps: '20 (10 cada lado)', note: 'devagar e controlado', img: 'bicicleta',
          steps: ['Deite de costas, mãos leves atrás da cabeça, pernas elevadas com os joelhos dobrados a 90°.', 'Leve o cotovelo direito em direção ao joelho esquerdo enquanto estende a perna direita.', 'Troque de lado, como se pedalasse, girando o tronco.'],
          care: 'não puxe a cabeça com as mãos; a rotação vem do tronco.' }
      ]
    },
    {
      id: 'C', name: 'Treino C', color: '#0f9d8a',
      focus: 'Supino fechado com barra, pullover, rosca concentrada + tríceps acima da cabeça, terra romeno, abdômen',
      exercises: [
        { id: 'supino-fechado', name: 'Supino fechado com barra', sets: 4, reps: '10–12', note: 'barra montada (até ~20 kg) · mãos na largura dos ombros', img: 'supino-fechado',
          steps: ['Deite no banco reto, pés firmes no chão, e segure a barra com as mãos na largura dos ombros (mais fechado que no supino normal).', 'Comece com os braços estendidos, barra acima do peito.', 'Desça a barra até a parte de baixo do peito, cotovelos rentes ao corpo.', 'Empurre de volta até estender os braços.'],
          care: 'não feche demais as mãos (isso força o punho) e não deixe os cotovelos abrirem.' },
        { id: 'pullover', name: 'Pullover com halter', sets: 3, reps: '12', note: 'banco reto', img: 'c3',
          steps: ['Deite no banco e segure um halter com as duas mãos acima do peito, braços quase estendidos.', 'Leve o halter para trás da cabeça num arco, cotovelos levemente dobrados, até sentir alongar o peito e as costas.', 'Volte pelo mesmo arco até acima do peito.'],
          care: 'só desça até onde os ombros ficam confortáveis; costelas “fechadas”, sem arquear as costas.' },
        { id: 'rosca-concentrada', name: 'Rosca concentrada', sets: 3, reps: '10–12 cada braço', note: 'sentado na ponta do banco', img: 'rosca-concentrada', bi: true,
          steps: ['Sente na ponta do banco, pernas afastadas, com um halter em uma mão.', 'Apoie a parte de trás do braço na parte interna da coxa, braço estendido.', 'Suba o halter dobrando só o cotovelo e aperte o bíceps no topo.', 'Desça devagar. Faça todas as repetições e troque de braço.'],
          care: 'o braço não sai da coxa e o tronco não ajuda.' },
        { id: 'triceps-cima', name: 'Tríceps acima da cabeça com halter', sets: 3, reps: '10–12', note: 'sentado, encosto do banco na vertical', img: 'triceps-cima',
          steps: ['Sente com as costas apoiadas no encosto e segure um halter com as duas mãos acima da cabeça, pela anilha de cima.', 'Com os cotovelos apontados para a frente e perto da cabeça, desça o halter atrás da nuca.', 'Estenda os cotovelos até os braços ficarem retos.'],
          care: 'confira se as anilhas estão bem presas e não arqueie a lombar.' },
        { id: 'terra-romeno', name: 'Levantamento terra romeno com barra', sets: 3, reps: '10–12', note: 'descida de 3 segundos · barra montada (até ~20 kg)', img: 'b1',
          steps: ['Em pé, barra na frente das coxas, pegada na largura dos ombros, joelhos levemente dobrados.', 'Empurre o quadril para trás, deixando a barra deslizar rente às coxas até a altura das canelas.', 'Pare quando sentir o alongamento atrás da coxa, sem arredondar as costas.', 'Volte empurrando o quadril para frente e contraindo os glúteos.'],
          care: 'coluna neutra o tempo todo; a barra nunca se afasta das pernas.' },
        { id: 'prancha-lateral', name: 'Prancha lateral', sets: 3, reps: '20–30 segundos cada lado', note: '', img: 'prancha-lateral',
          steps: ['Deite de lado apoiado no antebraço, cotovelo abaixo do ombro, pernas estendidas e pés um sobre o outro.', 'Eleve o quadril até o corpo formar uma linha reta.', 'Segure o tempo indicado e troque de lado.'],
          care: 'quadril alto, sem girar o tronco; apoiar os joelhos no chão facilita.' },
        { id: 'dead-bug', name: 'Dead bug', sets: 3, reps: '10 cada lado', note: 'devagar, lombar colada no chão', img: 'dead-bug',
          steps: ['Deite de costas com os braços estendidos para o teto e quadris e joelhos dobrados a 90°.', 'Encoste a lombar no chão contraindo o abdômen.', 'Estenda ao mesmo tempo o braço direito para trás e a perna esquerda para a frente, sem tocar o chão.', 'Volte e troque de lado.'],
          care: 'se a lombar sair do chão, encurte o movimento.' }
      ]
    }
  ],
  warmup: [
    ['Marcha ou polichinelo', '2 minutos, para esquentar o corpo.'],
    ['Rotação de ombros e braços', '10 para frente e 10 para trás.'],
    ['Agachamento sem peso', '10 repetições lentas.'],
    ['Flexão com as mãos no banco', '10 repetições lentas, para aquecer peito, ombros e tríceps.'],
    ['Remada e abertura com elástico do banco', '15 repetições leves.'],
    ['Série de aproximação', 'no primeiro exercício do dia, faça 1 série de 10 com metade da carga.']
  ],
  // Ilustrações disponíveis para escolher ao editar um exercício (img/<id>.webp).
  // Exercícios cujo img ainda não está aqui mostram o código no lugar da figura.
  images: {
    a1: 'Agachamento goblet', a2: 'Supino reto', a3: 'Remada unilateral', a4: 'Elevação lateral', a5: 'Extensora', a6: 'Prancha',
    b1: 'Terra romeno', b2: 'Supino inclinado', b3: 'Remada curvada', b4: 'Agachamento búlgaro', b5: 'Rosca Scott', b6: 'Elevação de pernas',
    c1: 'Agachamento sumô', c2: 'Desenvolvimento', c3: 'Pullover', c4: 'Mesa flexora', c5: 'Tríceps francês', c6: 'Ponte de glúteo',
    crucifixo: 'Crucifixo', crunch: 'Abdominal crunch', flexao: 'Flexão de braço', 'rosca-martelo': 'Rosca martelo', mergulho: 'Mergulho no banco',
    bicicleta: 'Abdominal bicicleta', 'supino-fechado': 'Supino fechado', 'rosca-concentrada': 'Rosca concentrada', 'triceps-cima': 'Tríceps acima da cabeça',
    'prancha-lateral': 'Prancha lateral', 'dead-bug': 'Dead bug'
  }
};
