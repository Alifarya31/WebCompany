import { COMPANY_INFO } from '@/lib/constants';

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": COMPANY_INFO.fullName,
    "alternateName": COMPANY_INFO.name,
    "description": COMPANY_INFO.business,
    "url": "https://intiaryatamamandiri.com",
    "logo": "https://intiaryatamamandiri.com/logo.png",
    "image": "https://intiaryatamamandiri.com/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.address,
      "addressLocality": "Bekasi",
      "addressRegion": "West Java",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": COMPANY_INFO.phone,
      "email": COMPANY_INFO.email,
      "contactType": "customer service",
      "availableLanguage": ["Indonesian", "English"]
    },
    "sameAs": [
      `https://wa.me/${COMPANY_INFO.whatsapp}`,
      `mailto:${COMPANY_INFO.email}`
    ],
    "foundingDate": "2021",
    "taxID": COMPANY_INFO.npwp,
    "areaServed": {
      "@type": "Country",
      "name": "Indonesia"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": COMPANY_INFO.fullName,
    "image": "https://intiaryatamamandiri.com/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.address,
      "addressLocality": "Bekasi",
      "addressRegion": "West Java",
      "postalCode": "17510",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2297,
      "longitude": 107.0018
    },
    "url": "https://intiaryatamamandiri.com",
    "telephone": COMPANY_INFO.phone,
    "email": COMPANY_INFO.email,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "14:00"
      }
    ],
    "priceRange": "$$"
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Web Development Services",
    "provider": {
      "@type": "Organization",
      "name": COMPANY_INFO.fullName,
      "url": "https://intiaryatamamandiri.com"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Indonesia"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Web Development Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Company Profile Website Development",
            "description": "Professional corporate website development services"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "E-commerce Website Development",
            "description": "Complete online store development with payment integration"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Landing Page Development",
            "description": "High-converting landing pages for marketing campaigns"
          }
        }
      ]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": COMPANY_INFO.fullName,
    "url": "https://intiaryatamamandiri.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://intiaryatamamandiri.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}