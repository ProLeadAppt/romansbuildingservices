import { useState } from 'react';
import { Camera, CheckCircle2, ClipboardList, FileText, Phone, ArrowRight } from 'lucide-react';
import { useQuoteModal } from '@/components/quote/QuoteSurveyContext';
import type { QuoteService } from '@/components/quote/types';

type WorkTypeId = 'restoration' | 'repointing' | 'structural' | 'sandstone';
type PropertyTypeId = 'heritage' | 'established' | 'strata';
type TimingId = 'urgent' | 'soon' | 'planning';

interface WorkOption {
  id: WorkTypeId;
  label: string;
  shortDesc: string;
  quoteService: QuoteService;
  photos: string[];
  siteChecks: string[];
}

interface PropertyOption {
  id: PropertyTypeId;
  label: string;
  siteNote: string;
  paperworkNote: string;
}

interface TimingOption {
  id: TimingId;
  label: string;
  nextStepNote: string;
}

const WORK_OPTIONS: WorkOption[] = [
  {
    id: 'restoration',
    label: 'Stone or brick restoration',
    shortDesc: 'Fretting stone, damaged bricks, salt decay or worn facades',
    quoteService: 'heritage-restoration',
    photos: [
      'A wide shot of the full wall from the street or yard so access and height are clear.',
      'A close-up of the damaged brick or stone with a coin or tape measure next to it.',
      'Any damp marks, white salt stains or peeling paint near the base of the wall.',
    ],
    siteChecks: [
      'How deep the salt or weather wear has gone into the stone or brick.',
      'Whether water from gutters, downpipes or garden beds is feeding the damage.',
      'What original brick, stone and lime mortar mix is needed for a clean match.',
    ],
  },
  {
    id: 'repointing',
    label: 'Heritage repointing',
    shortDesc: 'Crumbling mortar joints, open gaps or old cement patches',
    quoteService: 'brickwork-repointing',
    photos: [
      'A straight-on photo of the whole wall face showing how much area is affected.',
      'A close-up of the mortar joints showing depth, colour and texture.',
      'Any spots where hard cement was smeared over older brickwork in the past.',
    ],
    siteChecks: [
      'How soft the original bricks or sandstone are so the right lime mortar strength is used.',
      'How deep the old mortar needs to be raked out before repointing.',
      'Scaffolding or ladder access along side passages, balconies or footpaths.',
    ],
  },
  {
    id: 'structural',
    label: 'Retaining wall or structural repair',
    shortDesc: 'Stepped cracks, leaning walls, failing lintels or movement',
    quoteService: 'structural-repair',
    photos: [
      'A wide view showing where the crack or lean sits in relation to doors, windows and corners.',
      'A clear close-up showing crack width and whether it runs through bricks or mortar.',
      'The ground, drainage or retaining soil on the high side of the wall.',
    ],
    siteChecks: [
      'Whether the wall is still moving or if the crack is old and settled.',
      'Signs of rusted lintels, poor drainage or tree roots pushing behind the wall.',
      'Whether a structural engineer needs to sign off before repair work starts.',
    ],
  },
  {
    id: 'sandstone',
    label: 'Sandstone or masonry maintenance',
    shortDesc: 'Sub-floor vents, garden walls, piers, steps or weathered joints',
    quoteService: 'stonework',
    photos: [
      'A wide shot of the sandstone steps, piers, fence or sub-floor wall.',
      'Close-ups of any chipped corners, loose capping stones or mossy damp zones.',
      'Nearby paths, garden soil levels or sprinklers that keep the stone wet.',
    ],
    siteChecks: [
      'Which stones can be repaired in place and which ones need resetting or replacing.',
      'Airflow around sub-floor vents and ground levels against the stonework.',
      'Safe cleaning and mortar repair steps that protect the sandstone face.',
    ],
  },
];

const PROPERTY_OPTIONS: PropertyOption[] = [
  {
    id: 'heritage',
    label: 'Heritage home or terrace',
    siteNote: 'Minas checks original lime mortar, brick softness and matching stone profiles so repairs suit the era of the home.',
    paperworkNote: 'Have your suburb and any local council heritage conservation or DA notes handy if you know them.',
  },
  {
    id: 'established',
    label: 'Established house',
    siteNote: 'Minas checks drainage, ground levels and easy side access alongside the visible masonry wear.',
    paperworkNote: 'Note when you first spotted the issue and whether any past patch-ups were done on that wall.',
  },
  {
    id: 'strata',
    label: 'Strata or commercial building',
    siteNote: 'Minas checks shared access, pedestrian areas, height safety and how the repair affects common walls.',
    paperworkNote: 'Have your strata plan details, building manager contact or any recent remedial report ready to share.',
  },
];

