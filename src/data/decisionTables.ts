export interface DecisionTableData {
  heading: string;
  intro: string;
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
}

export const SERVICE_DECISION_TABLES: Record<string, DecisionTableData> = {
  'Stone & Masonry': {
    heading: 'Which masonry path fits the wall?',
    intro: 'Use this comparison to sort the likely repair path. The wall condition, materials and cause still need a site assessment before a scope is agreed.',
    columns: ['What you are seeing', 'Likely first question', 'Usual next step'],
    rows: [
      ['Worn or missing mortar, sound bricks or stone', 'Are the units themselves still sound?', 'Assess joints and consider repointing with a compatible mortar'],
      ['Cracked, loose or displaced masonry', 'Is movement, a lintel or a wall tie involved?', 'Investigate the cause before local repair or rebuilding'],
      ['Heritage brick or sandstone needing visible repair', 'Which original fabric can be retained?', 'Match materials and confirm any heritage requirements'],
      ['Leaning, bulging or retaining wall movement', 'Is the wall losing support or drainage?', 'Keep clear and arrange assessment before repair or rebuild'],
    ],
  },
  'Heritage Restoration': {
    heading: 'Retain, repair or seek heritage advice?',
    intro: 'Heritage work starts with what can be kept. Listing status, original materials and previous repairs decide the path.',
    columns: ['Situation', 'Decision cue', 'What to confirm first'],
    rows: [
      ['Sound original brick, stone or mortar', 'Can the fabric stay in place?', 'Record condition and avoid unnecessary replacement'],
      ['Failed joints or local stone loss', 'Can a compatible repair be specified?', 'Match mortar, stone or brick and agree a sample where needed'],
      ['Hard cement, coatings or damaging earlier repairs', 'Is the later material harming the original wall?', 'Assess removal risk and seek heritage advice if required'],
      ['Listed building or conservation plan', 'Which approvals or exemptions apply?', 'Confirm council or Heritage NSW requirements before work'],
    ],
  },
  'Structural Repairs': {
    heading: 'Crack, lintel or wider structural repair?',
    intro: 'Crack width alone cannot choose the repair. Use the signs below to decide what needs assessment first.',
    columns: ['Observation', 'What it does not prove', 'Safer next step'],
    rows: [
      ['Hairline or stable crack', 'That the wall is sound or purely cosmetic', 'Record the crack and arrange assessment if it is changing'],
      ['Stair step, horizontal or widening crack', 'The exact cause or a stitching layout', 'Investigate movement, support and moisture before repair'],
      ['Rust stains or sagging over an opening', 'That the lintel has failed or still has capacity', 'Keep clear of loose masonry and assess the lintel and bearings'],
      ['Loose, bulging or unstable masonry', 'That temporary DIY support is safe', 'Keep people away and seek urgent professional advice'],
    ],
  },
  'Building Restoration': {
    heading: 'Local repair, facade restoration or renovation?',
    intro: 'These paths overlap. The building condition, occupancy and any heritage constraints decide which one belongs in the scope.',
    columns: ['Project aim', 'Typical scope', 'Decision check'],
    rows: [
      ['Repair a defined defect', 'Local masonry, render or concrete work', 'Confirm the cause and the area that actually needs repair'],
      ['Restore a weathered facade', 'Access, matching materials, repairs and finishes', 'Agree samples, staging and resident or occupant protection'],
      ['Change layout, finish or use', 'Renovation work beyond like for like repair', 'Separate restoration needs from alteration and approval needs'],
      ['Occupied strata or commercial building', 'Staged work with access limits', 'Agree notices, exclusions and who can authorise the work'],
    ],
  },
  'Concrete Repairs': {
    heading: 'Spalling, concrete cancer or a wider repair?',
    intro: 'Broken concrete is a sign, not a diagnosis. Keep clear of loose material and use assessment to choose the repair path.',
    columns: ['What you can see', 'What still needs checking', 'Usual decision'],
    rows: [
      ['Local flaking or a small broken edge', 'Whether reinforcement or moisture is involved', 'Assess before patching or coating'],
      ['Rust stains, cracking or exposed steel', 'Extent of corrosion and remaining cover', 'Investigate, then specify concrete and steel repairs'],
      ['Balcony, soffit or overhead damage', 'Safety of the area below', 'Keep people clear and arrange prompt professional advice'],
      ['Earlier patch that has failed again', 'Whether the original cause was addressed', 'Review the previous repair and the wider exposure'],
    ],
  },
  'Foundation Repairs': {
    heading: 'Investigate, stabilise or underpin?',
    intro: 'Not every crack needs underpinning. Ground, drainage, loads and the footing condition decide the path.',
    columns: ['Clue', 'What it cannot confirm', 'Decision path'],
    rows: [
      ['Sticking doors or sloping floors', 'Foundation failure on its own', 'Assess movement, moisture and the building structure'],
      ['Cracks that are changing', 'That underpinning is automatically required', 'Engineer assessment before choosing a repair design'],
      ['Water near footings or poor drainage', 'That drainage work alone will stop movement', 'Investigate water and ground conditions together'],
      ['Sudden movement or visible instability', 'That the building is safe to occupy as usual', 'Keep clear and seek urgent professional advice'],
    ],
  },
  'Remedial Building': {
    heading: 'Maintenance, remedial repair or make safe?',
    intro: 'Remedial work addresses an identified defect. Maintenance and emergency make safe are different decisions.',
    columns: ['Need', 'What this usually means', 'What to settle first'],
    rows: [
      ['Routine wear without a defined defect', 'Maintenance and smaller repairs', 'Confirm the work is care, not defect rectification'],
      ['Known defect such as water ingress or damaged concrete', 'Remedial repair to an agreed scope', 'Use reports, access limits and specialist input where required'],
      ['Strata common property repairs', 'Shared access, notices and records', 'Confirm who can authorise investigation and construction'],
      ['Loose material, instability or immediate danger', 'Make safe before permanent repair', 'Keep clear; contact emergency services if people are in danger'],
    ],
  },
  'Strata Repairs': {
    heading: 'How should a strata repair be scoped?',
    intro: 'Strata repairs need a clear defect, an authorised contact and a shared understanding of access. This table is a planning aid, not legal advice.',
    columns: ['Question', 'Why it matters', 'What to gather'],
    rows: [
      ['Is the defect on common property?', 'Responsibility and authority can differ from lot repairs', 'Strata plan, by-laws and the scheme records'],
      ['Can residents keep using balconies or parking?', 'Safety and temporary works may close shared areas', 'Access limits, notices and alternative arrangements'],
      ['Are quotes being compared?', 'Different scopes cannot be compared fairly', 'The same defect schedule, design and exclusions'],
      ['What records are needed at handover?', 'The committee needs a clear close out', 'Locations, photographs, materials and remaining items'],
    ],
  },
};

