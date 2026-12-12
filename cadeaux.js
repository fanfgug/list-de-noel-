// Liste des cadeaux : ajoute un bloc { ... } par cadeau, photo à côté de ce fichier
const CADEAUX = [
  {
    "id": "alma-gilet-denim",
    "cat": "Vestes & gilets",
    "price": 69,
    "size": "L",
    "title": "Gilet en jean Alma",
    "link": "https://almanarrewindandwave.com/products/gilet-denim-alma?variant=53064040612183",
    "why": "Je suis le personnage principal. Le personnage principal porte un gilet en jean. Fin du débat.",
    "photo": "alma-gilet-denim.jpg",
    "ordre": 1
  },
  {
    "id": "alma-gilet-matelasse-bleu",
    "cat": "Vestes & gilets",
    "price": 84,
    "size": "L",
    "title": "Gilet matelassé Alma bleu",
    "link": "https://almanarrewindandwave.com/products/gilet-matelasse-alma-bleu-xs?variant=53924206805335",
    "why": "Buste au chaud, bras libres, regard glacial. L'équilibre parfait.",
    "photo": "alma-gilet-matelasse-bleu.jpg",
    "ordre": 2
  },
  {
    "id": "alma-mariniere-kaki",
    "cat": "Hauts",
    "price": 69,
    "size": "M",
    "title": "Marinière manches longues kaki",
    "link": "https://almanarrewindandwave.com/products/tee-mariniere-manche-longue-kaki?variant=51725473612119",
    "why": "Je vis sur la Côte d'Azur. Sans marinière, on me retire mon passeport.",
    "note": "Précommande, expédiée à partir du 27 novembre.",
    "photo": "alma-mariniere-kaki.jpg",
    "ordre": 3
  },
  {
    "id": "alma-mariniere-bleu",
    "cat": "Hauts",
    "price": 69,
    "size": "M",
    "title": "Marinière manches longues bleue",
    "link": "https://almanarrewindandwave.com/products/tee-mariniere-manche-longue-bleu?variant=53898621714775",
    "why": "Deux marinières ? Je ne m'excuserai pas.",
    "note": "Précommande, expédiée à partir du 27 novembre.",
    "photo": "alma-mariniere-bleu.jpg",
    "ordre": 4
  },
  {
    "id": "natif-sherpa",
    "cat": "Vestes & gilets",
    "price": 170,
    "size": "M/L",
    "title": "Veste sherpa N Flowers – Natif",
    "link": "https://natif-shop.com/products/veste-sherpa-n-fowers?variant=49937357832539",
    "why": "Je veux être un mouton. Un mouton riche, avec des fleurs dans le dos.",
    "note": "Dernières pièces.",
    "photo": "natif-sherpa.jpg",
    "ordre": 5
  },
  {
    "id": "birkenstock-naples",
    "cat": "Chaussures",
    "size": "40",
    "title": "Mocassins Birkenstock Naples en daim taupe",
    "link": "https://www.asos.com/fr/prd/210898274",
    "why": "Des pantoufles déguisées en chaussures chic. Je triche, et j'assume.",
    "photo": "https://images.asos-media.com/products/birkenstock-naples-mocassin-en-daim-couleur-taupe/210898274-1-taupe?$n_640w$&wid=634&fit=constrain",
    "ordre": 6
  },
  {
    "id": "nb-530",
    "cat": "Chaussures",
    "size": "40,5",
    "ref": "ASOS 155118823",
    "title": "New Balance 530 blanches et marron",
    "link": "https://www.asos.com/fr/new-balance/new-balance-530-baskets-blanches-et-marron/prd/210326478",
    "why": "Mes baskets actuelles ont démissionné. Je recrute.",
    "photo": "nb-530.jpg",
    "ordre": 7
  },
  {
    "id": "nb-740",
    "cat": "Chaussures",
    "size": "40,5",
    "ref": "ASOS 155118800",
    "title": "New Balance 740 marron",
    "link": "https://www.asos.com/fr/new-balance/new-balance-740-baskets-marron/prd/210326449",
    "why": "Une paire, c'est un achat. Deux paires, c'est un mode de vie.",
    "photo": "nb-740.jpg",
    "ordre": 8
  },
  {
    "id": "asos-robe-chocolat",
    "cat": "Robes",
    "size": "40",
    "ref": "ASOS 157926061",
    "title": "Robe courte à carreaux chocolat",
    "link": "https://www.asos.com/fr/asos-design/asos-design-robe-courte-de-survetement-boutonnee-avec-jupe-bouffante-a-carreaux-chocolat/prd/211104888",
    "why": "Le seul chocolat de Noël qu'on ne me reprochera pas d'avoir pris.",
    "photo": "asos-robe-chocolat.jpg",
    "ordre": 9
  },
  {
    "id": "asos-chemise-carreaux",
    "cat": "Hauts",
    "size": "40",
    "ref": "ASOS 157696888",
    "title": "Chemise oversize à carreaux",
    "link": "https://www.asos.com/fr/asos-design/asos-design-chemise-oversize-coupe-carree-a-carreaux/prd/211037867",
    "why": "Effort apparent : zéro. Effort réel : une heure devant le miroir.",
    "photo": "asos-chemise-carreaux.jpg",
    "ordre": 10
  },
  {
    "id": "asos-blazer-zippe",
    "cat": "Blazers",
    "size": "38",
    "ref": "ASOS 154214329",
    "title": "Blazer zippé à micro-carreaux",
    "link": "https://www.asos.com/fr/asos-design/asos-design-blazer-ajuste-zippe-a-taille-cintree-a-micro-carreaux/prd/210106719",
    "why": "Un blazer à zip : chic, rapide, zéro bouton qui saute en pleine réunion.",
    "photo": "asos-blazer-zippe.jpg",
    "ordre": 11
  },
  {
    "id": "asos-blazer-chocolat",
    "cat": "Blazers",
    "size": "",
    "title": "Blazer cintré zippé chocolat",
    "link": "https://www.asos.com/fr/asos-design/asos-design-blazer-ajuste-cintre-a-la-taille-avec-fermeture-zippee-en-chocolat/prd/209611845",
    "why": "Épaules carrées, taille cintrée : je ne rentre pas dans une pièce, je fais une entrée.",
    "photo": "asos-blazer-chocolat.jpg",
    "ordre": 12
  },
  {
    "id": "velo",
    "cat": "Vélo",
    "price": 179,
    "title": "Vélo cruiser Huffy 26\" Deluxe violet foncé",
    "link": "https://www.amazon.fr/dp/B0DXL9ZTLQ",
    "why": "Panier devant, cheveux au vent, zéro bouchon sur le bord de mer. Je ne fais pas du vélo, je fais une apparition.",
    "photo": "velo.jpg",
    "ordre": 13
  },
  {
    "id": "plateforme-vibrante",
    "cat": "Sport",
    "title": "Plateforme vibrante V2 – 99 niveaux, sangles et poignées incluses",
    "link": "https://www.decathlon.fr/p/mp/plateforme-vibrante-v2-99-niveaux-d-intensite-sangles-et-poignees-incluses/79f41d76-6d82-4d52-9707-f3831d5cadfa/c5",
    "why": "Je monte dessus, ça vibre, je fais du sport. Techniquement.",
    "photo": "plateforme-vibrante.jpg",
    "ordre": 14
  },
  {
    "id": "tapis-de-marche",
    "cat": "Sport",
    "title": "Tapis de marche LONTEK inclinable, accoudoirs réglables et télécommande",
    "link": "https://www.amazon.fr/dp/B0H74XW6MS",
    "why": "Je marche, je travaille, je brûle des calories : je suis multitâche, même en jogging.",
    "photo": "tapis-de-marche.jpg",
    "ordre": 15
  },
  {
    "id": "columbia-sherpa-helvetia",
    "cat": "Vestes & gilets",
    "size": "L",
    "title": "Polaire sherpa courte Helvetia II imprimée – Columbia",
    "link": "https://www.columbiasportswear.fr/FR/p/polaire-sherpa-courte-semi-boutonnee-avec-imprime-helvetia-ii-femme-2098501.html?dwvar_2098501_color=225",
    "why": "Un damier caramel tout doux : je suis un mouton, et je suis un jeu d'échecs.",
    "photo": "columbia-sherpa-helvetia.jpg",
    "ordre": 16
  },
  {
    "id": "pyjama-rayures-bleues",
    "pour": "thibaud",
    "cat": "Pyjamas",
    "size": "40",
    "title": "Pyjama en coton à rayures bleues – ASOS Design",
    "link": "https://www.asos.com/fr/prd/211383744",
    "why": "Je ne dors pas, je fais une sieste de luxe en tenue de capitaine de yacht.",
    "photo": "https://images.asos-media.com/products/asos-design-ensemble-de-pyjama-en-coton-tisse-avec-chemise-a-manches-longues-et-pantalon-large-a-rayures-bleues/211383744-1-bluestripe?$n_640w$&wid=634&fit=constrain",
    "ordre": 17
  },
  {
    "id": "pyjama-vichy-vert",
    "pour": "thibaud",
    "cat": "Pyjamas",
    "size": "40",
    "title": "Pyjama oversize vichy vert – Daisy Street",
    "link": "https://www.asos.com/fr/prd/211521699",
    "why": "Un pique-nique, mais au lit. Et sans fourmis.",
    "photo": "https://images.asos-media.com/products/daisy-street-pyjama-chemise-oversize-et-pantalon-a-rayures-vichy-vertes-contrastantes/211521699-1-green?$n_640w$&wid=634&fit=constrain",
    "ordre": 18
  },
  {
    "id": "hanyul-pads-yuja",
    "pour": "thibaud",
    "cat": "Beauté",
    "price": 33.9,
    "title": "Pads tonifiants au yuja – HANYUL",
    "link": "https://mapetitecoree.com/collections/vitamin-c/products/hanyul-moonlight-yuja-vita-tone-up-apple-zone-pad",
    "why": "De la vraie skincare coréenne : je veux briller, mais seulement d'éclat.",
    "note": "Expédié depuis la Corée : à commander vite pour Noël.",
    "photo": "hanyul-pads-yuja.jpg",
    "ordre": 19
  },
  {
    "id": "hanyul-masque-yuja",
    "pour": "thibaud",
    "cat": "Beauté",
    "price": 29.9,
    "title": "Masque de nuit au yuja 70 ml – HANYUL",
    "link": "https://mapetitecoree.com/collections/hanyul",
    "why": "Je dors, et pendant ce temps ma peau bosse. Enfin quelqu'un qui fait des heures sup.",
    "note": "Le lien ouvre la page HANYUL : choisir « HANYUL Yuja Sleeping Mask 70ml ». Expédié depuis la Corée.",
    "photo": "hanyul-masque-yuja.jpg",
    "ordre": 20
  },
  {
    "id": "bershka-jean-barrel",
    "pour": "thibaud",
    "cat": "Bas",
    "size": "40",
    "title": "Jean court jambe barrel bleu – Bershka",
    "link": "https://www.asos.com/fr/prd/211546823",
    "why": "Une jambe en tonneau, mais une silhouette de star. Le paradoxe me va bien.",
    "photo": "https://images.asos-media.com/products/bershka-jean-court-a-jambe-barrel-bleu/211546823-1-blue?$n_640w$&wid=634&fit=constrain",
    "ordre": 21
  },
  {
    "id": "bash-sac-june",
    "pour": "thibaud",
    "cat": "Sacs",
    "price": 350,
    "title": "Sac bourse June S en cuir chocolat – Ba&sh",
    "link": "https://www.galerieslafayette.com/p/sac+a+main+bourse+june+s+en+cuir-ba+sh/2013130252477/168",
    "why": "Du cuir chocolat : le seul chocolat que je peux porter tous les jours sans culpabiliser.",
    "photo": "https://static.galerieslafayette.com/cdn-cgi/image/width=640,quality=85,format=auto,fit=pad,background=white/SOURCE/1c7fc53e4a1842cc851f6de5a1b6ef12",
    "ordre": 22
  },
  {
    "id": "maje-milpli-clutch",
    "pour": "thibaud",
    "cat": "Sacs",
    "price": 225,
    "title": "Mini clutch Milpli en cuir craquelé bordeaux – Maje",
    "link": "https://www.galerieslafayette.com/p/milpli+mini+clutch+en+cuir+craquele-maje/2013134539495/140",
    "why": "Bordeaux, comme ma liste. Je ne suis pas obsédée, je suis cohérente.",
    "photo": "https://static.galerieslafayette.com/cdn-cgi/image/width=640,quality=85,format=auto,fit=pad,background=white/SOURCE/d0e656a52ff344d899f11624e63a4389",
    "ordre": 23
  },
  {
    "id": "lancaster-suave-ace",
    "pour": "thibaud",
    "cat": "Sacs",
    "price": 165,
    "title": "Sac à main Suave Ace bordeaux foncé – Lancaster",
    "link": "https://www.galerieslafayette.com/p/suave+ace-sac+a+main+suave+refente+de+cuir-lancaster/92701048/3501",
    "why": "Encore du bordeaux. À ce stade, ce n'est plus une couleur, c'est une signature.",
    "photo": "https://static.galerieslafayette.com/cdn-cgi/image/width=640,quality=85,format=auto,fit=pad,background=white/SOURCE/ca3b9eb48e6743dd8bcae32a3b7af7f3",
    "ordre": 24
  }
];
