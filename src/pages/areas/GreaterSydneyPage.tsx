import { SEO } from '@/components/SEO';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { PlaceSchema, ServiceSchema } from '@/components/LocalSEO/StructuredData';
import { AreaSuburbsLinks } from '@/components/AreaSuburbsLinks';
import { AreaProblemLinks } from '@/components/AreaProblemLinks';
import { AreaServiceLinks } from '@/components/AreaServiceLinks';
import { QuoteCTAButton } from '@/components/quote';

const services = [
  'Commercial and residential masonry',
  'Concrete cancer repairs',
  'Structural crack stitching',
  'Retaining wall construction',
  'Brick and block laying',
  'Repointing and mortar repairs',
];

const GreaterSydneyPage = () => (
  <>
    <SEO
      title="Sydney Metro Masonry Services | Romans"
      description="Masonry, structural repairs and restoration across Sydney metro suburbs from Strathfield to Parramatta, Burwood, Concord, Homebush and nearby areas."
      canonical="/areas/greater-sydney"
    />
    <PlaceSchema
      name="Sydney metro"
      description="Masonry, building restoration and remedial services across Sydney metro suburbs."
      url="https://romansbuildingservices.com/areas/greater-sydney"
    />
    <ServiceSchema
      service="Masonry and Building Services, Sydney metro"
      description="Masonry, concrete repairs, structural crack stitching and retaining wall construction across Strathfield, Burwood, Concord, Homebush, Parramatta and nearby Sydney suburbs."
      url="https://romansbuildingservices.com/areas/greater-sydney"
    />

    {/* Hero */}
    <section className="bg-navy py-24">
      <div className="container mx-auto px-4 text-center">
        <h1
          className="font-heading text-4xl md:text-5xl text-white mb-4">
          Sydney Metro Masonry Services
        </h1>
        <p
          className="font-body text-white/70 max-w-xl mx-auto text-lg">
          Masonry, restoration and structural repairs for commercial and residential properties across the Sydney metro.
        </p>
      </div>
    </section>

    {/* Content */}
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div>
          <p className="font-body text-text-secondary mb-6">
            Romans works across Sydney, including <a href="/suburbs/parramatta/" className="font-semibold text-navy underline">Parramatta</a>, <a href="/suburbs/burwood/" className="font-semibold text-navy underline">Burwood</a>, Concord, Homebush and surrounding suburbs. This metro guide covers older brick homes, apartment blocks and retaining walls. Include your suburb when discussing availability and scope.
          </p>
          <p className="font-body text-text-secondary mb-6">
            Cracked brickwork, deteriorated mortar and leaning walls can have different causes. Share the movement history, previous repairs and any drainage or engineering information. Ground conditions and the appropriate repair need property-specific assessment rather than assumptions about the suburb.
          </p>
          <p className="font-body text-text-secondary mb-10">
            For strata and commercial work, identify the person coordinating access and any existing repair specification. Agree the assessment, specialist responsibilities and written scope with Romans before arranging work. Photographs should be taken from a safe position.
          </p>
        </div>

        {/* Services list */}
        <div>
          <h2 className="font-heading text-2xl text-navy mb-6">What we do across Sydney metro suburbs</h2>
          <ul className="space-y-3 mb-12">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green mt-0.5 shrink-0" />
                <span className="font-body text-text-secondary">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <AreaSuburbsLinks parentAreaHref="/areas/greater-sydney" parentAreaName="Sydney metro" />

        {/* CTA */}
        <div>
          <QuoteCTAButton
            className="inline-flex items-center gap-2 bg-amber text-navy font-body font-bold px-8 py-4 rounded-lg hover:bg-amber/90 transition-colors">
            Get a Sydney metro quote <ArrowRight className="w-4 h-4" />
          </QuoteCTAButton>
        </div>
      </div>
    </section>

    <AreaProblemLinks areaSlug="greater-sydney" />
    <AreaServiceLinks areaSlug="greater-sydney" />
  </>
);

export default GreaterSydneyPage;
