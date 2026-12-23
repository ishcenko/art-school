export default function Map({ address }) {
  if (!address) return null;
  return <iframe className="map" title="Карта розташування" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
    src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} />;
}
