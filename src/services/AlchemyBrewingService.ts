import type { AlchemyMasteryBuff } from '../entities/AlchemyMasteryBuff';
import type { AlchemyRecipe } from '../entities/AlchemyRecipe';
import type { BaseMaterial } from '../entities/BaseMaterial';
import type { RecipeIngredient } from '../entities/RecipeIngredient';
import { AlchemyMasteryBuffRepository } from '../repositories/AlchemyMasteryBuffRepository';
import { AlchemyRecipeRepository } from '../repositories/AlchemyRecipeRepository';
import { BaseMaterialRepository } from '../repositories/BaseMaterialRepository';
import { resolveIconPublicUrl } from '../utils/resolveIconPublicUrl';

export type AlchemyMasteryEffectFlag = 0 | 1;

export type AlchemyRecipeListItemDto = {
  id: number;
  title: string;
  masteryEffect: AlchemyMasteryEffectFlag;
  effectDescription: string | null;
  /** Resolved icon URL for UI; null uses client placeholder. */
  iconImageUrl: string | null;
};

export type AlchemyRecipeIngredientLineDto = {
  sortOrder: number;
  quantity: number;
  targetType: 'material' | 'recipe';
  name: string;
  refId: number;
  iconImageUrl: string | null;
};

export type AlchemyRecipeDetailDto = AlchemyRecipeListItemDto & {
  lines: AlchemyRecipeIngredientLineDto[];
};

export type AlchemyCraftTreeContextDto = {
  rootRecipeId: number;
  recipes: AlchemyRecipeDetailDto[];
};

export type AlchemyBaseMaterialDetailDto = {
  id: number;
  name: string;
  iconImageUrl: string | null;
  acquisitionNotes: string | null;
};

export type AlchemyMasteryBuffDto = {
  masteryBracket: number;
  requestedMastery: number;
  productIncreaseAmount: number;
  chanceCommonItem: number;
  chanceSpecialItems: number;
  chanceRareItems: number;
  imperialSilverBonus: number;
};

export class AlchemyRecipeGraphCycleError extends Error {
  constructor() {
    super('Recipe ingredient graph contains a cycle');
    this.name = 'AlchemyRecipeGraphCycleError';
  }
}

