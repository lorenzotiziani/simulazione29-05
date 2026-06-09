import {Router} from 'express';
import authRouter from './api/auth/auth.routes';
import userRouter from './api/user/user.routes';
import clientiRouter from './api/clienti/clienti.routes';
import consegneRouter from './api/consegne/consegne.routes';
import trackingRouter from './api/tracking/tracking.routes';
import statisticheRouter from './api/statistiche/statistiche.routes';

const router=Router();

router.use('/auth',authRouter)
router.use('/users', userRouter)
router.use('/clienti', clientiRouter)
router.use('/consegne', consegneRouter)
router.use('/tracking', trackingRouter)
router.use('/statistiche', statisticheRouter)


export default router;