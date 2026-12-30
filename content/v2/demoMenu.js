// =====================================================================
//  Menu dimostrativo (/demo/menu): trattoria inventata, serve a far provare
//  dal telefono un menu con allergeni, lingue e foglio da stampare. Ci portano
//  i post dei social. Nessun nome di cliente: è un esempio di Agria System.
//  Piatti e allergeni sono inventati, lo dice anche la pagina.
//  Gli allergeni sono i 14 dell'allegato II del Reg. UE 1169/2011; le icone
//  stanno in public/demo/allergeni.svg (stesso nome della chiave).
// =====================================================================

export const LANGS = [
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'es', label: 'ES', name: 'Español' },
];

// nome nelle lingue, nell'ordine di LANGS
export const ALLERGENS = {
  glutine: ['Glutine', 'Gluten', 'Gluten', 'Gluten', 'Gluten'],
  crostacei: ['Crostacei', 'Crustaceans', 'Krebstiere', 'Crustacés', 'Crustáceos'],
  uova: ['Uova', 'Eggs', 'Eier', 'Œufs', 'Huevos'],
  pesce: ['Pesce', 'Fish', 'Fisch', 'Poisson', 'Pescado'],
  arachidi: ['Arachidi', 'Peanuts', 'Erdnüsse', 'Arachides', 'Cacahuetes'],
  soia: ['Soia', 'Soybeans', 'Soja', 'Soja', 'Soja'],
  latte: ['Latte', 'Milk', 'Milch', 'Lait', 'Leche'],
  'frutta-a-guscio': ['Frutta a guscio', 'Nuts', 'Schalenfrüchte', 'Fruits à coque', 'Frutos de cáscara'],
  sedano: ['Sedano', 'Celery', 'Sellerie', 'Céleri', 'Apio'],
  senape: ['Senape', 'Mustard', 'Senf', 'Moutarde', 'Mostaza'],
  sesamo: ['Sesamo', 'Sesame', 'Sesam', 'Sésame', 'Sésamo'],
  solfiti: ['Solfiti', 'Sulphites', 'Sulfite', 'Sulfites', 'Sulfitos'],
  lupini: ['Lupini', 'Lupin', 'Lupinen', 'Lupin', 'Altramuces'],
  molluschi: ['Molluschi', 'Molluscs', 'Weichtiere', 'Mollusques', 'Moluscos'],
};

export const COURSES = [
  ['Antipasti', 'Starters', 'Vorspeisen', 'Entrées', 'Entrantes'],
  ['Primi', 'First courses', 'Nudeln und Suppen', 'Pâtes et soupes', 'Pastas y sopas'],
  ['Secondi', 'Main courses', 'Hauptgerichte', 'Plats', 'Segundos'],
  ['Dolci', 'Desserts', 'Desserts', 'Desserts', 'Postres'],
];

export const DISHES = [
  { id: 'bruschette', course: 0, price: 7, allergens: ['glutine'], name: ['Bruschette al pomodoro', 'Tomato bruschetta', 'Bruschetta mit Tomaten', 'Bruschetta à la tomate', 'Bruschetta con tomate'] },
  { id: 'tagliere', course: 0, price: 14, allergens: ['latte', 'solfiti'], name: ['Tagliere di salumi e formaggi', 'Cured meats and cheeses', 'Wurst- und Käseplatte', 'Planche de charcuterie et fromages', 'Tabla de embutidos y quesos'] },
  { id: 'ragu', course: 1, price: 13, allergens: ['glutine', 'uova', 'sedano', 'latte'], name: ['Tagliatelle al ragù', 'Tagliatelle with meat ragù', 'Tagliatelle mit Fleischragout', 'Tagliatelles au ragoût de viande', 'Tallarines con ragú de carne'] },
  { id: 'farro', course: 1, price: 11, allergens: ['glutine', 'sedano'], name: ['Zuppa di farro e ceci', 'Spelt and chickpea soup', 'Dinkelsuppe mit Kichererbsen', 'Soupe d’épeautre et pois chiches', 'Sopa de espelta y garbanzos'] },
  { id: 'tagliata', course: 2, price: 21, allergens: ['latte'], name: ['Tagliata di manzo, rucola e grana', 'Sliced beef, rocket and grana cheese', 'Rindersteak mit Rucola und Grana', 'Émincé de bœuf, roquette et grana', 'Ternera fileteada con rúcula y grana'] },
  { id: 'baccala', course: 2, price: 19, allergens: ['pesce', 'solfiti'], name: ['Baccalà in umido', 'Stewed salt cod', 'Geschmorter Stockfisch', 'Morue mijotée', 'Bacalao guisado'] },
  { id: 'crostata', course: 3, price: 6, allergens: ['glutine', 'uova', 'latte', 'frutta-a-guscio'], name: ['Crostata di noci', 'Walnut tart', 'Walnusskuchen', 'Tarte aux noix', 'Tarta de nueces'] },
  { id: 'pannacotta', course: 3, price: 6, allergens: ['latte'], name: ['Panna cotta ai frutti di bosco', 'Panna cotta with berries', 'Panna cotta mit Waldbeeren', 'Panna cotta aux fruits rouges', 'Panna cotta con frutos rojos'] },
];

