// Conteúdo das telinhas. Textos de ../conteudo/fichas.md (30/11/2026). Estado: NO AR | EM TESTE | EM CONSTRUÇÃO
window.SITE = {
  titulo: "Ateliê Gepeto · sala de monitoramento",
  micro: "Esta operação criou ou refez cada projeto desta parede. Cada tela é uma coisa que ela fez, comigo no comando.",
  operacao: {
    id: "op", cam: "CAM 01", nome: "Operação de marketing com agentes de IA", estado: "EM USO", tipo: "ops",
    ficha: {
      o: "Uma operação de marketing feita de agentes de IA no Claude Code. Cada agente tem uma função, e as regras e o histórico ficam versionados no GitHub.",
      obj: "Pesquisa e diagnóstico de marca, posicionamento e estratégia, identidade visual, conteúdo, edição de vídeos e imagens com Claude Code, SEO e buscas por IA, sites e aplicações, verificação de fatos e auditoria.",
      como: "Agentes especializados, mais procedimentos e regras escritos, e quem produz não aprova: outro agente confere, e a decisão final é de André.",
      num: "Em 30/11/2026: 11 agentes (4 em teste) · 18 skills (procedimentos), parte em teste · mais de 1.100 mudanças registradas no GitHub, desde 18/11/2026.",
      fez: [], ferr: "Claude Code, GitHub, conectores (Drive, Canva, Figma, busca na web, CapCut)"
    },
    postos: [
      ["Estratégia de marca", "posicionamento, tom, naming"],
      ["Direção de arte", "identidade, KV, templates"],
      ["Curadoria", "fatos, decisões, verificação"],
      ["Pesquisa e método", "biblioteca de métodos"],
      ["SEO e GEO", "busca e respostas de IA"],
      ["Edição de vídeos e imagens", "com Claude Code"],
      ["Sites", "estático, preview privado"],
      ["Aplicações", "API, banco, app"],
      ["Campanhas e conteúdo", "posts, roteiros, calendário"],
      ["Auditoria", "revisão independente"]
    ]
  },
  projetos: [
    { id:"gepeto", cam:"CAM 02", nome:"Gepeto.life", estado:"NO AR", tipo:"iframe", link:"https://gepeto.life", poster:"img/cam-gepeto.jpg",
      ficha:{ o:"Site próprio de André que gera notificações extrajudiciais em PDF, para quem quer exercer um direito sozinho.", obj:"Ser encontrado nas buscas, a custo baixo.", fez:["Migrou o site para hospedagem própria.","Revisou o código.","Cuida do SEO e das respostas de IA."], ferr:"React, FastAPI, MongoDB, Railway" } },
    { id:"bbe", cam:"CAM 03", nome:"Portfólio BBE", estado:"NO AR", tipo:"iframe", link:"https://atelie-gepeto.github.io/portfolio-bbe/", poster:"img/cam-bbe.jpg",
      ficha:{ o:"Portfólio de comunicação feito do conteúdo público da Brazil Birding Experts (turismo de observação de aves), em inglês e português.", obj:"Mostrar as entregas da vaga de comunicação da BBE.", fez:["Estudou a marca.","Escreveu newsletter, calendário, carrossel e artigo.","Montou um Reel de 54 s."], ferr:"Claude Code, HyperFrames, CapCut" } },
    { id:"fito", cam:"CAM 04", nome:"Portfólio FitoPampa", estado:"NO AR", tipo:"iframe", link:"https://atelie-gepeto.github.io/portfolio-fitopampa/", poster:"img/cam-fitopampa.jpg",
      ficha:{ o:"Portfólio de design e comunicação para o FitoPampa, projeto de pesquisa sobre plantas do Pampa como bioinsumo.", obj:"Apresentar uma identidade e as entregas do Termo de Referência.", fez:["Criou identidade e templates.","Produziu 3 Reels em vídeo.","Montou o mockup do site."], ferr:"Claude Code, geração de imagem, HyperFrames" } },
    { id:"ppl", cam:"CAM 05", nome:"Portfólio PPL", estado:"NO AR", tipo:"iframe", link:"https://atelie-gepeto.github.io/portfolio-ppl/", poster:"img/cam-ppl.jpg",
      ficha:{ o:"Portfólio de comunicação para a Pedagogia para Liberdade, que forma educadores, feito de conteúdo público dela.", obj:"Mostrar identidade, redes e vídeo para a vaga.", fez:["Criou logo, paleta e templates.","Escreveu uma estratégia leve.","Editou um vídeo curto."], ferr:"Claude Code, HyperFrames, CapCut" } },
    { id:"skate", cam:"CAM 06", nome:"Site do Instituto Skate Cuida", estado:"EM TESTE", tipo:"iframe", link:"https://skatecuida-site.pages.dev", poster:"img/cam-skate.jpg",
      ficha:{ o:"Novo site do Instituto Skate Cuida, iniciativa social que usa o skate para inclusão e educação.", obj:"Apresentar núcleos, doações e contatos, em português e inglês.", fez:["Migrou o site para código estático.","Trouxe o que faltava do Notion.","Passou por auditoria visual de outro agente."], ferr:"Astro, Tailwind, Cloudflare Pages" } },
    { id:"tam", cam:"CAM 07", nome:"Site da Tamanduá Contabilidade", estado:"NO AR", tipo:"iframe", link:"https://tamanduacontabilidade.com.br", poster:"img/cam-tamandua.jpg",
      ficha:{ o:"Site de escritório de contabilidade para organizações sociais, culturais e ambientais.", obj:"Apresentar os serviços e levar ao WhatsApp.", fez:["Diagnosticou o site e a campanha.","Reescreveu a home e criou o FAQ.","Remontou em código estático, com SEO."], ferr:"Astro, GitHub, Cloudflare" } },
    { id:"bdf", cam:"CAM 08", nome:"Boa da Floresta", estado:"EM TESTE", tipo:"celular", link:"demos/boa-da-floresta/index.html", poster:"img/bdf-1.jpg",
      ficha:{ o:"App de celular que sugere a identificação de plantas alimentícias não convencionais e cogumelos da Mata Atlântica, com catálogo e foto, para a pessoa conferir.", obj:"Ajudar a reconhecer as espécies. Esta é uma demonstração clicável: dá para mexer no app dentro do celular.", fez:["Tirou o app da plataforma sem código.","Fez 6 correções críticas de segurança, com testes.","Passou por revisão de outro agente."], ferr:"App móvel e web, API, IA da Anthropic (em preparação)",
        aviso:"Conteúdo gerado por IA, em revisão: as fichas de espécie ainda não foram verificadas por especialista. Não serve como guia de consumo." } },
    { id:"part", cam:"CAM 09", nome:"Partícula Café · apresentação de estratégia de marca para o cliente", estado:"ENTREGUE", tipo:"iframe", link:"demos/particula/index.html", posterLabel:"Apresentação de estratégia de marca",
      ficha:{ o:"Versão resumida (casos e caminhos) da apresentação de estratégia de marca entregue ao cliente, sobre marca, espaço e eventos de um café cultural da Zona Norte de São Paulo. Use as setas, o teclado ou deslize para passar os slides.", obj:"Organizar marca e eventos e mostrar os caminhos possíveis, com tudo aberto à correção do cliente.", fez:["Leu o material e a presença pública do café.","Fez diagnóstico e caminhos estratégicos.","Montou a apresentação."], ferr:"Claude Code, agentes de pesquisa" } },
    { id:"painel", cam:"CAM 10", nome:"Painel sob medida para e-commerce", estado:"EM TESTE", tipo:"iframe", link:"demos/painel/index.html", poster:"img/cam-painel.jpg", selo:"demonstração · dados fictícios",
      ficha:{ o:"Painel web para vendedor de peças em marketplace: monta o anúncio com IA e reúne perguntas com rascunho de resposta. A tela aqui é uma réplica estática, com dados fictícios.", obj:"Poupar tempo, com um humano conferindo antes de publicar.", fez:["Migrou o protótipo para código próprio.","Revisou o painel.","Testou com dados sintéticos."], ferr:"Python, banco de dados, OAuth" } }
  ]
};
