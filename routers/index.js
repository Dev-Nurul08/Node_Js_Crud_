import { Router } from 'express';
const router  = Router();

router.use('/admin', await import('./admin.route.js')); 

export default router;




