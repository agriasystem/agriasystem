import Link from 'next/link';

// Nota sotto le anteprime illustrative per settore (Prompt 36): testo con il
// link alla pagina Progetti. note: { text, link: { label, href }, after }
// (content/agria/home.js, preview.note); una stringa semplice resta testo.
export default function PreviewNote({ note }) {
  if (!note || typeof note === 'string') return note || null;
  return (
    <>
      {note.text}
      <Link
        href={note.link.href}
        className="font-medium text-agria-green-dark underline underline-offset-4 hover:text-agria-graphite focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark"
      >
        {note.link.label}
      </Link>
      {note.after}
    </>
  );
}
