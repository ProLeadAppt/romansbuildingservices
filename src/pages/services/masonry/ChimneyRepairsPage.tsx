import { Link } from 'react-router-dom';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getSiblingServices } from '@/data/serviceHierarchy';
import { Building, Droplets, Layers, Shield } from 'lucide-react';

const ChimneyRepairsPage = () => {
  const siblings = getSiblingServices('masonry', 'chimney-repairs');

  return (
    <ServicePageTemplate
      title="Chimney Repairs"
      h1="Chimney Repairs in Sydney"
      metaTitle="Chimney Repairs Sydney | Romans"
      metaDescription="Chimney repairs across the Sydney CBD, Inner West and wider Sydney. Assess brick, sandstone, flashing and the roof junction before work starts."
      heroImage="/gallery/thumbs/romansstone_1617135591_2541039971043089004_2394650725.webp"
      galleryImages={[
        '/gallery/thumbs/romansstone_1617135591_2541039971051481684_2394650725.webp'
      ]}
      parentService={{ title: 'Stonemasonry & Masonry', href: '/services/masonry' }}
      siblingServices={[...siblings, { title: 'Heritage Restoration', href: '/services/heritage-restoration' }]}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Stonemasonry & Masonry', href: '/services/masonry' },
        { label: 'Chimney Repairs in Sydney', href: '' },
      ]}
      intro={[
        "Romans repairs and rebuilds brick and sandstone chimneys across the Sydney CBD, Inner West and wider Sydney, including the Hawkesbury. The exposed stack, the roof junction and any internal breast need to be considered together. A stain near a fireplace does not prove which part is leaking.",
        "Common causes include open or failed mortar joints, cracked or displaced bricks or stone, damaged flashing, defects at the chimney top, movement in the stack or its support, and storm or impact damage. Unused chimneys can still leak. A leaning stack or loose masonry needs urgent assessment from a safe position.",
        "The work can range from compatible joint repairs and local masonry replacement to rebuilding an unstable section. Whether the chimney is in use matters. Masonry repairs do not establish that a flue, fireplace or appliance is safe to operate. Do not climb onto the roof or disturb loose bricks to inspect a chimney."
      ]}
      features={[
        {
          icon: Building,
          title: "Brick chimney repairs",
          description: "Repointing, replacement of damaged bricks and rebuilding of unstable sections. Matching means considering brick size, colour, bond and mortar, not colour alone."
        },
        {
          icon: Layers,
          title: "Sandstone chimney repairs",
          description: "Local stone repair, replacement of failed blocks and rebuilding where the assessed condition requires it. Grain, bedding and compatibility matter as well as appearance."
        },
        {
          icon: Droplets,
          title: "Roof junctions and weather entry",
          description: "Flashing, the chimney top and the roof junction are assessed with the masonry. A patch at a visible stain may miss the water-entry point."
        },
        {
          icon: Shield,
          title: "Heritage and safety checks",
          description: "Older stacks may keep pots, cappings or decorative brickwork. Record these from the ground and check heritage requirements before changing or removing original details."
        }
      ]}
      whatWeUse={[
        {
          title: "Matched brick or sandstone",
          detail: "Replacement units are selected for the existing stack, exposure and available material. Weathered originals and new units may remain visibly different even when carefully matched."
        },
        {
          title: "Compatible mortar",
          detail: "Mortar strength and moisture behaviour need to suit the brick or stone. A harder mix is not automatically better on older masonry."
        },
        {
          title: "Flashings and roof junction details",
          detail: "The roof covering and chimney construction determine the flashing arrangement. Associated roof repairs should be identified in the scope rather than assumed."
        },
        {
          title: "Cappings, pots and tops",
          detail: "The chimney top needs to shed water without blocking a flue that is still in use. Caps and pots are discussed with the relevant specialist where an appliance is involved."
        },
        {
          title: "Safe access and protection",
          detail: "Roof access, protection below the stack and any temporary support follow the assessed condition. Occupied rooms and neighbouring property need to be considered before work starts."
        }
      ]}
      processSteps={[
        {
          step: "Inspect from safe access",
          detail: "Review the stack, visible joints, lean, roof junction and any internal staining without asking the owner to climb. Structural concerns may need an engineer."
        },
        {
          step: "Agree the masonry and roof scope",
          detail: "Define what can be retained, what needs repair or rebuilding, and which flashing or specialist flue checks sit outside the masonry work."
        },
        {
          step: "Repair or rebuild the stack",
          detail: "Carry out the agreed joint, unit or rebuild work with materials that suit the existing chimney. Temporary support follows the assessed condition."
        },
        {
          step: "Make good the roof junction and hand over",
          detail: "Complete the agreed flashing and making-good work, then explain what still needs a specialist check before a fireplace or appliance is used."
        }
      ]}
      faqs={[
        {
          question: "When should I call about a chimney?",
          answer: "Call if you see cracked or missing joints, displaced bricks or stone, a lean, damp near the fireplace, or damaged flashing visible from the ground. Keep clear of the stack and the area beneath it. Do not climb onto the roof to take a closer look."
        },
        {
          question: "Can a damaged chimney be repaired rather than rebuilt?",
          answer: "Often a local repair is possible where the remaining masonry is sound and the stack is stable. Surface wear alone cannot decide where a rebuild should stop. Stability, support, flashing and the roof junction all need assessment first."
        },
        {
          question: "Does an unused chimney still need repairs?",
          answer: "Yes. Disuse does not stop water entering through open joints, a failed top or a poor roof junction. An unused stack still needs its masonry, support and weatherproofing assessed before repair, closure or removal is chosen."
        },
        {
          question: "Can I use the fireplace after masonry repairs?",
          answer: "Do not assume so. Have the flue and connected appliance assessed by an appropriately qualified specialist before use. Repointing or rebuilding the stack does not establish safe operation of the fireplace or flue."
        },
        {
          question: "Do heritage chimneys need extra care?",
          answer: "Often yes. Original brick, sandstone, pots and decorative details may need to be retained or matched. Check listing status and any conservation requirements with the relevant authority before changing the stack. A heritage adviser may also need to be involved."
        }
      ]}
      contextNote={
        <>
          Crack and leak signs are covered on the <Link to="/problems/chimney-cracks" className="font-semibold text-navy underline">chimney cracks and leaks</Link> guide. Sandstone stacks may also need <Link to="/services/masonry/stone-masonry-repairs" className="font-semibold text-navy underline">sandstone restoration</Link>. Older brick chimneys can sit with <Link to="/services/heritage-restoration/heritage-brick-repairs" className="font-semibold text-navy underline">heritage brick repairs</Link>. A stone chimney reference is on the <Link to="/case-studies/sandstone-chimney-rebuild-eastern-suburbs" className="font-semibold text-navy underline">sandstone chimney rebuild</Link> page.
        </>
      }
    />
  );
};

export default ChimneyRepairsPage;