export const PROBLEM_DECISION_TABLES: Record<string, DecisionTableData> = {
  'concrete-cancer': {
    heading: 'Concrete cancer: what to do next',
    intro: 'Visible damage cannot confirm the cause or structural safety. Keep clear of loose concrete and use assessment to choose the next step.',
    columns: ['If you notice', 'Do not assume', 'Next step'],
    rows: [
      ['Rust stains or fine cracking', 'That every stain is harmless surface rust', 'Photograph from a safe position and arrange assessment'],
      ['Spalling or exposed steel', 'That a surface patch will finish the repair', 'Investigate extent, steel condition and the cause'],
      ['Loose or fallen concrete', 'That it is safe to approach or tap', 'Keep people away from the area and the space below'],
      ['Strata balcony or soffit damage', 'That one balcony proves every balcony needs the same work', 'Share reports and agree who can authorise investigation'],
    ],
  },
  'cracked-brick-walls': {
    heading: 'Cracked brick walls: repair or investigate first?',
    intro: 'Crack width alone cannot establish the cause or confirm safety. Match the next step to the signs, not to a filler product.',
    columns: ['Sign', 'What it cannot prove', 'Next step'],
    rows: [
      ['Fine, unchanged crack', 'That the wall needs stitching or is only cosmetic', 'Record it and watch for change; assess if unsure'],
      ['Widening, stair step or distorted openings', 'The exact structural cause', 'Arrange assessment before filling or stitching'],
      ['Loose, leaning or bulging masonry', 'That the wall is safe to inspect closely', 'Keep clear and seek urgent professional advice'],
      ['Crack after earlier filler or paint', 'That the original cause was fixed', 'Investigate movement, lintels, ties or moisture'],
    ],
  },
  'failing-retaining-walls': {
    heading: 'Retaining wall: drain, repair or rebuild?',
    intro: 'A leaning or cracked retaining wall needs the ground, drainage and support checked together. Height alone is not enough to choose the work.',
    columns: ['Observation', 'Limit of that observation', 'Decision cue'],
    rows: [
      ['Blocked weep holes or wet soil', 'That drainage repair will restore lost support', 'Assess drainage and wall support together'],
      ['Lean, bulge or displaced units', 'That local patching is enough', 'Keep clear and assess foundations, loads and movement'],
      ['Cracked masonry face only', 'The condition behind the wall', 'Inspect retained ground, nearby structures and drainage'],
      ['Need for a replacement wall', 'That one material suits every site', 'Match the design, access, appearance and maintenance needs'],
    ],
  },
  'rising-damp': {
    heading: 'Rising damp or another moisture source?',
    intro: 'A tidemark does not prove rising damp. Identify the moisture source before choosing a damp course, drainage or finish.',
    columns: ['Clue', 'Other possible cause', 'Next step'],
    rows: [
      ['Tide mark near floor level', 'Leaks, condensation or bridging', 'Investigate the wall and moisture source first'],
      ['Salt deposits or damaged finishes', 'That painting will stop the moisture', 'Find the water path before redecorating'],
      ['Heritage masonry with damp signs', 'That one chemical treatment suits every wall', 'Specify treatment around original materials'],
      ['Meter reading only', 'The cause of the moisture', 'Use readings as one clue, not a diagnosis'],
    ],
  },
  'spalling-render': {
    heading: 'Spalling render: patch, replace or investigate?',
    intro: 'Loose render can fall. Keep clear and check bond, moisture and the background before covering the damage.',
    columns: ['Condition', 'Risk if ignored', 'Next step'],
    rows: [
      ['Hollow or bubbling patch', 'The finish may detach later', 'Assess bond and the background before re-rendering'],
      ['Loose or falling render', 'Injury from falling material', 'Keep clear and arrange inspection'],
      ['Cracks with damp or salts', 'A new coat will hide an active cause', 'Investigate moisture before patching'],
      ['Old building with cement render', 'That cement is always wrong or always right', 'Check compatibility with the existing wall'],
    ],
  },
  'crumbling-mortar': {
    heading: 'Crumbling mortar: repoint or repair the wall?',
    intro: 'Repointing replaces defective joints. It cannot by itself fix unstable masonry or ongoing movement.',
    columns: ['Joint condition', 'When repointing may fit', 'When to look further'],
    rows: [
      ['Weathered joints, sound bricks', 'The units are stable and the mix can match', 'Assess depth, profile and compatible mortar'],
      ['Hard later pointing on soft brick', 'Colour alone shows damage', 'Check whether the mortar is harming the units'],
      ['Open joints with movement or cracks', 'Joints are the only defect', 'Investigate movement before routine repointing'],
      ['Need for a matching finish', 'A new mix will be invisible', 'Use a trial panel for colour, texture and profile'],
    ],
  },
  'foundation-movement': {
    heading: 'Foundation movement: monitor, investigate or repair?',
    intro: 'Cracks and sticking doors are clues, not proof of the cause or a need for underpinning.',
    columns: ['Situation', 'Unsafe shortcut', 'Better decision'],
    rows: [
      ['New or changing cracks', 'Waiting through a casual monitoring period', 'Arrange assessment of safety and cause'],
      ['Suspected settlement', 'Assuming underpinning is required', 'Engineer assessment and ground information first'],
      ['Water or drainage issues nearby', 'Treating drainage as a complete repair', 'Investigate water, ground and structure together'],
      ['Insurance question', 'Treating a quote as proof of cover', 'Ask the insurer about the policy and claim process'],
    ],
  },
  'chimney-cracks': {
    heading: 'Chimney cracks and leaks: repair, rebuild or remove?',
    intro: 'Masonry repairs do not by themselves confirm that a fireplace, flue or appliance is safe to use.',
    columns: ['Issue', 'What repair talk should cover', 'Hold point'],
    rows: [
      ['Cracks or open joints in the stack', 'Mortar, brick condition and water entry', 'Inspect before patching over the defect'],
      ['Leaks around the chimney', 'Flashing, the top of the stack and roof junctions', 'Find the leak path, including unused chimneys'],
      ['Lean or loose masonry', 'Support and falling material risk', 'Keep clear and seek urgent assessment'],
      ['Wanting to use the fireplace again', 'Flue and appliance safety', 'Do not assume masonry work certifies safe operation'],
    ],
  },
  'efflorescence-salt-damage': {
    heading: 'Salt deposits: clean, investigate or repair?',
    intro: 'A deposit alone does not establish serious damage. Recurring salts, flaking masonry or loose finishes need the moisture source checked.',
    columns: ['What you see', 'Avoid', 'Next step'],
    rows: [
      ['Light surface bloom', 'Assuming the wall is failing', 'Note whether it returns after drying'],
      ['Recurring deposits or flaking', 'Scrubbing with a wire brush by default', 'Investigate moisture and the surface condition'],
      ['Salts on new render', 'Blaming one product without checking water entry', 'Review materials, background and leaks'],
      ['Salts plus rust stains on concrete', 'Treating it as ordinary efflorescence only', 'Assess whether reinforcement corrosion is involved'],
    ],
  },
  'leaking-balconies': {
    heading: 'Leaking balcony: local repair or wider replacement?',
    intro: 'A stain does not identify the leak path. Investigation should come before choosing grout, membrane or concrete repairs.',
    columns: ['Finding', 'What it does not prove', 'Next step'],
    rows: [
      ['Water stain below a balcony', 'That the balcony above is the only source', 'Trace the leak path before repair'],
      ['Failed grout or a local crack', 'That regrouting will stop the leak', 'Check membrane, outlets and junctions'],
      ['Spalling or rust on the balcony edge', 'That waterproofing is the only issue', 'Assess concrete and reinforcement as well'],
      ['Strata building leak', 'Who must pay from this guide alone', 'Ask the strata manager to review the plan, by-laws and records'],
    ],
  },
  'tuckpointing-restoration': {
    heading: 'Tuckpointing: restore, repoint or leave?',
    intro: 'Restoration should follow evidence of the original detail. A standard pattern should not be applied to every older facade.',
    columns: ['Evidence', 'Possible path', 'Check first'],
    rows: [
      ['Surviving fine contrasting lines', 'Tuckpointing restoration', 'Record colour, line and profile with a sample'],
      ['Ordinary joints, no original tuck detail', 'Repointing rather than decorative tuckpointing', 'Do not invent a finish the building may not have had'],
      ['Failed joints plus moisture or movement', 'Decorative work first', 'Repair urgent masonry or water defects first'],
      ['Heritage facade', 'A purely cosmetic upgrade', 'Confirm materials, approvals and retained detail'],
    ],
  },
  'sandstone-weathering': {
    heading: 'Weathered sandstone: monitor, repair or replace?',
    intro: 'Appearance alone cannot establish structural capacity or whether cleaning, local repair or replacement is appropriate.',
    columns: ['Change', 'What it may be', 'Next step'],
    rows: [
      ['Surface erosion or deposits', 'Weathering rather than structural loss', 'Inspect moisture, salts and previous repairs'],
      ['Flaking, fractures or missing detail', 'More than a cosmetic issue', 'Assess extent of loss and surviving evidence'],
      ['Proposal to seal the stone', 'A default protective treatment', 'Get advice on the stone and moisture conditions first'],
      ['Need for new stone', 'An exact invisible match', 'Compare samples for colour, grain and texture'],
    ],
  },
  'damaged-lintels': {
    heading: 'Damaged lintel: monitor, repair or replace?',
    intro: 'Rust stains or cracks around an opening warrant assessment. They do not prove the lintel has failed or still has capacity.',
    columns: ['Sign', 'Do not do this', 'Next step'],
    rows: [
      ['Rust staining above a window or door', 'Painting over the rust as a repair', 'Investigate the lintel, bearings and surrounding wall'],
      ['Sagging or displaced masonry', 'Temporary DIY propping', 'Keep clear and arrange professional assessment'],
      ['Cracks spreading from the opening', 'Filling the crack only', 'Check support as well as the visible crack'],
      ['Repair or replacement decision', 'Choosing from appearance alone', 'Specify the work after assessment and safe support'],
    ],
  },
  'cavity-wall-tie-failure': {
    heading: 'Wall ties: investigate before replacing?',
    intro: 'Cracks or a building age alone cannot establish tie failure. Cavity masonry and brick veneer are different constructions.',
    columns: ['Question', 'Why it matters', 'Next step'],
    rows: [
      ['Is this cavity masonry or brick veneer?', 'The supporting arrangement is different', 'Identify the wall construction before specifying ties'],
      ['Are cracks regularly spaced?', 'That pattern does not prove tie failure', 'Assess ties, corrosion and wall condition'],
      ['Is the outer leaf bowing or loose?', 'Wall restraint may be affected', 'Keep clear and arrange assessment'],
      ['Can all work be done from outside?', 'Access and making good depend on the wall', 'Confirm internal access and occupant disruption in the scope'],
    ],
  },
};