const TIMING_OPTIONS: TimingOption[] = [
  {
    id: 'urgent',
    label: 'Urgent concern',
    nextStepNote: 'If masonry is loose, leaning or letting water in right now, call Minas directly on 0414 922 276 after snapping your photos.',
  },
  {
    id: 'soon',
    label: 'Next 1 to 3 months',
    nextStepNote: 'Sending 2 or 3 clear photos with your suburb is the fastest way to book an on-site check and get a written scope.',
  },
  {
    id: 'planning',
    label: 'Early planning',
    nextStepNote: 'You do not need all the answers yet. Share your suburb and photos so Minas can tell you what can wait and what to watch.',
  },
];

export const MasonryScopeHelper = () => {
  const { open } = useQuoteModal();
  const [workId, setWorkId] = useState<WorkTypeId>('restoration');
  const [propertyId, setPropertyId] = useState<PropertyTypeId>('heritage');
  const [timingId, setTimingId] = useState<TimingId>('soon');

  const selectedWork = WORK_OPTIONS.find((item) => item.id === workId) ?? WORK_OPTIONS[0];
  const selectedProperty = PROPERTY_OPTIONS.find((item) => item.id === propertyId) ?? PROPERTY_OPTIONS[0];
  const selectedTiming = TIMING_OPTIONS.find((item) => item.id === timingId) ?? TIMING_OPTIONS[1];

  return (
    <section id="scope-helper" data-p2-section="scope-helper" className="border-y border-navy/10 bg-white px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy/80">
              Site visit prep tool
            </p>
            <h2 className="font-heading text-4xl leading-[1.05] text-navy sm:text-5xl">
              Masonry &amp; Heritage Scope Helper
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Pick what you are looking at, your property type and your timing. You will get a plain checklist of photos to snap and what Minas checks on site.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
              No guesswork prices here. Every Sydney masonry job depends on access, mortar match and what sits behind the surface, so Minas gives a clear written scope after seeing the work.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border border-navy/15 bg-stone-50/70 p-5 sm:p-7">
              <div className="space-y-6">
                <fieldset>
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy/80">
                    1. Type of work
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {WORK_OPTIONS.map((option) => {
                      const active = option.id === workId;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setWorkId(option.id)}
                          aria-pressed={active}
                          className={`min-h-11 border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-navy bg-navy text-white'
                              : 'border-navy/15 bg-white text-navy hover:border-navy/40'
                          }`}
                        >
                          <span className="block font-heading text-base font-semibold leading-snug">
                            {option.label}
                          </span>
                          <span
                            className={`mt-1 block text-xs leading-5 ${
                              active ? 'text-white/80' : 'text-slate-600'
                            }`}
                          >
                            {option.shortDesc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy/80">
                    2. Property type
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {PROPERTY_OPTIONS.map((option) => {
                      const active = option.id === propertyId;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setPropertyId(option.id)}
                          aria-pressed={active}
                          className={`min-h-11 border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                            active
                              ? 'border-navy bg-navy text-white'
                              : 'border-navy/15 bg-white text-navy hover:border-navy/40'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy/80">
                    3. Timing
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {TIMING_OPTIONS.map((option) => {
                      const active = option.id === timingId;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setTimingId(option.id)}
                          aria-pressed={active}
                          className={`min-h-11 border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                            active
                              ? 'border-amber bg-amber/15 text-navy'
                              : 'border-navy/15 bg-white text-navy hover:border-navy/40'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            <div
              aria-live="polite"
              className="border border-navy/20 bg-white p-5 shadow-[0_12px_40px_rgba(10,46,118,0.06)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/75">
                    Your Site Visit Prep Checklist
                  </p>
                  <h3 className="mt-1 font-heading text-2xl text-navy">
                    {selectedWork.label}: {selectedProperty.label}
                  </h3>
                </div>
                <span className="inline-flex items-center border border-amber/40 bg-amber/15 px-3 py-1 text-xs font-semibold text-navy">
                  {selectedTiming.label}
                </span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-navy">
                    <Camera className="h-4 w-4 text-amber" aria-hidden="true" />
                    Photos to snap before you call
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedWork.photos.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                        <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-navy/70" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-navy">
                    <ClipboardList className="h-4 w-4 text-amber" aria-hidden="true" />
                    What Minas checks on site
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedWork.siteChecks.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                        <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-navy/70" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                      <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-navy/70" aria-hidden="true" />
                      <span>{selectedProperty.siteNote}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-navy/10 pt-5">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <FileText className="h-4 w-4 text-amber" aria-hidden="true" />
                  Council, heritage and timing notes
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {selectedProperty.paperworkNote} {selectedTiming.nextStepNote}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={(event) => open(selectedWork.quoteService, event.currentTarget)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  Start quote with this scope
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="tel:0414922276"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-navy/25 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
                >
                  <Phone className="h-4 w-4 text-amber" aria-hidden="true" />
                  Call Minas: 0414 922 276
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
