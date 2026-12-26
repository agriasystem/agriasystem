// Il segno di Agria in due tracciati, ricavati dal marchio: la gamba e la foglia.
// Separati perché si possano muovere (apertura del sito, caricamento, chiusura).
// Le proporzioni sono quelle del file originale in public/images/brand.
export const GAMBA =
  'M211.4 286.2C211.6 285.4 211.4 284.4 211.6 283.6C214 275 229.8 246.5 234.7 236.7C252.5 201.7 269.2 161.7 313.3 155.9C329.3 153.8 345.4 157.8 359 166.6C367.7 172.2 375.4 179.9 381.5 188.3C388.5 198 393.6 209.1 399.3 219.5C415 248.4 430.4 277.5 446 306.4C471.4 353.4 496.3 400.5 521.2 447.7C541.1 485.1 561.6 522.2 580.4 560.2C532.5 569.1 475.6 556.4 439.8 521.9C419.1 502 407.4 475.4 393.8 450.6C375.3 417 357.4 383 339.1 349.3C327.9 328.5 318 305.8 303.3 287.1C296.7 278.6 288.3 270.6 278.3 266.1C252.1 254.3 230.4 269.4 211.4 286.2Z';
export const FOGLIA =
  'M72 568.9C72.2 568.2 71.9 567.4 72.1 566.6C73.8 559.2 78.5 551.6 81.6 544.7C88.5 528.7 95.7 512.7 102.8 496.8C114.9 469.5 126 441.3 142.5 416.3C181.8 356.5 250.3 328.5 320.2 327.8C332.1 359.5 332.5 395.2 322.1 427.6C299.8 496.8 249.2 522.9 184.5 544.4C168 549.9 151.3 555.5 134.5 559.8C139.9 541.1 147 523.1 155.8 505.7C179.6 459.1 208.7 439 250.6 410.3C261.4 403 295.8 378.5 301.8 368.8C302.2 368.1 302 367.1 302.4 366.5C263.5 388.3 227.1 403.4 193.3 434.3C179 447.5 166.3 462.6 156.3 479.4C130.8 521.9 128.2 556 72 568.9Z';

export default function Segno({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="66 102 520 520" fill="currentColor" aria-hidden="true" focusable="false" className={`v2-segno ${className}`}>
      <path className="v2-segno-gamba" d={GAMBA} />
      <path className="v2-segno-foglia" d={FOGLIA} />
    </svg>
  );
}
