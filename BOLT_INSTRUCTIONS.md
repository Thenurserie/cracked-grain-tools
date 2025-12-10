# BOLT INTEGRATION INSTRUCTIONS

## Overview

This repository contains production-ready brewing calculation utilities and TypeScript data models for The Cracked Grain homebrew e-commerce website. Your job is to build the UI components that use these utilities while matching the site's design system.

**Repository**: https://github.com/thenurserie/cracked-grain-tools

## Design System

Apply these colors, typography, and styling to ALL components:

### Colors
```css
--background: #1a1a1a;        /* Dark charcoal - main background */
--surface: #242424;           /* Elevated surfaces, cards */
--surface-hover: #2d2d2d;     /* Hover states */
--primary: #D97706;           /* Amber - buttons, accents */
--primary-hover: #B45309;     /* Amber hover */
--accent: #F59E0B;            /* Gold - highlights, active states */
--text-primary: #FFFBEB;      /* Cream - main text */
--text-secondary: #A1A1AA;    /* Gray - secondary text */
--border: #374151;            /* Subtle borders */
--success: #10B981;           /* Green - positive values */
--warning: #F59E0B;           /* Amber - warnings */
--error: #EF4444;             /* Red - errors, alerts */
```

### Typography
- Font: `'Inter', system-ui, sans-serif`
- Headings: Bold, cream text (#FFFBEB)
- Body: Regular weight, slightly muted cream
- Monospace (for values): `'JetBrains Mono', 'Fira Code', monospace`

### Component Styling
- Border radius: `0.5rem` (8px) for cards, `0.375rem` (6px) for inputs
- Cards: `bg-[#242424]` with subtle `border border-[#374151]`
- Inputs: Dark background `bg-[#1a1a1a]`, amber focus ring
- Buttons: Amber primary, ghost/outline secondary
- Shadows: Minimal, subtle `shadow-md` on hover

## Files to Import

This repo contains ALL the business logic. Your job is to BUILD THE UI.

### Core Utilities (USE THESE - Don't Recreate)

```typescript
// Import from src/utils/brewingCalculations.ts
import {
  calculateABV,
  calculateABVAlternate,
  calculateAttenuation,
  calculateCalories,
  calculateIBUTinseth,
  calculateIBURager,
  calculateTotalIBU,
  calculateSRM,
  srmToRgb,
  srmToHex,
  calculateOG,
  estimateFG,
  platoToSG,
  sgToPlato,
  calculateStrikeTemp,
  calculateMashWater,
  calculateSpargeWater,
  calculatePrimingSugar,
  PRIMING_SUGARS,
  calculateYeastCells,
  calculateStarterSize,
  correctHydrometer,
  brixToSG,
  correctRefractometerFG,
  calculateDilution,
  calculateBoilOff,
  calculateCO2PSI,
  getStyleCO2Volumes,
  conversions,
  BJCP_STYLES,
  checkStyleCompliance,
} from './utils/brewingCalculations';

// Import from src/utils/beerXmlParser.ts
import {
  parseBeerXML,
  generateBeerXML,
  downloadBeerXML,
  readBeerXMLFile,
} from './utils/beerXmlParser';

// Import from src/types/recipe.ts
import type {
  Recipe,
  Fermentable,
  Hop,
  Yeast,
  MashStep,
  BrewBatch,
  InventoryItem,
  EquipmentProfile,
} from './types/recipe';

// Import from src/data/
import { GRAIN_DATABASE, searchGrains, getGrainsByType } from './data/grains';
import { HOP_DATABASE, searchHops, getHopsByType, getHopsByStyle } from './data/hops';
import { YEAST_DATABASE, searchYeasts, getYeastsByType, getYeastsByStyle } from './data/yeasts';

// Import from src/api/odooClient.ts (Backend Connection)
import { 
  getOdooClient, 
  OdooClient,
  type OdooProduct,
  type OdooCategory,
  type OdooOrder,
} from './api/odooClient';

// Import from src/api/squareCheckout.ts (Payments)
import {
  initializeSquarePayments,
  createCardForm,
  tokenizeCard,
  processPayment,
  createSquareOrder,
  calculateTax,
  getShippingOptions,
  generateReceiptHTML,
} from './api/squareCheckout';

// Import from src/hooks/useCart.ts (Cart State)
import { useCart, CartProvider, useCartContext } from './hooks/useCart';

// Import from src/hooks/useProducts.ts (Product Data)
import { useProducts } from './hooks/useProducts';

// Import from src/utils/seoHelpers.ts (SEO - CRITICAL)
import {
  getHomePageSEO,
  getCategoryPageSEO,
  getProductPageSEO,
  generateLocalBusinessSchema,
  generateProductSchema,
  generateBreadcrumbSchema,
  generateInvisibleSEOHTML,
  generateSitemapXML,
  generateRobotsTxt,
  STORE_INFO,
} from './utils/seoHelpers';

// Import guides data
import guidesData from './data/guides.json';
```

## Components to Build

Build these 8 tabs/pages using the imported utilities:

### 1. Recipe Builder (`/tools/recipe-builder`)

**Layout**: Full dashboard view with sidebar
- Style selector (dropdown with BJCP styles)
- Batch settings (size, boil time, efficiency)
- Fermentables section (add grains, calculate gravity)
- Hops section (add hops, calculate IBU)
- Yeast selector (search yeasts)
- Mash schedule builder
- Stats panel showing:
  - OG / FG (with gravity balls)
  - ABV %
  - IBU (with style range indicator)
  - SRM (with color preview swatch)
- "Recipe partially matches [Style]" warning banner (see checkStyleCompliance)
- Export buttons: Save, Brew Day sheet, BeerXML export

**Key calculations**: Use `calculateOG()`, `calculateTotalIBU()`, `calculateSRM()`, `estimateFG()`, `calculateABV()`

### 2. Recipe Library (`/tools/recipes`)

**Layout**: Left sidebar folders, main grid/list view
- Folders: All Recipes, IPAs, Stouts, Lagers, Experimental
- Recipe cards showing: Name, Style badge, OG/ABV/IBU/SRM stats, SRM color swatch
- Search bar with real-time filtering
- Sort by: Date, Name, ABV, IBU
- Grid/List view toggle
- Import BeerXML button (use `readBeerXMLFile()`)
- Export All button (use `downloadBeerXML()`)

**Data persistence**: localStorage with key `crackedGrain_recipes`

### 3. Equipment Profiles (`/tools/equipment`)

**Layout**: Profile manager with form
- Default profiles: 5 Gallon Extract, 5 Gallon All-Grain, 10 Gallon System
- Editable fields:
  - Batch size (gallons)
  - Boil time (minutes)
  - Evaporation rate (gal/hr)
  - Efficiency %
  - Trub/chiller loss
  - Grain absorption rate
- "Open Equipment Profiles Manager" CTA button

**Data persistence**: localStorage with key `crackedGrain_equipment`

### 4. Grain Bill Calculator (`/tools/grain-bill`)

**Layout**: Interactive grain table with results
- Batch settings: Size, Efficiency, Yeast Attenuation
- Grain table:
  - Searchable grain dropdown (use `searchGrains()`)
  - Weight input (lbs)
  - Lovibond (auto-fill from database)
  - Type badge (Grain/Extract/Sugar)
  - Percentage of bill
  - Cost per lb → Total cost
- "+ Add Grain" button
- Results panel:
  - Original Gravity
  - Final Gravity
  - ABV
  - SRM Color (with visual swatch)
  - Total Grain weight
  - Total Cost

**Key calculations**: Use `calculateOG()`, `calculateSRM()`, `srmToHex()`, grain.ppg from database

### 5. Calculators (`/tools/calculators`)

**Layout**: Grid of calculator cards, each expandable

Build these 12 calculators (already have formulas):

1. **ABV Calculator**
   - Inputs: OG, FG, Formula dropdown (Standard/Alternate)
   - Outputs: ABV%, Apparent Attenuation%, Est. Calories

2. **IBU Calculator (Tinseth)**
   - Inputs: Alpha Acid %, Hop Weight (oz), Boil Time, Boil Volume, Boil Gravity
   - Output: IBU contribution

3. **SRM Color Calculator**
   - Inputs: List of grains (Lovibond + Weight), Batch Volume
   - Output: SRM value + color preview

4. **Strike Water Temperature**
   - Inputs: Target Mash Temp, Grain Temp, Water Ratio
   - Output: Strike Water Temp

5. **Mash & Sparge Water**
   - Inputs: Grain Weight, Water Ratio, Batch Volume, Boil Time, Evap Rate
   - Outputs: Mash Water, Sparge Water (calculated)

6. **Priming Sugar Calculator**
   - Inputs: Beer Volume, Target CO2, Beer Temp, Sugar Type dropdown
   - Output: Sugar amount (oz and grams)

7. **Yeast Pitch Rate**
   - Inputs: OG, Volume, Pitch Rate (ale/lager)
   - Outputs: Billion cells needed, Starter size recommendation

8. **Hydrometer Temperature Correction**
   - Inputs: Reading, Current Temp, Calibration Temp
   - Output: Corrected Gravity

9. **Refractometer Correction**
   - Inputs: Original Brix, Current Brix
   - Outputs: Corrected FG, Calculated ABV

10. **Keg PSI / Force Carbonation**
    - Inputs: Beer Temp, Target CO2 Volumes
    - Output: PSI setting + style recommendations

11. **Dilution Calculator**
    - Inputs: Current Gravity, Current Volume, Target Gravity
    - Output: Water to add

12. **Unit Converter**
    - Temperature, Volume, Weight conversions
    - Use `conversions` object

### 6. Brewing Guides (`/tools/guides`)

**Layout**: Category columns with expandable cards

Categories:
- Starter Kit (beginner)
- Brewing Basics
- All-Grain Brewing
- Fermentation
- Packaging

Each guide card shows:
- Title
- Brief summary
- Expandable full content

Store guide content in `src/data/guides.json`

### 7. Brew Batches (`/tools/batches`)

**Layout**: Kanban-style status board + batch list

Status columns:
- Planning
- Brewing
- Fermenting
- Conditioning
- Bottled/Kegged
- Completed

Batch card shows:
- Recipe name
- Brew date
- Status badge
- Actual OG/FG/ABV
- Quick actions: Update Status, Add Notes

"+ New Batch" flow:
- Select from recipe library
- Enter actual measurements
- Auto-calculate actual ABV

Statistics panel:
- Total Batches
- Total Volume brewed
- Avg ABV
- Avg IBU

**Data persistence**: localStorage with key `crackedGrain_batches`

### 8. Inventory Management (`/tools/inventory`)

**Layout**: Tabbed view (Inventory | Shopping Lists | Alerts)

Inventory tab:
- Filter pills: All, Grains, Hops, Yeast, Adjuncts
- Table columns: Item, Category, Quantity, Reorder Level, Cost/Unit, Expiration, Actions
- "+ Add Item" button

Shopping Lists tab:
- Generate from recipe
- Check off items

Alerts tab:
- Low stock warnings
- Expiring soon items

Summary cards:
- Total Items
- Total Value
- Alerts count

**Data persistence**: localStorage with key `crackedGrain_inventory`

## Navigation Structure

```
/tools
├── /tools/recipe-builder   (Tab 1: Recipe Builder)
├── /tools/recipes          (Tab 2: Recipe Library)
├── /tools/equipment        (Tab 3: Equipment Profiles)
├── /tools/grain-bill       (Tab 4: Grain Bill Calculator)
├── /tools/calculators      (Tab 5: Brewing Calculators)
├── /tools/guides           (Tab 6: Brewing Guides)
├── /tools/batches          (Tab 7: Brew Batches)
└── /tools/inventory        (Tab 8: Inventory Management)
```

## Header Component

Sticky header with:
- Logo/Title: "🍺 Brewing Tools Dashboard"
- Tab navigation (horizontal pills)
- Guest Mode banner: "🎯 Guest Mode - Your data is stored locally. Sign up free to save permanently!"
- Sign In / Sign Up button (placeholder - links to /login)

## Key UX Requirements

1. **Real-time calculations** - Values update instantly as inputs change
2. **Input validation** - Show error states for invalid values
3. **Loading states** - Skeleton loaders when fetching data
4. **Empty states** - Helpful messages when no data (e.g., "No recipes yet!")
5. **Mobile responsive** - Stack layouts on mobile, slide-out panels
6. **Keyboard navigation** - Tab through forms, Enter to submit
7. **Tooltips** - Explain brewing terms on hover

## SRM Color Display

Use this for visual color previews:
```tsx
const SRMSwatch = ({ srm }: { srm: number }) => {
  const color = srmToHex(srm);
  return (
    <div 
      className="w-8 h-8 rounded-full border-2 border-white/20"
      style={{ backgroundColor: color }}
      title={`${srm.toFixed(1)} SRM`}
    />
  );
};
```

## Data Persistence Pattern

```typescript
// Save to localStorage
const saveRecipes = (recipes: Recipe[]) => {
  localStorage.setItem('crackedGrain_recipes', JSON.stringify(recipes));
};

// Load from localStorage
const loadRecipes = (): Recipe[] => {
  const data = localStorage.getItem('crackedGrain_recipes');
  return data ? JSON.parse(data) : [];
};

// Keys used:
// - crackedGrain_recipes
// - crackedGrain_equipment
// - crackedGrain_batches
// - crackedGrain_inventory
// - crackedGrain_settings
```

## DO NOT

- ❌ Recreate the calculation formulas - USE the imported utilities
- ❌ Use light theme or white backgrounds
- ❌ Use localStorage until explicitly requested (for demo)
- ❌ Add authentication - just show guest mode
- ❌ Connect to external APIs yet - this is frontend-only

## DO

- ✅ Import and use the provided calculation utilities
- ✅ Match the dark amber/gold color scheme exactly
- ✅ Make everything mobile responsive
- ✅ Show real-time calculation results
- ✅ Use the grain/hop/yeast databases for autocomplete
- ✅ Include BeerXML import/export functionality
- ✅ Add SRM color preview swatches
- ✅ Show BJCP style compliance checking
