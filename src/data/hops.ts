/**
 * Hops Database
 * Alpha acids, flavor profiles, origins, and substitutions
 * 
 * The Cracked Grain - Bryant, AR
 */

export interface HopData {
  name: string;
  alpha: { min: number; max: number }; // Alpha acid range
  beta: { min: number; max: number }; // Beta acid range
  origin: string;
  type: 'Bittering' | 'Aroma' | 'Dual Purpose';
  flavorProfile: string[];
  description: string;
  substitutes: string[];
  styles: string[]; // Beer styles commonly used in
  // Oil composition (optional)
  cohumulone?: { min: number; max: number };
  myrcene?: { min: number; max: number };
  humulene?: { min: number; max: number };
  caryophyllene?: { min: number; max: number };
}

export const HOP_DATABASE: Record<string, HopData> = {
  // ============================================
  // AMERICAN HOPS
  // ============================================
  'amarillo': {
    name: 'Amarillo',
    alpha: { min: 8, max: 11 },
    beta: { min: 6, max: 7 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Orange', 'Grapefruit', 'Tropical', 'Floral'],
    description: 'Popular American hop with distinctive orange citrus character. Very versatile.',
    substitutes: ['Cascade', 'Centennial', 'Simcoe'],
    styles: ['American IPA', 'Pale Ale', 'Double IPA'],
    myrcene: { min: 68, max: 70 },
  },
  'cascade': {
    name: 'Cascade',
    alpha: { min: 4.5, max: 7 },
    beta: { min: 4.8, max: 7 },
    origin: 'USA',
    type: 'Aroma',
    flavorProfile: ['Grapefruit', 'Floral', 'Citrus', 'Spicy'],
    description: 'The classic American hop. Defines American Pale Ale. Grapefruit and floral notes.',
    substitutes: ['Centennial', 'Amarillo', 'Ahtanum'],
    styles: ['American Pale Ale', 'American IPA', 'American Wheat'],
    cohumulone: { min: 33, max: 40 },
    myrcene: { min: 45, max: 60 },
  },
  'centennial': {
    name: 'Centennial',
    alpha: { min: 9.5, max: 11.5 },
    beta: { min: 3.5, max: 4.5 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Citrus', 'Floral', 'Lemon', 'Pine'],
    description: 'Often called "Super Cascade". Higher alpha with similar citrus character.',
    substitutes: ['Cascade', 'Columbus', 'Chinook'],
    styles: ['American IPA', 'Double IPA', 'American Pale Ale'],
    cohumulone: { min: 29, max: 30 },
    myrcene: { min: 45, max: 55 },
  },
  'chinook': {
    name: 'Chinook',
    alpha: { min: 12, max: 14 },
    beta: { min: 3, max: 4 },
    origin: 'USA',
    type: 'Bittering',
    flavorProfile: ['Pine', 'Grapefruit', 'Spicy', 'Smoke'],
    description: 'High alpha bittering hop with distinctive pine and grapefruit character.',
    substitutes: ['Columbus', 'Nugget', 'Northern Brewer'],
    styles: ['American IPA', 'Double IPA', 'American Stout'],
    cohumulone: { min: 29, max: 34 },
    myrcene: { min: 35, max: 40 },
  },
  'citra': {
    name: 'Citra',
    alpha: { min: 10, max: 15 },
    beta: { min: 3.5, max: 4.5 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Tropical', 'Citrus', 'Lime', 'Grapefruit', 'Passion Fruit', 'Lychee'],
    description: 'Extremely popular modern hop. Intense tropical and citrus notes. NEIPA staple.',
    substitutes: ['Galaxy', 'Mosaic', 'Simcoe'],
    styles: ['NEIPA', 'American IPA', 'Pale Ale', 'Session IPA'],
    cohumulone: { min: 22, max: 24 },
    myrcene: { min: 60, max: 65 },
  },
  'columbus': {
    name: 'Columbus (CTZ)',
    alpha: { min: 14, max: 17 },
    beta: { min: 4.5, max: 5.5 },
    origin: 'USA',
    type: 'Bittering',
    flavorProfile: ['Earthy', 'Spicy', 'Pungent', 'Resinous'],
    description: 'High alpha bittering hop. Clean bitterness, some earthy/spicy notes. Part of CTZ trio.',
    substitutes: ['Chinook', 'Nugget', 'Magnum'],
    styles: ['American IPA', 'Double IPA', 'American Barleywine'],
    cohumulone: { min: 28, max: 32 },
  },
  'galaxy': {
    name: 'Galaxy',
    alpha: { min: 13, max: 15 },
    beta: { min: 5.8, max: 6 },
    origin: 'Australia',
    type: 'Dual Purpose',
    flavorProfile: ['Passion Fruit', 'Citrus', 'Peach', 'Tropical'],
    description: 'Australian hop with intense tropical fruit character. Very popular in NEIPAs.',
    substitutes: ['Citra', 'Mosaic', 'Nelson Sauvin'],
    styles: ['NEIPA', 'American IPA', 'Pale Ale'],
    cohumulone: { min: 32, max: 42 },
  },
  'mosaic': {
    name: 'Mosaic',
    alpha: { min: 11.5, max: 13.5 },
    beta: { min: 3.2, max: 3.9 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Blueberry', 'Tangerine', 'Papaya', 'Stone Fruit', 'Earthy'],
    description: 'Complex hop with layered fruit flavors. Daughter of Simcoe. Very popular.',
    substitutes: ['Simcoe', 'Citra', 'Azacca'],
    styles: ['NEIPA', 'American IPA', 'Pale Ale', 'Session IPA'],
    cohumulone: { min: 24, max: 26 },
    myrcene: { min: 47, max: 53 },
  },
  'simcoe': {
    name: 'Simcoe',
    alpha: { min: 12, max: 14 },
    beta: { min: 4, max: 5 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Pine', 'Earthy', 'Citrus', 'Berry', 'Passion Fruit'],
    description: 'Complex character with pine, earthy, and fruit notes. Versatile and popular.',
    substitutes: ['Amarillo', 'Summit', 'Warrior'],
    styles: ['American IPA', 'Double IPA', 'American Pale Ale'],
    cohumulone: { min: 15, max: 20 },
    myrcene: { min: 60, max: 65 },
  },
  'el_dorado': {
    name: 'El Dorado',
    alpha: { min: 14, max: 16 },
    beta: { min: 7, max: 8 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Tropical', 'Watermelon', 'Pear', 'Candy', 'Stone Fruit'],
    description: 'High alpha with unique tropical and candy-like character.',
    substitutes: ['Citra', 'Galaxy', 'Mosaic'],
    styles: ['American IPA', 'NEIPA', 'Pale Ale'],
    myrcene: { min: 55, max: 60 },
  },
  'azacca': {
    name: 'Azacca',
    alpha: { min: 14, max: 16 },
    beta: { min: 4, max: 5.5 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Tropical', 'Mango', 'Pineapple', 'Citrus', 'Pine'],
    description: 'Named after Haitian god of agriculture. Intense tropical fruit.',
    substitutes: ['Citra', 'Mosaic', 'Amarillo'],
    styles: ['American IPA', 'NEIPA', 'Pale Ale'],
    myrcene: { min: 55, max: 60 },
  },
  'nugget': {
    name: 'Nugget',
    alpha: { min: 12, max: 14 },
    beta: { min: 4, max: 6 },
    origin: 'USA',
    type: 'Bittering',
    flavorProfile: ['Herbal', 'Spicy', 'Earthy', 'Floral'],
    description: 'Clean bittering hop with mild herbal character.',
    substitutes: ['Columbus', 'Chinook', 'Magnum'],
    styles: ['American Lager', 'American IPA', 'Stout'],
    cohumulone: { min: 22, max: 26 },
  },

  // ============================================
  // EUROPEAN HOPS
  // ============================================
  'saaz': {
    name: 'Saaz',
    alpha: { min: 3, max: 4.5 },
    beta: { min: 3, max: 4.5 },
    origin: 'Czech Republic',
    type: 'Aroma',
    flavorProfile: ['Spicy', 'Earthy', 'Herbal', 'Floral'],
    description: 'Classic Noble hop. Essential for Bohemian Pilsners. Delicate and refined.',
    substitutes: ['Sterling', 'Tettnang', 'Spalt'],
    styles: ['Czech Pilsner', 'Bohemian Pilsner', 'German Lager'],
    cohumulone: { min: 23, max: 26 },
    humulene: { min: 15, max: 22 },
  },
  'hallertau': {
    name: 'Hallertau Mittelfrueh',
    alpha: { min: 3, max: 5.5 },
    beta: { min: 3, max: 5 },
    origin: 'Germany',
    type: 'Aroma',
    flavorProfile: ['Floral', 'Spicy', 'Herbal', 'Mild'],
    description: 'Classic German Noble hop. Mild, pleasant, slightly spicy.',
    substitutes: ['Liberty', 'Mt. Hood', 'Crystal'],
    styles: ['German Lager', 'Hefeweizen', 'Kolsch', 'Pilsner'],
    cohumulone: { min: 18, max: 25 },
    humulene: { min: 35, max: 45 },
  },
  'tettnang': {
    name: 'Tettnang',
    alpha: { min: 3.5, max: 5.5 },
    beta: { min: 3, max: 5 },
    origin: 'Germany',
    type: 'Aroma',
    flavorProfile: ['Spicy', 'Herbal', 'Floral', 'Mild'],
    description: 'German Noble hop. Slightly more herbal than Hallertau.',
    substitutes: ['Saaz', 'Spalt', 'Santiam'],
    styles: ['German Lager', 'German Wheat', 'American Lager'],
    cohumulone: { min: 22, max: 28 },
    humulene: { min: 20, max: 25 },
  },
  'spalt': {
    name: 'Spalt',
    alpha: { min: 4, max: 5 },
    beta: { min: 4, max: 5 },
    origin: 'Germany',
    type: 'Aroma',
    flavorProfile: ['Spicy', 'Earthy', 'Herbal'],
    description: 'Traditional German Noble hop. Refined, slightly spicy.',
    substitutes: ['Saaz', 'Tettnang', 'Spalt Select'],
    styles: ['German Lager', 'Bock', 'Kolsch'],
    humulene: { min: 25, max: 30 },
  },
  'magnum': {
    name: 'Magnum',
    alpha: { min: 12, max: 14 },
    beta: { min: 4.5, max: 5.5 },
    origin: 'Germany',
    type: 'Bittering',
    flavorProfile: ['Clean', 'Neutral', 'Mild Spicy'],
    description: 'Clean bittering hop with minimal flavor contribution. Very versatile.',
    substitutes: ['Columbus', 'Horizon', 'Nugget'],
    styles: ['German Lager', 'Pilsner', 'Any style requiring clean bitterness'],
    cohumulone: { min: 21, max: 26 },
  },
  'perle': {
    name: 'Perle',
    alpha: { min: 6, max: 9 },
    beta: { min: 4, max: 5 },
    origin: 'Germany',
    type: 'Dual Purpose',
    flavorProfile: ['Spicy', 'Herbal', 'Minty', 'Floral'],
    description: 'Slightly spicy with pleasant aroma. Good for German styles.',
    substitutes: ['Northern Brewer', 'Hallertau', 'Cluster'],
    styles: ['German Lager', 'Pale Ale', 'Porter'],
    cohumulone: { min: 27, max: 32 },
  },
  'northern_brewer': {
    name: 'Northern Brewer',
    alpha: { min: 8, max: 10 },
    beta: { min: 3, max: 5 },
    origin: 'Germany/UK',
    type: 'Dual Purpose',
    flavorProfile: ['Woody', 'Minty', 'Evergreen', 'Herbal'],
    description: 'Unique woody/minty character. Good for Steam Beers and English Ales.',
    substitutes: ['Perle', 'Chinook', 'Galena'],
    styles: ['California Common', 'Porter', 'English Ale'],
    cohumulone: { min: 27, max: 32 },
  },

  // ============================================
  // BRITISH HOPS
  // ============================================
  'east_kent_golding': {
    name: 'East Kent Golding',
    alpha: { min: 4, max: 5.5 },
    beta: { min: 2, max: 3 },
    origin: 'UK',
    type: 'Aroma',
    flavorProfile: ['Floral', 'Honey', 'Earthy', 'Spicy', 'Lavender'],
    description: 'Classic English aroma hop. Smooth, delicate, refined. Essential for English Ales.',
    substitutes: ['Fuggle', 'Willamette', 'Progress'],
    styles: ['English Bitter', 'ESB', 'English IPA', 'Pale Ale'],
    cohumulone: { min: 25, max: 30 },
    humulene: { min: 40, max: 45 },
  },
  'fuggle': {
    name: 'Fuggle',
    alpha: { min: 4, max: 5.5 },
    beta: { min: 2, max: 3 },
    origin: 'UK',
    type: 'Aroma',
    flavorProfile: ['Earthy', 'Woody', 'Mild Fruit', 'Grassy'],
    description: 'Traditional English hop. Earthy, woody character. Pairs well with EKG.',
    substitutes: ['Willamette', 'East Kent Golding', 'Styrian Golding'],
    styles: ['English Bitter', 'Porter', 'Stout', 'ESB'],
    cohumulone: { min: 25, max: 32 },
    humulene: { min: 25, max: 30 },
  },
  'challenger': {
    name: 'Challenger',
    alpha: { min: 6.5, max: 8.5 },
    beta: { min: 4, max: 4.5 },
    origin: 'UK',
    type: 'Dual Purpose',
    flavorProfile: ['Spicy', 'Cedar', 'Green Tea', 'Marmalade'],
    description: 'English dual-purpose hop with complex spicy character.',
    substitutes: ['Target', 'Progress', 'Northern Brewer'],
    styles: ['English Bitter', 'ESB', 'English IPA'],
    cohumulone: { min: 20, max: 25 },
  },
  'target': {
    name: 'Target',
    alpha: { min: 9.5, max: 12.5 },
    beta: { min: 5, max: 5.5 },
    origin: 'UK',
    type: 'Bittering',
    flavorProfile: ['Spicy', 'Sage', 'Earthy', 'Herbal'],
    description: 'High alpha English bittering hop with distinctive sage character.',
    substitutes: ['Challenger', 'Fuggle', 'Willamette'],
    styles: ['English Bitter', 'English IPA', 'Stout'],
    cohumulone: { min: 35, max: 40 },
  },

  // ============================================
  // NEW WORLD HOPS (Southern Hemisphere)
  // ============================================
  'nelson_sauvin': {
    name: 'Nelson Sauvin',
    alpha: { min: 12, max: 14 },
    beta: { min: 6, max: 8 },
    origin: 'New Zealand',
    type: 'Dual Purpose',
    flavorProfile: ['White Wine', 'Gooseberry', 'Grapefruit', 'Tropical'],
    description: 'Unique white wine/Sauvignon Blanc character. Very distinctive.',
    substitutes: ['Galaxy', 'Motueka', 'Riwaka'],
    styles: ['Belgian IPA', 'NEIPA', 'Pale Ale', 'Saison'],
    cohumulone: { min: 22, max: 26 },
  },
  'motueka': {
    name: 'Motueka',
    alpha: { min: 6.5, max: 7.5 },
    beta: { min: 5, max: 5.5 },
    origin: 'New Zealand',
    type: 'Aroma',
    flavorProfile: ['Citrus', 'Lime', 'Tropical', 'Herbal'],
    description: 'New Zealand hop with bright citrus and lime character.',
    substitutes: ['Saaz', 'Nelson Sauvin', 'Riwaka'],
    styles: ['Lager', 'Pilsner', 'Pale Ale', 'Belgian Wit'],
    cohumulone: { min: 29, max: 31 },
  },
  'vic_secret': {
    name: 'Vic Secret',
    alpha: { min: 14, max: 17 },
    beta: { min: 6.1, max: 7.8 },
    origin: 'Australia',
    type: 'Dual Purpose',
    flavorProfile: ['Pineapple', 'Pine', 'Passion Fruit', 'Herbs'],
    description: 'Australian hop with intense tropical pineapple and pine.',
    substitutes: ['Galaxy', 'Simcoe', 'Citra'],
    styles: ['IPA', 'NEIPA', 'Pale Ale'],
  },

  // ============================================
  // OTHER/SPECIALTY HOPS
  // ============================================
  'sorachi_ace': {
    name: 'Sorachi Ace',
    alpha: { min: 10, max: 16 },
    beta: { min: 6, max: 7 },
    origin: 'Japan/USA',
    type: 'Aroma',
    flavorProfile: ['Lemon', 'Dill', 'Cilantro', 'Coconut'],
    description: 'Very unique hop with lemon and dill character. Divisive but distinctive.',
    substitutes: ['Lemon Drop', 'Sterling'],
    styles: ['Saison', 'Farmhouse Ale', 'Experimental IPA'],
    cohumulone: { min: 23, max: 25 },
  },
  'lemondrop': {
    name: 'Lemon Drop',
    alpha: { min: 5, max: 7 },
    beta: { min: 4, max: 6 },
    origin: 'USA',
    type: 'Aroma',
    flavorProfile: ['Lemon', 'Citrus', 'Mint', 'Green Tea'],
    description: 'Bright lemon character with herbal notes.',
    substitutes: ['Sorachi Ace', 'Mandarina Bavaria', 'Cascade'],
    styles: ['Wheat Beer', 'Pale Ale', 'Session IPA'],
  },
  'sabro': {
    name: 'Sabro',
    alpha: { min: 12, max: 16 },
    beta: { min: 5, max: 7 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Coconut', 'Tangerine', 'Tropical', 'Stone Fruit', 'Mint', 'Cedar'],
    description: 'Complex hop with unique coconut character. Very popular modern hop.',
    substitutes: ['Mosaic', 'El Dorado', 'Galaxy'],
    styles: ['NEIPA', 'IPA', 'Pale Ale'],
    myrcene: { min: 25, max: 35 },
  },
  'strata': {
    name: 'Strata',
    alpha: { min: 11, max: 12.5 },
    beta: { min: 5, max: 6 },
    origin: 'USA',
    type: 'Dual Purpose',
    flavorProfile: ['Passion Fruit', 'Cannabis', 'Grapefruit', 'Strawberry', 'Dank'],
    description: 'Very dank and funky hop with tropical and cannabis notes.',
    substitutes: ['Mosaic', 'Simcoe', 'Galaxy'],
    styles: ['NEIPA', 'West Coast IPA', 'Hazy Pale Ale'],
    myrcene: { min: 48, max: 55 },
  },
};

/**
 * Get hop by key
 */
export function getHop(key: string): HopData | undefined {
  return HOP_DATABASE[key];
}

/**
 * Search hops by name or flavor
 */
export function searchHops(query: string): HopData[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(HOP_DATABASE).filter(hop =>
    hop.name.toLowerCase().includes(lowerQuery) ||
    hop.flavorProfile.some(f => f.toLowerCase().includes(lowerQuery)) ||
    hop.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get hops by type
 */
export function getHopsByType(type: HopData['type']): HopData[] {
  return Object.values(HOP_DATABASE).filter(hop => hop.type === type);
}

/**
 * Get hops by style
 */
export function getHopsByStyle(style: string): HopData[] {
  const lowerStyle = style.toLowerCase();
  return Object.values(HOP_DATABASE).filter(hop =>
    hop.styles.some(s => s.toLowerCase().includes(lowerStyle))
  );
}

/**
 * Get all hop names for autocomplete
 */
export function getHopNames(): string[] {
  return Object.values(HOP_DATABASE).map(hop => hop.name);
}

/**
 * Get average alpha acid for a hop
 */
export function getAverageAlpha(hopKey: string): number {
  const hop = HOP_DATABASE[hopKey];
  if (!hop) return 5; // Default
  return (hop.alpha.min + hop.alpha.max) / 2;
}
