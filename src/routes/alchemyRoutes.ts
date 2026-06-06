import { Router as createRouter } from 'express';
import type { AlchemyBrewingController } from '../controllers/AlchemyBrewingController';

export function createAlchemyRoutes(controller: AlchemyBrewingController) {
  const router = createRouter();

  router.get('/recipes', (req, res) => void controller.listRecipes(req, res));
  router.get('/recipes/:id/craft-tree-context', (req, res) => void controller.getCraftTreeContext(req, res));
  router.get('/recipes/:id', (req, res) => void controller.getRecipe(req, res));
  router.get('/materials/:id', (req, res) => void controller.getBaseMaterial(req, res));
  router.get('/mastery-buff', (req, res) => void controller.getMasteryBuff(req, res));

  return router;
}
