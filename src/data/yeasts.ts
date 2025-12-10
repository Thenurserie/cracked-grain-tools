/**
 * Yeast Database
 * Strain information, attenuation, temperature ranges, and characteristics
 * 
 * The Cracked Grain - Bryant, AR
 */

export interface YeastData {
  name: string;
  lab: string;
  code: string;
  type: 'Ale' | 'Lager' | 'Wheat' | 'Belgian' | 'Wine' | 'Wild';
  form: 'Liquid' | 'Dry';
  attenuation: { min: number; max: number }; // percentage
  temperature: { min: number; max: number }; // °F
  flocculation: 'Low' | 'Medium' | 'High' | 'Very High';
  alcoholTolerance: 'Low' | 'Medium' | 'High' | 'Very High';
  description: string;
  flavor: string[];
  styles: string[];
}

export const YEAST_DATABASE: Record<string, YeastData> = {
  // ============================================
  // WHITE LABS - ALE YEASTS
  // ============================================
  'wlp001': {
    name: 'California Ale',
    lab: 'White Labs',
    code: 'WLP001',
    type: 'Ale',
    form: 'Liquid',
    attenuation: { min: 73, max: 80 },
    temperature: { min: 68, max: 73 },
    flocculation: 'Medium',
    alcoholTolerance: 'High',
    description: 'The most popular ale yeast. Clean, neutral character. American classic.',
    flavor: ['Clean', 'Neutral', 'Crisp'],
    styles: ['American Pale Ale', 'American IPA', 'Blonde Ale', 'Cream Ale'],
  },
  'wlp002': {
    name: 'English Ale',
    lab: 'White Labs',
    code: 'WLP002',
    type: 'Ale',
    form: 'Liquid',
    attenuation: { min: 63, max: 70 },
    temperature: { min: 65, max: 68 },
    flocculation: 'Very High',
    alcoholTolerance: 'Medium',
    description: 'Classic English strain. Fruity, malty, great for bitters and ESBs.',
    flavor: ['Fruity', 'Malty', 'Esters'],
    styles: ['English Bitter', 'ESB', 'English IPA', 'Mild'],
  },
  'wlp004': {
    name: 'Irish Ale',
    lab: 'White Labs',
    code: 'WLP004',
    type: 'Ale',
    form: 'Liquid',
    attenuation: { min: 69, max: 74 },
    temperature: { min: 65, max: 68 },
    flocculation: 'High',
    alcoholTolerance: 'High',
    description: 'Dry, crisp finish. Great for stouts and red ales.',
    flavor: ['Clean', 'Dry', 'Slightly Fruity'],
    styles: ['Irish Stout', 'Irish Red', 'Dry Stout', 'Porter'],
  },
  'wlp007': {
    name: 'Dry English Ale',
    lab: 'White Labs',
    code: 'WLP007',
    type: 'Ale',
    form: 'Liquid',
    attenuation: { min: 70, max: 80 },
    temperature: { min: 65, max: 70 },
    flocculation: 'High',
    alcoholTolerance: 'Medium',
    description: 'Clean, dry finish. Good for highly attenuated beers.',
    flavor: ['Clean', 'Dry', 'Neutral'],
    styles: ['English Bitter', 'British Golden', 'American Pale'],
  },
  'wlp051': {
    name: 'California V Ale',
    lab: 'White Labs',
    code: 'WLP051',
    type: 'Ale',
    form: 'Liquid',
    attenuation: { min: 70, max: 75 },
    temperature: { min: 66, max: 70 },
    flocculation: 'Medium High',
    alcoholTolerance: 'High',
    description: 'Clean like WLP001 but slightly more fruity esters.',
    flavor: ['Clean', 'Light Fruit', 'Crisp'],
    styles: ['American IPA', 'Pale Ale', 'Double IPA'],
  },

  // ============================================
  // WHITE LABS - LAGER YEASTS
  // ============================================
  'wlp800': {
    name: 'Pilsner Lager',
    lab: 'White Labs',
    code: 'WLP800',
    type: 'Lager',
    form: 'Liquid',
    attenuation: { min: 72, max: 77 },
    temperature: { min: 50, max: 55 },
    flocculation: 'Medium',
    alcoholTolerance: 'Medium',
    description: 'Classic Czech lager strain. Dry finish with subtle maltiness.',
    flavor: ['Clean', 'Malty', 'Crisp'],
    styles: ['Czech Pilsner', 'Bohemian Pilsner'],
  },
  'wlp830': {
    name: 'German Lager',
    lab: 'White Labs',
    code: 'WLP830',
    type: 'Lager',
    form: 'Liquid',
    attenuation: { min: 74, max: 79 },
    temperature: { min: 50, max: 55 },
    flocculation: 'Medium',
    alcoholTolerance: 'Medium',
    description: 'Most popular German lager strain. Clean, malty character.',
    flavor: ['Clean', 'Malty', 'Balanced'],
    styles: ['German Pilsner', 'Helles', 'Dunkel', 'Schwarzbier'],
  },
  'wlp838': {
    name: 'Southern German Lager',
    lab: 'White Labs',
    code: 'WLP838',
    type: 'Lager',
    form: 'Liquid',
    attenuation: { min: 68, max: 76 },
    temperature: { min: 50, max: 55 },
    flocculation: 'Medium',
    alcoholTolerance: 'Medium',
    description: 'Malt-forward lager strain. Great for Oktoberfests and Bocks.',
    flavor: ['Malty', 'Rich', 'Balanced'],
    styles: ['Oktoberfest', 'Märzen', 'Bock', 'Doppelbock'],
  },

  // ============================================
  // WHITE LABS - WHEAT & BELGIAN
  // ============================================
  'wlp300': {
    name: 'Hefeweizen Ale',
    lab: 'White Labs',
    code: 'WLP300',
    type: 'Wheat',
    form: 'Liquid',
    attenuation: { min: 72, max: 76 },
    temperature: { min: 68, max: 72 },
    flocculation: 'Low',
    alcoholTolerance: 'Medium',
    description: 'Classic Bavarian wheat strain. Banana and clove character.',
    flavor: ['Banana', 'Clove', 'Fruity'],
    styles: ['Hefeweizen', 'Dunkelweizen', 'Weizenbock'],
  },
  'wlp400': {
    name: 'Belgian Wit Ale',
    lab: 'White Labs',
    code: 'WLP400',
    type: 'Belgian',
    form: 'Liquid',
    attenuation: { min: 74, max: 78 },
    temperature: { min: 67, max: 74 },
    flocculation: 'Low',
    alcoholTolerance: 'Medium',
    description: 'Spicy, phenolic character. Perfect for Witbiers.',
    flavor: ['Spicy', 'Citrus', 'Phenolic'],
    styles: ['Witbier', 'Belgian Pale', 'Belgian Wheat'],
  },
  'wlp500': {
    name: 'Trappist Ale',
    lab: 'White Labs',
    code: 'WLP500',
    type: 'Belgian',
    form: 'Liquid',
    attenuation: { min: 75, max: 80 },
    temperature: { min: 65, max: 72 },
    flocculation: 'Medium',
    alcoholTolerance: 'High',
    description: 'From Chimay. Fruity, phenolic. Great for Dubbels and Tripels.',
    flavor: ['Fruity', 'Spicy', 'Complex'],
    styles: ['Belgian Dubbel', 'Belgian Tripel', 'Belgian Strong'],
  },
  'wlp530': {
    name: 'Abbey Ale',
    lab: 'White Labs',
    code: 'WLP530',
    type: 'Belgian',
    form: 'Liquid',
    attenuation: { min: 75, max: 80 },
    temperature: { min: 66, max: 72 },
    flocculation: 'Medium High',
    alcoholTolerance: 'High',
    description: 'From Westmalle. Dry, fruity, great attenuation.',
    flavor: ['Dry', 'Fruity', 'Phenolic'],
    styles: ['Belgian Tripel', 'Belgian Golden Strong', 'Belgian Dubbel'],
  },
  'wlp550': {
    name: 'Belgian Ale',
    lab: 'White Labs',
    code: 'WLP550',
    type: 'Belgian',
    form: 'Liquid',
    attenuation: { min: 78, max: 85 },
    temperature: { min: 68, max: 78 },
    flocculation: 'Medium',
    alcoholTolerance: 'High',
    description: 'From Achouffe. Spicy, peppery, very dry.',
    flavor: ['Spicy', 'Peppery', 'Dry'],
    styles: ['Belgian Pale', 'Belgian IPA', 'Saison'],
  },
  'wlp565': {
    name: 'Belgian Saison I',
    lab: 'White Labs',
    code: 'WLP565',
    type: 'Belgian',
    form: 'Liquid',
    attenuation: { min: 65, max: 75 },
    temperature: { min: 68, max: 75 },
    flocculation: 'Medium',
    alcoholTolerance: 'Medium',
    description: 'From Dupont. Classic saison character, earthy and spicy.',
    flavor: ['Earthy', 'Spicy', 'Fruity'],
    styles: ['Saison', 'Farmhouse Ale', 'Grisette'],
  },

  // ============================================
  // FERMENTIS - DRY YEASTS
  // ============================================
  'us05': {
    name: 'Safale US-05',
    lab: 'Fermentis',
    code: 'US-05',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 72, max: 78 },
    temperature: { min: 64, max: 72 },
    flocculation: 'Medium',
    alcoholTolerance: 'High',
    description: 'Most popular dry yeast. Clean American ale character. Same profile as WLP001.',
    flavor: ['Clean', 'Neutral', 'Crisp'],
    styles: ['American Pale Ale', 'American IPA', 'American Wheat', 'Blonde Ale'],
  },
  's04': {
    name: 'Safale S-04',
    lab: 'Fermentis',
    code: 'S-04',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 69, max: 75 },
    temperature: { min: 64, max: 75 },
    flocculation: 'High',
    alcoholTolerance: 'Medium',
    description: 'English ale strain. Fast fermenter, clear beer, fruity.',
    flavor: ['Fruity', 'Esters', 'Malty'],
    styles: ['English Bitter', 'Porter', 'Stout', 'Brown Ale'],
  },
  's33': {
    name: 'Safale S-33',
    lab: 'Fermentis',
    code: 'S-33',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 68, max: 72 },
    temperature: { min: 64, max: 75 },
    flocculation: 'Low',
    alcoholTolerance: 'High',
    description: 'General purpose ale yeast. Slightly fruity with good balance.',
    flavor: ['Fruity', 'Balanced', 'Full-bodied'],
    styles: ['Belgian Ale', 'Wheat Beer', 'Blonde Ale'],
  },
  'wb06': {
    name: 'Safbrew WB-06',
    lab: 'Fermentis',
    code: 'WB-06',
    type: 'Wheat',
    form: 'Dry',
    attenuation: { min: 70, max: 75 },
    temperature: { min: 64, max: 75 },
    flocculation: 'Low',
    alcoholTolerance: 'Medium',
    description: 'Specialty wheat beer strain. Banana and clove notes.',
    flavor: ['Banana', 'Clove', 'Phenolic'],
    styles: ['Hefeweizen', 'Dunkelweizen', 'Wheat Beer'],
  },
  't58': {
    name: 'Safbrew T-58',
    lab: 'Fermentis',
    code: 'T-58',
    type: 'Belgian',
    form: 'Dry',
    attenuation: { min: 70, max: 75 },
    temperature: { min: 64, max: 77 },
    flocculation: 'Low',
    alcoholTolerance: 'High',
    description: 'Belgian specialty yeast. Spicy, fruity with complex flavors.',
    flavor: ['Spicy', 'Fruity', 'Peppery'],
    styles: ['Belgian Blonde', 'Belgian Golden', 'Saison'],
  },
  'be256': {
    name: 'Safbrew BE-256',
    lab: 'Fermentis',
    code: 'BE-256',
    type: 'Belgian',
    form: 'Dry',
    attenuation: { min: 82, max: 86 },
    temperature: { min: 59, max: 68 },
    flocculation: 'High',
    alcoholTolerance: 'Very High',
    description: 'High attenuation Belgian strain. Fruity, dry, from Abbaye de Naumur.',
    flavor: ['Fruity', 'Dry', 'Complex'],
    styles: ['Belgian Tripel', 'Belgian Strong', 'Abbey Ale'],
  },
  'w34_70': {
    name: 'Saflager W-34/70',
    lab: 'Fermentis',
    code: 'W-34/70',
    type: 'Lager',
    form: 'Dry',
    attenuation: { min: 74, max: 80 },
    temperature: { min: 48, max: 59 },
    flocculation: 'High',
    alcoholTolerance: 'High',
    description: 'Most popular dry lager yeast. Clean, German lager character.',
    flavor: ['Clean', 'Malty', 'Crisp'],
    styles: ['German Pilsner', 'Helles', 'Märzen', 'Dunkel'],
  },
  's23': {
    name: 'Saflager S-23',
    lab: 'Fermentis',
    code: 'S-23',
    type: 'Lager',
    form: 'Dry',
    attenuation: { min: 71, max: 77 },
    temperature: { min: 53, max: 59 },
    flocculation: 'High',
    alcoholTolerance: 'Medium',
    description: 'German lager strain. Fruity notes at higher temps.',
    flavor: ['Clean', 'Fruity', 'Malty'],
    styles: ['German Pilsner', 'Dortmunder', 'German Lager'],
  },

  // ============================================
  // LALLEMAND - DRY YEASTS
  // ============================================
  'nottingham': {
    name: 'Nottingham',
    lab: 'Lallemand',
    code: 'Nottingham',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 77, max: 82 },
    temperature: { min: 57, max: 70 },
    flocculation: 'High',
    alcoholTolerance: 'High',
    description: 'Versatile English strain. Clean, dry, can ferment cool.',
    flavor: ['Clean', 'Dry', 'Neutral'],
    styles: ['English Bitter', 'Pale Ale', 'Lager-like Ales'],
  },
  'windsor': {
    name: 'Windsor',
    lab: 'Lallemand',
    code: 'Windsor',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 67, max: 72 },
    temperature: { min: 64, max: 75 },
    flocculation: 'Medium',
    alcoholTolerance: 'Medium',
    description: 'British-style yeast. Fruity esters, full bodied.',
    flavor: ['Fruity', 'Esters', 'Full'],
    styles: ['English Bitter', 'Brown Ale', 'Porter'],
  },
  'london_esb': {
    name: 'London ESB',
    lab: 'Lallemand',
    code: 'London ESB',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 67, max: 71 },
    temperature: { min: 64, max: 72 },
    flocculation: 'High',
    alcoholTolerance: 'Medium',
    description: 'Traditional English strain. Mineral, slightly fruity.',
    flavor: ['Mineral', 'Fruity', 'Malty'],
    styles: ['ESB', 'English Bitter', 'English IPA'],
  },
  'belle_saison': {
    name: 'Belle Saison',
    lab: 'Lallemand',
    code: 'Belle Saison',
    type: 'Belgian',
    form: 'Dry',
    attenuation: { min: 85, max: 95 },
    temperature: { min: 59, max: 95 },
    flocculation: 'Low',
    alcoholTolerance: 'Very High',
    description: 'Extremely high attenuation saison strain. Spicy, fruity, bone dry.',
    flavor: ['Spicy', 'Fruity', 'Dry'],
    styles: ['Saison', 'Farmhouse Ale', 'Belgian Table Beer'],
  },
  'abbaye': {
    name: 'Abbaye',
    lab: 'Lallemand',
    code: 'Abbaye',
    type: 'Belgian',
    form: 'Dry',
    attenuation: { min: 76, max: 82 },
    temperature: { min: 63, max: 77 },
    flocculation: 'Medium',
    alcoholTolerance: 'Very High',
    description: 'Belgian abbey strain. Fruity, spicy, high gravity tolerant.',
    flavor: ['Fruity', 'Spicy', 'Complex'],
    styles: ['Belgian Dubbel', 'Belgian Tripel', 'Belgian Strong'],
  },
  'verdant_ipa': {
    name: 'Verdant IPA',
    lab: 'Lallemand',
    code: 'Verdant IPA',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 72, max: 78 },
    temperature: { min: 64, max: 72 },
    flocculation: 'Low',
    alcoholTolerance: 'Medium',
    description: 'Developed with Verdant Brewing. Haze-producing, fruity esters.',
    flavor: ['Fruity', 'Stone Fruit', 'Tropical'],
    styles: ['NEIPA', 'Hazy IPA', 'Session IPA'],
  },
  'voss_kveik': {
    name: 'Voss Kveik',
    lab: 'Lallemand',
    code: 'Voss Kveik',
    type: 'Ale',
    form: 'Dry',
    attenuation: { min: 75, max: 82 },
    temperature: { min: 77, max: 98 },
    flocculation: 'Very High',
    alcoholTolerance: 'High',
    description: 'Norwegian farmhouse strain. Ferments very hot with orange/citrus character.',
    flavor: ['Orange', 'Citrus', 'Clean'],
    styles: ['Norwegian Farmhouse', 'IPA', 'Pale Ale', 'Quick Ferments'],
  },
};

