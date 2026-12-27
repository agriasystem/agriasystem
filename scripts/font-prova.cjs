// Solo per le build di prova dove fonts.googleapis.com non è raggiungibile
// (sessioni in cloud): next/font legge da qui invece che da Google. In
// produzione non serve. Prima: npm i --prefix /tmp/font @fontsource-variable/inter @fontsource/ibm-plex-mono
// Poi: NEXT_FONT_GOOGLE_MOCKED_RESPONSES=$PWD/scripts/font-prova.cjs npm run build
const nm = `${process.env.FONT_PROVA || '/tmp/font'}/node_modules`;
const inter=nm+'/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2';
const p4=nm+'/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2';
const p5=nm+'/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2';
const range='U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
module.exports=new Proxy({},{get(_,url){ url=String(url);
 if(url.includes('Inter')) return `/* latin */\n@font-face{font-family:'Inter';font-style:normal;font-weight:100 900;font-display:swap;src:url(${inter}) format('woff2');unicode-range:${range};}\n`;
 if(url.includes('IBM+Plex+Mono')) return `/* latin */\n@font-face{font-family:'IBM Plex Mono';font-style:normal;font-weight:400;font-display:swap;src:url(${p4}) format('woff2');unicode-range:${range};}\n/* latin */\n@font-face{font-family:'IBM Plex Mono';font-style:normal;font-weight:500;font-display:swap;src:url(${p5}) format('woff2');unicode-range:${range};}\n`;
 return undefined;}});
