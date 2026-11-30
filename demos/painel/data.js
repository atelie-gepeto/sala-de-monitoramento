/* Dados 100% fictícios para a demonstração. Montadora, modelos, códigos, lojas e perguntas foram inventados. */
window.DEMO = (function () {
  const H = 3600000, M = 60000, now = Date.now();
  const ago = (ms) => new Date(now - ms).toISOString();

  const items = [
    { id: "f1", oem: "VX-87910-A21", part: "Retrovisor externo", kind: "mirror", condition: "Novo", side: "Esquerdo", position: "Dianteiro", brand: "Original da montadora", alt: ["VX-87910-A20"],
      title: "Retrovisor Externo Esquerdo Elétrico Sedan Aurora 2018 2021",
      description: "Retrovisor externo esquerdo, acionamento elétrico, com pisca integrado.\n\nPeça nova, original da montadora, na embalagem.\n\nConfira a compatibilidade pelo código antes da compra. Em caso de dúvida, envie o chassi pelas perguntas.",
      drive: true, bling: true, updated: ago(26 * H) },
    { id: "f2", oem: "VX-81150-B04", part: "Farol dianteiro", kind: "lamp", condition: "Usado", side: "Direito", position: "Dianteiro", brand: "Original da montadora", alt: [],
      title: "Farol Dianteiro Direito Hatch Brisa 2016 a 2019 Original", description: "Farol dianteiro direito, usado, sem trincas, com todas as abas de fixação.", drive: true, bling: false, updated: ago(3 * 24 * H) },
    { id: "f3", oem: "VX-04465-C33", part: "Pastilha de freio", kind: "pad", condition: "Novo", side: "Não se aplica", position: "Dianteiro", brand: "Genérica certificada", alt: ["VX-04465-C30", "PF-2231"],
      title: "Jogo Pastilha de Freio Dianteira Sedan Aurora 2014 a 2020", description: "Jogo com 4 pastilhas para o eixo dianteiro.", drive: true, bling: true, updated: ago(5 * 24 * H) },
    { id: "f4", oem: "VX-17801-D19", part: "Filtro de ar do motor", kind: "filter", condition: "Novo", side: "Não se aplica", position: "Não se aplica", brand: "Original da montadora", alt: [],
      title: "Filtro de Ar do Motor Hatch Brisa 1.6 2015 a 2021", description: "Filtro de ar do motor, elemento de papel.", drive: false, bling: true, updated: ago(8 * 24 * H) },
    { id: "f5", oem: "VX-52119-E07", part: "Para-choque dianteiro", kind: "bumper", condition: "Novo", side: "Não se aplica", position: "Dianteiro", brand: "Original da montadora", alt: [],
      title: "Para-choque Dianteiro Utilitário Serra 2019 a 2022 Primer", description: "Para-choque dianteiro em primer, pronto para pintura.", drive: true, bling: false, updated: ago(12 * 24 * H) },
  ];

  const folders = [
    { id: "d1", name: "VX-87910-A21 - Retrovisor externo", path: "Catálogo / Lataria / Retrovisores", images: 4, notes: 1, ficha: true, modified: ago(27 * H), item: "f1" },
    { id: "d2", name: "VX-87910-A22 - Retrovisor externo direito", path: "Catálogo / Lataria / Retrovisores", images: 3, notes: 0, ficha: false, modified: ago(2 * H), item: null },
  ];

  // Linhas da compatibilidade como a tela de revisão mostra depois da leitura das etiquetas e da sugestão da IA
  const compatFresh = [
    { a: "2018", b: "2021", mont: "Vértice", mod: "Sedan Aurora", ver: "XS", mot: "2.0 Flex", src: "extraido", file: "etiqueta-01.jpg" },
    { a: "2018", b: "2021", mont: "Vértice", mod: "Sedan Aurora", ver: "XLS", mot: "2.0 Flex", src: "ia", ok: false },
    { a: "2019", b: "2021", mont: "Vértice", mod: "Sedan Aurora", ver: "Híbrido", mot: "1.8 Híbrido", src: "ia", ok: false },
  ];

  const questions = [
    { id: "q1", acct: 1, item: "f1", age: 14 * H + 20 * M, price: 689.9,
      text: "Boa noite, serve no meu Aurora 2019 XLS? É o modelo com pisca no retrovisor.",
      draft: "Olá! Serve, sim: este retrovisor é para o Sedan Aurora 2018 a 2021, versões XS e XLS, com pisca integrado e acionamento elétrico. Se quiser confirmar pelo chassi, é só enviar aqui. Obrigado pela pergunta!",
      alt: "Olá, tudo bem? Para o Aurora 2019 XLS com pisca no retrovisor, esta peça é compatível (lado esquerdo, elétrico). Para garantir, pode nos mandar o chassi que conferimos antes do envio.",
      note: "A ficha conferida lista XS e XLS. A versão Híbrido ainda não foi conferida: não foi citada no rascunho.", ficha: true },
    { id: "q2", acct: 2, item: "f3", age: 3 * H + 5 * M, price: 159.0,
      text: "Vem o jogo completo das 4 pastilhas ou só um par?",
      draft: "Olá! Vem o jogo completo, com as 4 pastilhas do eixo dianteiro. Qualquer outra dúvida, estamos à disposição.",
      alt: "Oi! O anúncio é do jogo completo: são 4 pastilhas, suficientes para as duas rodas dianteiras.",
      note: null, ficha: true },
    { id: "q3", acct: 1, item: "f2", age: 25 * M, price: 420.0,
      text: "O farol tem alguma trinca ou aba quebrada? Pode mandar mais fotos?",
      draft: "Olá! O farol não tem trincas e está com todas as abas de fixação. As fotos do anúncio mostram a peça real; se precisar de algum ângulo específico, nos diga qual.",
      alt: "Olá! Peça sem trincas e com todas as abas inteiras. As fotos do anúncio são da própria peça.",
      note: "O Mercado Livre não permite enviar fotos pela resposta: o rascunho evita prometer isso.", ficha: true },
    { id: "q4", acct: 2, item: null, age: 50 * M, price: 89.9, title: "Sensor de Temperatura do Motor Utilitário Serra",
      text: "Tem nota fiscal?",
      draft: "Olá! Sim, todas as vendas saem com nota fiscal. Obrigado pelo interesse!",
      alt: "Olá! Emitimos nota fiscal em todas as vendas.",
      note: "Este anúncio não tem ficha vinculada no catálogo; a resposta usa só a regra geral do Manual da Operação.", ficha: false },
  ];

  const answered = [
    { id: "r1", acct: 1, item: "f4", age: 30 * H, price: 74.9, text: "Serve no Brisa 1.6 2017?", answer: "Olá! Serve, sim: o filtro é para o Hatch Brisa 1.6 de 2015 a 2021.", by: "pelo painel, aprovada pelo operador" },
    { id: "r2", acct: 2, item: "f5", age: 2 * 24 * H, price: 899.0, text: "Já vem pintado?", answer: "Olá! Não, ele vem em primer, pronto para pintura na cor do seu veículo.", by: "pelo painel, aprovada pelo administrador" },
    { id: "r3", acct: 1, item: "f3", age: 3 * 24 * H, price: 159.0, text: "Qual o prazo de envio?", answer: "Olá! Postamos em até 1 dia útil após a confirmação do pagamento.", by: "direto no Mercado Livre" },
  ];

  const conversations = [
    { id: "c1", title: "Resumo da operação hoje", when: ago(40 * M) },
    { id: "c2", title: "Peças sem SKU no Bling", when: ago(26 * H) },
    { id: "c3", title: "Regras de envio para lataria", when: ago(4 * 24 * H) },
  ];

  const answers = {
    "Resumo da operação hoje": [
      "<p><strong>Resumo de hoje</strong> (dados espelhados há 12 min):</p>",
      "<ul><li><strong>4 perguntas pendentes</strong> nas duas lojas; 1 delas há mais de 12 h (retrovisor do Sedan Aurora, Loja 1).</li><li><strong>2 produtos com estoque zerado</strong> no Bling ainda têm anúncio ativo. Vale pausar os anúncios ou repor o estoque.</li><li><strong>3 anúncios ativos sem SKU</strong> correspondente no Bling: o cruzamento de estoque não funciona para eles.</li><li><strong>5 fichas</strong> conferidas no catálogo; 2 ainda sem ficha_tecnica.txt no Drive.</li></ul>",
      "<p>Sugestão: comece pela pergunta mais antiga e depois revise os dois anúncios sem estoque.</p>",
      "<p class=\"src\">Fontes: perguntas espelhadas, estoque do Bling, anúncios ativos. Só leitura, nada foi alterado.</p>",
    ],
    "Como atender uma pergunta de compatibilidade?": [
      "<p>Pelo <strong>Manual da Operação</strong>:</p>",
      "<ol><li>Abra a ficha da peça e veja a tabela de compatibilidade: só vale a linha marcada como <em>Conferido</em>.</li><li>Se a versão do comprador não estiver na tabela, peça o chassi antes de confirmar.</li><li>Nunca confirme compatibilidade sugerida pela IA sem conferência.</li></ol>",
      "<p>Na tela <strong>Perguntas</strong>, o rascunho já segue essa regra; você revisa e aprova o envio.</p>",
      "<p class=\"src\">Fonte: Manual da Operação, seção “Compatibilidade”.</p>",
    ],
    "Como conferir um código OEM?": [
      "<p>Para conferir um código OEM:</p>",
      "<ul><li>Compare o código da <strong>etiqueta da peça</strong> (foto na pasta do Drive) com o da ficha.</li><li>Confira os <strong>códigos alternativos</strong>: a montadora às vezes substitui o código por um mais novo.</li><li>Em dúvida, use o catálogo oficial da montadora pelo chassi do cliente.</li></ul>",
      "<p class=\"src\">Fonte: Manual da Operação, seção “Códigos”.</p>",
    ],
    "Quais são as regras de envio?": [
      "<p>Regras de envio registradas no Manual:</p>",
      "<ul><li>Postagem em até <strong>1 dia útil</strong> após o pagamento.</li><li>Lataria e para-choques: embalagem reforçada e <strong>peso e medidas conferidos</strong> antes de anunciar, para evitar penalidade por divergência.</li><li>Peças pequenas: envelope acolchoado.</li></ul>",
      "<p class=\"src\">Fonte: Manual da Operação, seção “Envio”.</p>",
    ],
  };

  const alerts = [
    { id: "zero", level: "danger", title: "Atenção: 2 produtos com estoque zerado no Bling ainda possuem anúncios ativos no ML",
      items: [{ code: "VX-81150-B04", title: "Farol Dianteiro Direito Hatch Brisa 2016 a 2019 Original", acct: 1 }, { code: "VX-52119-E07", title: "Para-choque Dianteiro Utilitário Serra 2019 a 2022 Primer", acct: 2 }] },
    { id: "stale", level: "warning", title: "1 pergunta pendente há mais de 12 h", link: "#/perguntas" },
    { id: "nosku", level: "info", title: "3 anúncios ativos sem SKU correspondente no Bling (o cruzamento de estoque não funciona para eles)",
      items: [{ code: "sem SKU", title: "Sensor de Temperatura do Motor Utilitário Serra", acct: 2 }, { code: "sem SKU", title: "Kit Correia Dentada Hatch Brisa 1.6", acct: 1 }, { code: "sem SKU", title: "Bomba de Combustível Sedan Aurora 2.0", acct: 1 }] },
  ];

  const note = "etiqueta-01.jpg\nCódigo: VX-87910-A21\nLado: esquerdo (LH)\nAplicação: Aurora 18-21\nCaixa lacrada, sem uso.";

  return { items, folders, compatFresh, questions, answered, conversations, answers, alerts, note, ago, H, M };
})();
