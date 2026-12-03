// Prüft eine Farbpalette: Kontrast jedes Paars, damit Text lesbar bleibt.
// Aufruf: node scripts/farben.mjs "#f4efe6" "#1f2a37" "#d9480f"
// Fliesstext braucht mindestens 4.5:1, grosse Schrift und Bedienelemente mindestens 3:1.
const farben = process.argv.slice(2);
if (farben.length < 2 || farben.some((f) => !/^#[0-9a-f]{6}$/i.test(f))) {
  console.error('Aufruf: node scripts/farben.mjs "#rrggbb" "#rrggbb" [weitere …]');
  process.exit(2);
}
const hell = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const kontrast = (a, b) => {
  const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
for (const f of farben) {
  if (/^#(000000|111111|ffffff)$/i.test(f)) console.log(`Achtung ${f}: reines Schwarz oder Weiss ist nicht erlaubt`);
}
for (let i = 0; i < farben.length; i += 1) {
  for (let j = i + 1; j < farben.length; j += 1) {
    const k = kontrast(farben[i], farben[j]);
    const urteil = k >= 4.5 ? 'Text gut lesbar' : k >= 3 ? 'nur grosse Schrift und Bedienelemente' : 'nicht als Text aufeinander';
    console.log(`${farben[i]} auf ${farben[j]}  ${k.toFixed(2)}:1  ${urteil}`);
  }
}
