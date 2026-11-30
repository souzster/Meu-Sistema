// Textos, contatos e produtos da página inicial.
// Para mudar algo no site, edite só este arquivo.

export const site = {
  nome: "Ateliê MG Artes",
  // WhatsApp com código do país + DDD, só números. Exemplo: 5511900000000
  whatsapp: "5554996336826",
  email: "contato@email.com",
  instagram: "ateliemgartes", // sem o @
  sobre:
    "No Ateliê MG Artes, cada peça em 3D é feita sob medida e personalizada com carinho para deixar a sua festa ainda mais especial.",
};

// Abre o WhatsApp com uma mensagem já escrita.
export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

type Categoria = {
  nome: string;
  imagem: string;
  destino?: string; // se não tiver, abre o WhatsApp falando da categoria
};

export const categorias: Categoria[] = [
  { nome: "Brindes", imagem: "/home/categorias/brindes.jpg" },
  { nome: "Combos", imagem: "/home/categorias/combos.jpg" },
  { nome: "Decoração 3D", imagem: "/home/categorias/decoracao.jpg" },
  { nome: "Lembrancinhas", imagem: "/home/categorias/lembrancinhas.jpg" },
  { nome: "Datas Comemorativas", imagem: "/home/categorias/datas.jpg" },
  { nome: "Contato", imagem: "/home/categorias/contato.jpg", destino: "#contato" },
];

// Produtos em destaque (preço em centavos: 4990 = R$ 49,90).
// Os nomes, preços e fotos abaixo são de exemplo: troque pelos reais.
export const destaques = [
  {
    nome: "Chaveiro 3D com inicial",
    precoCentavos: 1500,
    imagem: "/home/produtos/inicial.jpg",
    alt: "Chaveiro 3D em formato da letra M",
  },
  {
    nome: "Elefante 3D personalizado",
  //  precoCentavos: 2500,
    imagem: "/home/produtos/animal.jpg",
    alt: "Miniatura 3D de elefante sobre base de madeira",
  },
  {
    nome: "Bolo 3D personalizado",
  //  precoCentavos: 3800,
    imagem: "/home/produtos/bolo.jpg",
    alt: "Miniatura 3D de bolo sobre base de madeira",
  },
];
