# Video di presentazione

Home, sotto «Di che cosa si occupa Agria System»: 18 secondi, senza audio, in due formati.

- `public/video/agria-system.{webm,mp4,webp}`: 1600×900
- `public/video/agria-system-verticale.{webm,mp4,webp}`: 864×1080, sotto i 640 px

Il componente è `components/v2/Film.jsx`: parte quando entra in vista, si ferma alla fine sul marchio, non parte da solo con «riduci movimento» o con il risparmio dati. Il testo alternativo è in `content/v2/home.js` (`film.alt`) e va aggiornato se cambia il montaggio. Nei dati strutturati è un `VideoObject` (`lib/schema.js`, `videoNode`).

## Come si modifica

`docs/sorgenti/video/film.html` è una pagina con un orologio: `film.py` la porta a ogni fotogramma e registra. `web.sh` crea i file per il sito.

1. Accanto a `film.html` servono le fotografie (`cantina`, `mora`, `olio`, `piatto`, `vigna`, in JPG), i caratteri `inter.woff2` e `mono.woff2` e i fotogrammi del modello (`v3d-l`, `v3d-p`).
2. `python3 film.py l 3,8,14` per provare tre istanti, `python3 film.py l` e `python3 film.py p` per il video intero.
3. `bash web.sh`, poi si rifà la copertina con l'ultimo fotogramma sul marchio.

## Che cosa è vero e che cosa è di repertorio

- Vere: la piscina e il casale di La Mora, la cotoletta del Ristorantino della Carne, il modello di Villa Relax.
- Di repertorio con licenza: cantina, vigneto e olio. Vanno sostituite con fotografie dei clienti appena ci sono i primi progetti in questi due settori.
