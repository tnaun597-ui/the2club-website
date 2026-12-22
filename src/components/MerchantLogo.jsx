export default function MerchantLogo({ store: { name, logo: file }, compact = false }) {
  return (
    <div className={compact ? "store-brand store-brand-compact" : "store-brand"} aria-hidden={!compact}>
      {file && <img src={`/merchants/${file}`} alt={compact ? name : ""} onError={e => { e.currentTarget.hidden = true; }} />}
      <span>{name}</span>
    </div>
  );
}
