# Modello 3D di Villa Relax

Il modello sulla home e su `/progetti/villa-relax` è lo stesso del sito `villaassisi.it`, senza React: un solo file, `public/villa-3d/villa-3d.js` (circa 175 KB compressi), scaricato solo quando il visitatore tocca «Esplorate il modello». Prima si vede una ripresa (`public/video/villa-relax-3d*.{webm,mp4,webp}`).

## Che cosa c'è e dove

- `components/v2/villa/VillaStage.jsx`: riquadro, pulsanti delle viste, testo della stanza scelta.
- `content/v2/villa3d.js`: nomi e descrizioni degli spazi. Gli `id` devono esistere nel modello.
- `docs/sorgenti/villa-3d/viewer.ts`: il collegamento tra il modello e la pagina (viste, etichette, tocco, rotazione).
- `docs/sorgenti/villa-3d/ripresa.{html,py}`: genera i fotogrammi della ripresa.

## Come rigenerarlo

Serve il codice del sito della villa (cartella del cliente, `03-sito/villarelax`), che contiene `components/villa-3d`.

1. In una cartella nuova: `npm i three esbuild`, poi copiare `components/villa-3d` e i suoi dati in `src/components` e `src/data`, e `viewer.ts` in `src/`.
2. Togliere dai dati le note interne sulle stanze: il file finito è pubblico.
3. `npx esbuild src/viewer.ts --bundle --format=esm --minify --target=es2022 --outfile=villa-3d.js --legal-comments=none`
4. Copiare il risultato in `public/villa-3d/villa-3d.js`.

La CSP non cambia: il file è servito dal nostro dominio e non usa worker né `eval`.

## Limiti

- Se il dispositivo non ha WebGL resta la ripresa, con un avviso.
- Il dito in orizzontale gira la casa, in verticale scorre la pagina.
- Il rendering del gazebo con la vasca non va usato fuori dal sito della villa.
