/* =========================================================
   One Tech Films · CONFIGURAÇÃO DO SITE
   Único arquivo que precisa ser editado no dia a dia.
   Regra: só publique aqui informações reais e comprovadas.
   ========================================================= */

const CONFIG = {
  whatsapp: "558398766906", // 55 + DDD + número, só números
  instagram: "onetechfilms", // @ sem o arroba
  email: "onetchfilms@gmail.com", // e-mail comercial (vazio = esconde)
  cidade: "", // ex.: "Campina Grande – PB" (vazio = não mostra)

  // "Como tudo começou": escreva a história real da agência (1 a 3 parágrafos).
  // Vazio = o bloco não aparece.
  historia: [],
};

/* Serviços ------------------------------------------------
   titulo · descrição · entregas (tags)
   msg:   mensagem pronta ao tocar no serviço
   dica:  aparece no formulário quando a pessoa marca o serviço
   frase: entra na mensagem do WhatsApp gerada pelo formulário */
const SERVICOS = [
  {
    titulo: "Produção audiovisual",
    desc: "Vídeos institucionais, campanhas e eventos com roteiro, captação e edição feitos pela mesma equipe.",
    tags: ["Roteiro", "Captação", "Edição", "Cor"],
    msg: "Oi! Quero saber sobre produção de vídeo.",
    dica: "Conte se é vídeo institucional, campanha ou evento, e onde ele vai ser usado (site, redes, TV, apresentação).",
    frase: "quero um vídeo profissional para a minha marca.",
  },
  {
    titulo: "Reels e criação de conteúdo",
    desc: "Conteúdo pensado para o formato vertical: gancho, ritmo e edição para quem rola o feed.",
    tags: ["Reels", "Stories", "Carrosséis"],
    msg: "Oi! Quero saber sobre Reels e criação de conteúdo.",
    dica: "Diga qual é o seu @ e quantos conteúdos por mês você imagina. A gente monta uma proposta de frequência.",
    frase: "quero conteúdo vertical para crescer nas redes.",
  },
  {
    titulo: "Fotografia",
    desc: "Eventos, esportes, produtos e marcas, com tratamento e entrega prontos para publicar.",
    tags: ["Eventos", "Esportes", "Produtos", "Marcas"],
    msg: "Oi! Quero saber sobre fotografia.",
    dica: "Conte o tipo de foto (evento, esporte, produto ou marca), a data e o local, se já tiver.",
    frase: "preciso de fotografia profissional.",
  },
  {
    titulo: "Imagens aéreas com drone",
    desc: "Captação aérea para mostrar espaço, escala e contexto que não aparecem do chão.",
    tags: ["Drone", "Aéreo", "Edição"],
    msg: "Oi! Quero saber sobre imagens com drone.",
    dica: "Diga o local que quer filmar e se é imóvel, evento, obra ou paisagem.",
    frase: "quero imagens aéreas com drone.",
  },
  {
    titulo: "Design e identidade visual",
    desc: "Marca, identidade, peças para redes e sites que mantêm sua comunicação consistente.",
    tags: ["Identidade", "Peças", "Sites"],
    msg: "Oi! Quero saber sobre design, identidade visual e sites.",
    dica: "Você já tem logo ou está começando do zero? Se for site, conte o que ele precisa ter.",
    frase: "quero fortalecer a identidade visual da minha marca.",
  },
  {
    titulo: "Gestão de mídia e estratégia",
    desc: "Planejamento, calendário e gestão dos perfis para a marca aparecer com frequência e propósito.",
    tags: ["Planejamento", "Calendário", "Gestão"],
    msg: "Oi! Quero saber sobre gestão de redes e estratégia.",
    dica: "Conte quais perfis você tem hoje e o que quer melhorar: alcance, frequência ou vendas.",
    frase: "quero ajuda para planejar e gerenciar minhas redes.",
  },
];

/* Opção extra do formulário para quem ainda não sabe o que precisa */
const SERVICO_INDECISO = {
  titulo: "Ainda não sei",
  dica: "Sem problema! Conte um pouco sobre o seu negócio e a gente sugere o melhor caminho.",
  frase: "ainda não sei o que preciso e quero uma orientação.",
};

