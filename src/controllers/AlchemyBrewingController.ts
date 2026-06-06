import type { Request, Response } from 'express';
import { AlchemyRecipeGraphCycleError, bracketAlchemyMastery, AlchemyBrewingService } from '../services/AlchemyBrewingService';

export class AlchemyBrewingController {
  constructor(private readonly alchemy: AlchemyBrewingService) {}

  listRecipes = async (_req: Request, res: Response): Promise<void> => {
    const recipes = await this.alchemy.listRecipes();
    res.json({ recipes });
  };

  getRecipe = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id < 1) {
      res.status(400).json({ message: 'Invalid recipe id' });
      return;
    }
    const recipe = await this.alchemy.getRecipe(id);
    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }
    res.json({ recipe });
  };

  getCraftTreeContext = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id < 1) {
      res.status(400).json({ message: 'Invalid recipe id' });
      return;
    }
    try {
      const context = await this.alchemy.getCraftTreeContext(id);
      res.json(context);
    } catch (e) {
      if (e instanceof AlchemyRecipeGraphCycleError) {
        res.status(400).json({ message: e.message });
        return;
      }
      throw e;
    }
  };

  getMasteryBuff = async (req: Request, res: Response): Promise<void> => {
    const raw = req.query.mastery;
    const mastery = typeof raw === 'string' ? Number(raw) : Number.NaN;
    if (!Number.isFinite(mastery)) {
      res.status(400).json({ message: 'Query ?mastery= is required (number 0–3000)' });
      return;
    }
    const buff = await this.alchemy.getMasteryBuff(mastery);
    if (!buff) {
      res.status(404).json({ message: 'No mastery buff row for bracket', bracket: bracketAlchemyMastery(mastery) });
      return;
    }
    res.json({ buff });
  };

  getBaseMaterial = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id < 1) {
      res.status(400).json({ message: 'Invalid material id' });
      return;
    }
    const material = await this.alchemy.getBaseMaterial(id);
    if (!material) {
      res.status(404).json({ message: 'Material not found' });
      return;
    }
    res.json({ material });
  };
}
