/**
 * Brewing Calculations Utility
 * Real homebrewing formulas used by professional brewing software
 * 
 * The Cracked Grain - Bryant, AR
 */

// ============================================
// ABV CALCULATIONS
// ============================================

/**
 * Standard ABV calculation
 * @param og Original Gravity (e.g., 1.050)
 * @param fg Final Gravity (e.g., 1.010)
 * @returns ABV percentage
 */
export function calculateABV(og: number, fg: number): number {
  // Standard formula: (OG - FG) * 131.25
  return (og - fg) * 131.25;
}

/**
 * Alternate ABV formula (more accurate for high gravity beers)
 * @param og Original Gravity
 * @param fg Final Gravity
 * @returns ABV percentage
 */
export function calculateABVAlternate(og: number, fg: number): number {
  // Alternate formula: (76.08 * (OG - FG) / (1.775 - OG)) * (FG / 0.794)
  return (76.08 * (og - fg) / (1.775 - og)) * (fg / 0.794);
}

/**
 * Calculate apparent attenuation
 * @param og Original Gravity
 * @param fg Final Gravity
 * @returns Apparent attenuation percentage
 */
export function calculateAttenuation(og: number, fg: number): number {
  const ogPoints = (og - 1) * 1000;
  const fgPoints = (fg - 1) * 1000;
  return ((ogPoints - fgPoints) / ogPoints) * 100;
}

/**
 * Estimate calories per 12oz serving
 * @param og Original Gravity
 * @param fg Final Gravity
 * @returns Calories per 12oz
 */
export function calculateCalories(og: number, fg: number): number {
  const abv = calculateABV(og, fg);
  const realExtract = (0.1808 * ((og - 1) * 1000)) + (0.8192 * ((fg - 1) * 1000));
  const abw = abv * 0.79336;
  // Formula: ((6.9 × ABW) + 4.0 × (RE - 0.1)) × FG × 3.55
  return ((6.9 * abw) + 4.0 * (realExtract - 0.1)) * fg * 3.55;
}

// ============================================
// IBU CALCULATIONS (BITTERNESS)
// ============================================

/**
 * Tinseth IBU formula (most widely used)
 * @param alphaAcid Alpha acid percentage of hops
 * @param hopWeightOz Weight of hops in ounces
 * @param boilTime Boil time in minutes
 * @param boilVolume Boil volume in gallons
 * @param boilGravity Gravity of wort during boil
 * @returns IBU contribution
 */
export function calculateIBUTinseth(
  alphaAcid: number,
  hopWeightOz: number,
  boilTime: number,
  boilVolume: number,
  boilGravity: number
): number {
  // Bigness factor
  const bignessFactor = 1.65 * Math.pow(0.000125, boilGravity - 1);
  
  // Boil time factor
  const boilTimeFactor = (1 - Math.exp(-0.04 * boilTime)) / 4.15;
  
  // Utilization
  const utilization = bignessFactor * boilTimeFactor;
  
  // IBU = (AA% × oz × utilization × 7490) / gallons
  return (alphaAcid / 100) * hopWeightOz * utilization * 7490 / boilVolume;
}

/**
 * Rager IBU formula (alternative method)
 * @param alphaAcid Alpha acid percentage
 * @param hopWeightOz Weight in ounces
 * @param boilTime Boil time in minutes
 * @param boilVolume Volume in gallons
 * @param boilGravity Wort gravity
 * @returns IBU contribution
 */
export function calculateIBURager(
  alphaAcid: number,
  hopWeightOz: number,
  boilTime: number,
  boilVolume: number,
  boilGravity: number
): number {
  // Utilization lookup table (approximated as formula)
  const utilization = 18.11 + 13.86 * Math.tanh((boilTime - 31.32) / 18.27);
  
  // Gravity adjustment
  let gravityAdjustment = 1;
  if (boilGravity > 1.050) {
    gravityAdjustment = 1 + ((boilGravity - 1.050) / 0.2);
  }
  
  return (hopWeightOz * (utilization / 100) * (alphaAcid / 100) * 7489) / 
         (boilVolume * gravityAdjustment);
}

