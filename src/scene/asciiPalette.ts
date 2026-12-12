/**
 * Programmatic ASCII character pools (strictly printable ASCII 0x20-0x7E)
 * grouped by structural role in the scene.
 */
export const ASCII_CHARS = {
  // Dense inner pine foliage: code-like identifiers, operators, and symbols
  pineCore: [ 'A', 'M', 'W', 'V', 'N', 'X', 'Z', '8', '0', '#', '&', '$', '%', '=', '_' ],
  pineMid: [ 'a', 'c', 'e', 'k', 'm', 'n', 'r', 's', 'v', 'w', 'x', 'z', '1', '2', '3', '5', '7', '+', '*' ],
  pineEdgeLeft: [ '/', '<', '{', '[', '(', 'L', 'J', '7', '_' ],
  pineEdgeRight: [ '\\', '>', '}', ']', ')', 'l', 'r', 'T', '_' ],
  pineTip: [ '^', '*', ';', ':', '~', '_', '-', '`', "'" ],

  // Festive red baubles (spherical / looped code glyphs)
  ornaments: [ 'O', '0', '@', 'Q', '8', 'G', 'C' ],

  // Colorful fairy lights (sparkling programmatic punctuation & symbols)
  lights: [ '*', '+', 'x', '%', '$', '&', '#', 'o' ],

  // Topper star glyphs
  starCore: [ '*', 'X', 'A', '$', '+' ],
  starRays: [ '|', '-', '/', '\\', '^', '~' ],

  // Trunk bark texture
  trunk: [ '|', 'H', 'I', '#', '=', '_', '[', ']', 'T' ],

  // Gift boxes at tree base
  giftWrap: [ '#', '$', '&', '%', '=', '+', '@' ],

  // Subdued landscape glyphs
  skyStars: [ '.', '*', '+', '`', "'", ',' ],
  moonChars: [ '(', ')', 'C', 'c', '.', ':' ],
  mountainRidge: [ '^', '/', '\\', 'A', 'M', '_' ],
  mountainBody: [ '.', ':', '-', '_', '~', ';', ',' ],
  hillCrest: [ '_', '-', '~', '=', '.' ],
  hillBody: [ '.', ',', ':', ';', '-', '_', ' ' ],
  distantTree: [ '^', 'A', '/', '\\', '|', '+', '*' ],
  snowParticles: [ '*', '.', '+', 'o', ',', "'" ]
} as const;


/** Multi-tone pine greens ranging from deep shadowed forest to sunlit/frosted tips. */
export const PINE_GREENS = [
  '#064e3b', // deep shadowed spruce
  '#065f46', // dark forest pine
  '#047857', // rich pine needle
  '#059669', // vibrant emerald pine
  '#10b981', // bright evergreen
  '#34d399', // illuminated needle tip
  '#6ee7b7'  // frosted highlight
] as const;


/** Rich ruby and crimson shades for red Christmas baubles. */
export const ORNAMENT_REDS = [
  '#b91c1c', // deep ruby shadow
  '#dc2626', // classic crimson bauble
  '#ef4444', // vibrant scarlet
  '#f87171'  // specular highlight red
] as const;


/** Vibrant fairy light palette that pops against dark pine and winter night. */
export const FAIRY_LIGHT_COLORS = [
  '#fbbf24', // warm gold
  '#38bdf8', // icy cyan
  '#f472b6', // festive magenta
  '#4ade80', // electric lime
  '#fb923c', // warm amber
  '#a78bfa', // violet starlight
  '#fef08a'  // bright warm white
] as const;
