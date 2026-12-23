// ============================================================
//  EDITE AQUI os links da página.
//  Para trocar um link, mude só o "url". Para adicionar, copie
//  um bloco { ... } e cole na posição que quiser.
//
//  "icone" é o desenho do botão:
//    "youtube", "instagram", "tiktok", "email", "livro", "estrela"
//
//  "destaque: true" deixa o botão amarelo. Use em um só link.
// ============================================================

const PERFIL = {
  frase: "Ciência, história, leis e redução de danos",
  chamada: "Maconha se estuda.",
  foto: "img/logo.png",
};

const LINKS = [
  {
    icone: "youtube",
    titulo: "Assista no YouTube",
    descricao: "Sem tabu e sem mito, com fontes",
    url: "https://www.youtube.com/@Educonha",
    destaque: true,
  },
  {
    icone: "instagram",
    titulo: "Instagram",
    descricao: "@eeduconha",
    url: "https://www.instagram.com/eeduconha/",
  },
  {
    icone: "tiktok",
    titulo: "TikTok",
    descricao: "@educonha",
    url: "https://www.tiktok.com/@educonha",
  },
  // Contato: troque o e-mail e apague as barras // para mostrar.
  // {
  //   icone: "email",
  //   titulo: "Parcerias e contato",
  //   descricao: "SEU-EMAIL",
  //   url: "mailto:SEU-EMAIL",
  // },
];

// Lojinha: enquanto a lista estiver vazia, a seção não aparece na
// página. Para adicionar um produto, copie o modelo abaixo para
// dentro dos colchetes, sem as barras //.
//
//  {
//    nome: "Nome do produto",
//    loja: "Shopee",
//    url: "https://...",             (o seu link de afiliado)
//    foto: "img/produto.jpg",        (opcional: sem foto, mostra uma sacola)
//  },
//
// Fotos: use fotos suas. A Amazon não permite baixar as imagens dela
// e guardar aqui. Nas outras lojas, confira as regras antes.
// Em "loja", escreva "Amazon" nos produtos dela: isso liga o aviso
// que o contrato da Amazon exige.
const PRODUTOS = [];
