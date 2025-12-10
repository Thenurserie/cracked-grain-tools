# 🍺 Cracked Grain Brewing Tools

Professional homebrew calculation utilities and data models for [The Cracked Grain](https://thecrackedgrain.com) homebrew supply store in Bryant, Arkansas.

## Overview

This repository contains:
- **Brewing Calculations** - ABV, IBU (Tinseth), SRM, gravity, mash water, priming sugar, yeast pitch rates, and more
- **BeerXML Parser** - Full import/export support for BeerSmith, Brewfather, and other brewing software
- **Ingredient Databases** - Comprehensive grain, hop, and yeast data with PPG, alpha acids, attenuation, and flavor profiles
- **TypeScript Types** - Full type definitions for recipes, batches, inventory, and equipment

## For Bolt.new Integration

**See [BOLT_INSTRUCTIONS.md](./BOLT_INSTRUCTIONS.md)** for complete UI building instructions including:
- Design system (dark theme with amber/gold accents)
- 8 tool components to build
- Import patterns for all utilities
- UX requirements and data persistence patterns

## File Structure

```
src/
├── utils/
│   ├── brewingCalculations.ts   # All brewing math formulas
│   └── beerXmlParser.ts         # BeerXML import/export
├── types/
│   └── recipe.ts                # TypeScript interfaces
├── data/
│   ├── grains.ts                # 60+ grain profiles with PPG/Lovibond
│   ├── hops.ts                  # 40+ hop varieties with alpha acids
│   └── yeasts.ts                # 50+ yeast strains with attenuation
```

## Key Calculations Included

| Calculator | Function | Description |
|------------|----------|-------------|
| ABV | `calculateABV(og, fg)` | Standard and alternate formulas |
| IBU | `calculateIBUTinseth(...)` | Tinseth and Rager methods |
| SRM | `calculateSRM(grains, volume)` | Morey equation with RGB conversion |
| Strike Temp | `calculateStrikeTemp(...)` | Mash water temperature |
| Priming | `calculatePrimingSugar(...)` | Multiple sugar types |
| Yeast | `calculateYeastCells(...)` | Pitch rate and starter size |
| Hydrometer | `correctHydrometer(...)` | Temperature correction |
| Refractometer | `correctRefractometerFG(...)` | Alcohol-adjusted reading |
| Carbonation | `calculateCO2PSI(...)` | Force carbonation PSI |

## Design System

```css
Background: #1a1a1a (dark charcoal)
Surface:    #242424 (elevated cards)
Primary:    #D97706 (amber)
Accent:     #F59E0B (gold)
Text:       #FFFBEB (cream)
```

## Usage

```typescript
import { 
  calculateABV, 
  calculateIBUTinseth, 
  calculateSRM,
  srmToHex 
} from './utils/brewingCalculations';

import { parseBeerXML, downloadBeerXML } from './utils/beerXmlParser';
import { GRAIN_DATABASE, searchGrains } from './data/grains';
import { HOP_DATABASE, searchHops } from './data/hops';

// Calculate ABV
const abv = calculateABV(1.055, 1.012); // 5.64%

// Calculate IBU for a hop addition
const ibu = calculateIBUTinseth(6.5, 1.5, 60, 5.5, 1.050); // ~32 IBU

// Get grain data
const grain = GRAIN_DATABASE['maris_otter'];
console.log(grain.ppg, grain.lovibond); // 38, 3

// Search hops by flavor
const citrusHops = searchHops('citrus');
```

## License

MIT - The Nurserie LLC

---

**The Cracked Grain** - Bryant, Arkansas  
*Your Local Homebrew Supply Store*