/* Trabalhos (portfólio) ------------------------------------
   Os 4 PRIMEIROS aparecem em destaque na grade; do 5º em diante, no carrossel
   "Mais trabalhos" logo abaixo. Para adicionar um projeto, copie um bloco { ... }.
   Só projetos reais. "destaque" é opcional: use apenas números comprovados.
   midia.tipo: "img" ou "video" · link: abre o site em vez da mídia
   (sem link, mas com instagram: o card abre o post no Instagram)
   msg: mensagem do botão "Quero um projeto assim" (WhatsApp)
   instagram: link do post/Reels no Instagram (vazio = o botão "Ver no Instagram" não aparece)
              ex.: "https://www.instagram.com/reel/XXXXXXXXX/" */
const TRABALHOS = [
  {
    titulo: "Baby Piscinas",
    msg: "Oi! Vi o projeto da Baby Piscinas no site e quero uma identidade visual e um site assim para a minha marca.",
    instagram: "",
    categoria: "Site + identidade visual",
    desc: "Identidade visual e site institucional para empresa de proteção para piscinas.",
    entregas: ["Identidade visual", "Site"],
    destaque: { num: "No ar", txt: "babypiscinasbr.com.br" },
    midia: { tipo: "img", src: "assets/img/baby-site", w: 760, h: 364, pos: "left top" },
    link: "https://babypiscinasbr.com.br",
  },
  {
    titulo: "Sorteio de Natal Supernet",
    msg: "Oi! Vi a campanha de Natal da Supernet no site e quero um vídeo assim para a minha marca.",
    instagram: "https://www.instagram.com/reel/DguozLPtDQm/",
    categoria: "Reels · Campanha",
    desc: "Reels da campanha de Natal com sorteio de duas TVs para clientes.",
    entregas: ["Roteiro", "Captação", "Edição"],
    destaque: { num: "47 mil", txt: "visualizações no Reels" },
    midia: { tipo: "img", src: "assets/img/supernet-natal", w: 720, h: 1280, pos: "center 30%" },
  },
  {
    titulo: "Prime Fit Academias",
    msg: "Oi! Vi o Reels da Prime Fit no site e quero conteúdo assim para a minha marca.",
    instagram: "https://www.instagram.com/reel/DexOjYJiHxK/",
    categoria: "Reels",
    desc: "Reels para academia, do roteiro à edição final.",
    entregas: ["Roteiro", "Captação", "Edição"],
    destaque: { num: "13,9 mil", txt: "visualizações em um único Reels" },
    midia: { tipo: "img", src: "assets/img/primefit", w: 397, h: 734, pos: "center 30%" },
  },
  {
    titulo: "3ª Gincana Prime Fit",
    msg: "Oi! Vi a cobertura da Gincana Prime Fit no site e quero fotografia assim para o meu evento.",
    instagram: "https://www.instagram.com/p/DePaYS0EYD8/",
    categoria: "Fotografia esportiva",
    desc: "Cobertura fotográfica do evento, publicada como o carrossel “Fora do placar”: o que a gente viu além das provas.",
    entregas: ["Fotografia", "Tratamento", "Carrossel"],
    destaque: { num: "06", txt: "imagens no carrossel publicado" },
    midia: { tipo: "img", src: "assets/img/gincana", w: 720, h: 900, pos: "center 35%" },
  },
  {
    titulo: "Feito de cima",
    msg: "Oi! Vi as imagens de drone no site e quero imagens aéreas assim.",
    instagram: "",
    categoria: "Drone",
    desc: "Imagens aéreas captadas e editadas pela One Tech. Tem coisa que só se entende de cima.",
    entregas: ["Captação aérea", "Edição"],
    midia: { tipo: "video", src: "assets/video/drone.mp4", poster: "assets/img/drone-capa", w: 540, h: 960 },
  },
  {
    titulo: "Supernet no Parque BM",
    msg: "Oi! Vi o vídeo da Supernet no Parque BM no site e quero um vídeo assim para a minha empresa.",
    instagram: "https://www.instagram.com/p/DdMKTbRhl-M/",
    categoria: "Vídeo institucional",
    desc: "Vídeo em parceria com a Supernet mostrando na prática a estrutura de internet levada ao Parque BM Bezerra Marinho.",
    entregas: ["Imagens aéreas", "Captação", "Edição"],
    midia: { tipo: "img", src: "assets/img/supernet-bm", w: 540, h: 960, pos: "center 40%" },
  },
  {
    titulo: "Três Irmãs Supermercado",
    msg: "Oi! Vi o Reels do Três Irmãs no site e quero um vídeo assim para divulgar a minha empresa.",
    instagram: "https://www.instagram.com/reel/DdB9q0-xiNJ/",
    categoria: "Reels",
    desc: "Reels de divulgação da vaquejada no Parque Bezerra Marinho, com imagens aéreas do parque e as ofertas do supermercado.",
    entregas: ["Imagens aéreas", "Edição", "Reels"],
    midia: { tipo: "img", src: "assets/img/tres-irmas", w: 540, h: 960, pos: "center 45%" },
  },
  {
    titulo: "Despedida do 9º ano",
    msg: "Oi! Vi a cobertura da despedida do 9º ano no site e quero um vídeo assim para o meu evento.",
    instagram: "https://www.instagram.com/reel/DhB8fFDKPpH/",
    categoria: "Cobertura de evento",
    desc: "Vídeo da confraternização de despedida da turma do 9º ano, com imagens aéreas e edição no clima da festa.",
    entregas: ["Captação", "Drone", "Edição"],
    midia: { tipo: "img", src: "assets/img/formatura-nono", w: 720, h: 1280, pos: "center 30%" },
  },
];

