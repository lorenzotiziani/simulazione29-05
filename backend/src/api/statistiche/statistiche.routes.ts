import { Router } from 'express';
import { validate } from '../../middleware/validate.middleware';
import { StatisticheController } from './statistiche.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { statisticheSchema } from './statistiche.dto';
const router = Router();

router.use(authMiddleware);

router.get("/", validate(statisticheSchema), StatisticheController.riepilogo);

export default router;