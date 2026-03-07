import { Router } from "express";
import employeeController from "../controllers/employee.controller.js";


const employee_route = Router();


employee_route.get('/add-employee', employeeController.addEmployeePage);
employee_route.get('/view-employee', employeeController.viewEmployeesPage);
employee_route.get('/delete-employee/:id', employeeController.deleteEmployee);
// employee_route.get('/edit-employee/:id', employeeController.editEmployee);



export default employee_route;