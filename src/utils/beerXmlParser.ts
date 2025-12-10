/**
 * BeerXML Parser & Generator
 * Supports BeerXML 1.0 standard used by BeerSmith, Brewfather, Brewer's Friend
 * 
 * The Cracked Grain - Bryant, AR
 */

import type { Recipe, Fermentable, Hop, Yeast, MashStep } from '../types/recipe';

// ============================================
// BEERXML PARSER
// ============================================

/**
 * Parse BeerXML string into Recipe objects
 * @param xmlString BeerXML content
 * @returns Array of parsed recipes
 */
export function parseBeerXML(xmlString: string): Recipe[] {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  
  // Check for parsing errors
  const parseError = xmlDoc.querySelector('parsererror');
  if (parseError) {
    throw new Error('Invalid BeerXML format');
  }
  
  const recipeElements = xmlDoc.getElementsByTagName('RECIPE');
  const recipes: Recipe[] = [];
  
  for (let i = 0; i < recipeElements.length; i++) {
    const recipeEl = recipeElements[i];
    
    try {
      const recipe = parseRecipeElement(recipeEl);
      recipes.push(recipe);
    } catch (e) {
      console.error(`Failed to parse recipe ${i + 1}:`, e);
    }
  }
  
  return recipes;
}

/**
 * Parse a single RECIPE element
 */
