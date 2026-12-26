// =====================================================================
//  MODELLO 3D DI VILLA RELAX — testi della vetrina (home e pagina progetto).
//  Il modello è lo stesso di villaassisi.it: nomi e stanze vengono da lì. Ogni
//  voce di spots è [id nel modello, nome sull'etichetta, riga quando si tocca].
//  Gli id stanno in public/villa-3d/villa-3d.js: come rigenerarlo, docs/villa-3d.md
// =====================================================================

export const villa3d = {
  film: {
    src: '/video/villa-relax-3d',
    tall: '/video/villa-relax-3d-verticale',
    poster: '/video/villa-relax-3d.webp',
    posterTall: '/video/villa-relax-3d-verticale.webp',
    alt: 'Il modello 3D di Villa Relax: il giardino visto dall\'alto, la casa in pietra, poi il tetto si solleva e compaiono il piano terra e il primo piano',
  },
  open: 'Esplorate il modello',
  play: 'Guardate il giro',
  loading: 'Apertura del modello',
  error: 'Questo dispositivo non riesce a disegnare il modello. Trovate la stessa visita su villaassisi.it.',
  hint: 'Trascinate per girare intorno alla casa, toccate un nome per avvicinarvi.',
  viewsLabel: 'Che cosa guardare',
  views: [
    {
      key: 'esterni',
      name: 'Giardino',
      spots: [
        ['fuori-piscina', 'Piscina', 'Riservata al gruppo che prende la villa intera.'],
        ['fuori-gazebo', 'Gazebo', 'Per pranzi e cene di gruppo.'],
        ['fuori-campo', 'Campo da calcetto', 'In erba, con due porte.'],
        ['fuori-barbecue', 'Barbecue', 'Accanto c\'è anche il forno a legna.'],
        ['fuori-parcheggio', 'Parcheggio coperto', 'Quattro posti auto dentro il cancello.'],
      ],
    },
    {
      key: 'villa',
      name: 'Casa',
      spots: [
        ['pt-portico', 'Portico', 'Lungo il piano terra, con il pavimento in pietra.'],
        ['pp-terrazzo', 'Loggia', 'Al primo piano, in cima alla scala esterna.'],
      ],
    },
    {
      key: 'terra',
      name: 'Piano terra',
      spots: [
        ['pt-camera-est', 'Camera 1', 'Matrimoniale, con il bagno in camera.'],
        ['pt-camera-sud', 'Camera 2', 'Matrimoniale, con il bagno in camera.'],
        ['pt-camera-nord', 'Camera 3', 'Matrimoniale o due letti singoli, con il bagno in camera.'],
        ['pt-cucina-soggiorno', 'Cucina e soggiorno', 'Con il camino e il tavolo per mangiare insieme.'],
      ],
    },
    {
      key: 'primo',
      name: 'Primo piano',
      spots: [
        ['pp-camera-nord', 'Camera 1', 'Matrimoniale, con il bagno in camera.'],
        ['pp-camera-sudest', 'Camera 2', 'Letto matrimoniale e letto a castello, per quattro persone.'],
        ['pp-camera-sudovest', 'Camera 3', 'Letto matrimoniale e letto a castello, per quattro persone.'],
        ['pp-studio', 'Cucina', 'La seconda cucina della casa.'],
      ],
    },
  ],
};
