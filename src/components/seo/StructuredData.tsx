/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Resort",
    "name": "Mulberry Shades Bengaluru Nandi Hills, a Tribute Portfolio Resort",
    "description": "Discover a premium sanctuary nestled near the timeless beauty of Nandi Hills. Immersive staycations, wellness thermal spa rituals, and farm-to-table organic dining experiences.",
    "url": window?.location?.origin || "https://mulberry-shades-nandi-hills.com",
    "logo": "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470729285.jpg?k=43649c77bce5e1ca65379d73d761048d8558dbaf635dfd4cb437572f36bf6761&o=&s=1024x",
    "image": [
      "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470729285.jpg?k=43649c77bce5e1ca65379d73d761048d8558dbaf635dfd4cb437572f36bf6761&o=&s=1024x",
      "https://pix8.agoda.net/hotelImages/38506250/0/5af3a5cd2d9681b058dffe823e977d02.jpeg?va=1&ce=3&s=1024x"
    ],
    "telephone": "+91 80 4523 3000",
    "priceRange": "$$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Nandi Hills Road, Karahalli Post, Kundana Hobli, Devanahalli Taluk",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "562110",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "13.3702",
      "longitude": "77.7126"
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Kokoona Spa",
        "value": "true"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Heated Infinity Ozone Pool",
        "value": "true"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Farm to Table Organic kitchen Terra",
        "value": "true"
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Dog Friendly stays & specialized menu",
        "value": "true"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
