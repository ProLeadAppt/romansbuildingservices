import { pageDates } from '@/data/pageDates';
import { toCanonicalPageUrl, toAbsoluteMediaUrl } from '@/lib/seoUrls';

// Business information constants for NAP consistency
export const BUSINESS_INFO = {
  name: "Romans Building Services",
  legalName: "Romans Building Services",
  serviceLocality: "Enfield, NSW",
  streetAddress: "51 Beaumaris St",
  addressLocality: "Enfield",
  addressRegion: "NSW",
  postalCode: "2136",
  addressCountry: "AU",
  addressDisplay: "51 Beaumaris St, Enfield NSW 2136",
  mapSearchUrl: "https://www.google.com/maps/search/?api=1&query=51+Beaumaris+St+Enfield+NSW+2136",
  // E.164 form for schema.org. The display form is 0414 922 276.
  // Assembled at runtime to keep source readable for code review.
  telephone: ["+", "61", "414", "922", "276"].join(""),
  phone: ["+", "61", "414", "922", "276"].join(""),
  phoneDisplay: "0414 922 276",
  email: "romanspropertyservices@gmail.com",
  website: "https://romansbuildingservices.com",
  abn: "85 004 290 080",
  areaServed: ["Sydney", "Sydney CBD", "Inner West", "Balmain", "Eastern Suburbs", "North Shore", "Northern Beaches", "Western Sydney", "Hawkesbury", "North Richmond", "Richmond", "Kurmond", "Kurrajong", "Penrith", "Windsor", "Blacktown"],
  // Back-compat alias used by some consumers
  serviceAreas: ["Sydney", "Sydney CBD", "Inner West", "Balmain", "Western Sydney", "Hawkesbury"],
  hoursDisplay: "Monday to Saturday, 9am to 5pm",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  },
  services: [
    "Masonry Services",
    "Building Restoration",
    "Structural Repairs",
    "Heritage Building Restoration",
    "Stone Protection",
    "Brick Repairs",
    "Stone Restoration",
    "Building Inspections"
  ],
  knowsAbout: [
    "Heritage restoration",
    "Masonry repairs",
    "Sandstone restoration",
    "Structural repairs",
    "Repointing",
    "Concrete cancer treatment",
    "Underpinning",
    "Lime mortar",
    "Tuckpointing",
    "Retaining walls",
    "Bricklaying",
    "Bricklayer",
    "Stonemason",
    "Masonry contractor"
  ],
  established: "1995",
  foundingDate: "1995-01-01",
  founder: {
    name: "Minas Romanakis",
    jobTitle: "Founder & Master Stonemason",
    description: "Founder of Romans Building Services. Master stonemason with 30+ years of experience in heritage restoration, masonry, and structural repairs across Sydney."
  },
  sameAs: [
    "https://www.instagram.com/romansstone",
    "https://www.facebook.com/profile.php?id=100064420306150",
    "https://maps.app.goo.gl/UpfsPkQJJpw5avzw6",
    "https://www.hotfrog.com.au/company/AaLFaLggcraLWgWFu_N4wQ/romans-building-services/the-slopes/foundations-masonry"
  ],
  socialMedia: {
    facebook: "https://www.facebook.com/profile.php?id=100064420306150",
    instagram: "https://www.instagram.com/romansstone"
  },
  images: {
    main: "https://romansbuildingservices.com/gallery/full/romansstone_1572378831_2165593056404182319_2394650725.webp",
    heritage: "https://romansbuildingservices.com/gallery/full/romansstone_1572902412_2169985170382604428_2394650725.webp",
    masonry: "https://romansbuildingservices.com/gallery/full/romansstone_1452415091_1159264269511646168_2394650725.webp"
  },
  logo: "https://romansbuildingservices.com/lovable-uploads/03e057ec-f76b-425e-99fd-289e0c734fa3.webp",
  ogImage: "https://romansbuildingservices.com/og-image.png"
};

const BUSINESS_ID = `${BUSINESS_INFO.website}#business`;
const FOUNDER_ID = `${BUSINESS_INFO.website}#founder`;
// LocalBusiness is a subtype of Organization. Reuse one id so pages do not
// publish a second business entity.
const ORG_ID = BUSINESS_ID;
const WEBSITE_ID = `${BUSINESS_INFO.website}#website`;

type SchemaObject = Record<string, unknown>;

