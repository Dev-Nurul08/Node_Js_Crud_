import express from "express";
import connectDB from "./config/database.js";
import adminRoute from "./routers/admin.route.js"; 
const userController = {
    homePages : (req,res)=>{
        return res.render("index");
    },
    listUsers : async (req, res) => {
        const users = await require('../models/user.model').findAll();
        res.render('pages/viewtable', { users });
    },
    createUser : async (req, res) => {
        // validate req.body, save user, redirect…
        res.redirect('/admin/users');
    }
}

export default userController;