import { Router } from "express";
import adminRouter from "./admin.route.js";
import employeeRouter from "./employee.route.js";


const router = Router();

router.use('/admin', adminRouter);
router.use('/view', employeeRouter);

router.get('/', (req, res) => {
    res.redirect('/admin');
}); 



export default router;