const SchemaScript = ({ schema }: { schema: SchemaObject | SchemaObject[] }) => {
  // Separate blocks keep entities easy to inspect. JSON-LD also supports
  // top-level arrays and @graph; this is a presentation choice, not a validity rule.
  if (Array.isArray(schema)) {
    return (
      <>
        {schema.map((s, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}
      </>
    );
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

// ---------- LocalBusiness (used on home) ----------
const localBusinessSchema: SchemaObject = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "GeneralContractor", "HomeAndConstructionBusiness", "Organization"],
  "@id": BUSINESS_ID,
  name: BUSINESS_INFO.name,
  legalName: BUSINESS_INFO.legalName,
  description:
    "Sydney stonemason, bricklayer and masonry contractor. Stonework, masonry restoration and structural repairs in the Sydney CBD, Balmain, the Inner West and across Sydney, including the Hawkesbury. Heritage stone restoration, masonry repairs and structural stonework since 1995.",
  url: toCanonicalPageUrl(BUSINESS_INFO.website),
  telephone: BUSINESS_INFO.telephone,
  email: BUSINESS_INFO.email,
  foundingDate: BUSINESS_INFO.foundingDate,
  taxID: BUSINESS_INFO.abn,
  identifier: {
    "@type": "PropertyValue",
    name: "Australian Business Number",
    value: BUSINESS_INFO.abn,
    propertyID: "ABN"
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.addressLocality,
    addressRegion: BUSINESS_INFO.addressRegion,
    postalCode: BUSINESS_INFO.postalCode,
    addressCountry: BUSINESS_INFO.addressCountry
  },
  hasMap: BUSINESS_INFO.mapSearchUrl,
  areaServed: BUSINESS_INFO.areaServed.map((area) => ({
    "@type": "Place",
    name: area,
    containedInPlace: {
      "@type": "State",
      name: "New South Wales"
    }
  })),
  currenciesAccepted: "AUD",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  image: [BUSINESS_INFO.images.main, BUSINESS_INFO.images.masonry, BUSINESS_INFO.images.heritage],
  logo: BUSINESS_INFO.logo,
  sameAs: BUSINESS_INFO.sameAs,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: BUSINESS_INFO.telephone,
    contactType: "customer service",
    availableLanguage: "English",
    areaServed: BUSINESS_INFO.areaServed
  },
  openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
  founder: {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: BUSINESS_INFO.founder.name,
    jobTitle: BUSINESS_INFO.founder.jobTitle
  },
  slogan: "Masonry. Restoration. Remedial.",
  // Omit credentials and reviews until current source evidence is confirmed.
  // knowsAbout is defined for Organization; about is defined for CreativeWork.
  // Preserve the existing topical entity links without claiming additional qualifications.
  knowsAbout: [
    ...BUSINESS_INFO.knowsAbout,
    { "@type": "Thing", name: "Stonemasonry", sameAs: "https://en.wikipedia.org/wiki/Stonemasonry" },
    { "@type": "Thing", name: "Masonry", sameAs: "https://en.wikipedia.org/wiki/Masonry" },
    { "@type": "Thing", name: "Heritage conservation", sameAs: "https://en.wikipedia.org/wiki/Historic_preservation" },
    { "@type": "Thing", name: "Reinforced concrete", sameAs: "https://en.wikipedia.org/wiki/Reinforced_concrete" },
    { "@type": "Thing", name: "Sandstone", sameAs: "https://en.wikipedia.org/wiki/Sandstone" },
    { "@type": "Thing", name: "Lime mortar", sameAs: "https://en.wikipedia.org/wiki/Lime_mortar" },
    { "@type": "Thing", name: "Tuckpointing", sameAs: "https://en.wikipedia.org/wiki/Tuckpointing" },
    { "@type": "Thing", name: "Underpinning", sameAs: "https://en.wikipedia.org/wiki/Underpinning" },
    { "@type": "Place", name: "Sydney", sameAs: "https://en.wikipedia.org/wiki/Sydney" }
  ]
};

// WebSite identity and the real on-site search action.
const websiteSchema: SchemaObject = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: toCanonicalPageUrl(BUSINESS_INFO.website),
  name: BUSINESS_INFO.name,
  description:
    "Heritage restoration, masonry, and structural repairs across Sydney by Romans Building Services.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-AU",
  // Describes the available search function; it does not promise a search-result feature.
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BUSINESS_INFO.website}/search?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
};

export const LocalBusinessSchema = () => (
  <SchemaScript schema={[localBusinessSchema, websiteSchema]} />
);

// ---------- Service (used on every service page via template) ----------
const BUSINESS_LOGO = {
  "@type": "ImageObject",
  url: BUSINESS_INFO.logo,
  width: 525,
  height: 370
};

const DEFAULT_ARTICLE_IMAGE = {
  "@type": "ImageObject",
  url: `${BUSINESS_INFO.website}/og-image.png`,
  width: 1200,
  height: 630
};