/**
 * Get yeast by key
 */
export function getYeast(key: string): YeastData | undefined {
  return YEAST_DATABASE[key];
}

/**
 * Search yeasts by name or lab
 */
export function searchYeasts(query: string): YeastData[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(YEAST_DATABASE).filter(yeast =>
    yeast.name.toLowerCase().includes(lowerQuery) ||
    yeast.lab.toLowerCase().includes(lowerQuery) ||
    yeast.code.toLowerCase().includes(lowerQuery) ||
    yeast.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get yeasts by type
 */
export function getYeastsByType(type: YeastData['type']): YeastData[] {
  return Object.values(YEAST_DATABASE).filter(yeast => yeast.type === type);
}

/**
 * Get yeasts by form
 */
export function getYeastsByForm(form: 'Liquid' | 'Dry'): YeastData[] {
  return Object.values(YEAST_DATABASE).filter(yeast => yeast.form === form);
}

/**
 * Get yeasts by style
 */
export function getYeastsByStyle(style: string): YeastData[] {
  const lowerStyle = style.toLowerCase();
  return Object.values(YEAST_DATABASE).filter(yeast =>
    yeast.styles.some(s => s.toLowerCase().includes(lowerStyle))
  );
}

/**
 * Get all yeast names for autocomplete
 */
export function getYeastNames(): string[] {
  return Object.values(YEAST_DATABASE).map(yeast => `${yeast.lab} ${yeast.name} (${yeast.code})`);
}

/**
 * Get average attenuation for a yeast
 */
export function getAverageAttenuation(yeastKey: string): number {
  const yeast = YEAST_DATABASE[yeastKey];
  if (!yeast) return 75; // Default
  return (yeast.attenuation.min + yeast.attenuation.max) / 2;
}