function toNumber(v: unknown): number {
  if (typeof v === 'number' && Number.isFinite(v)) {
    return v;
  }
  if (typeof v === 'string' && v.length > 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

function toMasteryEffectFlag(v: unknown): AlchemyMasteryEffectFlag {
  return toNumber(v) >= 1 ? 1 : 0;
}

function effectDescriptionFrom(r: AlchemyRecipe): string | null {
  const raw = r.effectDescription;
  if (typeof raw !== 'string') {
    return null;
  }
  const t = raw.trim();
  return t.length > 0 ? t : null;
}

function recipeListItem(r: AlchemyRecipe): AlchemyRecipeListItemDto {
  return {
    id: r.id,
    title: r.title,
    masteryEffect: toMasteryEffectFlag(r.masteryEffect),
    effectDescription: effectDescriptionFrom(r),
    iconImageUrl: resolveIconPublicUrl(r.icon),
  };
}

function mapIngredientLine(ri: RecipeIngredient): AlchemyRecipeIngredientLineDto {
  if (ri.baseMaterialId != null && ri.baseMaterial) {
    return {
      sortOrder: ri.sortOrder,
      quantity: toNumber(ri.quantity),
      targetType: 'material',
      name: ri.baseMaterial.name,
      refId: ri.baseMaterial.id,
      iconImageUrl: resolveIconPublicUrl(ri.baseMaterial.icon),
    };
  }
  if (ri.ingredientRecipeId != null && ri.ingredientRecipe) {
    return {
      sortOrder: ri.sortOrder,
      quantity: toNumber(ri.quantity),
      targetType: 'recipe',
      name: ri.ingredientRecipe.title,
      refId: ri.ingredientRecipe.id,
      iconImageUrl: resolveIconPublicUrl(ri.ingredientRecipe.icon),
    };
  }
  throw new Error(`Invalid recipe_ingredients row id=${ri.id}`);
}

function recipeDetail(r: AlchemyRecipe): AlchemyRecipeDetailDto {
  const rows = [...(r.ingredientRows ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);
  return {
    ...recipeListItem(r),
    lines: rows.map(mapIngredientLine),
  };
}

function buffToDto(requested: number, bracket: number, b: AlchemyMasteryBuff): AlchemyMasteryBuffDto {
  return {
    masteryBracket: bracket,
    requestedMastery: requested,
    productIncreaseAmount: toNumber(b.productIncreaseAmount),
    chanceCommonItem: toNumber(b.chanceCommonItem),
    chanceSpecialItems: toNumber(b.chanceSpecialItems),
    chanceRareItems: toNumber(b.chanceRareItems),
    imperialSilverBonus: toNumber(b.imperialSilverBonus),
  };
}

function materialToDto(m: BaseMaterial): AlchemyBaseMaterialDetailDto {
  const notes = m.acquisitionNotes;
  const trimmed = typeof notes === 'string' ? notes.trim() : '';
  return {
    id: m.id,
    name: m.name,
    iconImageUrl: resolveIconPublicUrl(m.icon),
    acquisitionNotes: trimmed.length > 0 ? trimmed : null,
  };
}

/** Directed edges: parent recipe depends on child recipe (craft child first). */
function buildRecipeChildAdjacency(recipes: Map<number, AlchemyRecipe>): Map<number, number[]> {
  const adj = new Map<number, number[]>();
  for (const r of recipes.values()) {
    const outs: number[] = [];
    for (const ri of r.ingredientRows ?? []) {
      if (ri.ingredientRecipeId != null) {
        outs.push(ri.ingredientRecipeId);
      }
    }
    adj.set(r.id, outs);
  }
  return adj;
}

function hasDirectedCycle(adj: Map<number, number[]>, startNodes: number[]): boolean {
  const WHITE = 0;
  const GRAY = 1;
  const BLACK = 2;
  const color = new Map<number, number>();

  function dfs(u: number): boolean {
    color.set(u, GRAY);
    for (const v of adj.get(u) ?? []) {
      const c = color.get(v) ?? WHITE;
      if (c === GRAY) {
        return true;
      }
      if (c === WHITE && dfs(v)) {
        return true;
      }
    }
    color.set(u, BLACK);
    return false;
  }

  for (const n of startNodes) {
    if ((color.get(n) ?? WHITE) === WHITE && dfs(n)) {
      return true;
    }
  }
  return false;
}

/** Clamp to [0, 3000] and snap down to the in-game mastery bracket (steps of 50). */
export function bracketAlchemyMastery(mastery: number): number {
  const m = Math.max(0, Math.min(3000, Math.trunc(mastery)));
  return Math.floor(m / 50) * 50;
}

export class AlchemyBrewingService {
  constructor(
    private readonly recipes: AlchemyRecipeRepository,
    private readonly masteryBuffs: AlchemyMasteryBuffRepository,
    private readonly baseMaterials: BaseMaterialRepository,
  ) {}

  async listRecipes(): Promise<AlchemyRecipeListItemDto[]> {
    const rows = await this.recipes.findAllOrdered();
    return rows.map(recipeListItem);
  }

  async getRecipe(id: number): Promise<AlchemyRecipeDetailDto | null> {
    const row = await this.recipes.findByIdWithIngredientLines(id);
    return row ? recipeDetail(row) : null;
  }

  /**
   * Transitive recipe closure for craft-tree UI. Throws {@link AlchemyRecipeGraphCycleError} if the graph has a directed cycle.
   */
  async getCraftTreeContext(rootRecipeId: number): Promise<AlchemyCraftTreeContextDto> {
    const loaded = new Map<number, AlchemyRecipe>();
    const pending = new Set<number>([rootRecipeId]);

    while (pending.size > 0) {
      const batchIds = [...pending].filter((id) => !loaded.has(id));
      pending.clear();
      if (batchIds.length === 0) {
        break;
      }
      const rows = await this.recipes.findByIdsWithIngredientLines(batchIds);
      const foundIds = new Set(rows.map((r) => r.id));
      for (const id of batchIds) {
        if (!foundIds.has(id)) {
          throw new Error(`Missing recipe id=${id} while building craft tree context`);
        }
      }
      for (const r of rows) {
        loaded.set(r.id, r);
        for (const ri of r.ingredientRows ?? []) {
          if (ri.ingredientRecipeId != null && !loaded.has(ri.ingredientRecipeId)) {
            pending.add(ri.ingredientRecipeId);
          }
        }
      }
    }

    const adj = buildRecipeChildAdjacency(loaded);
    if (hasDirectedCycle(adj, [rootRecipeId])) {
      throw new AlchemyRecipeGraphCycleError();
    }

    const recipes = [...loaded.values()].sort((a, b) => a.id - b.id).map(recipeDetail);
    return { rootRecipeId, recipes };
  }

  async getBaseMaterial(id: number): Promise<AlchemyBaseMaterialDetailDto | null> {
    const row = await this.baseMaterials.findById(id);
    return row ? materialToDto(row) : null;
  }

  async getMasteryBuff(requestedMastery: number): Promise<AlchemyMasteryBuffDto | null> {
    const bracket = bracketAlchemyMastery(requestedMastery);
    const row = await this.masteryBuffs.findByBracketMastery(bracket);
    return row ? buffToDto(requestedMastery, bracket, row) : null;
  }
}
