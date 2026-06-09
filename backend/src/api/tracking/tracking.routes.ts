import { Router } from 'express';
import { validate } from '../../middleware/validate.middleware';
import { TrackingController } from './tracking.controller';
import { trackingSchema } from './tracking.dto';
const router = Router();

router.post("/", validate(trackingSchema), TrackingController.cerca);

export default router;