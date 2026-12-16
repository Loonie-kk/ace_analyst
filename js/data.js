/* ==========================================================================
   BANCO DE DADOS COMPLETO: 4 ARCOS / 20 CASOS DE LEVANTAMENTO DE REQUISITOS
   ========================================================================== */
const ARCS = [
  'Arco 1 — Fundamentos',
  'Arco 2 — Técnicas de Elicitação',
  'Arco 3 — Análise e Priorização',
  'Arco 4 — Validação e Gestão'
];

const CASES = [
  // ==================== ARCO 1: FUNDAMENTOS ====================
  {
    id: 1, arc: 0, title: 'O Mistério do Escopo', concept: 'O que é Levantamento de Requisitos', char: 'ricardo',
    intro: 'O novo aplicativo da empresa foi descartado no dia do lançamento! Examine as 3 pistas na sala.',
    clues: [
      { icon: '💻', name: 'Código Sem Planejamento', desc: 'Os devs começaram a programar no dia 1 sem saber qual problema o cliente queria resolver.' },
      { icon: '☕', name: 'Caneca de Café', desc: 'Uma caneca escrito "Eu amo segunda-feira". Não parece ter relação com o erro do projeto.' },
      { icon: '🗓️', name: 'Calendário de Feriados', desc: 'Apenas a lista de feriados nacionais do ano.' }
    ],
    statement: 'Levantamento de requisitos é perda de tempo! O segredo é começar a programar imediatamente!',
    holdIt: 'Ele acha que programar sem entender o problema funciona. Qual pista prova o que deu errado?',
    correctClue: 0,
    protestLine: 'PROTESTO! Programar no dia 1 sem entender a necessidade real foi exatamente o que destruiu o projeto!',
    shockLine: 'GASP!! Quer dizer que precisamos entender o problema ANTES de codificar?!',
    lesson: '<strong>Levantamento de Requisitos</strong> é a etapa inicial que descobre, entende e documenta o que precisa ser construído <em>antes</em> de programar, evitando desperdício de tempo e dinheiro.'
  },
  {
    id: 2, arc: 0, title: 'Quem Usa o Sistema?', concept: 'Stakeholders', char: 'carla',
    intro: 'O sistema de estoque foi aprovado pela diretoria, mas os operadores do galpão não conseguem usá-lo.',
    clues: [
      { icon: '📊', name: 'Planilha de Custos', desc: 'Mostra que o projeto ficou dentro do orçamento previsto.' },
      { icon: '👥', name: 'Lista de Entrevistados', desc: 'Apenas o CEO foi ouvido. Os 40 operadores de estoque nunca foram consultados!' },
      { icon: '🖨️', name: 'Impressora Nova', desc: 'Uma impressora térmica instalada no canto da sala.' }
    ],
    statement: 'Eu fiz tudo certo! Só o patrocinador que paga a conta é stakeholder do projeto!',
    holdIt: 'Quem mais tem interesse direto e usa o sistema todos os dias além do patrocinador?',
    correctClue: 1,
    protestLine: 'PROTESTO! A Lista de Entrevistados prova que você ignorou os 40 operadores! Usuários finais também são Stakeholders!',
    shockLine: 'Urgh!! Então quem usa o sistema no dia a dia também precisa ser ouvido?!',
    lesson: '<strong>Stakeholders</strong> são todas as partes interessadas no sistema: patrocinadores, gestores, equipe técnica e, principalmente, os <strong>usuários finais</strong>.'
  },
  {
    id: 3, arc: 0, title: 'O Botão que Falta', concept: 'Requisito Funcional (RF)', char: 'bruno',
    intro: 'A loja virtual entrou no ar, mas os clientes estão reclamando que não conseguem finalizar compras.',
    clues: [
      { icon: '🎨', name: 'Paleta de Cores', desc: 'Define que o site usa tons de azul e branco.' },
      { icon: '🛒', name: 'Relatório de Carrinho', desc: 'Falta a função "Emitir Boleto e Pix", impedindo o sistema de fazer o que o cliente precisa.' },
      { icon: '📶', name: 'Teste de Wi-Fi', desc: 'A internet do escritório está funcionando normalmente.' }
    ],
    statement: 'O site está lindo! Não faltou nenhum Requisito Funcional nele!',
    holdIt: 'Requisito Funcional define O QUE o sistema faz. Qual função essencial está faltando?',
    correctClue: 1,
    protestLine: 'PROTESTO! O Relatório de Carrinho mostra que falta "Emitir Boleto e Pix" — uma funcionalidade básica que o sistema DEVE fazer!',
    shockLine: 'NÃÃO!! Esqueci de implementar o pagamento como Requisito Funcional!',
    lesson: '<strong>Requisito Funcional (RF)</strong> descreve <em>O QUE</em> o sistema deve fazer: ações, funções, cálculos e serviços oferecidos ao usuário.'
  },
  {
    id: 4, arc: 0, title: 'Lento Demais!', concept: 'Requisito Não-Funcional (RNF)', char: 'ricardo',
    intro: 'O sistema de vendas tem todas as telas pedidas, mas trava toda sexta-feira às 18h.',
    clues: [
      { icon: '⏱️', name: 'Log de Desempenho', desc: 'Cada clique demora 25 segundos para responder e não há criptografia nos dados.' },
      { icon: '📝', name: 'Lista de Telas', desc: 'Todas as 12 telas funcionais foram entregues conforme pedido.' },
      { icon: '🪑', name: 'Cadeira Ergonômica', desc: 'Uma cadeira nova da sala de suporte.' }
    ],
    statement: 'Todas as funções existem! Rapidez e segurança não são requisitos de software!',
    holdIt: 'Qual pista mostra problemas de COMO o sistema se comporta (desempenho e segurança)?',
    correctClue: 0,
    protestLine: 'PROTESTO! O Log de Desempenho prova lentidão extrema e falta de segurança — esses são Requisitos Não-Funcionais vitais!',
    shockLine: 'Argh!! Então desempenho e segurança TAMBÉM são requisitos obrigatórios?!',
    lesson: '<strong>Requisito Não-Funcional (RNF)</strong> define <em>COMO</em> o sistema opera: desempenho, segurança, usabilidade, disponibilidade e escalabilidade.'
  },
  {
    id: 5, arc: 0, title: 'A Regra da Casa', concept: 'Regra de Negócio (RN)', char: 'carla',
    intro: 'Vendedores deram 90% de desconto no sistema novo e causaram prejuízo gigante.',
    clues: [
      { icon: '📜', name: 'Política Comercial', desc: 'Norma da empresa: "Nenhum vendedor pode conceder mais de 15% de desconto sem gerente."' },
      { icon: '🖱️', name: 'Mouse Sem Fio', desc: 'Um mouse com pilha fraca na mesa do financeiro.' },
      { icon: '📦', name: 'Caixa de Estoque', desc: 'Uma caixa vazia de papelão.' }
    ],
    statement: 'O sistema deixou dar 90% de desconto porque regras da empresa não entram no levantamento!',
    holdIt: 'Onde está escrita a restrição oficial da empresa que deveria limitar o sistema?',
    correctClue: 0,
    protestLine: 'PROTESTO! A Política Comercial define o teto de 15%! Regras de Negócio da empresa precisam virar restrições no software!',
    shockLine: 'Gasp!! Eu devia ter levantado as Regras de Negócio com o comercial!',
    lesson: '<strong>Regras de Negócio (RN)</strong> são políticas, leis ou restrições da organização que o sistema deve respeitar automaticamente.'
  },

  // ==================== ARCO 2: TÉCNICAS DE ELICITAÇÃO ====================
  {
    id: 6, arc: 1, title: 'Pergunta Fechada', concept: 'Entrevistas (Perguntas Abertas)', char: 'carla',
    intro: 'A entrevista com o cliente durou 5 minutos e não revelou quase nada útil.',
    clues: [
      { icon: '🎙️', name: 'Transcrição da Entrevista', desc: 'Só tem perguntas de "Sim/Não" como "Você quer um relatório?". Nenhuma pergunta aberta.' },
      { icon: '💧', name: 'Copo de Água', desc: 'Água mineral servida na sala de reunião.' },
      { icon: '📎', name: 'Caixa de Clipes', desc: 'Clipes metálicos organizados na mesa.' }
    ],
    statement: 'Eu entrevistei o cliente! Ele só respondeu "sim" e "não" porque não tinha necessidades!',
    holdIt: 'Por que o cliente só respondeu "sim" e "não"? Olhe a transcrição!',
    correctClue: 0,
    protestLine: 'PROTESTO! A Transcrição mostra que você só fez perguntas fechadas! Perguntas abertas ("Como você faz hoje?") revelam necessidades ocultas!',
    shockLine: 'Ops!! Perguntas fechadas travam a conversa mesmo!',
    lesson: 'Em <strong>Entrevistas de Elicitação</strong>, prefira <strong>perguntas abertas</strong> ("Como", "Por quê", "Qual o maior gargalo") para descobrir detalhes que o cliente não lembraria de citar.'
  },
  {
    id: 7, arc: 1, title: 'Guerra na Reunião', concept: 'Workshop / JAD', char: 'ricardo',
    intro: 'Vendas e Financeiro mandaram pedidos opostos por e-mail e o projeto parou.',
    clues: [
      { icon: '📧', name: 'Troca de 80 E-mails', desc: 'As duas áreas brigam há 3 semanas sem nunca terem sentado juntas para alinhar.' },
      { icon: '🪴', name: 'Vaso de Planta', desc: 'Uma samambaia no canto da sala.' },
      { icon: '🔑', name: 'Chave da Sala', desc: 'Chave da sala de reuniões 2.' }
    ],
    statement: 'Para alinhar áreas que discordam, o melhor é trocar e-mails separados por meses!',
    holdIt: 'O que aconteceu quando eles tentaram resolver tudo por e-mail separado?',
    correctClue: 0,
    protestLine: 'PROTESTO! A Troca de 80 E-mails só gerou 3 semanas de atraso! Um Workshop (JAD) reúne todos na mesma sala para decidir rápido!',
    shockLine: 'Faz sentido!! Uma reunião estruturada resolveria em 2 horas!',
    lesson: '<strong>Workshops (como JAD)</strong> reúnem stakeholders de áreas diferentes em uma sessão facilitada para resolver conflitos e gerar consenso rapidamente.'
  },
  {
    id: 8, arc: 1, title: 'Na Prática é Outro Papo', concept: 'Observação / Etnografia', char: 'sofia',
    intro: 'A usuária disse que o processo era simples, mas o sistema novo não atendeu à rotina real.',
    clues: [
      { icon: '👀', name: 'Notas de Observação', desc: 'Ao observar Sofia trabalhando, vimos que ela usa 3 post-its secretos que esqueceu de mencionar!' },
      { icon: '📘', name: 'Manual Antigo', desc: 'Um manual de 2015 que ninguém abre mais.' },
      { icon: '🎧', name: 'Fone de Ouvido', desc: 'Fone usado para ouvir música.' }
    ],
    statement: 'Basta perguntar ao usuário o que ele faz! Ele sempre lembra de cada detalhe da rotina!',
    holdIt: 'O que descobrimos quando fomos observar o trabalho real da usuária?',
    correctClue: 0,
    protestLine: 'PROTESTO! As Notas de Observação revelaram os 3 post-its secretos! Pessoas esquecem passos automáticos — observar na prática revela a realidade!',
    shockLine: 'Nossa!! Eu faço isso tão no automático que nem lembrei de contar!',
    lesson: '<strong>Observação Direta (Shadowing/Etnografia)</strong> consiste em acompanhar o usuário no ambiente real para capturar passos tácitos que ele esquece de relatar.'
  },
  {
    id: 9, arc: 1, title: 'O Rascunho Salvou o Dia', concept: 'Prototipação', char: 'bruno',
    intro: 'A equipe gastou 4 meses programando uma tela complexa que o cliente odiou ao ver.',
    clues: [
      { icon: '✏️', name: 'Rascunho em Papel', desc: 'Um protótipo feito em 15 minutos teria mostrado o erro de fluxo antes de qualquer código.' },
      { icon: '⌨️', name: 'Teclado Mecânico', desc: 'Teclado RGB do desenvolvedor.' },
      { icon: '🔋', name: 'Carregador USB', desc: 'Carregador de celular.' }
    ],
    statement: 'O único jeito de o cliente ver se a tela está boa é depois de 4 meses de programação!',
    holdIt: 'Qual ferramenta barata e rápida permite validar telas antes de programar?',
    correctClue: 0,
    protestLine: 'PROTESTO! Um Rascunho em Papel (Protótipo) valida a ideia em minutos e evita meses de retrabalho caro!',
    shockLine: 'Argh!! Eu podia ter validado um wireframe antes de codar tudo!',
    lesson: '<strong>Prototipação</strong> cria modelos visuais rápidos (baixa ou alta fidelidade) para validar telas e fluxos cedo, reduzindo drasticamente o retrabalho.'
  },
  {
    id: 10, arc: 1, title: 'Mil Vozes', concept: 'Questionários e Análise Documental', char: 'carla',
    intro: 'Precisamos coletar necessidades de 1.500 funcionários espalhados pelo Brasil em 1 semana.',
    clues: [
      { icon: '📋', name: 'Formulário Online + Relatórios', desc: 'Questionário estruturado para os 1.500 usuários + análise dos formulários atuais da empresa.' },
      { icon: '✈️', name: 'Passagem Aérea', desc: 'Orçamento milionário para entrevistar 1.500 pessoas presencialmente.' },
      { icon: '📅', name: 'Agenda Lotada', desc: 'A analista só tem 5 dias úteis disponíveis.' }
    ],
    statement: 'A única técnica de elicitação que existe é entrevista presencial individual com todos os 1.500!',
    holdIt: 'Como coletar dados de milhares de pessoas em pouco tempo?',
    correctClue: 0,
    protestLine: 'PROTESTO! Com Formulários Online (Questionários) e Análise Documental, coletamos dados de 1.500 pessoas em dias!',
    shockLine: 'Gasp!! Questionários em escala salvam o prazo e o orçamento!',
    lesson: '<strong>Questionários</strong> são ideais para grandes públicos dispersos, e a <strong>Análise Documental</strong> extrai requisitos de manuais, leis e sistemas legados.'
  },

  // ==================== ARCO 3: ANÁLISE E PRIORIZAÇÃO ====================
  {
    id: 11, arc: 2, title: 'Tudo é Prioridade Zero!', concept: 'Priorização MoSCoW', char: 'ricardo',
    intro: 'O backlog tem 60 funções e o prazo só comporta 15 na primeira entrega.',
    clues: [
      { icon: '🎯', name: 'Matriz MoSCoW', desc: 'Classifica itens em Must (obrigatório), Should (importante), Could (desejável) e Won\'t (agora não).' },
      { icon: '🔥', name: 'Adesivo "URGENTE"', desc: 'Colado em todas as 60 tarefas sem nenhum critério.' },
      { icon: '⏰', name: 'Relógio de Parede', desc: 'Marca que faltam 30 dias para o lançamento.' }
    ],
    statement: 'Não precisa priorizar nada! Todas as 60 funções são prioridade máxima ao mesmo tempo!',
    holdIt: 'Se tudo é prioridade, nada é prioridade. Qual técnica organiza o que vai primeiro?',
    correctClue: 0,
    protestLine: 'PROTESTO! A Matriz MoSCoW separa o que é obrigatório (Must) do que pode esperar (Could/Won\'t) para garantir a entrega!',
    shockLine: 'Urgh!! Realmente, sem priorizar a gente não entrega nada no prazo!',
    lesson: '<strong>Priorização (como MoSCoW)</strong> garante que a equipe entregue primeiro o que gera mais valor essencial (Must) dentro do prazo e orçamento.'
  },
  {
    id: 12, arc: 2, title: 'O Sistema "Bonito e Rápido"', concept: 'Ambiguidade de Requisitos', char: 'bruno',
    intro: 'O cliente reclamou que o sistema está "feio e lento", mas o dev diz que está "bonito e rápido".',
    clues: [
      { icon: '📏', name: 'Especificação Mensurável', desc: 'Define: "Carregar tela em até 2 segundos com 500 usuários e seguir o Design System v2."' },
      { icon: '💬', name: 'Anotação Vaga', desc: 'Diz apenas: "O sistema deve ser super rápido e bem bonito."' },
      { icon: '🖥️', name: 'Monitor 4K', desc: 'Um monitor grande na mesa de testes.' }
    ],
    statement: 'Escrever "o sistema deve ser rápido e bonito" é um requisito perfeito e cristalino!',
    holdIt: 'Como transformar "rápido e bonito" em algo objetivo que todos entendam igual?',
    correctClue: 0,
    protestLine: 'PROTESTO! "Rápido" é vago e ambíguo! A Especificação Mensurável define "até 2 segundos" — sem margem para interpretações!',
    shockLine: 'NÃÃO!! Palavras vagas geram briga na entrega!',
    lesson: 'Requisitos devem ser <strong>claros, objetivos e mensuráveis</strong>, eliminando <strong>ambiguidades</strong> como "rápido", "fácil" ou "bonito".'
  },
  {
    id: 13, arc: 2, title: 'Dois Chefes, Uma Tela', concept: 'Conflito de Requisitos', char: 'carla',
    intro: 'Segurança quer senha de 16 caracteres; Marketing quer login sem senha nenhuma.',
    clues: [
      { icon: '⚖️', name: 'Ata de Negociação', desc: 'Solução negociada: login por link mágico/biometria (seguro e prático), aprovado por ambos.' },
      { icon: '🎲', name: 'Dado de 6 Lados', desc: 'Sugestão de escolher qual chefe vencer na sorte.' },
      { icon: '📌', name: 'Post-it Vazio', desc: 'Um papel amarelo sem nada escrito.' }
    ],
    statement: 'Quando dois requisitos se contradizem, o dev deve escolher um escondido e ignorar o outro!',
    holdIt: 'Qual é a forma profissional de resolver requisitos conflitantes?',
    correctClue: 0,
    protestLine: 'PROTESTO! A Ata de Negociação mostra o caminho: mediar o conflito entre as partes e documentar o acordo!',
    shockLine: 'Gasp!! Escolher escondido só cria um problema maior depois!',
    lesson: '<strong>Conflitos de Requisitos</strong> são comuns e devem ser resolvidos com <strong>negociação transparente</strong> e registro formal da decisão.'
  },
  {
    id: 14, arc: 2, title: 'A História do Usuário', concept: 'User Stories e Critérios de Aceite', char: 'sofia',
    intro: 'O dev recebeu um cartão escrito apenas "Fazer busca" e entregou algo totalmente diferente.',
    clues: [
      { icon: '🃏', name: 'User Story Completa', desc: '"Como cliente, quero buscar por CPF, para achar pedidos rápido" + Critérios de Aceite claros.' },
      { icon: '📝', name: 'Post-it "Fazer busca"', desc: 'Sem contexto, sem quem usa e sem saber quando está pronto.' },
      { icon: '🖍️', name: 'Caneta Marca-Texto', desc: 'Caneta amarela sobre a mesa.' }
    ],
    statement: 'Escrever só "Fazer busca" no cartão já basta! Não precisa explicar quem usa nem o valor!',
    holdIt: 'Qual estrutura explica QUEM precisa, O QUE quer, PARA QUÊ e como validar?',
    correctClue: 0,
    protestLine: 'PROTESTO! A User Story Completa (Como/Quero/Para) com Critérios de Aceite dá contexto de negócio e evita entregas erradas!',
    shockLine: 'Ah!! Agora eu entendi por que o dev fez a busca errada!',
    lesson: '<strong>User Stories</strong> focam no valor para o usuário (<em>Como [papel], quero [ação], para [benefício]</em>) acompanhadas de <strong>Critérios de Aceite</strong>.'
  },
  {
    id: 15, arc: 2, title: 'De Onde Veio Isso?', concept: 'Rastreabilidade', char: 'marcos',
    intro: 'Uma lei fiscal mudou e ninguém sabe quais telas e testes precisam ser alterados.',
    clues: [
      { icon: '🔗', name: 'Matriz de Rastreabilidade', desc: 'Conecta Lei Fiscal -> Requisito RF-12 -> Tela de Nota -> Caso de Teste CT-08.' },
      { icon: '📁', name: 'Pasta Bagunçada', desc: 'Arquivos soltos sem numeração nem vínculo entre si.' },
      { icon: '🧮', name: 'Calculadora', desc: 'Calculadora simples de mesa.' }
    ],
    statement: 'Não serve para nada ligar requisitos aos testes e às origens! É só burocracia!',
    holdIt: 'O que permite saber exatamente o impacto quando uma lei ou regra muda?',
    correctClue: 0,
    protestLine: 'PROTESTO! A Matriz de Rastreabilidade mostra exatamente qual requisito, tela e teste são afetados pela mudança!',
    shockLine: 'Uau!! Isso economiza dias procurando o que quebrou!',
    lesson: '<strong>Rastreabilidade</strong> liga a origem da necessidade ao requisito, código e testes, facilitando análise de impacto e auditorias.'
  },

  // ==================== ARCO 4: VALIDAÇÃO E GESTÃO ====================
  {
    id: 16, arc: 3, title: '"Eu Nunca Aprovei Isso!"', concept: 'Validação e Sign-off', char: 'ricardo',
    intro: 'Na entrega final, o cliente recusou o sistema dizendo que nunca aprovou aquele escopo.',
    clues: [
      { icon: '✍️', name: 'Termo de Validação (Sign-off)', desc: 'Documento de revisão e aprovação formal dos requisitos assinado pelo cliente antes do desenvolvimento.' },
      { icon: '🗣️', name: 'Conversa de Corredor', desc: 'Um "beleza, manda ver" falado rápido no elevador.' },
      { icon: '☕', name: 'Recibo do Café', desc: 'Nota fiscal da cafeteria.' }
    ],
    statement: 'Um "beleza" no elevador já valida os requisitos! Não precisa revisar nem aprovar formalmente!',
    holdIt: 'Como garantir que cliente e equipe concordaram de verdade com o que será feito?',
    correctClue: 0,
    protestLine: 'PROTESTO! Sem Validação e Sign-off formal, cada um imagina uma coisa diferente e o projeto vira briga na entrega!',
    shockLine: 'NÃÃO!! Conversa de elevador não vale como aprovação!',
    lesson: '<strong>Validação de Requisitos</strong> confirma com os stakeholders se o que foi documentado realmente atende às necessidades antes de investir pesado no código.'
  },
  {
    id: 17, arc: 3, title: 'Só Um Detalhezinho', concept: 'Scope Creep (Gestão de Mudanças)', char: 'carla',
    intro: 'O projeto de 2 meses já está no 6º mês porque toda semana entra um "detalhezinho novo".',
    clues: [
      { icon: '🚧', name: 'Controle de Mudanças', desc: 'Avalia impacto no prazo e custo antes de aprovar novos pedidos fora do escopo inicial.' },
      { icon: '📈', name: 'Gráfico de Atraso', desc: 'Mostra 40 pedidos extras aceitos informalmente sem alterar o prazo.' },
      { icon: '📎', name: 'Grampeador', desc: 'Um grampeador preto na mesa.' }
    ],
    statement: 'Sempre que o cliente pedir um "detalhezinho" novo, aceite na hora sem mexer no prazo!',
    holdIt: 'Como evitar que pequenos pedidos extras destruam o prazo (Scope Creep)?',
    correctClue: 0,
    protestLine: 'PROTESTO! Aceitar tudo sem avaliar causa Scope Creep! O Controle de Mudanças analisa prazo, custo e prioridade antes de aceitar!',
    shockLine: 'Argh!! Os "detalhezinhos" viraram um monstro de 6 meses!',
    lesson: '<strong>Gestão de Mudanças</strong> controla o <strong>Scope Creep</strong> (crescimento descontrolado do escopo), avaliando impacto em prazo, custo e valor.'
  },
  {
    id: 18, arc: 3, title: 'E Se a Internet Cair?', concept: 'Fluxos Alternativos e de Exceção', char: 'bruno',
    intro: 'O app de entregas apaga todo o pedido se o celular perder sinal por 2 segundos.',
    clues: [
      { icon: '🔀', name: 'Fluxo de Exceção', desc: 'Define o que o sistema faz em falhas: salvar rascunho offline e reenviar quando o sinal voltar.' },
      { icon: '😊', name: 'Caminho Feliz', desc: 'Descreve apenas o cenário perfeito onde tudo dá certo.' },
      { icon: '🔋', name: 'Bateria 100%', desc: 'Celular totalmente carregado.' }
    ],
    statement: 'Nos requisitos, basta descrever o "caminho feliz"! Erros e quedas de conexão não precisam ser pensados!',
    holdIt: 'O que precisa ser especificado para o sistema não quebrar quando algo dá errado?',
    correctClue: 0,
    protestLine: 'PROTESTO! O Fluxo de Exceção prevê quedas de conexão e erros, garantindo que o usuário não perca seus dados!',
    shockLine: 'Gasp!! Eu só pensei no caminho feliz e esqueci das exceções!',
    lesson: 'Bons requisitos cobrem o <strong>Fluxo Principal</strong>, mas também os <strong>Fluxos Alternativos e de Exceção</strong> (erros, cancelamentos, quedas).'
  },
  {
    id: 19, arc: 3, title: 'Como Vou Testar Isso?', concept: 'Verificabilidade', char: 'marcos',
    intro: 'O time de QA travou porque não existe nenhuma forma objetiva de testar o requisito entregue.',
    clues: [
      { icon: '✅', name: 'Critério Verificável', desc: '"O sistema deve bloquear o login após 5 tentativas erradas" — fácil de testar e comprovar!' },
      { icon: '☁️', name: 'Requisito Intestável', desc: '"O sistema deve fazer o usuário se sentir feliz e inspirado."' },
      { icon: '🔍', name: 'Lupa de Mesa', desc: 'Uma lupa decorativa.' }
    ],
    statement: 'Um requisito não precisa ser testável! Se parecer poético no papel, já está ótimo!',
    holdIt: 'Qual característica garante que o QA consiga provar se o requisito foi atendido?',
    correctClue: 0,
    protestLine: 'PROTESTO! Um requisito precisa de Critério Verificável! Se não dá para testar, ninguém sabe se realmente funciona!',
    shockLine: 'Haha! Mandou bem, Analista — sem testabilidade o QA não consegue validar!',
    lesson: '<strong>Verificabilidade</strong> significa que todo requisito deve ser escrito de forma que possa ser <strong>testado e comprovado</strong> objetivamente.'
  },
  {
    id: 20, arc: 3, title: 'O Julgamento Final', concept: 'Revisão Geral — Projeto Fênix', char: 'ricardo',
    intro: 'O julgamento final do Projeto Fênix! Prove de uma vez por todas o que garante um software de sucesso.',
    clues: [
      { icon: '📘', name: 'Dossiê Completo de Requisitos', desc: 'Une Stakeholders, RF, RNF, Regras de Negócio, Elicitação, Priorização e Validação contínua.' },
      { icon: '🎲', name: 'Chute e Sorte', desc: 'Apostar que os programadores vão adivinhar tudo sozinhos.' },
      { icon: '📣', name: 'Discurso Motivacional', desc: 'Apenas pedir para a equipe trabalhar mais rápido.' }
    ],
    statement: 'No fim das contas, levantar requisitos é só escrever um papel qualquer e torcer para dar certo!',
    holdIt: 'Qual evidência resume todos os 4 Arcos do Levantamento de Requisitos que aprendemos?',
    correctClue: 0,
    protestLine: 'PROTESTO! O Dossiê Completo prova: Levantamento de Requisitos é um processo contínuo de ouvir stakeholders, definir RF/RNF/RN, priorizar e validar!',
    shockLine: 'NÃÃÃO!! Você venceu o Julgamento Final! A partir de hoje, nenhum projeto começa sem Levantamento de Requisitos!!',
    lesson: '<strong>Parabéns, Analista Ace!</strong> Você dominou os 4 pilares do Levantamento de Requisitos: <strong>Fundamentos</strong>, <strong>Elicitação</strong>, <strong>Análise/Priorização</strong> e <strong>Validação/Gestão</strong>!'
  }
];