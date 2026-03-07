import { Router } from "express";
import adminController from "../controllers/admin.controller.js";
import employeeController from "../controllers/employee.controller.js";   

const adminRouter = Router();

adminRouter.get('/', adminController.homePage);
adminRouter.get('/add-employee', adminController.addEmployeePage);

export default adminRouter;