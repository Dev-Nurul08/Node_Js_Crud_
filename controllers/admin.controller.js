import Employee from "../models/employeeModel.js";
import connectDB from "../config/databse.js";

const adminController = {
    homePage: async (res) => {
        const data = await Employee.find({});
        return res.render('index', { data });
    },
    addEmployeePage: (res) => {
        return res.render('./pages/add-Employee');
    },

};

export default adminController;