function parseRecipeElement(recipeEl: Element): Recipe {
  return {
    id: generateId(),
    name: getTagValue(recipeEl, 'NAME') || 'Untitled Recipe',
    version: parseInt(getTagValue(recipeEl, 'VERSION') || '1'),
    type: getTagValue(recipeEl, 'TYPE') as 'Extract' | 'Partial Mash' | 'All Grain' || 'All Grain',
    style: parseStyle(recipeEl.querySelector('STYLE')),
    brewer: getTagValue(recipeEl, 'BREWER') || '',
    batchSize: litersToGallons(parseFloat(getTagValue(recipeEl, 'BATCH_SIZE') || '19')),
    boilSize: litersToGallons(parseFloat(getTagValue(recipeEl, 'BOIL_SIZE') || '23')),
    boilTime: parseInt(getTagValue(recipeEl, 'BOIL_TIME') || '60'),
    efficiency: parseFloat(getTagValue(recipeEl, 'EFFICIENCY') || '75'),
    fermentables: parseFermentables(recipeEl),
    hops: parseHops(recipeEl),
    yeast: parseYeast(recipeEl),
    miscs: parseMiscs(recipeEl),
    waters: parseWaters(recipeEl),
    mash: parseMash(recipeEl),
    notes: getTagValue(recipeEl, 'NOTES') || '',
    tasteNotes: getTagValue(recipeEl, 'TASTE_NOTES') || '',
    tasteRating: parseFloat(getTagValue(recipeEl, 'TASTE_RATING') || '0'),
    og: parseFloat(getTagValue(recipeEl, 'OG') || getTagValue(recipeEl, 'EST_OG') || '1.050'),
    fg: parseFloat(getTagValue(recipeEl, 'FG') || getTagValue(recipeEl, 'EST_FG') || '1.010'),
    fermentationStages: parseInt(getTagValue(recipeEl, 'FERMENTATION_STAGES') || '1'),
    primaryAge: parseInt(getTagValue(recipeEl, 'PRIMARY_AGE') || '14'),
    primaryTemp: celsiusToFahrenheit(parseFloat(getTagValue(recipeEl, 'PRIMARY_TEMP') || '20')),
    secondaryAge: parseInt(getTagValue(recipeEl, 'SECONDARY_AGE') || '0'),
    secondaryTemp: celsiusToFahrenheit(parseFloat(getTagValue(recipeEl, 'SECONDARY_TEMP') || '20')),
    carbonation: parseFloat(getTagValue(recipeEl, 'CARBONATION') || '2.4'),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Parse STYLE element
 */
function parseStyle(styleEl: Element | null): Recipe['style'] {
  if (!styleEl) {
    return {
      name: 'Unknown Style',
      category: 'Other',
      categoryNumber: '0',
      styleLetter: 'A',
      styleGuide: 'BJCP',
      type: 'Ale',
    };
  }
  
  return {
    name: getTagValue(styleEl, 'NAME') || 'Unknown Style',
    category: getTagValue(styleEl, 'CATEGORY') || 'Other',
    categoryNumber: getTagValue(styleEl, 'CATEGORY_NUMBER') || '0',
    styleLetter: getTagValue(styleEl, 'STYLE_LETTER') || 'A',
    styleGuide: getTagValue(styleEl, 'STYLE_GUIDE') || 'BJCP',
    type: getTagValue(styleEl, 'TYPE') as 'Ale' | 'Lager' | 'Mixed' || 'Ale',
    ogMin: parseFloat(getTagValue(styleEl, 'OG_MIN') || '1.040'),
    ogMax: parseFloat(getTagValue(styleEl, 'OG_MAX') || '1.060'),
    fgMin: parseFloat(getTagValue(styleEl, 'FG_MIN') || '1.008'),
    fgMax: parseFloat(getTagValue(styleEl, 'FG_MAX') || '1.014'),
    ibuMin: parseFloat(getTagValue(styleEl, 'IBU_MIN') || '20'),
    ibuMax: parseFloat(getTagValue(styleEl, 'IBU_MAX') || '40'),
    colorMin: parseFloat(getTagValue(styleEl, 'COLOR_MIN') || '4'),
    colorMax: parseFloat(getTagValue(styleEl, 'COLOR_MAX') || '10'),
    abvMin: parseFloat(getTagValue(styleEl, 'ABV_MIN') || '4.5'),
    abvMax: parseFloat(getTagValue(styleEl, 'ABV_MAX') || '6.0'),
  };
}

/**
 * Parse FERMENTABLES
 */
function parseFermentables(recipeEl: Element): Fermentable[] {
  const fermentables: Fermentable[] = [];
  const fermentableEls = recipeEl.querySelectorAll('FERMENTABLES > FERMENTABLE');
  
  fermentableEls.forEach((el) => {
    fermentables.push({
      id: generateId(),
      name: getTagValue(el, 'NAME') || 'Unknown Grain',
      type: getTagValue(el, 'TYPE') as Fermentable['type'] || 'Grain',
      amount: kgToLbs(parseFloat(getTagValue(el, 'AMOUNT') || '0')),
      yield: parseFloat(getTagValue(el, 'YIELD') || '75'),
      color: parseFloat(getTagValue(el, 'COLOR') || '2'), // Lovibond
      addAfterBoil: getTagValue(el, 'ADD_AFTER_BOIL') === 'TRUE',
      origin: getTagValue(el, 'ORIGIN') || '',
      supplier: getTagValue(el, 'SUPPLIER') || '',
      notes: getTagValue(el, 'NOTES') || '',
      potential: 1 + (parseFloat(getTagValue(el, 'YIELD') || '75') * 0.00046), // Calculate PPG
    });
  });
  
  return fermentables;
}

/**
 * Parse HOPS
 */
function parseHops(recipeEl: Element): Hop[] {
  const hops: Hop[] = [];
  const hopEls = recipeEl.querySelectorAll('HOPS > HOP');
  
  hopEls.forEach((el) => {
    hops.push({
      id: generateId(),
      name: getTagValue(el, 'NAME') || 'Unknown Hop',
      alpha: parseFloat(getTagValue(el, 'ALPHA') || '5'),
      amount: kgToOz(parseFloat(getTagValue(el, 'AMOUNT') || '0')),
      use: getTagValue(el, 'USE') as Hop['use'] || 'Boil',
      time: parseInt(getTagValue(el, 'TIME') || '60'),
      form: getTagValue(el, 'FORM') as Hop['form'] || 'Pellet',
      beta: parseFloat(getTagValue(el, 'BETA') || '4'),
      hsi: parseFloat(getTagValue(el, 'HSI') || '25'),
      origin: getTagValue(el, 'ORIGIN') || '',
      notes: getTagValue(el, 'NOTES') || '',
    });
  });
  
  return hops;
}

/**
 * Parse YEASTS
 */
function parseYeast(recipeEl: Element): Yeast | null {
  const yeastEl = recipeEl.querySelector('YEASTS > YEAST');
  
  if (!yeastEl) return null;
  
  return {
    id: generateId(),
    name: getTagValue(yeastEl, 'NAME') || 'Unknown Yeast',
    type: getTagValue(yeastEl, 'TYPE') as Yeast['type'] || 'Ale',
    form: getTagValue(yeastEl, 'FORM') as Yeast['form'] || 'Liquid',
    amount: parseFloat(getTagValue(yeastEl, 'AMOUNT') || '1'),
    amountIsWeight: getTagValue(yeastEl, 'AMOUNT_IS_WEIGHT') === 'TRUE',
    laboratory: getTagValue(yeastEl, 'LABORATORY') || '',
    productId: getTagValue(yeastEl, 'PRODUCT_ID') || '',
    minTemperature: celsiusToFahrenheit(parseFloat(getTagValue(yeastEl, 'MIN_TEMPERATURE') || '16')),
    maxTemperature: celsiusToFahrenheit(parseFloat(getTagValue(yeastEl, 'MAX_TEMPERATURE') || '22')),
    attenuation: parseFloat(getTagValue(yeastEl, 'ATTENUATION') || '75'),
    notes: getTagValue(yeastEl, 'NOTES') || '',
    flocculation: getTagValue(yeastEl, 'FLOCCULATION') as Yeast['flocculation'] || 'Medium',
  };
}

/**
 * Parse MISCS (adjuncts, fining agents, etc.)
 */
function parseMiscs(recipeEl: Element): any[] {
  const miscs: any[] = [];
  const miscEls = recipeEl.querySelectorAll('MISCS > MISC');
  
  miscEls.forEach((el) => {
    miscs.push({
      id: generateId(),
      name: getTagValue(el, 'NAME') || 'Unknown',
      type: getTagValue(el, 'TYPE') || 'Other',
      use: getTagValue(el, 'USE') || 'Boil',
      time: parseInt(getTagValue(el, 'TIME') || '0'),
      amount: parseFloat(getTagValue(el, 'AMOUNT') || '0'),
      amountIsWeight: getTagValue(el, 'AMOUNT_IS_WEIGHT') === 'TRUE',
      notes: getTagValue(el, 'NOTES') || '',
    });
  });
  
  return miscs;
}

/**
 * Parse WATERS
 */
function parseWaters(recipeEl: Element): any[] {
  const waters: any[] = [];
  const waterEls = recipeEl.querySelectorAll('WATERS > WATER');
  
  waterEls.forEach((el) => {
    waters.push({
      id: generateId(),
      name: getTagValue(el, 'NAME') || 'Unknown',
      amount: litersToGallons(parseFloat(getTagValue(el, 'AMOUNT') || '0')),
      calcium: parseFloat(getTagValue(el, 'CALCIUM') || '0'),
      magnesium: parseFloat(getTagValue(el, 'MAGNESIUM') || '0'),
      sodium: parseFloat(getTagValue(el, 'SODIUM') || '0'),
      sulfate: parseFloat(getTagValue(el, 'SULFATE') || '0'),
      chloride: parseFloat(getTagValue(el, 'CHLORIDE') || '0'),
      bicarbonate: parseFloat(getTagValue(el, 'BICARBONATE') || '0'),
      ph: parseFloat(getTagValue(el, 'PH') || '7'),
    });
  });
  
  return waters;
}

/**
 * Parse MASH profile
 */
function parseMash(recipeEl: Element): { name: string; steps: MashStep[] } | null {
  const mashEl = recipeEl.querySelector('MASH');
  
  if (!mashEl) return null;
  
  const steps: MashStep[] = [];
  const stepEls = mashEl.querySelectorAll('MASH_STEPS > MASH_STEP');
  
  stepEls.forEach((el) => {
    steps.push({
      id: generateId(),
      name: getTagValue(el, 'NAME') || 'Mash Step',
      type: getTagValue(el, 'TYPE') as MashStep['type'] || 'Infusion',
      infuseAmount: litersToGallons(parseFloat(getTagValue(el, 'INFUSE_AMOUNT') || '0')),
      stepTemp: celsiusToFahrenheit(parseFloat(getTagValue(el, 'STEP_TEMP') || '67')),
      stepTime: parseInt(getTagValue(el, 'STEP_TIME') || '60'),
      rampTime: parseInt(getTagValue(el, 'RAMP_TIME') || '0'),
    });
  });
  
  return {
    name: getTagValue(mashEl, 'NAME') || 'Mash Profile',
    steps,
  };
}

// ============================================
// BEERXML GENERATOR
// ============================================

/**
 * Generate BeerXML string from Recipe objects
 * @param recipes Array of recipes to export
 * @returns BeerXML string
 */
export function generateBeerXML(recipes: Recipe[]): string {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<RECIPES>\n';
  
  for (const recipe of recipes) {
    xml += generateRecipeXML(recipe);
  }
  
  xml += '</RECIPES>\n';
  return xml;
}

/**
 * Generate XML for a single recipe
 */
function generateRecipeXML(recipe: Recipe): string {
  let xml = '  <RECIPE>\n';
  
  xml += `    <NAME>${escapeXml(recipe.name)}</NAME>\n`;
  xml += `    <VERSION>1</VERSION>\n`;
  xml += `    <TYPE>${recipe.type}</TYPE>\n`;
  xml += `    <BREWER>${escapeXml(recipe.brewer || '')}</BREWER>\n`;
  xml += `    <BATCH_SIZE>${gallonsToLiters(recipe.batchSize).toFixed(2)}</BATCH_SIZE>\n`;
  xml += `    <BOIL_SIZE>${gallonsToLiters(recipe.boilSize || recipe.batchSize * 1.2).toFixed(2)}</BOIL_SIZE>\n`;
  xml += `    <BOIL_TIME>${recipe.boilTime}</BOIL_TIME>\n`;
  xml += `    <EFFICIENCY>${recipe.efficiency}</EFFICIENCY>\n`;
  xml += `    <OG>${recipe.og?.toFixed(3) || '1.050'}</OG>\n`;
  xml += `    <FG>${recipe.fg?.toFixed(3) || '1.010'}</FG>\n`;
  xml += `    <NOTES>${escapeXml(recipe.notes || '')}</NOTES>\n`;
  xml += `    <CARBONATION>${recipe.carbonation || 2.4}</CARBONATION>\n`;
  
  // Style
  if (recipe.style) {
    xml += generateStyleXML(recipe.style);
  }
  
  // Fermentables
  xml += '    <FERMENTABLES>\n';
  for (const ferm of recipe.fermentables || []) {
    xml += generateFermentableXML(ferm);
  }
  xml += '    </FERMENTABLES>\n';
  
  // Hops
  xml += '    <HOPS>\n';
  for (const hop of recipe.hops || []) {
    xml += generateHopXML(hop);
  }
  xml += '    </HOPS>\n';
  
  // Yeast
  xml += '    <YEASTS>\n';
  if (recipe.yeast) {
    xml += generateYeastXML(recipe.yeast);
  }
  xml += '    </YEASTS>\n';
  
  // Mash
  if (recipe.mash) {
    xml += generateMashXML(recipe.mash);
  }
  
  xml += '  </RECIPE>\n';
  return xml;
}

function generateStyleXML(style: Recipe['style']): string {
  let xml = '    <STYLE>\n';
  xml += `      <NAME>${escapeXml(style.name)}</NAME>\n`;
  xml += `      <CATEGORY>${escapeXml(style.category)}</CATEGORY>\n`;
  xml += `      <VERSION>1</VERSION>\n`;
  xml += `      <CATEGORY_NUMBER>${style.categoryNumber}</CATEGORY_NUMBER>\n`;
  xml += `      <STYLE_LETTER>${style.styleLetter}</STYLE_LETTER>\n`;
  xml += `      <STYLE_GUIDE>${style.styleGuide}</STYLE_GUIDE>\n`;
  xml += `      <TYPE>${style.type}</TYPE>\n`;
  if (style.ogMin) xml += `      <OG_MIN>${style.ogMin}</OG_MIN>\n`;
  if (style.ogMax) xml += `      <OG_MAX>${style.ogMax}</OG_MAX>\n`;
  if (style.fgMin) xml += `      <FG_MIN>${style.fgMin}</FG_MIN>\n`;
  if (style.fgMax) xml += `      <FG_MAX>${style.fgMax}</FG_MAX>\n`;
  if (style.ibuMin) xml += `      <IBU_MIN>${style.ibuMin}</IBU_MIN>\n`;
  if (style.ibuMax) xml += `      <IBU_MAX>${style.ibuMax}</IBU_MAX>\n`;
  xml += '    </STYLE>\n';
  return xml;
}

function generateFermentableXML(ferm: Fermentable): string {
  let xml = '      <FERMENTABLE>\n';
  xml += `        <NAME>${escapeXml(ferm.name)}</NAME>\n`;
  xml += `        <VERSION>1</VERSION>\n`;
  xml += `        <TYPE>${ferm.type}</TYPE>\n`;
  xml += `        <AMOUNT>${lbsToKg(ferm.amount).toFixed(4)}</AMOUNT>\n`;
  xml += `        <YIELD>${ferm.yield}</YIELD>\n`;
  xml += `        <COLOR>${ferm.color}</COLOR>\n`;
  if (ferm.origin) xml += `        <ORIGIN>${escapeXml(ferm.origin)}</ORIGIN>\n`;
  if (ferm.supplier) xml += `        <SUPPLIER>${escapeXml(ferm.supplier)}</SUPPLIER>\n`;
  if (ferm.notes) xml += `        <NOTES>${escapeXml(ferm.notes)}</NOTES>\n`;
  xml += '      </FERMENTABLE>\n';
  return xml;
}

function generateHopXML(hop: Hop): string {
  let xml = '      <HOP>\n';
  xml += `        <NAME>${escapeXml(hop.name)}</NAME>\n`;
  xml += `        <VERSION>1</VERSION>\n`;
  xml += `        <ALPHA>${hop.alpha}</ALPHA>\n`;
  xml += `        <AMOUNT>${ozToKg(hop.amount).toFixed(5)}</AMOUNT>\n`;
  xml += `        <USE>${hop.use}</USE>\n`;
  xml += `        <TIME>${hop.time}</TIME>\n`;
  xml += `        <FORM>${hop.form}</FORM>\n`;
  if (hop.origin) xml += `        <ORIGIN>${escapeXml(hop.origin)}</ORIGIN>\n`;
  if (hop.notes) xml += `        <NOTES>${escapeXml(hop.notes)}</NOTES>\n`;
  xml += '      </HOP>\n';
  return xml;
}

function generateYeastXML(yeast: Yeast): string {
  let xml = '      <YEAST>\n';
  xml += `        <NAME>${escapeXml(yeast.name)}</NAME>\n`;
  xml += `        <VERSION>1</VERSION>\n`;
  xml += `        <TYPE>${yeast.type}</TYPE>\n`;
  xml += `        <FORM>${yeast.form}</FORM>\n`;
  xml += `        <AMOUNT>${yeast.amount}</AMOUNT>\n`;
  xml += `        <ATTENUATION>${yeast.attenuation}</ATTENUATION>\n`;
  if (yeast.laboratory) xml += `        <LABORATORY>${escapeXml(yeast.laboratory)}</LABORATORY>\n`;
  if (yeast.productId) xml += `        <PRODUCT_ID>${escapeXml(yeast.productId)}</PRODUCT_ID>\n`;
  xml += `        <MIN_TEMPERATURE>${fahrenheitToCelsius(yeast.minTemperature).toFixed(1)}</MIN_TEMPERATURE>\n`;
  xml += `        <MAX_TEMPERATURE>${fahrenheitToCelsius(yeast.maxTemperature).toFixed(1)}</MAX_TEMPERATURE>\n`;
  if (yeast.flocculation) xml += `        <FLOCCULATION>${yeast.flocculation}</FLOCCULATION>\n`;
  xml += '      </YEAST>\n';
  return xml;
}

function generateMashXML(mash: { name: string; steps: MashStep[] }): string {
  let xml = '    <MASH>\n';
  xml += `      <NAME>${escapeXml(mash.name)}</NAME>\n`;
  xml += `      <VERSION>1</VERSION>\n`;
  xml += '      <MASH_STEPS>\n';
  
  for (const step of mash.steps) {
    xml += '        <MASH_STEP>\n';
    xml += `          <NAME>${escapeXml(step.name)}</NAME>\n`;
    xml += `          <VERSION>1</VERSION>\n`;
    xml += `          <TYPE>${step.type}</TYPE>\n`;
    xml += `          <STEP_TEMP>${fahrenheitToCelsius(step.stepTemp).toFixed(1)}</STEP_TEMP>\n`;
    xml += `          <STEP_TIME>${step.stepTime}</STEP_TIME>\n`;
    if (step.infuseAmount) xml += `          <INFUSE_AMOUNT>${gallonsToLiters(step.infuseAmount).toFixed(2)}</INFUSE_AMOUNT>\n`;
    xml += '        </MASH_STEP>\n';
  }
  
  xml += '      </MASH_STEPS>\n';
  xml += '    </MASH>\n';
  return xml;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function getTagValue(element: Element, tagName: string): string {
  // Handle nested tags with '/'
  const parts = tagName.split('/');
  let current: Element | null = element;
  
  for (const part of parts) {
    if (!current) return '';
    current = current.querySelector(part);
  }
  
  return current?.textContent?.trim() || '';
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Unit conversions
function litersToGallons(liters: number): number {
  return liters / 3.78541;
}

function gallonsToLiters(gallons: number): number {
  return gallons * 3.78541;
}

function kgToLbs(kg: number): number {
  return kg * 2.20462;
}

function lbsToKg(lbs: number): number {
  return lbs / 2.20462;
}

function kgToOz(kg: number): number {
  return kg * 35.274;
}

function ozToKg(oz: number): number {
  return oz / 35.274;
}

function celsiusToFahrenheit(c: number): number {
  return (c * 9/5) + 32;
}

function fahrenheitToCelsius(f: number): number {
  return (f - 32) * 5/9;
}

// ============================================
// FILE DOWNLOAD HELPER
// ============================================

/**
 * Download BeerXML as file
 * @param recipes Recipes to export
 * @param filename Optional filename
 */
export function downloadBeerXML(recipes: Recipe[], filename?: string): void {
  const xml = generateBeerXML(recipes);
  const blob = new Blob([xml], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || `recipes-${Date.now()}.xml`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Read BeerXML from file input
 * @param file File object
 * @returns Promise resolving to parsed recipes
 */
export function readBeerXMLFile(file: File): Promise<Recipe[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const xml = e.target?.result as string;
        const recipes = parseBeerXML(xml);
        resolve(recipes);
      } catch (err) {
        reject(err);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
