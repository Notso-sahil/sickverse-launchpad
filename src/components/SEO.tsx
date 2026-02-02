import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  product?: {
    price?: number;
    currency?: string;
    availability?: 'in stock' | 'out of stock';
  };
}

const DEFAULT_TITLE = 'Sickverse | Be Sick | Premium Streetwear';
const DEFAULT_DESCRIPTION = 'Reject the mundane. Sickverse is a movement of precision-engineered streetwear. Experience high-end fits and unapologetic style.';
const DEFAULT_IMAGE = '/og-image.jpg';
const SITE_NAME = 'Sickverse';
const TAGLINE = 'Be Sick';

const SEO: React.FC<SEOProps> = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url,
  type = 'website',
  product,
}) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const absoluteImage = image.startsWith('http') ? image : image;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="author" content="Sickverse" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} - ${TAGLINE}`} />
      {url && <meta property="og:url" content={url} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@sickverse" />
      <meta name="twitter:creator" content="@sickverse" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={`${SITE_NAME} - ${TAGLINE}`} />

      {/* Product-specific meta (for product pages) */}
      {product && (
        <>
          <meta property="product:price:amount" content={product.price?.toString()} />
          <meta property="product:price:currency" content={product.currency || 'USD'} />
          <meta property="product:availability" content={product.availability || 'in stock'} />
        </>
      )}

      {/* Additional SEO */}
      <meta name="theme-color" content="#00FF88" />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO;
