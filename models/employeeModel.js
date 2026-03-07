 import mongoose from 'mongoose';


   const employeeSchema = new mongoose.Schema({

    id:{
        type: String,
        required: [true, 'Employee ID is required'],
        unique: true
    },
     name: {
       type: String,
       required: [true, 'Name is required'],
       
     },
     role: {
       type: String,
       required: [true, 'Position is required'],
      enum: [, 'Developer' ,'Sales', 'Marketing', 'HR', 'Finance', 'Operations', 'Other']
     },

     department: {
       type: String,
       required: [true, 'Department is required'],
       enum: ['IT', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations', 'Other']
     },
     
     salary: {
       type: Number,
       required: [true, 'Salary is required'],
       min: 0
     },
     
     joinedDate: {
       type: Date,
       required: [true, 'Joined date is required'],
       default: Date.now
     },
   }, {
     timestamps: true
   });

   const Employee = mongoose.model('Employee', employeeSchema);

   export default Employee;