// testi del menu visto dal cliente, nell'ordine di LANGS
export const GUEST = {
  contains: ['Contiene', 'Contains', 'Enthält', 'Contient', 'Contiene'],
  none: ['Nessuno dei 14 allergeni', 'None of the 14 allergens', 'Keines der 14 Allergene', 'Aucun des 14 allergènes', 'Ninguno de los 14 alérgenos'],
  soldOut: ['Finito', 'Sold out', 'Ausverkauft', 'Épuisé', 'Agotado'],
  avoid: ['Che cosa non potete mangiare?', 'What can’t you eat?', 'Was vertragen Sie nicht?', 'Que ne pouvez-vous pas manger ?', '¿Qué no puede comer?'],
  hidden: ['piatti nascosti', 'dishes hidden', 'Gerichte ausgeblendet', 'plats masqués', 'platos ocultos'],
  empty: ['Nessun piatto adatto: chiedete in sala.', 'No suitable dish: please ask our staff.', 'Kein passendes Gericht: bitte fragen Sie uns.', 'Aucun plat adapté : demandez en salle.', 'Ningún plato adecuado: pregunte en sala.'],
};

export const page = {
  title: 'Menu dimostrativo con allergeni | Agria System',
  description: 'Un menu di prova da aprire dal telefono: allergeni per ogni piatto, cinque lingue e il foglio da stampare per la sala.',
  badge: 'Menu dimostrativo',
  heading: 'Togliete il sedano dal ragù e guardate che cosa cambia',
  intro: 'Questa trattoria è inventata. Nel pannello del titolare modificate un piatto: il menu del cliente e il foglio per la sala si aggiornano insieme.',
  tabs: { owner: 'Titolare', guest: 'Cliente', sheet: 'Foglio' },
  owner: {
    title: 'Pannello del titolare',
    pick: 'Piatto da modificare',
    toggles: 'Allergeni nel piatto',
    soldOut: 'Piatto finito',
    soldOutHint: 'Il cliente lo vede subito',
    saved: 'Menu e foglio aggiornati',
    reset: 'Ricominciate da capo',
  },
  guest: { title: 'Menu del cliente', restaurant: 'Trattoria di esempio' },
  sheet: {
    title: 'Foglio per la sala',
    text: 'Il codice QR da solo non basta: per legge gli allergeni devono risultare anche da un documento scritto, a disposizione di clienti e controlli.',
    law: 'D.Lgs. 231/2017, art. 19; circolare del Ministero della Salute, 6 febbraio 2015.',
    dish: 'Piatto',
    print: 'Stampate il foglio',
    disclaimer: 'Esempio dimostrativo: piatti e allergeni inventati, da non usare in un locale vero.',
  },
  cta: {
    title: 'Volete un menu così per il vostro ristorante?',
    text: 'Vi mostriamo come funziona con i vostri piatti. La prima videocall è gratuita.',
    primary: { label: 'Parlate con noi', href: '/contatti' },
    secondary: { label: 'Prezzi e tempi', href: '/costi-e-tempi' },
  },
};
