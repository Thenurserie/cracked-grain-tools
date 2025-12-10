/**
 * TypeScript Types for Brewing Data
 * The Cracked Grain - Bryant, AR
 */

// ============================================
// RECIPE TYPES
// ============================================

export interface Recipe {
  id: string;
  name: string;
  version: number;
  type: 'Extract' | 'Partial Mash' | 'All Grain';
  style: RecipeStyle;
  brewer: string;
  batchSize: number; // gallons
  boilSize: number; // gallons
  boilTime: number; // minutes
  efficiency: number; // percentage
  
  // Ingredients
  fermentables: Fermentable[];
  hops: Hop[];
  yeast: Yeast | null;
  miscs: Misc[];
  waters: Water[];
  
  // Process
  mash: MashProfile | null;
  fermentation?: FermentationProfile;
  
  // Stats (calculated or entered)
  og: number;
  fg: number;
  abv?: number;
  ibu?: number;
  srm?: number;
  
  // Fermentation
  fermentationStages: number;
  primaryAge: number; // days
  primaryTemp: number; // °F
  secondaryAge: number;
  secondaryTemp: number;
  
  // Carbonation
  carbonation: number; // volumes CO2
  primingSugarName?: string;
  primingSugarAmount?: number;
  forceCarbonated?: boolean;
  
  // Notes
  notes: string;
  tasteNotes: string;
  tasteRating: number;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  folder?: string;
  tags?: string[];
  brewCount?: number;
}

export interface RecipeStyle {
  name: string;
  category: string;
  categoryNumber: string;
  styleLetter: string;
  styleGuide: string;
  type: 'Ale' | 'Lager' | 'Mixed' | 'Wheat' | 'Cider' | 'Mead';
  ogMin?: number;
  ogMax?: number;
  fgMin?: number;
  fgMax?: number;
  ibuMin?: number;
  ibuMax?: number;
  colorMin?: number;
  colorMax?: number;
  abvMin?: number;
  abvMax?: number;
}

// ============================================
// INGREDIENT TYPES
// ============================================

export interface Fermentable {
  id: string;
  name: string;
  type: 'Grain' | 'Sugar' | 'Extract' | 'Dry Extract' | 'Adjunct';
  amount: number; // lbs
  yield: number; // percentage (e.g., 75)
  color: number; // Lovibond
  addAfterBoil: boolean;
  origin: string;
  supplier: string;
  notes: string;
  potential: number; // PPG (calculated from yield)
  
  // Optional fields
  coarseFineDiff?: number;
  moisture?: number;
  diastaticPower?: number;
  protein?: number;
  maxInBatch?: number;
  recommendMash?: boolean;
}

export interface Hop {
  id: string;
  name: string;
  alpha: number; // percentage
  amount: number; // oz
  use: 'Boil' | 'Dry Hop' | 'Mash' | 'First Wort' | 'Aroma' | 'Whirlpool';
  time: number; // minutes (or days for dry hop)
  form: 'Pellet' | 'Plug' | 'Leaf' | 'Cryo';
  beta: number; // percentage
  hsi: number; // Hop Stability Index
  origin: string;
  notes: string;
  
  // Optional fields
  substitutes?: string[];
  humulene?: number;
  caryophyllene?: number;
  cohumulone?: number;
  myrcene?: number;
}

export interface Yeast {
  id: string;
  name: string;
  type: 'Ale' | 'Lager' | 'Wheat' | 'Wine' | 'Champagne';
  form: 'Liquid' | 'Dry' | 'Slant' | 'Culture';
  amount: number;
  amountIsWeight: boolean;
  laboratory: string;
  productId: string;
  minTemperature: number; // °F
  maxTemperature: number; // °F
  attenuation: number; // percentage
  notes: string;
  flocculation: 'Low' | 'Medium' | 'High' | 'Very High';
  
  // Optional fields
  bestFor?: string;
  maxReuse?: number;
  timesCultured?: number;
}

export interface Misc {
  id: string;
  name: string;
  type: 'Spice' | 'Fining' | 'Water Agent' | 'Herb' | 'Flavor' | 'Other';
  use: 'Boil' | 'Mash' | 'Primary' | 'Secondary' | 'Bottling';
  time: number; // minutes or days
  amount: number;
  amountIsWeight: boolean;
  useFor: string;
  notes: string;
}

