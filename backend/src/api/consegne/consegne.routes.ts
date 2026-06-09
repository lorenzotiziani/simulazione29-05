import { Router } from 'express';
import { validate } from '../../middleware/validate.middleware';
import { ConsegneController } from './consegne.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { createConsegnaSchema, updateConsegnaSchema, updateStatoConsegnaSchema, filtroConsegnaSchema } from './consegne.dto';
import { idRequirements } from '../public.dto';
const router = Router();

router.use(authMiddleware);

router.get('/', ConsegneController.getAll);
router.get('/filtro', validate(filtroConsegnaSchema), ConsegneController.filtra);
router.get('/cliente/:clienteId', validate(idRequirements), ConsegneController.getByClienteId);
router.get('/:id', validate(idRequirements), ConsegneController.getById);
router.post('/', validate(createConsegnaSchema), ConsegneController.create);
router.put('/:id', validate(idRequirements), validate(updateConsegnaSchema), ConsegneController.updateById);
router.delete('/:id', validate(idRequirements), ConsegneController.deleteById);
router.put('/:id/stato', validate(idRequirements), validate(updateStatoConsegnaSchema), ConsegneController.updateStatoById);


export default router;