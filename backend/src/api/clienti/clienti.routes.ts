import { Router } from 'express';
import { validate } from '../../middleware/validate.middleware';
import { ClientiController } from './clienti.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { createClienteSchema, updateClienteSchema } from './clienti.dto';
import { idRequirements } from '../public.dto';

const router = Router();

router.use(authMiddleware)

router.get('/', ClientiController.getAll);
router.get('/:id', validate(idRequirements), ClientiController.getById);
router.post('/', validate(createClienteSchema), ClientiController.create);
router.put('/:id',validate(idRequirements), validate(updateClienteSchema), ClientiController.updateById);
router.delete('/:id', validate(idRequirements), ClientiController.deleteById);


export default router;