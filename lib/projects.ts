import type { Locale } from './i18n';

export type CatId = 'design' | 'writing' | 'branding' | 'journalism' | 'planning' | 'social';
export const catIds: CatId[] = ['design', 'writing', 'branding', 'journalism', 'planning', 'social'];

type ProjectText = {
  slug: string;
  title: string;
  desc: string;
  client: string;
  role: string;
  lead: string;
  context: string;
  challenge: string;
  steps: string[];
  resultHeadline: string;
  result: string;
  /** Texto alternativo de cada imagem, na mesma ordem de `gallery`. */
  galleryAlt: string[];
};

type ProjectData = {
  id: string;
  year: string;
  catId: CatId;
  /** Imagem principal (caminho em /public). */
  image: string;
  /** Imagens da galeria (caminhos em /public). Com número ímpar, a primeira ocupa a largura toda (3:1); as demais são 9:5. */
  gallery: string[];
  text: Record<Locale, ProjectText>;
};

const data: ProjectData[] = [
  {
    id: 'santa-elene',
    year: '2026',
    catId: 'branding',
    image: '/assets/projetos/santa-elene/capa.webp',
    gallery: [
      '/assets/projetos/santa-elene/logo.webp',
      '/assets/projetos/santa-elene/dona-elene.webp',
      '/assets/projetos/santa-elene/embalagens.webp',
      '/assets/projetos/santa-elene/versoes.webp',
      '/assets/projetos/santa-elene/instagram.webp',
    ],
    text: {
      pt: {
        slug: 'padaria-santa-elene',
        title: 'Padaria Santa Elene',
        desc: 'Identidade, mascote, embalagens e Instagram para uma padaria de família. Projeto conceitual.',
        client: 'Projeto conceitual (cliente fictício)',
        role: 'Direção criativa, com execução em IA',
        lead: 'Identidade visual para uma padaria fictícia do centro de Birigui, feita com o que a casa já tinha: o letreiro pintado, o azulejo e o caderno de receitas da Dona Elene.',
        context:
          'Na história do projeto, Seu Américo abriu a padaria em 1962 e deu a ela o nome da mãe. O “Santa” veio da vizinhança. Três gerações depois, a casa tem clientela fiel, mas nunca teve um logo de verdade, e cada saquinho, placa e post tem um jeito diferente.',
        challenge:
          'Chamar quem tem menos de 40 anos sem perder quem compra ali há décadas. O pai tem medo de virar cafeteria de shopping; o filho, de continuar com cara de padaria velha.',
        steps: ['Briefing e pesquisa', 'Ideia principal e logotipo', 'Símbolo, mascote e azulejo', 'Embalagens e Instagram', 'Manual da marca'],
        resultHeadline: 'A marca já existia na casa. Faltava juntar.',
        result:
          '“PADARIA” vem do letreiro da fachada e “Santa Elene”, da letra de caderno. A rosca vira símbolo, o azulejo vira padrão e a Dona Elene aparece nos rótulos. O sistema tem versão em uma cor, para carimbo e papel kraft, e um avatar testado em 32 px. Está tudo reunido em um manual da marca.',
        galleryAlt: [
          'Logotipo da Padaria Santa Elene em azul sobre creme',
          'Mascote Dona Elene em duas versões: colorida, em um medalhão, e em uma cor',
          'Rótulo da Rosca da Dona Elene sobre fundo kraft e estampa de roscas do papel de embrulho',
          'Logotipo em creme sobre azul, avatar redondo e símbolo da rosca trançada',
          'Três posts para o Instagram: a história de 1962, os horários das fornadas e uma frase da casa',
        ],
      },
      en: {
        slug: 'santa-elene-bakery',
        title: 'Santa Elene Bakery',
        desc: 'Identity, mascot, packaging and Instagram for a family bakery. Concept project.',
        client: 'Concept project (fictional client)',
        role: 'Creative direction, executed with AI',
        lead: "Visual identity for a fictional bakery in downtown Birigui, Brazil, built from what the place already had: the painted sign, the tiles and Dona Elene's recipe notebook.",
        context:
          "In the project's story, Seu Américo opened the bakery in 1962 and named it after his mother. The neighbors added the “Santa”. Three generations later it has loyal customers but has never had a real logo, and every bag, sign and post looks different.",
        challenge:
          'Bring in people under 40 without losing those who have shopped there for decades. The father fears becoming a shopping mall café; the son fears staying an old-looking bakery.',
        steps: ['Briefing and research', 'Core idea and logo', 'Symbol, mascot and tiles', 'Packaging and Instagram', 'Brand guidelines'],
        resultHeadline: 'The brand was already in the house. It needed putting together.',
        result:
          '“PADARIA” comes from the sign on the façade and “Santa Elene” from notebook handwriting. The braided bread becomes the symbol, the tiles become a pattern, and Dona Elene appears on the labels. The system has a one-color version for stamps and kraft paper, and an avatar tested at 32 px. It all comes together in a brand guide.',
        galleryAlt: [
          'Padaria Santa Elene logo in blue on cream',
          'Dona Elene mascot in two versions: full color in a medallion, and one color',
          'Dona Elene bread label on a kraft background, and the braided bread print for the wrapping paper',
          'Logo in cream on blue, round avatar and braided bread symbol',
          'Three Instagram posts: the 1962 story, the baking times and a house phrase',
        ],
      },
    },
  },
  {
    id: 'lumeni',
    year: '2026',
    catId: 'branding',
    image: '/assets/projetos/lumeni/capa.webp',
    gallery: [
      '/assets/projetos/lumeni/logo.webp',
      '/assets/projetos/lumeni/familia.webp',
      '/assets/projetos/lumeni/instagram.webp',
      '/assets/projetos/lumeni/lunas.webp',
      '/assets/projetos/lumeni/ondas.webp',
    ],
    text: {
      pt: {
        slug: 'lumeni-creative-studio',
        title: 'Lumeni Creative Studio',
        desc: 'Redesenho de marca para um estúdio criativo que tem uma gata como rosto. Projeto autoral.',
        client: 'Projeto autoral',
        role: 'Briefing e direção criativa, com execução em IA',
        lead: 'Redesenho da marca do meu estúdio criativo. O nome junta três gatas, Luna, Meg e Nick, e a Luna virou o rosto da marca.',
        context:
          'A Lumeni é pensada para trabalhar perto do comércio local e de profissionais liberais, com identidade visual, social media e vídeo. A primeira versão da marca já tinha a letra gorda e o gato espiando por cima do nome, mas o acabamento era genérico.',
        challenge:
          'Ser ousada, divertida e artesanal sem ficar infantil, e passar confiança para quem nunca contratou um estúdio. Letra bolha e mascote de gato estão em alta, então a marca precisava de algo só dela.',
        steps: ['Briefing e referências', 'Dois caminhos de logotipo', 'Mascote e família de marcas', 'Paleta, tipografia e padrões', 'Peças e manual da marca'],
        resultHeadline: 'Uma gata de verdade, com cara de quem não precisa provar nada.',
        result:
          'A Luna saiu de fotos: olhos cor de mel meio fechados, orelhas grandes e o queixo branco. Ela espia por cima do logotipo e funciona sozinha no selo e no avatar. A entrega reúne quatro versões da marca além da principal, padrões, posts, cartão, capa de proposta, assinatura de e-mail e manual.',
        galleryAlt: [
          'Logotipo Lumeni Creative Studio em marinho, com a gata Luna espiando por cima das letras e uma órbita com estrelas',
          'Família de marcas: logotipo empilhado, selo com a Luna, submarca com a letra L e ícone',
          'Dois posts para o Instagram: “Marca boa não precisa gritar” e “Sua marca merece ser lembrada”',
          'Padrão com cabeças da Luna sobre creme',
          'Padrão de ondas em marinho, azul, creme e mel',
        ],
      },
      en: {
        slug: 'lumeni-creative-studio',
        title: 'Lumeni Creative Studio',
        desc: 'Brand redesign for a creative studio with a cat as its face. Personal project.',
        client: 'Personal project',
        role: 'Briefing and creative direction, executed with AI',
        lead: 'Brand redesign for my own creative studio. The name blends three cats, Luna, Meg and Nick, and Luna became the face of the brand.',
        context:
          'Lumeni is designed to work closely with local shops and independent professionals on visual identity, social media and video. The first version of the brand already had the chunky lettering and a cat peeking over the name, but the finish was generic.',
        challenge:
          'Be bold, fun and handcrafted without looking childish, and earn the trust of people who have never hired a studio. Bubble letters and cat mascots are everywhere, so the brand needed something of its own.',
        steps: ['Briefing and references', 'Two logo directions', 'Mascot and logo family', 'Palette, type and patterns', 'Applications and brand guidelines'],
        resultHeadline: 'A real cat, with the look of someone who has nothing to prove.',
        result:
          'Luna was drawn from photos: half-closed honey-colored eyes, big ears and a white chin. She peeks over the logo and stands alone on the badge and avatar. The delivery includes four versions of the logo besides the main one, patterns, posts, business card, proposal cover, email signature and brand guide.',
        galleryAlt: [
          'Lumeni Creative Studio logo in navy, with Luna the cat peeking over the letters and an orbit with stars',
          'Logo family: stacked logo, badge with Luna, letter L submark and icon',
          'Two Instagram posts, in Portuguese: “A good brand does not need to shout” and “Your brand deserves to be remembered”',
          "Pattern of Luna's head on cream",
          'Wave pattern in navy, blue, cream and honey',
        ],
      },
    },
  },
];

export type Project = Omit<ProjectData, 'text'> & ProjectText;

export function getProjects(locale: Locale): Project[] {
  return data.map(({ text, ...base }) => ({ ...base, ...text[locale] }));
}

export const pad = (n: number) => String(n).padStart(2, '0');
