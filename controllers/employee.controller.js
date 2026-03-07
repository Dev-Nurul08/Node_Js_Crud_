import Employee from "../models/employeeModel.js";
import fs from "fs";

const employeeController = {
    addEmployeePage: (req, res) => {
        return res.render('pages/add-employee');
    },
    addEmployee: async (req, res) => {
        try {
        
            const employee = await Employee.create(req.body)
          
            if (req.headers.accept?.includes('application/json')) {
                return res.json({ success: true, employee });
            }
            return res.redirect('/employees/view-employees');
        } catch (error) {
            if (req.headers.accept?.includes('application/json')) {
                return res.status(500).json({ success: false, message: error.message });
            }
            return res.redirect('/employees/add-employee');
        }
    },
    viewEmployeesPage: async (req, res) => {
        try {
            const employees = await Employee.find();

            if (req.headers.accept?.includes('application/json')) {
                return res.json({ success: true, employees });
            }
            return res.render('./pages/view-employee', { employees });
        } catch (error) {
            if (req.headers.accept?.includes('application/json')) {
                return res.status(500).json({ success: false, message: error.message });
            }
            return res.render('./pages/view-employee', { employees: [] });
        }
    },
    deleteEmployee: async (req, res) => {
        try {
            const { id } = req.params;
            const data = await Employee.findByIdAndDelete(id);
            if (data && data.image) {
                try { fs.unlinkSync(data.image); } catch (e) { }
            }

            if (req.headers.accept?.includes('application/json')) {
                return res.json({ success: true, message: 'Employee deleted successfully' });
            }
            return res.redirect('/employees/view-employees');
        } catch (error) {
            if (req.headers.accept?.includes('application/json')) {
                return res.status(500).json({ success: false, message: error.message });
            }
            return res.redirect('/employees/view-employees');
        }
    },
    editEmployeePage: async (req, res) => {
        const { id } = req.params;
        const data = await Employee.findById(id);
        return res.render('./pages/edit-employee', { data });
    },
    
   
}

export default employeeController;