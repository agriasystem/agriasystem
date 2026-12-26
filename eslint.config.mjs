import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  {
    rules: {
      // i collegamenti [data-form] sono <a> di proposito: aprono la finestra del
      // modulo e senza JavaScript portano a /contatti
      '@next/next/no-html-link-for-pages': 'off',
      // stato riportato all'inizio quando cambia la pagina (menu, finestra, barra)
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'docs/**'] },
];
export default config;
