import { Router } from 'express';
const router  = Router();
import { listUsers, createUser } from '../controllers/admin.controller';


router.get('/', admincontroller.homePages);

// POST /admin/users
router.post('/users', createUser);

export default router;

