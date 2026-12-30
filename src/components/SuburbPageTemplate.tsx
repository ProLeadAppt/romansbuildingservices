import { SEO } from '@/components/SEO';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, ChevronRight, Phone, Hammer } from 'lucide-react';
import {
  PlaceSchema,
  ServiceSchema,
  FAQSchema,
  WebPageSchema,
} from '@/components/LocalSEO/StructuredData';
import { BreadcrumbSchema } from '@/components/LocalSEO/BreadcrumbSchema';
import { RelatedLinksBlock } from '@/components/RelatedLinksBlock';
import { QuoteCTAButton } from '@/components/quote';
import { AreaProblemLinks } from '@/components/AreaProblemLinks';
import { SuburbGallery } from '@/components/SuburbGallery';

const SUBURB_SERVICE_LINKS = [
  { label: 'Stone & Masonry', href: '/services/masonry', sublabel: 'Brick, stone, retaining walls' },
  { label: 'Heritage Restoration', href: '/services/heritage-restoration', sublabel: 'Period homes & listed buildings' },
  { label: 'Structural Repairs', href: '/services/structural-repairs', sublabel: 'Crack stitching, lintels' },
  { label: 'Concrete Repairs', href: '/services/concrete-repairs', sublabel: 'Concrete cancer, spalling' },
  { label: 'Foundation Repairs', href: '/services/foundation-repairs', sublabel: 'Underpinning, settlement' },
  { label: 'Building Restoration', href: '/services/building-restoration', sublabel: 'Full facade & interior' },
  { label: 'Remedial Building', href: '/services/remedial-building', sublabel: 'Strata & defects' },
  { label: 'Strata Repairs', href: '/services/remedial-building/strata-repairs', sublabel: 'Masonry and concrete on common property' },
];

const FOUNDATION_SUBURB_SLUGS = new Set(['chatswood', 'parramatta', 'marrickville', 'strathfield']);

const PIER_BEAM_LINK = {
  label: 'Pier and beam foundation repair',
  href: '/services/foundation-repairs/pier-beam',
  sublabel: 'Raised timber floors, piers, bearers and joists',
};

export interface NearbySuburb {
  name: string;
  href: string;
}

export interface SuburbFAQ {
  question: string;
  answer: string;
}

export interface SuburbPageProps {
  name: string;
  slug: string;
  parentAreaName: string;
  parentAreaHref: string;
  metaTitle: string;
  metaDescription: string;
  /** Visible page heading. Defaults to the shared masonry heading so other suburbs stay unchanged. */
  h1?: string;
  heroTagline: string;
  intro: string[];
  housingContext: string;
  services: string[];
  faqs: SuburbFAQ[];
  nearbySuburbs: NearbySuburb[];
  /** Optional answer shown above the shared suburb summary. */
  quickAnswer?: string;
  placeLabel?: string;
  localResources?: Array<{ title: string; description: string; url: string }>;
}

const SITE_URL = 'https://romansbuildingservices.com';

