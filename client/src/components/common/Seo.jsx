import { Helmet } from 'react-helmet-async';

const SITE = 'SHONA GARMENTS';

export default function Seo({ title, description, image, type = 'website' }) {
  const fullTitle = title ? `${title} — ${SITE}` : `${SITE} — Premium Night & Casual Wear`;
  const desc =
    description ||
    "Premium men's and women's night wear and casual wear. Browse the collection and order on WhatsApp.";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
    </Helmet>
  );
}
