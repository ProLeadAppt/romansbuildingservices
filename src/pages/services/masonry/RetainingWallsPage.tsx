import { Link } from 'react-router-dom';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getSiblingServices } from '@/data/serviceHierarchy';
import { Mountain, Droplets, Layers, Ruler } from 'lucide-react';

const RetainingWallsPage = () => {
  const siblings = getSiblingServices('masonry', 'retaining-walls');

  return (
    <ServicePageTemplate
      title="Retaining Wall Construction"
      h1="Retaining Wall Construction and Repairs in Sydney"
      metaTitle="Retaining Walls Sydney | Romans"
      metaDescription="Retaining wall construction and repairs across the Sydney CBD, Inner West and wider Sydney in brick, block and sandstone."
      heroImage="/gallery/thumbs/romansstone_1700556302_3240823616450756136_2394650725.webp"
      parentService={{ title: 'Stonemasonry & Masonry', href: '/services/masonry' }}
      siblingServices={[...siblings, { title: 'Foundation Repairs', href: '/services/foundation-repairs' }]}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Stonemasonry & Masonry', href: '/services/masonry' },
        { label: 'Retaining Wall Construction and Repairs in Sydney', href: '' },
      ]}
      intro={[
        "Romans builds, repairs and rebuilds retaining walls in brick, block, sandstone and reinforced concrete across the Sydney CBD, Inner West and wider Sydney, including the Hawkesbury. A retaining wall supports soil as well as its own weight, so the ground, water and loads above it matter as much as its appearance.",
        "Common causes of trouble include blocked or missing drainage, deteriorated footings, extra load from a driveway or building, nearby excavation, and masonry that has weathered or moved. Leaning, bulging, cracking or displaced units need assessment before a repair is chosen. Keep people away from an unstable wall. Do not excavate behind it or add loads while the cause and stability are uncertain.",
        "The work can include local masonry repair, rebuilding a failed section, or constructing a new wall to an agreed design. Drainage is part of that design, not a universal detail applied to every site. Groundwater, surface runoff, outlets, foundations and nearby buildings or boundaries all need to be considered. Structural and, where required, geotechnical advice should guide the construction scope."
      ]}
      features={[
        {
          icon: Mountain,
          title: "Sandstone walls",
          description: "Coursed or random-laid sandstone for gardens, visible walls and heritage settings. Stone selection and repair details need to suit the existing work and site design."
        },
        {
          icon: Layers,
          title: "Brick and block walls",
          description: "Face brick, common brick and reinforced block are options where the design calls for them. Matching an existing garden or boundary wall means looking at unit size, bond and mortar as well as the structure."
        },
        {
          icon: Droplets,
          title: "Drainage and water management",
          description: "Subsoil drainage, drainage material, filters and outlets are considered together. Surface water should also be addressed so it does not simply run behind the wall."
        },
        {
          icon: Ruler,
          title: "Design and approval checks",
          description: "Height, ground conditions, nearby loads, boundaries and planning controls affect the requirements. Engineers provide structural design; council or a certifier confirms the relevant approval pathway."
        }
      ]}
      whatWeUse={[
        {
          title: "Sandstone",
          detail: "Stone dimensions, bedding and finish are selected for compatibility with the existing work, the design and available material. On heritage sites, matching and conservation requirements may influence the choice."
        },
        {
          title: "Brick",
          detail: "New or reclaimed bricks are chosen to suit the existing wall, exposure and design. A colour match alone does not establish that the brick and mortar will work with the retained ground."
        },
        {
          title: "Reinforced blockwork",
          detail: "Block size, reinforcement, core filling and connections follow the engineer's design where required. Wall height alone does not determine the specification."
        },
        {
          title: "Drainage pipe, gravel and filters",
          detail: "The design sets the pipe, filter material and drainage arrangement. An appropriate lawful outlet needs to be confirmed; water must not simply be diverted onto neighbouring land."
        },
        {
          title: "Footings and backfill",
          detail: "Ground conditions and loads influence footing design and the choice and placement of backfill. Excavation and compaction must also account for adjacent structures."
        }
      ]}
      processSteps={[
        {
          step: "Inspect the site and existing wall",
          detail: "Review the retained height, access, drainage and what sits above or beside the wall. Share any survey, engineering report or history of movement."
        },
        {
          step: "Resolve design and approvals",
          detail: "Confirm the required engineer input and approval pathway with the relevant professionals. Agree who supplies documentation and who obtains approvals before work starts."
        },
        {
          step: "Prepare excavation and foundations",
          detail: "Plan access and any temporary support, then prepare foundations to the design. Required inspections and curing affect the construction sequence."
        },
        {
          step: "Build the wall and drainage",
          detail: "Construct the specified masonry or concrete system and its drainage. Arrange any required inspections before covered work becomes inaccessible."
        },
        {
          step: "Backfill, finish and hand over",
          detail: "Place backfill to the specified method and complete the agreed finish. Explain drainage maintenance and provide the records included in the project scope."
        }
      ]}
      faqs={[
        {
          question: "Does my retaining wall need council approval?",
          answer: "Requirements depend on the location, design, boundaries, nearby structures, heritage status and planning controls, not height alone. Check with the relevant council or certifier before work. Engineering and approval are separate matters; having a design does not itself grant permission to build."
        },
        {
          question: "What is the best material for a retaining wall?",
          answer: "There is no single best material for every site. Sandstone, brick, reinforced block and concrete have different construction and finish options. Ground conditions, retained loads, access, drainage and appearance guide the choice with the project designer."
        },
        {
          question: "Can a leaning retaining wall be repaired?",
          answer: "Sometimes, but the cause and stability must be assessed first. There is no universal amount of lean that makes a wall safe or repairable. An engineer may need to assess the wall and ground before local repair, strengthening or rebuilding is chosen."
        },
        {
          question: "When should I call about a retaining wall?",
          answer: "Call when a wall is leaning, bulging, cracking, losing units, or showing water through the face after rain. Also call if ground is sinking behind the wall or nearby paving has moved. Keep clear of the wall and do not dig behind it while the condition is uncertain."
        },
        {
          question: "How long should a retaining wall last?",
          answer: "Service life depends on the design, materials, ground conditions, loading, drainage and maintenance. No fixed lifespan applies to every wall. Keep drainage outlets maintained and arrange an assessment if movement, cracking or water problems appear."
        }
      ]}
      contextNote={
        <>
          Brick and block garden walls that do not retain soil sit with <Link to="/services/masonry/brick-block-work" className="font-semibold text-navy underline">brick and block work</Link>. Sandstone faces and copings sit with <Link to="/services/masonry/stone-masonry-repairs" className="font-semibold text-navy underline">sandstone restoration</Link>. Warning signs are covered on the <Link to="/problems/failing-retaining-walls" className="font-semibold text-navy underline">failing retaining walls</Link> guide.
        </>
      }
    />
  );
};

export default RetainingWallsPage;