export const SuburbPageTemplate = ({
  name,
  slug,
  parentAreaName,
  parentAreaHref,
  metaTitle,
  metaDescription,
  h1,
  heroTagline,
  intro,
  housingContext,
  services,
  faqs,
  nearbySuburbs,
  quickAnswer,
  placeLabel,
  localResources,
}: SuburbPageProps) => {
  const canonical = `/suburbs/${slug}`;
  const fullUrl = `${SITE_URL}${canonical}`;

  return (
    <>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonical={canonical}
      />
      <PlaceSchema
        name={placeLabel ?? `${name}, Sydney`}
        stateOnly={Boolean(placeLabel)}
        description={metaDescription}
        url={fullUrl}
      />
      <WebPageSchema
        name={metaTitle}
        description={metaDescription}
        url={canonical}
        dateKey={`suburbs/${slug}`}
      />
      <ServiceSchema
        service={`Masonry and Building Services in ${name}`}
        description={metaDescription}
        url={fullUrl}
      />
      {faqs.length> 0 && <FAQSchema faqs={faqs} url={fullUrl} />}
      <BreadcrumbSchema
        items={[
          { label: 'Areas', href: '/areas' },
          { label: parentAreaName, href: parentAreaHref },
          { label: name, href: canonical },
        ]}
      />

      {/* Breadcrumb bar */}
      <div role="navigation" aria-label="Breadcrumb" className="bg-bg-light border-b border-border pt-20">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-sm overflow-x-auto">
          <Link
            to="/"
            className="font-body text-text-muted hover:text-navy transition-colors whitespace-nowrap">
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="w-3 h-3 text-text-muted/50 shrink-0" />
          <Link
            to="/areas"
            className="font-body text-text-muted hover:text-navy transition-colors whitespace-nowrap">
            Areas
          </Link>
          <ChevronRight aria-hidden="true" className="w-3 h-3 text-text-muted/50 shrink-0" />
          <Link
            to={parentAreaHref}
            className="font-body text-text-muted hover:text-navy transition-colors whitespace-nowrap">
            {parentAreaName}
          </Link>
          <ChevronRight aria-hidden="true" className="w-3 h-3 text-text-muted/50 shrink-0" />
          <span aria-current="page" className="font-body text-text-primary whitespace-nowrap">{name}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy py-24">
        <div className="container mx-auto px-4 text-center">
          <h1
            className="font-heading text-4xl md:text-5xl text-white mb-4">
            {h1 ?? `Masonry & Restoration in ${name}`}
          </h1>
          <p
            className="font-body text-white/70 max-w-2xl mx-auto text-lg">
            {heroTagline}
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-border">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-amber mb-3">
            Quick answer
          </p>
          {quickAnswer ? (
            <p className="font-body text-lg text-text-secondary leading-relaxed mb-4">
              {quickAnswer}
            </p>
          ) : null}
          <p className="font-body text-lg text-text-secondary leading-relaxed">
            Discuss masonry, heritage restoration and structural repair in {name} with Romans Building Services.
            Assessment of the property's construction, condition and access informs the proposed scope;
            age or location alone does not establish the materials, cause of damage or suitable repair.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          {intro.map((paragraph, i) => (
            <p
              key={i}
              className="font-body text-text-secondary mb-6 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {slug === 'balmain' ? (
            <p className="font-body text-text-secondary mb-6 leading-relaxed">
              Balmain cottage and terrace enquiries can include sandstone, brick and joint repairs. Compatible listed work is covered under{' '}
              <Link to="/services/heritage-restoration/heritage-masonry" className="font-semibold text-navy underline">
                heritage masonry repair
              </Link>
              , and hand tooling sits with our{' '}
              <Link to="/services/heritage-restoration/traditional-stonework" className="font-semibold text-navy underline">
                heritage stonemason
              </Link>{' '}
              methods. Everyday brick and stone jobs are covered by{' '}
              <Link to="/services/masonry" className="font-semibold text-navy underline">
                masonry repairs
              </Link>
              .
            </p>
          ) : null}
          {['bondi', 'manly', 'dee-why', 'double-bay', 'coogee', 'pyrmont', 'parramatta', 'st-leonards', 'neutral-bay'].includes(slug) ? (
            <p className="font-body text-text-secondary mb-6 leading-relaxed">
              Where balcony or facade concrete shows rust staining or spalling, the repair service is{' '}
              <Link to="/services/concrete-repairs/concrete-cancer" className="font-semibold text-navy underline">
                concrete cancer repair
              </Link>
              .
            </p>
          ) : null}
          <p className="font-body text-text-secondary mb-6 leading-relaxed">
            For bricklaying, see{' '}
            <Link to="/services/masonry/brick-block-work" className="font-semibold text-navy underline">
              brick and block work
            </Link>
            . Sandstone repairs sit with{' '}
            <Link to="/services/masonry/stone-masonry-repairs" className="font-semibold text-navy underline">
              sandstone restoration
            </Link>
            . Open mortar joints are covered under{' '}
            <Link to="/services/masonry/repointing" className="font-semibold text-navy underline">
              brick repointing
            </Link>
            . Related guides cover{' '}
            <Link to="/problems/cracked-brick-walls" className="font-semibold text-navy underline">cracked brick walls</Link>,{' '}
            <Link to="/problems/tuckpointing-restoration" className="font-semibold text-navy underline">tuckpointing restoration</Link>,{' '}
            <Link to="/problems/sandstone-weathering" className="font-semibold text-navy underline">sandstone weathering</Link>,{' '}
            <Link to="/problems/damaged-lintels" className="font-semibold text-navy underline">damaged lintels</Link>,{' '}
            <Link to="/problems/efflorescence-salt-damage" className="font-semibold text-navy underline">efflorescence and salt damage</Link> and{' '}
            <Link to="/problems/concrete-cancer" className="font-semibold text-navy underline">concrete cancer</Link>.
          </p>
          {['the-rocks', 'paddington', 'woollahra', 'darlinghurst', 'newtown', 'mosman'].includes(slug) ? (
            <p className="font-body text-text-secondary mb-6 leading-relaxed">
              Older brick and stone walls may need{' '}
              <Link to="/services/heritage-restoration/heritage-masonry" className="font-semibold text-navy underline">
                heritage masonry repair
              </Link>
              . Hand tooling and carved profiles sit with our{' '}
              <Link to="/services/heritage-restoration/traditional-stonework" className="font-semibold text-navy underline">
                heritage stonemason
              </Link>{' '}
              work. General brick and stone jobs are covered by{' '}
              <Link to="/services/masonry" className="font-semibold text-navy underline">
                masonry repairs
              </Link>
              .
            </p>
          ) : null}
        </div>
      </section>

      {/* Housing stock context */}
      <section className="py-16 bg-bg-off-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl text-navy mb-6">
              What {name} homes and buildings need
            </h2>
            <p className="font-body text-text-secondary leading-relaxed">
              {housingContext}
            </p>
          </div>
        </div>
      </section>

      {localResources && localResources.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="local-resources-heading">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 id="local-resources-heading" className="font-heading text-2xl md:text-3xl text-navy mb-6">
              Local checks before planning work in {name}
            </h2>
            <ul className="space-y-6">
              {localResources.map((resource) => (
                <li key={resource.url}>
                  <a href={resource.url} className="font-body font-semibold text-navy underline underline-offset-4 hover:text-amber">
                    {resource.title}
                  </a>
                  <p className="font-body text-text-secondary mt-2 leading-relaxed">
                    {resource.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Recent work: photos from real projects similar to this suburb */}
      <SuburbGallery
        suburbSlug={slug}
        suburbName={name}
        areaSlug={parentAreaHref.replace('/areas/', '')}
      />

      {/* Services list */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl text-navy mb-8">
              What we do in {name}
            </h2>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green mt-0.5 shrink-0" />
                  <span className="font-body text-text-secondary">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services we offer in this suburb: cross-links to every tier-1 service */}
      <RelatedLinksBlock
        heading={`Masonry & building services we offer in ${name}`}
        intro="Full scope of work Romans Building Services handles across Sydney. Click through for detail on each service."
        items={FOUNDATION_SUBURB_SLUGS.has(slug) ? [...SUBURB_SERVICE_LINKS, PIER_BEAM_LINK] : SUBURB_SERVICE_LINKS}
        icon={Hammer}
        columns={3}
        background="light"
      />

      {/* FAQ */}
      {faqs.length> 0 && (
        <section className="py-16 bg-bg-off-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-2xl md:text-3xl text-navy mb-8 text-center">
              Common Questions in {name}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg p-6 shadow-premium">
                  <h3 className="font-body text-base font-semibold text-text-primary mb-2">
                    {faq.question}
                  </h3>
                  <p className="font-body text-base text-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Problem by area pages for this suburb's parent area: cross-link
          to the structural/masonry issues common in this region */}
      <AreaProblemLinks areaSlug={parentAreaHref.replace('/areas/', '')} />

      {/* Nearby suburbs */}
      {nearbySuburbs.length> 0 && (
        <section className="py-12 bg-bg-light">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-body text-sm font-medium text-text-muted uppercase tracking-wider text-center mb-6">
              Nearby suburbs we also work in
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {nearbySuburbs.map((sub) => (
                <Link
                  key={sub.href}
                  to={sub.href}
                  className="min-h-11 inline-flex items-center font-body text-sm text-navy bg-white px-4 py-2 rounded-md shadow-premium hover:shadow-premium-lg transition-shadow">
                  {sub.name}
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                to={parentAreaHref}
                className="inline-flex items-center gap-1 font-body text-sm text-navy hover:text-navy-light transition-colors">
                See all of {parentAreaName} <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-navy texture-grain py-16">
        <div className="max-w-3xl mx-auto text-center relative z-10 px-4">
          <h2 className="font-heading text-3xl text-white mb-4">
            Need a quote in {name}?
          </h2>
          <p className="font-body text-white/70 mb-8">
            Call Minas directly or send your suburb and repair details. Assessment timing depends on the scope, access and current availability.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:0414922276"
              className="btn-premium inline-flex items-center gap-2 bg-white text-navy font-body font-medium px-6 py-3 rounded-md hover:bg-white/90 transition-colors">
              <Phone className="w-4 h-4" />
              0414 922 276
            </a>
            <QuoteCTAButton
              className="btn-premium inline-flex items-center gap-2 bg-amber text-navy font-body font-bold px-6 py-3 rounded-md hover:bg-amber/90 transition-colors">
              Discuss your repair
            </QuoteCTAButton>
          </div>
        </div>
      </section>
    </>
  );
};
