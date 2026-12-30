import { SEO } from '@/components/SEO';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { PlaceSchema, ServiceSchema } from '@/components/LocalSEO/StructuredData';
import { AreaSuburbsLinks } from '@/components/AreaSuburbsLinks';
import { AreaProblemLinks } from '@/components/AreaProblemLinks';
import { AreaServiceLinks } from '@/components/AreaServiceLinks';
import { QuoteCTAButton } from '@/components/quote';

const services = [
  'Sandstone terrace restoration',
  'Period home brick repairs',
  'Retaining wall construction and repair',
  'Heritage repointing and mortar matching',
  'Concrete cancer treatment',
  'Facade maintenance and repairs',
];

const EasternSuburbsPage = () => (
  <>
    <SEO
      title="Eastern Suburbs Masonry and Building Services | Romans"
      description="Masonry specialists for Sydney's Eastern Suburbs. Heritage restoration in Paddington, Woollahra, Bondi and Double Bay. 30 years on the tools."
      canonical="/areas/eastern-suburbs"
    />
    <PlaceSchema
      name="Eastern Suburbs, Sydney"
      description="Period homes, sandstone terraces and retaining walls across Sydney's Eastern Suburbs."
      url="https://romansbuildingservices.com/areas/eastern-suburbs"
    />
    <ServiceSchema
      service="Masonry and Heritage Restoration, Eastern Suburbs"
      description="Sandstone terrace restoration, period home brick repairs, retaining walls and heritage repointing across Paddington, Woollahra, Bondi, Double Bay and Rose Bay."
      url="https://romansbuildingservices.com/areas/eastern-suburbs"
    />

    {/* Hero */}
    <section className="bg-navy py-24">
      <div className="container mx-auto px-4 text-center">
        <h1
          className="font-heading text-4xl md:text-5xl text-white mb-4">
          Eastern Suburbs
        </h1>
        <p
          className="font-body text-white/70 max-w-xl mx-auto text-lg">
          Period homes, sandstone terraces and retaining walls across Sydney's east.
        </p>
      </div>
    </section>

    {/* Content */}
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div>
          <p className="font-body text-text-secondary mb-6">
            For a terrace in <a href="/suburbs/paddington/" className="font-semibold text-navy underline">Paddington</a> or <a href="/suburbs/woollahra/" className="font-semibold text-navy underline">Woollahra</a>, stonework in Double Bay or a coastal apartment in <a href="/suburbs/bondi/" className="font-semibold text-navy underline">Bondi</a>, start with the individual building and material. Photographs of the whole element, earlier repairs and any existing reports help make the enquiry useful. Heritage restoration in this region is outlined on the <a href="/services/heritage-restoration/eastern-suburbs/" className="font-semibold text-navy underline">Eastern Suburbs heritage restoration</a> guide.
          </p>
          <p className="font-body text-text-secondary mb-6">
            Moisture and exposure may affect masonry, but a Bondi or Rose Bay address does not establish why a wall has deteriorated. The assessment should identify the cause, condition and any structural concerns before choosing mortar, a coating or replacement stone.
          </p>
          <p className="font-body text-text-secondary mb-10">
            Discuss whether the work involves pointing, stone repair or a retaining structure, along with access and any heritage requirements. Romans can then discuss the scope and current availability. No standard lifespan or repeat-repair guarantee is assumed.
          </p>
        </div>

        {/* Services list */}
        <div>
          <h2 className="font-heading text-2xl text-navy mb-6">What we do in the Eastern Suburbs</h2>
          <ul className="space-y-3 mb-12">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green mt-0.5 shrink-0" />
                <span className="font-body text-text-secondary">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <AreaSuburbsLinks parentAreaHref="/areas/eastern-suburbs" parentAreaName="Eastern Suburbs" />

        {/* CTA */}
        <div>
          <QuoteCTAButton
            className="inline-flex items-center gap-2 bg-amber text-navy font-body font-bold px-8 py-4 rounded-lg hover:bg-amber/90 transition-colors">
            Get a quote for Eastern Suburbs <ArrowRight className="w-4 h-4" />
          </QuoteCTAButton>
        </div>
      </div>
    </section>

    <AreaProblemLinks areaSlug="eastern-suburbs" />
    <AreaServiceLinks areaSlug="eastern-suburbs" />
  </>
);

export default EasternSuburbsPage;