// Shared provider facts already published for the business. Typed as
// Organization, not LocalBusiness: repeating LocalBusiness on every service
// page duplicated the homepage entity. openingHoursSpecification belongs on
// LocalBusiness and Place, not Organization, so hours stay on the homepage
// LocalBusiness entity. The Enfield street address is published here for NAP
// consistency. Coordinates are omitted because a house-level pin for 51
// Beaumaris St was not available from OpenStreetMap Nominatim.
const serviceProvider: SchemaObject = {
  "@type": "Organization",
  "@id": BUSINESS_ID,
  name: BUSINESS_INFO.name,
  telephone: BUSINESS_INFO.telephone,
  email: BUSINESS_INFO.email,
  url: toCanonicalPageUrl(BUSINESS_INFO.website),
  taxID: BUSINESS_INFO.abn,
  foundingDate: BUSINESS_INFO.foundingDate,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.addressLocality,
    addressRegion: BUSINESS_INFO.addressRegion,
    postalCode: BUSINESS_INFO.postalCode,
    addressCountry: BUSINESS_INFO.addressCountry
  },
  image: [BUSINESS_INFO.images.main, BUSINESS_INFO.images.masonry, BUSINESS_INFO.images.heritage],
  logo: BUSINESS_INFO.logo,
  sameAs: BUSINESS_INFO.sameAs,
  areaServed: BUSINESS_INFO.areaServed.map((area) => ({
    "@type": "Place",
    name: area
  }))
};

export const ServiceSchema = ({
  service,
  description,
  url,
  image
}: {
  service: string;
  description?: string;
  url?: string;
  image?: string;
}) => {
  const pageUrl = toCanonicalPageUrl(url || BUSINESS_INFO.website);
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service,
    serviceType: service,
    ...(description ? { description } : {}),
    url: pageUrl,
    image: image ? toAbsoluteMediaUrl(image) : BUSINESS_INFO.images.main,
    brand: {
      "@type": "Brand",
      name: BUSINESS_INFO.name
    },
    provider: serviceProvider,
    areaServed: BUSINESS_INFO.areaServed.map((area) => ({
      "@type": "Place",
      name: area
    })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: pageUrl,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: BUSINESS_INFO.telephone,
        availableLanguage: "en-AU"
      },
      availableLanguage: "en-AU"
    },
    slogan: "Masonry. Restoration. Remedial."
  };

  return <SchemaScript schema={schema} />;
};

// ---------- FAQ (used anywhere we have Q&A) ----------
export const FAQSchema = ({
  faqs,
  url
}: {
  faqs: Array<{ question: string; answer: string }>;
  url?: string;
}) => {
  if (!faqs || faqs.length === 0) return null;
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-AU",
    ...(url ? { url: toCanonicalPageUrl(url) } : {}),
    publisher: { "@id": ORG_ID },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
  return <SchemaScript schema={schema} />;
};

export const buildArticleSchema = ({
  headline,
  description,
  url,
  dateKey,
  image,
  about,
  isPartOf,
  mentions
}: {
  headline: string;
  description: string;
  url: string;
  dateKey: string;
  image?: { url: string; width?: number; height?: number; caption?: string };
  about?: unknown;
  isPartOf?: SchemaObject;
  mentions?: unknown;
}) => {
  const dates = pageDates(dateKey);
  const pageUrl = toCanonicalPageUrl(url);
  const imageObject: SchemaObject = image
    ? {
        "@type": "ImageObject",
        url: image.url.startsWith("http") ? image.url : toAbsoluteMediaUrl(image.url),
        ...(image.width ? { width: image.width } : {}),
        ...(image.height ? { height: image.height } : {}),
        ...(image.caption ? { caption: image.caption } : {})
      }
    : DEFAULT_ARTICLE_IMAGE;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: imageObject,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
    inLanguage: "en-AU",
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl
    },
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: BUSINESS_INFO.name,
      url: toCanonicalPageUrl(BUSINESS_INFO.website)
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: BUSINESS_INFO.name,
      url: toCanonicalPageUrl(BUSINESS_INFO.website),
      logo: BUSINESS_LOGO
    },
    ...(about ? { about } : {}),
    ...(mentions ? { mentions } : {}),
    ...(isPartOf ? { isPartOf } : {})
  };
};

export const WebPageSchema = ({
  name,
  description,
  url,
  dateKey,
}: {
  name: string;
  description?: string;
  url: string;
  dateKey: string;
}) => {
  const dates = pageDates(dateKey);
  const pageUrl = toCanonicalPageUrl(url);
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    ...(description ? { description } : {}),
    url: pageUrl,
    datePublished: dates.datePublished,
    dateModified: dates.dateModified,
    inLanguage: "en-AU",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
  return <SchemaScript schema={schema} />;
};

