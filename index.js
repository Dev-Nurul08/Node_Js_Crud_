import express from "express";
import connectDB from "./config/database.js"; 
import dotenv from "dotenv";
import router from "./routers/index.js";
import bodyParser from "body-parser";

dotenv.config();
connectDB();
const app = express();
const port = process.env.PORT || 3000;


app.set("view engine" , "ejs");
app.use(express.static("public"));  
app.use(bodyParser.urlencoded({ extended: true })); 



app.listen(port , (error)=>{
    if(error){
        console.log(error);
    }
    else{
        console.log(`server Started at http://localhost:${port}`);
    }
});



app.use(router);