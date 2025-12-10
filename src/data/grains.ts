/**
 * Grain & Fermentable Database
 * PPG values, Lovibond colors, and brewing characteristics
 * 
 * The Cracked Grain - Bryant, AR
 */

export interface GrainData {
  name: string;
  type: 'Base Malt' | 'Specialty Malt' | 'Crystal/Caramel' | 'Roasted' | 'Adjunct' | 'Sugar' | 'Extract';
  ppg: number; // Points per pound per gallon
  lovibond: number; // Color rating
  maxPercent: number; // Max recommended % of grain bill
  description: string;
  origin: string;
  maltster?: string;
  requiresMash: boolean;
}

export const GRAIN_DATABASE: Record<string, GrainData> = {
  // ============================================
  // BASE MALTS
  // ============================================
  '2_row_pale': {
    name: '2-Row Pale Malt',
    type: 'Base Malt',
    ppg: 37,
    lovibond: 2,
    maxPercent: 100,
    description: 'Standard American base malt. Clean, slightly sweet. Foundation for most American styles.',
    origin: 'USA',
    requiresMash: true,
  },
  '6_row_pale': {
    name: '6-Row Pale Malt',
    type: 'Base Malt',
    ppg: 35,
    lovibond: 2,
    maxPercent: 100,
    description: 'Higher protein and enzyme content. Good for adjunct brewing and conversion.',
    origin: 'USA',
    requiresMash: true,
  },
  'pilsner_malt': {
    name: 'Pilsner Malt',
    type: 'Base Malt',
    ppg: 37,
    lovibond: 1.5,
    maxPercent: 100,
    description: 'Very light, delicate malt. Essential for Pilsners and light lagers.',
    origin: 'Germany/Belgium',
    requiresMash: true,
  },
  'maris_otter': {
    name: 'Maris Otter',
    type: 'Base Malt',
    ppg: 38,
    lovibond: 3,
    maxPercent: 100,
    description: 'Premium English pale malt. Rich, biscuity flavor. Classic for English ales.',
    origin: 'UK',
    requiresMash: true,
  },
  'vienna_malt': {
    name: 'Vienna Malt',
    type: 'Base Malt',
    ppg: 36,
    lovibond: 4,
    maxPercent: 100,
    description: 'Slightly kilned for golden color and toasty flavor. Great for Vienna lagers and Oktoberfests.',
    origin: 'Germany',
    requiresMash: true,
  },
  'munich_malt': {
    name: 'Munich Malt',
    type: 'Base Malt',
    ppg: 35,
    lovibond: 9,
    maxPercent: 100,
    description: 'Highly kilned for rich, malty sweetness. Backbone of Märzens and Bocks.',
    origin: 'Germany',
    requiresMash: true,
  },
  'munich_malt_dark': {
    name: 'Munich Malt (Dark)',
    type: 'Base Malt',
    ppg: 34,
    lovibond: 20,
    maxPercent: 80,
    description: 'Intensely malty, bread-like flavor. Use in darker German styles.',
    origin: 'Germany',
    requiresMash: true,
  },
  'pale_ale_malt': {
    name: 'Pale Ale Malt',
    type: 'Base Malt',
    ppg: 38,
    lovibond: 3.5,
    maxPercent: 100,
    description: 'Slightly more kilned than pale malt. Light biscuit notes.',
    origin: 'UK/USA',
    requiresMash: true,
  },
  'golden_promise': {
    name: 'Golden Promise',
    type: 'Base Malt',
    ppg: 38,
    lovibond: 3,
    maxPercent: 100,
    description: 'Scottish heritage barley. Smooth, sweet, excellent for Scottish ales and IPAs.',
    origin: 'Scotland',
    requiresMash: true,
  },
  'wheat_malt': {
    name: 'Wheat Malt',
    type: 'Base Malt',
    ppg: 39,
    lovibond: 2,
    maxPercent: 70,
    description: 'For Hefeweizens, Witbiers, American Wheats. Aids head retention.',
    origin: 'Germany/USA',
    requiresMash: true,
  },
  'rye_malt': {
    name: 'Rye Malt',
    type: 'Base Malt',
    ppg: 38,
    lovibond: 3.5,
    maxPercent: 30,
    description: 'Spicy, crisp character. Use in Rye IPAs and Roggenbiers.',
    origin: 'Germany/USA',
    requiresMash: true,
  },

  // ============================================
  // SPECIALTY MALTS
  // ============================================
  'biscuit_malt': {
    name: 'Biscuit Malt',
    type: 'Specialty Malt',
    ppg: 35,
    lovibond: 25,
    maxPercent: 15,
    description: 'Warm, biscuity, bread crust flavors. Great in Brown Ales and Ambers.',
    origin: 'Belgium',
    requiresMash: true,
  },
  'victory_malt': {
    name: 'Victory Malt',
    type: 'Specialty Malt',
    ppg: 34,
    lovibond: 28,
    maxPercent: 15,
    description: 'Toasty, nutty flavor similar to Biscuit. American version.',
    origin: 'USA',
    requiresMash: true,
  },
  'aromatic_malt': {
    name: 'Aromatic Malt',
    type: 'Specialty Malt',
    ppg: 36,
    lovibond: 26,
    maxPercent: 20,
    description: 'Intense malt aroma, honey-like sweetness. Use in Belgian styles.',
    origin: 'Belgium',
    requiresMash: true,
  },
  'honey_malt': {
    name: 'Honey Malt',
    type: 'Specialty Malt',
    ppg: 37,
    lovibond: 25,
    maxPercent: 20,
    description: 'Intense honey sweetness. Use sparingly for unique character.',
    origin: 'Canada',
    requiresMash: true,
  },
  'melanoidin_malt': {
    name: 'Melanoidin Malt',
    type: 'Specialty Malt',
    ppg: 37,
    lovibond: 30,
    maxPercent: 20,
    description: 'Red color, rich malt flavor. Simulates decoction mash character.',
    origin: 'Germany',
    requiresMash: true,
  },
  'special_b': {
    name: 'Special B',
    type: 'Specialty Malt',
    ppg: 31,
    lovibond: 180,
    maxPercent: 10,
    description: 'Dark Belgian malt. Raisin, plum, dark fruit flavors. Use in Dubbels, Quads.',
    origin: 'Belgium',
    requiresMash: true,
  },
  'smoked_malt': {
    name: 'Smoked Malt (Rauchmalz)',
    type: 'Specialty Malt',
    ppg: 37,
    lovibond: 3,
    maxPercent: 100,
    description: 'Beechwood-smoked. Essential for Rauchbiers, accent in others.',
    origin: 'Germany',
    requiresMash: true,
  },
  'peated_malt': {
    name: 'Peated Malt',
    type: 'Specialty Malt',
    ppg: 34,
    lovibond: 3,
    maxPercent: 20,
    description: 'Intense peat smoke flavor. Use very sparingly.',
    origin: 'Scotland',
    requiresMash: true,
  },
  'acidulated_malt': {
    name: 'Acidulated Malt',
    type: 'Specialty Malt',
    ppg: 27,
    lovibond: 2,
    maxPercent: 10,
    description: 'Lowers mash pH naturally. Use 1% = ~0.1 pH drop.',
    origin: 'Germany',
    requiresMash: true,
  },

  // ============================================
  // CRYSTAL/CARAMEL MALTS
  // ============================================
  'crystal_10': {
    name: 'Crystal 10L',
    type: 'Crystal/Caramel',
    ppg: 35,
    lovibond: 10,
    maxPercent: 20,
    description: 'Light caramel sweetness, honey notes. Adds body without heavy color.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'crystal_20': {
    name: 'Crystal 20L',
    type: 'Crystal/Caramel',
    ppg: 35,
    lovibond: 20,
    maxPercent: 20,
    description: 'Light caramel, slight toffee. Great for Pale Ales.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'crystal_40': {
    name: 'Crystal 40L',
    type: 'Crystal/Caramel',
    ppg: 34,
    lovibond: 40,
    maxPercent: 20,
    description: 'Medium caramel, amber color. Classic crystal malt.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'crystal_60': {
    name: 'Crystal 60L',
    type: 'Crystal/Caramel',
    ppg: 34,
    lovibond: 60,
    maxPercent: 20,
    description: 'Pronounced caramel, reddish hue. Popular in American Ambers.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'crystal_80': {
    name: 'Crystal 80L',
    type: 'Crystal/Caramel',
    ppg: 33,
    lovibond: 80,
    maxPercent: 15,
    description: 'Dark caramel, slight burnt sugar notes.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'crystal_120': {
    name: 'Crystal 120L',
    type: 'Crystal/Caramel',
    ppg: 32,
    lovibond: 120,
    maxPercent: 10,
    description: 'Dark burnt caramel, raisin-like sweetness.',
    origin: 'USA/UK',
    requiresMash: false,
  },
  'caramunich': {
    name: 'Caramunich',
    type: 'Crystal/Caramel',
    ppg: 34,
    lovibond: 60,
    maxPercent: 15,
    description: 'German-style caramel malt. Toffee and bready notes.',
    origin: 'Germany',
    requiresMash: false,
  },
  'carapils': {
    name: 'Carapils/Dextrine',
    type: 'Crystal/Caramel',
    ppg: 33,
    lovibond: 2,
    maxPercent: 20,
    description: 'Adds body and head retention without flavor or color.',
    origin: 'USA/Germany',
    requiresMash: false,
  },

  // ============================================
  // ROASTED MALTS
  // ============================================
  'chocolate_malt': {
    name: 'Chocolate Malt',
    type: 'Roasted',
    ppg: 28,
    lovibond: 350,
    maxPercent: 10,
    description: 'Dark, roasted chocolate flavor. Foundation of Porters.',
    origin: 'UK/USA',
    requiresMash: false,
  },
  'pale_chocolate': {
    name: 'Pale Chocolate Malt',
    type: 'Roasted',
    ppg: 30,
    lovibond: 225,
    maxPercent: 10,
    description: 'Lighter roast, coffee and cocoa notes without harshness.',
    origin: 'UK',
    requiresMash: false,
  },
  'black_patent': {
    name: 'Black Patent Malt',
    type: 'Roasted',
    ppg: 25,
    lovibond: 525,
    maxPercent: 5,
    description: 'Most intense roast. Sharp, burnt flavor. Use sparingly.',
    origin: 'UK/USA',
    requiresMash: false,
  },
  'roasted_barley': {
    name: 'Roasted Barley',
    type: 'Roasted',
    ppg: 25,
    lovibond: 500,
    maxPercent: 10,
    description: 'Unmalted. Dry, coffee-like roast. Essential for Irish Stouts.',
    origin: 'UK',
    requiresMash: false,
  },
  'black_barley': {
    name: 'Black Barley',
    type: 'Roasted',
    ppg: 25,
    lovibond: 525,
    maxPercent: 5,
    description: 'Similar to roasted barley but maltier. Stouts and Porters.',
    origin: 'UK/USA',
    requiresMash: false,
  },
  'carafa_i': {
    name: 'Carafa I',
    type: 'Roasted',
    ppg: 32,
    lovibond: 300,
    maxPercent: 5,
    description: 'Dehusked dark malt. Color without harsh roast bitterness.',
    origin: 'Germany',
    requiresMash: false,
  },
  'carafa_ii': {
    name: 'Carafa II',
    type: 'Roasted',
    ppg: 31,
    lovibond: 425,
    maxPercent: 5,
    description: 'Darker than Carafa I. Smooth dark color.',
    origin: 'Germany',
    requiresMash: false,
  },
  'carafa_iii': {
    name: 'Carafa III',
    type: 'Roasted',
    ppg: 30,
    lovibond: 525,
    maxPercent: 5,
    description: 'Darkest Carafa. Maximum color, minimal harshness.',
    origin: 'Germany',
    requiresMash: false,
  },
  'midnight_wheat': {
    name: 'Midnight Wheat',
    type: 'Roasted',
    ppg: 30,
    lovibond: 550,
    maxPercent: 10,
    description: 'Dehusked roasted wheat. Smooth dark color for any style.',
    origin: 'USA',
    requiresMash: false,
  },

  // ============================================
  // ADJUNCTS
  // ============================================
  'flaked_oats': {
    name: 'Flaked Oats',
    type: 'Adjunct',
    ppg: 33,
    lovibond: 1,
    maxPercent: 30,
    description: 'Silky body, haze, creamy mouthfeel. Essential for NEIPAs and Stouts.',
    origin: 'USA',
    requiresMash: true,
  },
  'flaked_wheat': {
    name: 'Flaked Wheat',
    type: 'Adjunct',
    ppg: 35,
    lovibond: 1.5,
    maxPercent: 40,
    description: 'Haze, head retention, wheaty flavor. Witbiers and Hefeweizens.',
    origin: 'USA',
    requiresMash: true,
  },
  'flaked_barley': {
    name: 'Flaked Barley',
    type: 'Adjunct',
    ppg: 32,
    lovibond: 1.5,
    maxPercent: 20,
    description: 'Body, head retention. Used in Irish Stouts.',
    origin: 'USA',
    requiresMash: true,
  },
  'flaked_corn': {
    name: 'Flaked Corn (Maize)',
    type: 'Adjunct',
    ppg: 39,
    lovibond: 0.5,
    maxPercent: 40,
    description: 'Lightens body, adds subtle sweetness. American Lagers, Cream Ales.',
    origin: 'USA',
    requiresMash: true,
  },
  'flaked_rice': {
    name: 'Flaked Rice',
    type: 'Adjunct',
    ppg: 40,
    lovibond: 0.5,
    maxPercent: 40,
    description: 'Very neutral. Lightens body significantly. American Light Lagers.',
    origin: 'USA',
    requiresMash: true,
  },
  'rice_hulls': {
    name: 'Rice Hulls',
    type: 'Adjunct',
    ppg: 0,
    lovibond: 0,
    maxPercent: 10,
    description: 'No flavor/fermentables. Prevents stuck mashes with wheat/oats.',
    origin: 'USA',
    requiresMash: false,
  },
  'torrified_wheat': {
    name: 'Torrified Wheat',
    type: 'Adjunct',
    ppg: 36,
    lovibond: 1.5,
    maxPercent: 40,
    description: 'Puffed wheat. Head retention and haze. Requires mashing.',
    origin: 'UK',
    requiresMash: true,
  },

  // ============================================
  // SUGARS
  // ============================================
  'corn_sugar': {
    name: 'Corn Sugar (Dextrose)',
    type: 'Sugar',
    ppg: 46,
    lovibond: 0,
    maxPercent: 20,
    description: '100% fermentable. Lightens body, increases ABV. Priming sugar.',
    origin: 'USA',
    requiresMash: false,
  },
  'table_sugar': {
    name: 'Table Sugar (Sucrose)',
    type: 'Sugar',
    ppg: 46,
    lovibond: 0,
    maxPercent: 20,
    description: '100% fermentable. Use for Belgian styles and high gravity beers.',
    origin: 'Various',
    requiresMash: false,
  },
  'brown_sugar': {
    name: 'Brown Sugar',
    type: 'Sugar',
    ppg: 46,
    lovibond: 50,
    maxPercent: 10,
    description: 'Molasses notes. Use in Brown Ales, Old Ales.',
    origin: 'Various',
    requiresMash: false,
  },
  'belgian_candi_clear': {
    name: 'Belgian Candi Sugar (Clear)',
    type: 'Sugar',
    ppg: 36,
    lovibond: 0,
    maxPercent: 20,
    description: 'Inverted sugar. Highly fermentable, dry finish for Belgian styles.',
    origin: 'Belgium',
    requiresMash: false,
  },
  'belgian_candi_dark': {
    name: 'Belgian Candi Sugar (Dark)',
    type: 'Sugar',
    ppg: 36,
    lovibond: 275,
    maxPercent: 20,
    description: 'Dark caramelized sugar. Dubbels, Quads - dark fruit, rum notes.',
    origin: 'Belgium',
    requiresMash: false,
  },
  'honey': {
    name: 'Honey',
    type: 'Sugar',
    ppg: 35,
    lovibond: 2,
    maxPercent: 30,
    description: 'Delicate honey flavor when fermented. Add late or post-boil.',
    origin: 'Various',
    requiresMash: false,
  },
  'molasses': {
    name: 'Molasses',
    type: 'Sugar',
    ppg: 36,
    lovibond: 80,
    maxPercent: 5,
    description: 'Strong, distinctive flavor. Use sparingly in dark ales.',
    origin: 'Various',
    requiresMash: false,
  },
  'maple_syrup': {
    name: 'Maple Syrup',
    type: 'Sugar',
    ppg: 30,
    lovibond: 35,
    maxPercent: 15,
    description: 'Subtle maple when fermented. Add late in fermentation.',
    origin: 'USA/Canada',
    requiresMash: false,
  },
  'lactose': {
    name: 'Lactose (Milk Sugar)',
    type: 'Sugar',
    ppg: 35,
    lovibond: 0,
    maxPercent: 15,
    description: 'Unfermentable. Adds body and sweetness. Milk Stouts, Milkshake IPAs.',
    origin: 'Various',
    requiresMash: false,
  },

  // ============================================
  // EXTRACTS
  // ============================================
  'lme_light': {
    name: 'Light LME',
    type: 'Extract',
    ppg: 36,
    lovibond: 4,
    maxPercent: 100,
    description: 'Light liquid malt extract. Foundation for extract brewing.',
    origin: 'Various',
    requiresMash: false,
  },
  'lme_amber': {
    name: 'Amber LME',
    type: 'Extract',
    ppg: 36,
    lovibond: 10,
    maxPercent: 100,
    description: 'Medium color liquid extract. Good for Ambers and Browns.',
    origin: 'Various',
    requiresMash: false,
  },
  'lme_dark': {
    name: 'Dark LME',
    type: 'Extract',
    ppg: 36,
    lovibond: 30,
    maxPercent: 100,
    description: 'Dark liquid extract for Stouts and Porters.',
    origin: 'Various',
    requiresMash: false,
  },
  'dme_light': {
    name: 'Light DME',
    type: 'Dry Extract',
    ppg: 44,
    lovibond: 4,
    maxPercent: 100,
    description: 'Light dry malt extract. Long shelf life. Yeast starters.',
    origin: 'Various',
    requiresMash: false,
  },
  'dme_amber': {
    name: 'Amber DME',
    type: 'Dry Extract',
    ppg: 44,
    lovibond: 10,
    maxPercent: 100,
    description: 'Medium color dry extract.',
    origin: 'Various',
    requiresMash: false,
  },
  'dme_dark': {
    name: 'Dark DME',
    type: 'Dry Extract',
    ppg: 44,
    lovibond: 30,
    maxPercent: 100,
    description: 'Dark dry malt extract.',
    origin: 'Various',
    requiresMash: false,
  },
  'wheat_dme': {
    name: 'Wheat DME',
    type: 'Dry Extract',
    ppg: 44,
    lovibond: 3,
    maxPercent: 100,
    description: '65% wheat, 35% barley. For wheat beers in extract brewing.',
    origin: 'Various',
    requiresMash: false,
  },
};

/**
 * Get grain by key
 */
export function getGrain(key: string): GrainData | undefined {
  return GRAIN_DATABASE[key];
}

/**
 * Search grains by name
 */
export function searchGrains(query: string): GrainData[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(GRAIN_DATABASE).filter(grain =>
    grain.name.toLowerCase().includes(lowerQuery) ||
    grain.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get grains by type
 */
export function getGrainsByType(type: GrainData['type']): GrainData[] {
  return Object.values(GRAIN_DATABASE).filter(grain => grain.type === type);
}

/**
 * Get all grain names for autocomplete
 */
export function getGrainNames(): string[] {
  return Object.values(GRAIN_DATABASE).map(grain => grain.name);
}
