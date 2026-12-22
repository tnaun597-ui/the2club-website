// Original Awin advertiser profile images, stored in public/merchants.
// https://ui.awin.com/images/upload/merchant/profile/{advertiserId}.png
const logos = {
  6378: "aliexpress.png",
  117109: "simpletics.png",
  92307: "tribesigns.jpg"
};

export default function MerchantLogo({ advertiserId, name }) {
  const file = logos[advertiserId];
  return (
    <div className="store-brand" aria-hidden="true">
      {file && <img src={`/merchants/${file}`} alt="" onError={e => { e.currentTarget.hidden = true; }} />}
      <span>{name}</span>
    </div>
  );
}
