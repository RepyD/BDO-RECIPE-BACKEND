/**
 * Harmony draught chain + reagents. Titles must match exactly between recipes and ingredient links.
 * `yieldsBlue` / `yieldsGreen` are only used by migration `1730000400000` INSERT; migration
 * `1730000600000` replaces those columns with `mastery_effect` on `alchemy_recipes`.
 */
export const HARMONY_RECIPE_ROWS: readonly { title: string; yieldsBlue: number; yieldsGreen: number }[] = [
  { title: 'Clear Liquid Reagent', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Pure Powder Reagent', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Sinner\'s Blood', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Legendary Beast\'s Blood', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Clown\'s Blood', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Wise Man\'s Blood', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Tyrant\'s Blood', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Oil of Corruption', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Oil of Regeneration', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Oil of Fortitude', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Oil of Tranquility', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Oil of Storms', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Frenzy', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Concentration', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Fury', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Destruction', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Life', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Defense Elixir', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Endurance', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Helix Elixir', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Wind', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Swiftness', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Spells', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Shock', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Draining', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Perforation', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Death', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Grim Reaper\'s Elixir', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Assassination', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Detection', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Carnage', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Elixir of Sky', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Fury Draught', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Adaptation Draught', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Potential Draught', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Corruption Draught', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Berserk Draught', yieldsBlue: 0, yieldsGreen: 0 },
  { title: 'Harmony Draught', yieldsBlue: 0, yieldsGreen: 0 },
];

export type HarmonyIngredientLink = {
  parentTitle: string;
  sortOrder: number;
  quantity: number;
  ingredientTitle: string;
};

export const HARMONY_INGREDIENT_LINKS: readonly HarmonyIngredientLink[] = [
  { parentTitle: 'Harmony Draught', sortOrder: 1, quantity: 1, ingredientTitle: 'Fury Draught' },
  { parentTitle: 'Harmony Draught', sortOrder: 2, quantity: 1, ingredientTitle: 'Adaptation Draught' },
  { parentTitle: 'Harmony Draught', sortOrder: 3, quantity: 1, ingredientTitle: 'Potential Draught' },
  { parentTitle: 'Harmony Draught', sortOrder: 4, quantity: 1, ingredientTitle: 'Corruption Draught' },
  { parentTitle: 'Harmony Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Berserk Draught' },

  { parentTitle: 'Fury Draught', sortOrder: 1, quantity: 3, ingredientTitle: 'Elixir of Frenzy' },
  { parentTitle: 'Fury Draught', sortOrder: 2, quantity: 3, ingredientTitle: 'Elixir of Concentration' },
  { parentTitle: 'Fury Draught', sortOrder: 3, quantity: 3, ingredientTitle: 'Elixir of Fury' },
  { parentTitle: 'Fury Draught', sortOrder: 4, quantity: 3, ingredientTitle: 'Elixir of Destruction' },
  { parentTitle: 'Fury Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Spellbound Catalyst' },

  { parentTitle: 'Adaptation Draught', sortOrder: 1, quantity: 3, ingredientTitle: 'Elixir of Life' },
  { parentTitle: 'Adaptation Draught', sortOrder: 2, quantity: 3, ingredientTitle: 'Defense Elixir' },
  { parentTitle: 'Adaptation Draught', sortOrder: 3, quantity: 3, ingredientTitle: 'Elixir of Endurance' },
  { parentTitle: 'Adaptation Draught', sortOrder: 4, quantity: 3, ingredientTitle: 'Helix Elixir' },
  { parentTitle: 'Adaptation Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Spellbound Catalyst' },

  { parentTitle: 'Potential Draught', sortOrder: 1, quantity: 3, ingredientTitle: 'Elixir of Wind' },
  { parentTitle: 'Potential Draught', sortOrder: 2, quantity: 3, ingredientTitle: 'Elixir of Swiftness' },
  { parentTitle: 'Potential Draught', sortOrder: 3, quantity: 3, ingredientTitle: 'Elixir of Spells' },
  { parentTitle: 'Potential Draught', sortOrder: 4, quantity: 3, ingredientTitle: 'Elixir of Shock' },
  { parentTitle: 'Potential Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Spellbound Catalyst' },

  { parentTitle: 'Corruption Draught', sortOrder: 1, quantity: 3, ingredientTitle: 'Elixir of Draining' },
  { parentTitle: 'Corruption Draught', sortOrder: 2, quantity: 3, ingredientTitle: 'Elixir of Perforation' },
  { parentTitle: 'Corruption Draught', sortOrder: 3, quantity: 3, ingredientTitle: 'Elixir of Death' },
  { parentTitle: 'Corruption Draught', sortOrder: 4, quantity: 3, ingredientTitle: 'Grim Reaper\'s Elixir' },
  { parentTitle: 'Corruption Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Spellbound Catalyst' },

  { parentTitle: 'Berserk Draught', sortOrder: 1, quantity: 3, ingredientTitle: 'Elixir of Assassination' },
  { parentTitle: 'Berserk Draught', sortOrder: 2, quantity: 3, ingredientTitle: 'Elixir of Detection' },
  { parentTitle: 'Berserk Draught', sortOrder: 3, quantity: 3, ingredientTitle: 'Elixir of Carnage' },
  { parentTitle: 'Berserk Draught', sortOrder: 4, quantity: 3, ingredientTitle: 'Elixir of Sky' },
  { parentTitle: 'Berserk Draught', sortOrder: 5, quantity: 1, ingredientTitle: 'Spellbound Catalyst' },

  { parentTitle: 'Elixir of Frenzy', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Regeneration' },
  { parentTitle: 'Elixir of Frenzy', sortOrder: 2, quantity: 5, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Frenzy', sortOrder: 3, quantity: 5, ingredientTitle: 'Cedar Sap' },
  { parentTitle: 'Elixir of Frenzy', sortOrder: 4, quantity: 3, ingredientTitle: 'Trace of Nature' },
  { parentTitle: 'Elixir of Frenzy', sortOrder: 5, quantity: 2, ingredientTitle: 'Ghost Mushroom' },

  { parentTitle: 'Elixir of Concentration', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Concentration', sortOrder: 2, quantity: 3, ingredientTitle: 'Cloud Mushroom' },
  { parentTitle: 'Elixir of Concentration', sortOrder: 3, quantity: 2, ingredientTitle: 'Wild Grass' },
  { parentTitle: 'Elixir of Concentration', sortOrder: 4, quantity: 3, ingredientTitle: 'Lion Blood' },

  { parentTitle: 'Elixir of Fury', sortOrder: 1, quantity: 4, ingredientTitle: 'Dwarf Mushroom' },
  { parentTitle: 'Elixir of Fury', sortOrder: 2, quantity: 1, ingredientTitle: 'Ash Sap' },
  { parentTitle: 'Elixir of Fury', sortOrder: 3, quantity: 4, ingredientTitle: 'Lion Blood' },
  { parentTitle: 'Elixir of Fury', sortOrder: 4, quantity: 3, ingredientTitle: 'Purified Water' },

  { parentTitle: 'Elixir of Destruction', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Storms' },
  { parentTitle: 'Elixir of Destruction', sortOrder: 2, quantity: 3, ingredientTitle: 'Trace of Nature' },
  { parentTitle: 'Elixir of Destruction', sortOrder: 3, quantity: 5, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Destruction', sortOrder: 4, quantity: 5, ingredientTitle: 'Powder of Flame' },
  { parentTitle: 'Elixir of Destruction', sortOrder: 5, quantity: 7, ingredientTitle: 'Snowfield Cedar Sap' },

  { parentTitle: 'Elixir of Life', sortOrder: 1, quantity: 1, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Life', sortOrder: 2, quantity: 3, ingredientTitle: 'Silver Azalea' },
  { parentTitle: 'Elixir of Life', sortOrder: 3, quantity: 5, ingredientTitle: 'Fox Blood' },
  { parentTitle: 'Elixir of Life', sortOrder: 4, quantity: 3, ingredientTitle: 'Small HP Potion' },

  { parentTitle: 'Defense Elixir', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Defense Elixir', sortOrder: 2, quantity: 6, ingredientTitle: 'Ash Sap' },
  { parentTitle: 'Defense Elixir', sortOrder: 3, quantity: 5, ingredientTitle: 'Sheep Blood' },
  { parentTitle: 'Defense Elixir', sortOrder: 4, quantity: 3, ingredientTitle: 'Purified Water' },

  { parentTitle: 'Elixir of Endurance', sortOrder: 1, quantity: 1, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Endurance', sortOrder: 2, quantity: 2, ingredientTitle: 'Dwarf Mushroom' },
  { parentTitle: 'Elixir of Endurance', sortOrder: 3, quantity: 5, ingredientTitle: 'Birch Sap' },
  { parentTitle: 'Elixir of Endurance', sortOrder: 4, quantity: 4, ingredientTitle: 'Lion Blood' },

  { parentTitle: 'Helix Elixir', sortOrder: 1, quantity: 6, ingredientTitle: 'Thuja Sap' },
  { parentTitle: 'Helix Elixir', sortOrder: 2, quantity: 3, ingredientTitle: 'Monk\'s Branch' },
  { parentTitle: 'Helix Elixir', sortOrder: 3, quantity: 2, ingredientTitle: 'Clown\'s Blood' },
  { parentTitle: 'Helix Elixir', sortOrder: 4, quantity: 2, ingredientTitle: 'Powder of Flame' },
  { parentTitle: 'Helix Elixir', sortOrder: 5, quantity: 3, ingredientTitle: 'Purified Water' },

  { parentTitle: 'Elixir of Wind', sortOrder: 1, quantity: 1, ingredientTitle: 'Wise Man\'s Blood' },
  { parentTitle: 'Elixir of Wind', sortOrder: 2, quantity: 5, ingredientTitle: 'Fortune Teller Mushroom' },
  { parentTitle: 'Elixir of Wind', sortOrder: 3, quantity: 5, ingredientTitle: 'Pine Sap' },
  { parentTitle: 'Elixir of Wind', sortOrder: 4, quantity: 2, ingredientTitle: 'Powder of Darkness' },

  { parentTitle: 'Elixir of Swiftness', sortOrder: 1, quantity: 1, ingredientTitle: 'Legendary Beast\'s Blood' },
  { parentTitle: 'Elixir of Swiftness', sortOrder: 2, quantity: 5, ingredientTitle: 'Arrow Mushroom' },
  { parentTitle: 'Elixir of Swiftness', sortOrder: 3, quantity: 5, ingredientTitle: 'Birch Sap' },
  { parentTitle: 'Elixir of Swiftness', sortOrder: 4, quantity: 2, ingredientTitle: 'Powder of Darkness' },

  { parentTitle: 'Elixir of Spells', sortOrder: 1, quantity: 1, ingredientTitle: 'Tyrant\'s Blood' },
  { parentTitle: 'Elixir of Spells', sortOrder: 2, quantity: 5, ingredientTitle: 'Fire Flake Flower' },
  { parentTitle: 'Elixir of Spells', sortOrder: 3, quantity: 3, ingredientTitle: 'Maple Sap' },
  { parentTitle: 'Elixir of Spells', sortOrder: 4, quantity: 2, ingredientTitle: 'Powder of Darkness' },

  { parentTitle: 'Elixir of Shock', sortOrder: 1, quantity: 1, ingredientTitle: 'Clown\'s Blood' },
  { parentTitle: 'Elixir of Shock', sortOrder: 2, quantity: 5, ingredientTitle: 'Tiger Mushroom' },
  { parentTitle: 'Elixir of Shock', sortOrder: 3, quantity: 7, ingredientTitle: 'Cedar Sap' },
  { parentTitle: 'Elixir of Shock', sortOrder: 4, quantity: 3, ingredientTitle: 'Powder of Time' },

  { parentTitle: 'Elixir of Draining', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Fortitude' },
  { parentTitle: 'Elixir of Draining', sortOrder: 2, quantity: 4, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Draining', sortOrder: 3, quantity: 3, ingredientTitle: 'Hump Mushroom' },
  { parentTitle: 'Elixir of Draining', sortOrder: 4, quantity: 4, ingredientTitle: 'Birch Sap' },
  { parentTitle: 'Elixir of Draining', sortOrder: 5, quantity: 2, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Perforation', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Corruption' },
  { parentTitle: 'Elixir of Perforation', sortOrder: 2, quantity: 4, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Perforation', sortOrder: 3, quantity: 5, ingredientTitle: 'Bluffer Mushroom' },
  { parentTitle: 'Elixir of Perforation', sortOrder: 4, quantity: 5, ingredientTitle: 'Pine Sap' },
  { parentTitle: 'Elixir of Perforation', sortOrder: 5, quantity: 2, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Death', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Tranquility' },
  { parentTitle: 'Elixir of Death', sortOrder: 2, quantity: 6, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Elixir of Death', sortOrder: 3, quantity: 2, ingredientTitle: 'Ancient Mushroom' },
  { parentTitle: 'Elixir of Death', sortOrder: 4, quantity: 7, ingredientTitle: 'Ash Sap' },
  { parentTitle: 'Elixir of Death', sortOrder: 5, quantity: 2, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Grim Reaper\'s Elixir', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Fortitude' },
  { parentTitle: 'Grim Reaper\'s Elixir', sortOrder: 2, quantity: 4, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Grim Reaper\'s Elixir', sortOrder: 3, quantity: 2, ingredientTitle: 'Sky Mushroom' },
  { parentTitle: 'Grim Reaper\'s Elixir', sortOrder: 4, quantity: 2, ingredientTitle: 'Monk\'s Branch' },
  { parentTitle: 'Grim Reaper\'s Elixir', sortOrder: 5, quantity: 4, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Assassination', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Regeneration' },
  { parentTitle: 'Elixir of Assassination', sortOrder: 2, quantity: 5, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Assassination', sortOrder: 3, quantity: 4, ingredientTitle: 'Amanita Mushroom' },
  { parentTitle: 'Elixir of Assassination', sortOrder: 4, quantity: 2, ingredientTitle: 'Red Tree Lump' },
  { parentTitle: 'Elixir of Assassination', sortOrder: 5, quantity: 2, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Detection', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Storms' },
  { parentTitle: 'Elixir of Detection', sortOrder: 2, quantity: 6, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Detection', sortOrder: 3, quantity: 3, ingredientTitle: 'Truffle Mushroom' },
  { parentTitle: 'Elixir of Detection', sortOrder: 4, quantity: 2, ingredientTitle: 'Old Tree Bark' },
  { parentTitle: 'Elixir of Detection', sortOrder: 5, quantity: 3, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Carnage', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Corruption' },
  { parentTitle: 'Elixir of Carnage', sortOrder: 2, quantity: 7, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Carnage', sortOrder: 3, quantity: 2, ingredientTitle: 'Tiger Mushroom' },
  { parentTitle: 'Elixir of Carnage', sortOrder: 4, quantity: 2, ingredientTitle: 'Spirit\'s Leaf' },
  { parentTitle: 'Elixir of Carnage', sortOrder: 5, quantity: 3, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Elixir of Sky', sortOrder: 1, quantity: 1, ingredientTitle: 'Oil of Tranquility' },
  { parentTitle: 'Elixir of Sky', sortOrder: 2, quantity: 6, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Elixir of Sky', sortOrder: 3, quantity: 1, ingredientTitle: 'Emperor Mushroom' },
  { parentTitle: 'Elixir of Sky', sortOrder: 4, quantity: 2, ingredientTitle: 'Bloody Tree Knot' },
  { parentTitle: 'Elixir of Sky', sortOrder: 5, quantity: 4, ingredientTitle: 'Trace of Nature' },

  { parentTitle: 'Oil of Corruption', sortOrder: 1, quantity: 1, ingredientTitle: 'Sinner\'s Blood' },
  { parentTitle: 'Oil of Corruption', sortOrder: 2, quantity: 1, ingredientTitle: 'Fruit of Nature' },
  { parentTitle: 'Oil of Corruption', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Darkness' },
  { parentTitle: 'Oil of Corruption', sortOrder: 4, quantity: 1, ingredientTitle: 'Spirit\'s Leaf' },

  { parentTitle: 'Oil of Regeneration', sortOrder: 1, quantity: 1, ingredientTitle: 'Legendary Beast\'s Blood' },
  { parentTitle: 'Oil of Regeneration', sortOrder: 2, quantity: 1, ingredientTitle: 'Fruit of Nature' },
  { parentTitle: 'Oil of Regeneration', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Rifts' },
  { parentTitle: 'Oil of Regeneration', sortOrder: 4, quantity: 1, ingredientTitle: 'Red Tree Lump' },

  { parentTitle: 'Oil of Fortitude', sortOrder: 1, quantity: 1, ingredientTitle: 'Clown\'s Blood' },
  { parentTitle: 'Oil of Fortitude', sortOrder: 2, quantity: 1, ingredientTitle: 'Fruit of Nature' },
  { parentTitle: 'Oil of Fortitude', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Flame' },
  { parentTitle: 'Oil of Fortitude', sortOrder: 4, quantity: 1, ingredientTitle: 'Monk\'s Branch' },

  { parentTitle: 'Oil of Tranquility', sortOrder: 1, quantity: 1, ingredientTitle: 'Wise Man\'s Blood' },
  { parentTitle: 'Oil of Tranquility', sortOrder: 2, quantity: 1, ingredientTitle: 'Fruit of Nature' },
  { parentTitle: 'Oil of Tranquility', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Earth' },
  { parentTitle: 'Oil of Tranquility', sortOrder: 4, quantity: 1, ingredientTitle: 'Bloody Tree Knot' },

  { parentTitle: 'Oil of Storms', sortOrder: 1, quantity: 1, ingredientTitle: 'Tyrant\'s Blood' },
  { parentTitle: 'Oil of Storms', sortOrder: 2, quantity: 1, ingredientTitle: 'Fruit of Nature' },
  { parentTitle: 'Oil of Storms', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Time' },
  { parentTitle: 'Oil of Storms', sortOrder: 4, quantity: 1, ingredientTitle: 'Old Tree Bark' },

  { parentTitle: 'Sinner\'s Blood', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Sinner\'s Blood', sortOrder: 2, quantity: 2, ingredientTitle: 'Sheep Blood' },
  { parentTitle: 'Sinner\'s Blood', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Flame' },
  { parentTitle: 'Sinner\'s Blood', sortOrder: 4, quantity: 1, ingredientTitle: 'Bloody Tree Knot' },

  { parentTitle: 'Legendary Beast\'s Blood', sortOrder: 1, quantity: 1, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Legendary Beast\'s Blood', sortOrder: 2, quantity: 2, ingredientTitle: 'Lizard Blood' },
  { parentTitle: 'Legendary Beast\'s Blood', sortOrder: 3, quantity: 1, ingredientTitle: 'Trace of Nature' },
  { parentTitle: 'Legendary Beast\'s Blood', sortOrder: 4, quantity: 1, ingredientTitle: 'Spirit\'s Leaf' },

  { parentTitle: 'Clown\'s Blood', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Clown\'s Blood', sortOrder: 2, quantity: 2, ingredientTitle: 'Wolf Blood' },
  { parentTitle: 'Clown\'s Blood', sortOrder: 3, quantity: 1, ingredientTitle: 'Powder of Darkness' },
  { parentTitle: 'Clown\'s Blood', sortOrder: 4, quantity: 1, ingredientTitle: 'Spirit\'s Leaf' },

  { parentTitle: 'Wise Man\'s Blood', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Wise Man\'s Blood', sortOrder: 2, quantity: 2, ingredientTitle: 'Fox Blood' },
  { parentTitle: 'Wise Man\'s Blood', sortOrder: 3, quantity: 1, ingredientTitle: 'Trace of Nature' },
  { parentTitle: 'Wise Man\'s Blood', sortOrder: 4, quantity: 1, ingredientTitle: 'Monk\'s Branch' },

  { parentTitle: 'Tyrant\'s Blood', sortOrder: 1, quantity: 1, ingredientTitle: 'Pure Powder Reagent' },
  { parentTitle: 'Tyrant\'s Blood', sortOrder: 2, quantity: 2, ingredientTitle: 'Lion Blood' },
  { parentTitle: 'Tyrant\'s Blood', sortOrder: 3, quantity: 1, ingredientTitle: 'Trace of Nature' },
  { parentTitle: 'Tyrant\'s Blood', sortOrder: 4, quantity: 1, ingredientTitle: 'Monk\'s Branch' },

  { parentTitle: 'Clear Liquid Reagent', sortOrder: 1, quantity: 1, ingredientTitle: 'Purified Water' },
  { parentTitle: 'Clear Liquid Reagent', sortOrder: 2, quantity: 1, ingredientTitle: 'Wild Herb' },
  { parentTitle: 'Clear Liquid Reagent', sortOrder: 3, quantity: 1, ingredientTitle: 'Sunrise Herb' },
  { parentTitle: 'Clear Liquid Reagent', sortOrder: 4, quantity: 1, ingredientTitle: 'Silver Azalea' },
  { parentTitle: 'Clear Liquid Reagent', sortOrder: 5, quantity: 1, ingredientTitle: 'Fire Flake Flower' },

  { parentTitle: 'Pure Powder Reagent', sortOrder: 1, quantity: 1, ingredientTitle: 'Clear Liquid Reagent' },
  { parentTitle: 'Pure Powder Reagent', sortOrder: 2, quantity: 1, ingredientTitle: 'Dry Mane Grass' },
  { parentTitle: 'Pure Powder Reagent', sortOrder: 3, quantity: 1, ingredientTitle: 'Fire Flake Flower' },
  { parentTitle: 'Pure Powder Reagent', sortOrder: 4, quantity: 1, ingredientTitle: 'Silver Azalea' },
  { parentTitle: 'Pure Powder Reagent', sortOrder: 5, quantity: 1, ingredientTitle: 'Sunrise Herb' },
];

export function collectBaseMaterialNames(): string[] {
  const recipeTitles = new Set(HARMONY_RECIPE_ROWS.map((r) => r.title));
  const mats = new Set<string>();
  for (const row of HARMONY_INGREDIENT_LINKS) {
    if (!recipeTitles.has(row.ingredientTitle)) {
      mats.add(row.ingredientTitle);
    }
  }
  return [...mats].sort((a, b) => a.localeCompare(b));
}