/**
 * Calculate total IBU from multiple hop additions
 * @param hopAdditions Array of hop additions
 * @param boilVolume Volume in gallons
 * @param boilGravity Wort gravity
 * @returns Total IBU
 */
export function calculateTotalIBU(
  hopAdditions: Array<{
    alphaAcid: number;
    weightOz: number;
    boilTime: number;
  }>,
  boilVolume: number,
  boilGravity: number
): number {
  return hopAdditions.reduce((total, hop) => {
    return total + calculateIBUTinseth(
      hop.alphaAcid,
      hop.weightOz,
      hop.boilTime,
      boilVolume,
      boilGravity
    );
  }, 0);
}

// ============================================
// SRM/COLOR CALCULATIONS
// ============================================

/**
 * Calculate SRM color using Morey equation
 * @param grains Array of grain additions with color and weight
 * @param batchVolume Batch volume in gallons
 * @returns SRM color value
 */
export function calculateSRM(
  grains: Array<{ lovibond: number; weightLbs: number }>,
  batchVolume: number
): number {
  // Calculate MCU (Malt Color Units)
  const mcu = grains.reduce((total, grain) => {
    return total + (grain.lovibond * grain.weightLbs) / batchVolume;
  }, 0);
  
  // Morey equation: SRM = 1.4922 × MCU^0.6859
  return 1.4922 * Math.pow(mcu, 0.6859);
}

/**
 * Convert SRM to RGB color for display
 * @param srm SRM value
 * @returns RGB color object
 */
export function srmToRgb(srm: number): { r: number; g: number; b: number } {
  // Clamp SRM between 1 and 40
  srm = Math.max(1, Math.min(40, srm));
  
  let r, g, b;
  
  if (srm <= 10) {
    r = 255;
    g = Math.round(255 - (srm * 10));
    b = Math.round(Math.max(0, 255 - (srm * 20)));
  } else if (srm <= 20) {
    r = 255;
    g = Math.round(Math.max(0, 155 - ((srm - 10) * 15)));
    b = 0;
  } else if (srm <= 30) {
    r = Math.round(Math.max(0, 255 - ((srm - 20) * 10)));
    g = Math.round(Math.max(0, 55 - ((srm - 20) * 5)));
    b = 0;
  } else {
    r = Math.round(Math.max(50, 155 - ((srm - 30) * 10)));
    g = 0;
    b = 0;
  }
  
  return { r, g, b };
}

/**
 * Convert SRM to hex color string
 * @param srm SRM value
 * @returns Hex color string
 */
