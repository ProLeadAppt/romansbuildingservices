// Current service-area hub is linked separately from legacy suburb pages.
export const CURRENT_SERVICE_AREA_HREF = '/areas/';

// Maps each tier-1 service (by title) to the problems most relevant to it.
// Used to render "Problems we fix" blocks on service pages.

export const SERVICE_TO_PROBLEMS: Record<string, string[]> = {
  'Concrete Repairs': [
    'concrete-cancer',
    'spalling-render',
    'efflorescence-salt-damage',
    'leaking-balconies',
  ],
  'Structural Repairs': [
    'cracked-brick-walls',
    'foundation-movement',
    'chimney-cracks',
    'damaged-lintels',
    'cavity-wall-tie-failure',
  ],
  'Foundation Repairs': [
    'foundation-movement',
    'cracked-brick-walls',
  ],
  'Heritage Restoration': [
    'crumbling-mortar',
    'tuckpointing-restoration',
    'sandstone-weathering',
    'rising-damp',
    'efflorescence-salt-damage',
    'chimney-cracks',
  ],
  'Stone & Masonry': [
    'crumbling-mortar',
    'tuckpointing-restoration',
    'sandstone-weathering',
    'cracked-brick-walls',
    'failing-retaining-walls',
    'chimney-cracks',
  ],
  'Retaining Wall Construction': [
    'failing-retaining-walls',
    'cracked-brick-walls',
  ],
  'Chimney Repairs': [
    'chimney-cracks',
    'cracked-brick-walls',
  ],
  'Building Restoration': [
    'spalling-render',
    'crumbling-mortar',
    'rising-damp',
    'efflorescence-salt-damage',
    'leaking-balconies',
  ],
  'Remedial Building': [
    'concrete-cancer',
    'leaking-balconies',
    'foundation-movement',
    'cracked-brick-walls',
    'spalling-render',
    'cavity-wall-tie-failure',
  ],
};

// Services → suburbs where that service is particularly relevant
// (based on local building stock and common issues)
export const SERVICE_TO_SUBURBS: Record<string, string[]> = {
  'Concrete Repairs': [
    'bondi',
    'manly',
    'dee-why',
    'double-bay',
    'parramatta',
  ],
  'Structural Repairs': [
    'chatswood',
    'parramatta',
    'strathfield',
    'lane-cove',
  ],
  'Foundation Repairs': [
    'chatswood',
    'parramatta',
    'strathfield',
    'marrickville',
  ],
  'Heritage Restoration': [
    'paddington',
    'woollahra',
    'darlinghurst',
    'the-rocks',
    'balmain',
    'strathfield',
  ],
  'Stone & Masonry': [
    'paddington',
    'mosman',
    'woollahra',
    'double-bay',
    'balmain',
    'strathfield',
  ],
  'Retaining Wall Construction': [
    'woollahra',
    'mosman',
    'double-bay',
    'balmain',
    'strathfield',
  ],
  'Chimney Repairs': [
    'mosman',
    'woollahra',
    'strathfield',
    'neutral-bay',
    'balmain',
  ],
  'Building Restoration': [
    'paddington',
    'circular-quay',
    'manly',
    'strathfield',
  ],
  'Remedial Building': [
    'dee-why',
    'manly',
    'bondi',
    'parramatta',
  ],
};

// Problems → suburbs where this problem is commonly seen
export const PROBLEM_TO_SUBURBS: Record<string, string[]> = {
  'concrete-cancer': ['bondi', 'manly', 'dee-why', 'double-bay'],
  'cracked-brick-walls': ['chatswood', 'parramatta', 'marrickville', 'strathfield'],
  'failing-retaining-walls': ['avalon', 'mosman', 'woollahra', 'double-bay', 'lane-cove'],
  'rising-damp': ['the-rocks', 'paddington', 'balmain', 'newtown', 'darlinghurst'],
  'spalling-render': ['bondi', 'manly', 'dee-why', 'paddington'],
  'crumbling-mortar': ['paddington', 'newtown', 'leichhardt', 'balmain', 'darlinghurst'],
  'foundation-movement': ['chatswood', 'parramatta', 'marrickville', 'strathfield'],
  'chimney-cracks': ['mosman', 'woollahra', 'strathfield', 'neutral-bay'],
  'efflorescence-salt-damage': ['bondi', 'manly', 'dee-why', 'avalon', 'collaroy'],
  'leaking-balconies': ['bondi', 'manly', 'dee-why', 'coogee', 'pyrmont', 'st-leonards'],
  'tuckpointing-restoration': ['paddington', 'glebe', 'newtown', 'leichhardt', 'darlinghurst', 'surry-hills'],
  'sandstone-weathering': ['the-rocks', 'circular-quay', 'paddington', 'bellevue-hill', 'mosman'],
  'damaged-lintels': ['paddington', 'newtown', 'erskineville', 'balmain', 'strathfield', 'burwood'],
  'cavity-wall-tie-failure': ['chatswood', 'burwood', 'concord', 'homebush', 'parramatta'],
};
