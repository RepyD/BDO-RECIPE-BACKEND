import { config } from 'dotenv';
config();
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { AlchemyMasteryBuff } from '../entities/AlchemyMasteryBuff';
import { CookingMasteryBuff } from '../entities/CookingMasteryBuff';
import { AlchemyRecipe } from '../entities/AlchemyRecipe';
import { BaseMaterial } from '../entities/BaseMaterial';
import { Icon } from '../entities/Icon';
import { RecipeIngredient } from '../entities/RecipeIngredient';
import { InitialUsers1730000000000 } from '../migrations/1730000000000-InitialUsers';
import { AlchemyMasteryBuffs1730000100000 } from '../migrations/1730000100000-AlchemyMasteryBuffs';
import { CookingMasteryBuffs1730000200000 } from '../migrations/1730000200000-CookingMasteryBuffs';
import { AlchemyRecipes1730000300000 } from '../migrations/1730000300000-AlchemyRecipes';
import { BaseMaterialsAndRecipeIngredients1730000400000 } from '../migrations/1730000400000-BaseMaterialsAndRecipeIngredients';
import { AlchemyYieldFlagsAndBlueProportion1730000500000 } from '../migrations/1730000500000-AlchemyYieldFlagsAndBlueProportion';
import { AlchemyMasteryEffectColumn1730000600000 } from '../migrations/1730000600000-AlchemyMasteryEffectColumn';
import { ReagentMasteryEffectOff1730000700000 } from '../migrations/1730000700000-ReagentMasteryEffectOff';
import { IconsTable1730000800000 } from '../migrations/1730000800000-IconsTable';
import { BaseMaterialAcquisitionNotes1730000900000 } from '../migrations/1730000900000-BaseMaterialAcquisitionNotes';
import { AlchemyRecipeEffectDescription1730001000000 } from '../migrations/1730001000000-AlchemyRecipeEffectDescription';
import { IconFolderPathAndFileName1730001010000 } from '../migrations/1730001010000-IconFolderPathAndFileName';

const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [User, AlchemyMasteryBuff, CookingMasteryBuff, AlchemyRecipe, BaseMaterial, RecipeIngredient, Icon],
  migrations: [
    InitialUsers1730000000000,
    AlchemyMasteryBuffs1730000100000,
    CookingMasteryBuffs1730000200000,
    AlchemyRecipes1730000300000,
    BaseMaterialsAndRecipeIngredients1730000400000,
    AlchemyYieldFlagsAndBlueProportion1730000500000,
    AlchemyMasteryEffectColumn1730000600000,
    ReagentMasteryEffectOff1730000700000,
    IconsTable1730000800000,
    BaseMaterialAcquisitionNotes1730000900000,
    AlchemyRecipeEffectDescription1730001000000,
    IconFolderPathAndFileName1730001010000,
  ],
  subscribers: [],
});

export default AppDataSource;