export function srmToHex(srm: number): string {
  const { r, g, b } = srmToRgb(srm);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// ============================================
// GRAVITY CALCULATIONS
// ============================================

/**
 * Calculate Original Gravity from grain bill
 * @param grains Array of grains with PPG and weight
 * @param batchVolume Batch volume in gallons
 * @param efficiency Mash efficiency percentage
 * @returns Original Gravity
 */
export function calculateOG(
  grains: Array<{ ppg: number; weightLbs: number }>,
  batchVolume: number,
  efficiency: number
): number {
  const totalPoints = grains.reduce((total, grain) => {
    return total + (grain.ppg * grain.weightLbs * (efficiency / 100));
  }, 0);
  
  return 1 + (totalPoints / batchVolume / 1000);
}

/**
 * Estimate Final Gravity based on yeast attenuation
 * @param og Original Gravity
 * @param attenuation Yeast attenuation percentage (typically 70-80%)
 * @returns Estimated Final Gravity
 */
export function estimateFG(og: number, attenuation: number): number {
  const ogPoints = (og - 1) * 1000;
  const fgPoints = ogPoints * (1 - attenuation / 100);
  return 1 + (fgPoints / 1000);
}

/**
 * Convert Plato to Specific Gravity
 * @param plato Degrees Plato
 * @returns Specific Gravity
 */
export function platoToSG(plato: number): number {
  return 1 + (plato / (258.6 - ((plato / 258.2) * 227.1)));
}

/**
 * Convert Specific Gravity to Plato
 * @param sg Specific Gravity
 * @returns Degrees Plato
 */
export function sgToPlato(sg: number): number {
  return (-1 * 616.868) + (1111.14 * sg) - (630.272 * Math.pow(sg, 2)) + (135.997 * Math.pow(sg, 3));
}

// ============================================
// MASH & WATER CALCULATIONS
// ============================================

/**
 * Calculate strike water temperature
 * @param targetTemp Target mash temperature (°F)
 * @param grainTemp Current grain temperature (°F)
 * @param waterRatio Quarts of water per pound of grain
 * @returns Strike water temperature (°F)
 */
export function calculateStrikeTemp(
  targetTemp: number,
  grainTemp: number,
  waterRatio: number
): number {
  // Formula: Strike Temp = (0.2 / R) × (T₁ - T₂) + T₁
  // Where R = water ratio, T₁ = target temp, T₂ = grain temp
  return ((0.2 / waterRatio) * (targetTemp - grainTemp)) + targetTemp;
}

/**
 * Calculate mash water volume
 * @param grainWeightLbs Total grain weight in pounds
 * @param waterRatio Quarts per pound
 * @returns Water volume in gallons
 */
export function calculateMashWater(grainWeightLbs: number, waterRatio: number): number {
  return (grainWeightLbs * waterRatio) / 4; // Convert quarts to gallons
}

/**
 * Calculate sparge water volume
 * @param batchVolume Target batch volume in gallons
 * @param boilTime Boil time in minutes
 * @param boilOffRate Boil-off rate in gallons per hour
 * @param grainAbsorption Grain absorption in gallons per pound
 * @param grainWeightLbs Total grain weight
 * @param mashWater Mash water used in gallons
 * @returns Sparge water volume in gallons
 */
export function calculateSpargeWater(
  batchVolume: number,
  boilTime: number,
  boilOffRate: number,
  grainAbsorption: number,
  grainWeightLbs: number,
  mashWater: number
): number {
  const boilOff = boilOffRate * (boilTime / 60);
  const absorption = grainAbsorption * grainWeightLbs;
  const preBoilVolume = batchVolume + boilOff;
  
  return preBoilVolume + absorption - mashWater;
}

// ============================================
// PRIMING SUGAR CALCULATIONS
// ============================================

interface PrimingSugar {
  name: string;
  factor: number; // Relative to corn sugar
}

export const PRIMING_SUGARS: Record<string, PrimingSugar> = {
  corn_sugar: { name: 'Corn Sugar (Dextrose)', factor: 1.0 },
  table_sugar: { name: 'Table Sugar (Sucrose)', factor: 0.91 },
  dry_malt: { name: 'Dry Malt Extract', factor: 1.45 },
  honey: { name: 'Honey', factor: 1.25 },
  maple_syrup: { name: 'Maple Syrup', factor: 1.30 },
  brown_sugar: { name: 'Brown Sugar', factor: 0.91 },
  belgian_candi: { name: 'Belgian Candi Sugar', factor: 0.91 },
};

/**
 * Calculate priming sugar amount
 * @param beerVolume Volume of beer in gallons
 * @param targetCO2 Target CO2 volumes (typically 2.0-3.0)
 * @param beerTemp Temperature of beer (°F)
 * @param sugarType Type of priming sugar
 * @returns Amount of sugar needed in ounces
 */
export function calculatePrimingSugar(
  beerVolume: number,
  targetCO2: number,
  beerTemp: number,
  sugarType: keyof typeof PRIMING_SUGARS = 'corn_sugar'
): number {
  // Calculate residual CO2 based on temperature
  const residualCO2 = 3.0378 - (0.050062 * beerTemp) + (0.00026555 * Math.pow(beerTemp, 2));
  
  // CO2 needed
  const co2Needed = targetCO2 - residualCO2;
  
  // Corn sugar needed (grams per liter = CO2 volumes × 4)
  const cornSugarGramsPerLiter = co2Needed * 4;
  
  // Convert to ounces for total batch
  const liters = beerVolume * 3.78541;
  const totalGrams = cornSugarGramsPerLiter * liters;
  const totalOunces = totalGrams / 28.3495;
  
  // Adjust for sugar type
  return totalOunces * PRIMING_SUGARS[sugarType].factor;
}

// ============================================
// YEAST CALCULATIONS
// ============================================

/**
 * Calculate yeast pitch rate
 * @param og Original Gravity
 * @param volumeGallons Batch volume in gallons
 * @param pitchRate Pitch rate (typically 0.75 for ales, 1.5 for lagers)
 * @returns Billion cells needed
 */
export function calculateYeastCells(
  og: number,
  volumeGallons: number,
  pitchRate: number = 0.75
): number {
  const plato = sgToPlato(og);
  const liters = volumeGallons * 3.78541;
  // Formula: (pitch rate × millions/mL/°P) × mL × °P
  return pitchRate * liters * 1000 * plato / 1000000000; // Convert to billions
}

/**
 * Calculate yeast starter size needed
 * @param targetCells Target cell count in billions
 * @param packCells Cells in yeast pack (typically 100 billion for liquid)
 * @returns Starter size needed in liters
 */
export function calculateStarterSize(
  targetCells: number,
  packCells: number = 100
): number {
  if (targetCells <= packCells) return 0;
  
  // Approximate growth rate of 1.4 billion cells per gram of extract
  // 100g DME per liter of starter = ~100 billion cell growth
  const cellsNeeded = targetCells - packCells;
  return cellsNeeded / 100; // Liters of starter
}

// ============================================
// HYDROMETER CORRECTIONS
// ============================================

/**
 * Correct hydrometer reading for temperature
 * @param reading Hydrometer reading
 * @param currentTemp Current temperature (°F)
 * @param calibrationTemp Hydrometer calibration temp (typically 60°F or 68°F)
 * @returns Corrected gravity reading
 */
export function correctHydrometer(
  reading: number,
  currentTemp: number,
  calibrationTemp: number = 60
): number {
  // Correction formula
  const correction = 0.00130346 - (0.000134722 * currentTemp) + 
                     (0.00000204052 * Math.pow(currentTemp, 2)) - 
                     (0.00000000232820 * Math.pow(currentTemp, 3));
  
  const calibrationCorrection = 0.00130346 - (0.000134722 * calibrationTemp) + 
                                 (0.00000204052 * Math.pow(calibrationTemp, 2)) - 
                                 (0.00000000232820 * Math.pow(calibrationTemp, 3));
  
  return reading + (correction - calibrationCorrection);
}

// ============================================
// REFRACTOMETER CORRECTIONS
// ============================================

/**
 * Convert refractometer Brix to gravity (pre-fermentation)
 * @param brix Brix reading
 * @returns Specific Gravity
 */
export function brixToSG(brix: number): number {
  return 1 + (brix / (258.6 - ((brix / 258.2) * 227.1)));
}

/**
 * Correct refractometer reading during fermentation
 * Alcohol affects refractometer readings
 * @param originalBrix Original Brix reading (OG)
 * @param currentBrix Current Brix reading
 * @returns Corrected Final Gravity
 */
export function correctRefractometerFG(originalBrix: number, currentBrix: number): number {
  // Sean Terrill's formula
  const fg = 1.0000 - (0.0044993 * originalBrix) + 
             (0.011774 * currentBrix) + 
             (0.00027581 * Math.pow(originalBrix, 2)) - 
             (0.0012717 * Math.pow(currentBrix, 2)) - 
             (0.0000072800 * Math.pow(originalBrix, 3)) + 
             (0.000063293 * Math.pow(currentBrix, 3));
  
  return fg;
}

// ============================================
// DILUTION & BOIL-OFF
// ============================================

/**
 * Calculate dilution to target gravity
 * @param currentGravity Current gravity
 * @param currentVolume Current volume in gallons
 * @param targetGravity Target gravity
 * @returns Water to add in gallons
 */
export function calculateDilution(
  currentGravity: number,
  currentVolume: number,
  targetGravity: number
): number {
  const currentPoints = (currentGravity - 1) * 1000;
  const targetPoints = (targetGravity - 1) * 1000;
  
  // V2 = V1 × (P1 / P2)
  const finalVolume = currentVolume * (currentPoints / targetPoints);
  return finalVolume - currentVolume;
}

/**
 * Calculate boil-off volume
 * @param boilTime Boil time in minutes
 * @param boilOffRate Boil-off rate in gallons per hour
 * @returns Volume lost to boil-off in gallons
 */
export function calculateBoilOff(boilTime: number, boilOffRate: number): number {
  return boilOffRate * (boilTime / 60);
}

// ============================================
// KEG/CARBONATION CALCULATIONS
// ============================================

/**
 * Calculate CO2 PSI for force carbonation
 * @param tempF Beer temperature (°F)
 * @param targetVolumes Target CO2 volumes
 * @returns PSI setting
 */
export function calculateCO2PSI(tempF: number, targetVolumes: number): number {
  // Formula derived from Henry's Law
  const psi = -16.6999 - (0.0101059 * tempF) + (0.00116512 * Math.pow(tempF, 2)) +
              (0.173354 * targetVolumes) + (4.24267 * tempF * targetVolumes) -
              (0.0684226 * Math.pow(tempF, 2) * targetVolumes);
  
  return Math.max(0, psi);
}

/**
 * Get recommended CO2 volumes by beer style
 * @param style Beer style
 * @returns Recommended CO2 volumes range
 */
export function getStyleCO2Volumes(style: string): { min: number; max: number } {
  const styleVolumes: Record<string, { min: number; max: number }> = {
    'british_ale': { min: 1.5, max: 2.0 },
    'porter_stout': { min: 1.7, max: 2.3 },
    'belgian_ale': { min: 2.0, max: 3.0 },
    'american_ale': { min: 2.2, max: 2.7 },
    'german_lager': { min: 2.4, max: 2.8 },
    'american_lager': { min: 2.5, max: 2.8 },
    'hefeweizen': { min: 2.8, max: 3.5 },
    'belgian_lambic': { min: 3.0, max: 4.5 },
  };
  
  return styleVolumes[style] || { min: 2.0, max: 2.5 };
}

// ============================================
// UNIT CONVERSIONS
// ============================================

export const conversions = {
  // Weight
  lbsToKg: (lbs: number) => lbs * 0.453592,
  kgToLbs: (kg: number) => kg * 2.20462,
  ozToGrams: (oz: number) => oz * 28.3495,
  gramsToOz: (g: number) => g / 28.3495,
  
  // Volume
  gallonsToLiters: (gal: number) => gal * 3.78541,
  litersToGallons: (l: number) => l / 3.78541,
  quartsToLiters: (qt: number) => qt * 0.946353,
  litersToQuarts: (l: number) => l / 0.946353,
  
  // Temperature
  fahrenheitToCelsius: (f: number) => (f - 32) * 5/9,
  celsiusToFahrenheit: (c: number) => (c * 9/5) + 32,
};

// ============================================
// BJCP STYLE GUIDELINES
// ============================================

export interface StyleGuideline {
  name: string;
  category: string;
  og: { min: number; max: number };
  fg: { min: number; max: number };
  abv: { min: number; max: number };
  ibu: { min: number; max: number };
  srm: { min: number; max: number };
}

export const BJCP_STYLES: Record<string, StyleGuideline> = {
  '1A': {
    name: 'American Light Lager',
    category: 'Standard American Beer',
    og: { min: 1.028, max: 1.040 },
    fg: { min: 0.998, max: 1.008 },
    abv: { min: 2.8, max: 4.2 },
    ibu: { min: 8, max: 12 },
    srm: { min: 2, max: 3 },
  },
  '21A': {
    name: 'American IPA',
    category: 'IPA',
    og: { min: 1.056, max: 1.070 },
    fg: { min: 1.008, max: 1.014 },
    abv: { min: 5.5, max: 7.5 },
    ibu: { min: 40, max: 70 },
    srm: { min: 6, max: 14 },
  },
  '21B': {
    name: 'Specialty IPA: Belgian IPA',
    category: 'IPA',
    og: { min: 1.058, max: 1.080 },
    fg: { min: 1.008, max: 1.016 },
    abv: { min: 6.2, max: 9.5 },
    ibu: { min: 50, max: 100 },
    srm: { min: 5, max: 8 },
  },
  '13A': {
    name: 'Dark Mild',
    category: 'Brown British Beer',
    og: { min: 1.030, max: 1.038 },
    fg: { min: 1.008, max: 1.013 },
    abv: { min: 3.0, max: 3.8 },
    ibu: { min: 10, max: 25 },
    srm: { min: 14, max: 25 },
  },
  '15A': {
    name: 'Irish Stout',
    category: 'Irish Beer',
    og: { min: 1.036, max: 1.044 },
    fg: { min: 1.007, max: 1.011 },
    abv: { min: 4.0, max: 4.5 },
    ibu: { min: 25, max: 45 },
    srm: { min: 25, max: 40 },
  },
  '20A': {
    name: 'American Porter',
    category: 'American Porter and Stout',
    og: { min: 1.050, max: 1.070 },
    fg: { min: 1.012, max: 1.018 },
    abv: { min: 4.8, max: 6.5 },
    ibu: { min: 25, max: 50 },
    srm: { min: 22, max: 40 },
  },
  '18A': {
    name: 'Blonde Ale',
    category: 'Pale American Ale',
    og: { min: 1.038, max: 1.054 },
    fg: { min: 1.008, max: 1.013 },
    abv: { min: 3.8, max: 5.5 },
    ibu: { min: 15, max: 28 },
    srm: { min: 3, max: 6 },
  },
  '10A': {
    name: 'German Pilsner',
    category: 'European Lager',
    og: { min: 1.044, max: 1.050 },
    fg: { min: 1.008, max: 1.013 },
    abv: { min: 4.4, max: 5.2 },
    ibu: { min: 22, max: 40 },
    srm: { min: 2, max: 5 },
  },
};

/**
 * Check if recipe matches BJCP style guidelines
 * @param stats Recipe statistics
 * @param styleCode BJCP style code
 * @returns Object with pass/fail for each parameter
 */
export function checkStyleCompliance(
  stats: { og: number; fg: number; abv: number; ibu: number; srm: number },
  styleCode: string
): Record<string, { inRange: boolean; value: number; range: { min: number; max: number } }> {
  const style = BJCP_STYLES[styleCode];
  if (!style) throw new Error(`Unknown style code: ${styleCode}`);
  
  return {
    og: {
      inRange: stats.og >= style.og.min && stats.og <= style.og.max,
      value: stats.og,
      range: style.og,
    },
    fg: {
      inRange: stats.fg >= style.fg.min && stats.fg <= style.fg.max,
      value: stats.fg,
      range: style.fg,
    },
    abv: {
      inRange: stats.abv >= style.abv.min && stats.abv <= style.abv.max,
      value: stats.abv,
      range: style.abv,
    },
    ibu: {
      inRange: stats.ibu >= style.ibu.min && stats.ibu <= style.ibu.max,
      value: stats.ibu,
      range: style.ibu,
    },
    srm: {
      inRange: stats.srm >= style.srm.min && stats.srm <= style.srm.max,
      value: stats.srm,
      range: style.srm,
    },
  };
}
