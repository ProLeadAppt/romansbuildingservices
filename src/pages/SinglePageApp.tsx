import { lazy, Suspense } from 'react';
import { SEO } from '@/components/SEO';
import { RomansPremiumHeroSection } from '@/components/RomansPremiumHeroSection';
import { HomeProblemNavigator } from '@/components/home/HomeProblemNavigator';
import { MasonryScopeHelper } from '@/components/home/MasonryScopeHelper';
import { CraftHomeSections } from '@/components/home/CraftHomeSections';
import { HowWeWorkSection } from '@/components/HowWeWorkSection';
import { HomeFAQSection } from '@/components/HomeFAQSection';
import { LocalBusinessSchema, PersonSchema, WebPageSchema } from '@/components/LocalSEO/StructuredData';

const ModernContactSection = lazy(() =>
  import('@/components/ModernContactSection').then((module) => ({ default: module.ModernContactSection })),
);

const SinglePageApp = () => (
  <>
    <SEO
      title="Sydney CBD & Inner West Masonry | Romans Building Services"
      description="Masonry, heritage restoration and structural repairs in the Sydney CBD, Balmain, the Inner West and across Sydney. Speak directly with Minas Romanakis."
      canonical="/"
      ogImage="/og-image.png"
      preloadHero="/gallery/full/romansstone_1572378831_2165593056404182319_2394650725.webp"
      heroPreloadAs="image"
      heroType="image/webp"
    />
    <WebPageSchema
      name="Sydney CBD & Inner West Masonry | Romans Building Services"
      description="Masonry, heritage restoration and structural repairs in the Sydney CBD, Balmain, the Inner West and across Sydney. Speak directly with Minas Romanakis."
      url="/"
      dateKey="home"
    />
    <LocalBusinessSchema />
    <PersonSchema />

    <RomansPremiumHeroSection videoSrc="" />
    <CraftHomeSections />
    <HomeProblemNavigator />
    <MasonryScopeHelper />
    <HowWeWorkSection />
    <HomeFAQSection />
    <Suspense fallback={<div className="min-h-96 bg-navy" aria-hidden="true" />}>
      <ModernContactSection />
    </Suspense>
  </>
);

export default SinglePageApp;