export interface Water {
  id: string;
  name: string;
  amount: number; // gallons
  calcium: number; // ppm
  magnesium: number; // ppm
  sodium: number; // ppm
  sulfate: number; // ppm
  chloride: number; // ppm
  bicarbonate: number; // ppm
  ph: number;
  notes?: string;
}

// ============================================
// MASH TYPES
// ============================================

export interface MashProfile {
  name: string;
  grainTemp: number; // °F
  tunTemp?: number;
  spargeTemp?: number;
  ph?: number;
  tunWeight?: number;
  tunSpecificHeat?: number;
  equipAdjust?: boolean;
  notes?: string;
  steps: MashStep[];
}

export interface MashStep {
  id: string;
  name: string;
  type: 'Infusion' | 'Temperature' | 'Decoction';
  infuseAmount: number; // gallons
  stepTemp: number; // °F
  stepTime: number; // minutes
  rampTime: number; // minutes
  endTemp?: number;
  description?: string;
}

// ============================================
// FERMENTATION TYPES
// ============================================

export interface FermentationProfile {
  name: string;
  steps: FermentationStep[];
}

export interface FermentationStep {
  id: string;
  name: string;
  temperature: number; // °F
  duration: number; // days
  notes?: string;
}

// ============================================
// EQUIPMENT TYPES
// ============================================

export interface EquipmentProfile {
  id: string;
  name: string;
  batchSize: number; // gallons
  boilSize: number; // gallons
  boilTime: number; // minutes
  evaporationRate: number; // gallons per hour
  topUpWater: number; // gallons
  trubChillerLoss: number; // gallons
  lauterDeadspace: number; // gallons
  kettleVolume: number; // gallons
  fermentorVolume: number; // gallons
  efficiency: number; // percentage
  hopUtilization: number; // percentage
  notes: string;
}

// ============================================
// BATCH TRACKING TYPES
// ============================================

export interface BrewBatch {
  id: string;
  recipeId: string;
  recipeName: string;
  brewDate: string;
  status: 'Planning' | 'Brewing' | 'Fermenting' | 'Conditioning' | 'Bottled' | 'Kegged' | 'Completed';
  
  // Measurements
  actualOG?: number;
  actualFG?: number;
  actualABV?: number;
  actualEfficiency?: number;
  preFermentVolume?: number;
  postFermentVolume?: number;
  
  // Dates
  fermentationStartDate?: string;
  fermentationEndDate?: string;
  packagingDate?: string;
  
  // Notes
  brewDayNotes: string;
  fermentationNotes: string;
  tastingNotes: string;
  rating?: number;
  
  // Gravity readings
  gravityReadings: GravityReading[];
  
  // Temperature log
  temperatureLog?: TemperatureReading[];
}

export interface GravityReading {
  id: string;
  date: string;
  gravity: number;
  temperature?: number;
  notes?: string;
}

export interface TemperatureReading {
  id: string;
  timestamp: string;
  temperature: number;
}

// ============================================
// INVENTORY TYPES
// ============================================

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Grains' | 'Hops' | 'Yeast' | 'Adjuncts' | 'Equipment';
  quantity: number;
  unit: string;
  reorderLevel: number;
  costPerUnit: number;
  supplier?: string;
  purchaseDate?: string;
  expirationDate?: string;
  lotNumber?: string;
  notes?: string;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  recipeId?: string;
  recipeName?: string;
  checked: boolean;
}

// ============================================
// USER/AUTH TYPES
// ============================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  memberSince: string;
  memberType: 'guest' | 'free' | 'premium';
  preferences?: UserPreferences;
}

export interface UserPreferences {
  units: 'imperial' | 'metric';
  defaultBatchSize: number;
  defaultEfficiency: number;
  defaultBoilTime: number;
  theme: 'dark' | 'light';
}

// ============================================
// GUIDE TYPES
// ============================================

export interface BrewingGuide {
  id: string;
  title: string;
  category: string;
  subcategory?: string;
  summary: string;
  content: string;
  steps?: GuideStep[];
  relatedGuides?: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime?: string;
}

export interface GuideStep {
  stepNumber: number;
  title: string;
  content: string;
  tips?: string[];
  warnings?: string[];
  imageUrl?: string;
}
