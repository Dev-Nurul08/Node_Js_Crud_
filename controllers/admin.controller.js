import Employee from "../models/employeeModel.js";
import connectDB from "../config/databse.js";

const adminController = {
    homePage: async (req, res) => {
        const data = await Employee.find({});
        return res.render('index', { data });
    },
    addEmployeePage: (req, res) => {
        return res.render('./pages/add-Employee');
    },

};

export default adminController;