/* Galeria "Frames" -----------------------------------------
   Fotos extras que NÃO estão nos trabalhos acima. Vazia = a seção não aparece.
   Ex.: { src: "assets/img/minha-foto", alt: "Descrição da foto", w: 1080, h: 1350 }
   (coloque o arquivo .jpg e, se quiser, a versão .webp com o mesmo nome) */
const GALERIA = [
  { src: "assets/img/foto-tres-irmas", alt: "Supermercado Três Irmãs", w: 1080, h: 1620 },
  { src: "assets/img/drone-capa", alt: "Imagem aérea com drone", w: 1280, h: 720 },
  { src: "assets/img/foto-milkshake", alt: "Fotografia de produto", w: 1080, h: 1620 },
  { src: "assets/img/foto-evento-rosa", alt: "Cobertura de evento", w: 1600, h: 1066 },
  { src: "assets/img/foto-odonto", alt: "Odontopediatria", w: 1080, h: 1620 },
  { src: "assets/img/supernet-natal", alt: "Sorteio de Natal · Supernet", w: 720, h: 1280 },
  { src: "assets/img/foto-ensaio", alt: "Ensaio fotográfico", w: 1080, h: 1620 },
  { src: "assets/img/gincana", alt: "Gincana · Supernet", w: 1080, h: 1350 },
  { src: "assets/img/foto-festa", alt: "Festa infantil", w: 1080, h: 1620 },
];

/* Depoimentos ----------------------------------------------
   Apenas depoimentos reais, com autorização do cliente. Vazio = a seção não aparece.
   Ex.: { texto: "...", nome: "Fulana", empresa: "Empresa · cargo", foto: "" } */
const DEPOIMENTOS = [];

/* Marcas atendidas ----------------------------------------
   Só clientes reais. Vazio = a faixa não aparece. */
// logo: caminho da imagem (vazio = mostra só o nome)
const CLIENTES = [
  { nome: "Supernet", logo: "assets/img/logo-supernet.png" },
  { nome: "Prime Fit Academias", logo: "assets/img/logo-prime-fit.jpg" },
  { nome: "Baby Piscinas", logo: "assets/img/logo-baby-piscinas.jpg" },
  { nome: "Três Irmãs Supermercado", logo: "assets/img/logo-tres-irmas.jpg" },
];

/* Perguntas frequentes -------------------------------------
   Revise as respostas para refletirem como a One Tech trabalha. Vazio = a seção não aparece. */
const FAQ = [
  {
    p: "Quanto custa um projeto?",
    r: "Cada projeto é orçado sob medida, conforme o que precisa ser gravado, editado e entregue. Conte a ideia no WhatsApp e a gente manda uma proposta com valores e entregas antes de começar.",
  },
  {
    p: "Qual é o prazo de entrega?",
    r: "Depende do tipo de projeto: um Reels é bem diferente de um vídeo institucional ou de um site. O prazo fica definido na proposta, antes de qualquer gravação.",
  },
  {
    p: "Vocês só fazem vídeo?",
    r: "Não. Além do audiovisual, fazemos fotografia, imagens com drone, design, sites e gestão de redes. Dá para contratar um serviço só ou juntar tudo com a mesma equipe.",
  },
  {
    p: "Preciso chegar com roteiro ou ideia pronta?",
    r: "Não. O roteiro faz parte do nosso processo: a gente entende seu objetivo e planeja as cenas antes de ligar a câmera.",
  },
  {
    p: "Vocês atendem fora da cidade?",
    r: "Fale com a gente. Avaliamos cada caso e, se der certo, o deslocamento entra na proposta.",
  },
];
