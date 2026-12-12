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
