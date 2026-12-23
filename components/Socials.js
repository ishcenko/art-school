export default function Socials({ s }) {
  return [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube']]
    .filter(([k]) => s[k])
    .map(([k, l]) => <a key={k} href={s[k]} target="_blank" rel="noopener noreferrer">{l}</a>);
}