// ---------- Place (for area pages: tells Google this page is about a place) ----------
export const PlaceSchema = ({
  name,
  description,
  url,
  stateOnly = false
}: {
  name: string;
  description?: string;
  url?: string;
  stateOnly?: boolean;
}) => {
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "Place",
    name,
    ...(description ? { description } : {}),
    ...(url ? { url: toCanonicalPageUrl(url) } : {}),
    containedInPlace: stateOnly ? {
      "@type": "State",
      name: "New South Wales",
      containedInPlace: {
        "@type": "Country",
        name: "Australia"
      }
    } : {
      "@type": "City",
      name: "Sydney",
      containedInPlace: {
        "@type": "State",
        name: "New South Wales",
        containedInPlace: {
          "@type": "Country",
          name: "Australia"
        }
      }
    }
  };
  return <SchemaScript schema={schema} />;
};

// ---------- Person (for About page) ----------
export const PersonSchema = () => {
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: BUSINESS_INFO.founder.name,
    jobTitle: BUSINESS_INFO.founder.jobTitle,
    description: BUSINESS_INFO.founder.description,
    worksFor: { "@id": BUSINESS_ID },
    knowsAbout: BUSINESS_INFO.knowsAbout
  };
  return <SchemaScript schema={schema} />;
};

// ---------- ContactPage (for Contact page) ----------
export const ContactPageSchema = () => {
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${BUSINESS_INFO.name}`,
    description: `Contact Romans Building Services at ${BUSINESS_INFO.addressDisplay}. Call ${BUSINESS_INFO.phoneDisplay} or email ${BUSINESS_INFO.email} for a quote.`,
    url: toCanonicalPageUrl('/contact'),
    mainEntity: {
      "@id": BUSINESS_ID
    },
    potentialAction: {
      "@type": "CommunicateAction",
      instrument: [
        { "@type": "EntryPoint", urlTemplate: `tel:${BUSINESS_INFO.telephone}` },
        { "@type": "EntryPoint", urlTemplate: `mailto:${BUSINESS_INFO.email}` }
      ]
    }
  };
  return <SchemaScript schema={schema} />;
};

// ---------- CollectionPage (for Services/Areas hubs) ----------
export const CollectionPageSchema = ({
  name,
  description,
  url,
  items
}: {
  name: string;
  description?: string;
  url: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) => {
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    ...(description ? { description } : {}),
    url: toCanonicalPageUrl(url),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: toCanonicalPageUrl(item.url),
        name: item.name,
        ...(item.description ? { description: item.description } : {})
      }))
    }
  };
  return <SchemaScript schema={schema} />;
};

// ---------- ImageGallery (for Gallery page) ----------
export const ImageGallerySchema = ({
  url,
  images
}: {
  url: string;
  images: Array<{ url: string; caption?: string; location?: string }>;
}) => {
  const schema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    url: toCanonicalPageUrl(url),
    name: `${BUSINESS_INFO.name} Photo archive`,
    description:
      "Visible stonework, brickwork and other subjects from the Romans photo archive. Project locations, dates and outcomes are not verified here.",
    image: images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: toAbsoluteMediaUrl(img.url),
      url: toAbsoluteMediaUrl(img.url),
      ...(img.caption ? { caption: img.caption } : {}),
      ...(img.location
        ? {
            contentLocation: {
              "@type": "Place",
              name: img.location,
              containedInPlace: { "@type": "City", name: "Sydney" }
            }
          }
        : {})
    }))
  };
  return <SchemaScript schema={schema} />;
};

// ---------- AggregateRating (for when reviews are wired in) ----------
// Ready-to-use scaffold. Pass ratingValue + reviewCount when testimonials are live.
// Do not infer eligibility for review rich results from this markup alone.
export const AggregateRatingSchema = ({
  ratingValue,
  reviewCount,
  bestRating = 5,
  worstRating = 1,
  reviews
}: {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
  reviews?: Array<{
    author: string;
    rating: number;
    body: string;
    datePublished: string; // ISO 8601 (YYYY-MM-DD)
  }>;
}) => {
  if (!ratingValue || !reviewCount) return null;

  const aggregateRating: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS_INFO.name,
    url: toCanonicalPageUrl(BUSINESS_INFO.website),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
      bestRating,
      worstRating
    },
    ...(reviews && reviews.length> 0
      ? {
          review: reviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.author },
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating,
              worstRating
            },
            reviewBody: r.body,
            datePublished: r.datePublished
          }))
        }
      : {})
  };

  return <SchemaScript schema={aggregateRating} />;
};

// ---------- Removed 2026-07-28 ----------
// SpeakableSchema (SpeakableSpecification) and HowToSchema were removed.
// Google limits speakable to a small set of approved news publishers, so it
// never applied to a building contractor. HowTo rich results were withdrawn
// for all surfaces in September 2023 and the reporting retired in 2025, so the
// markup produced nothing while still having to be kept in lockstep with the
// visible process copy. The visible steps are unchanged and remain what
// featured snippets and AI answer engines extract.

