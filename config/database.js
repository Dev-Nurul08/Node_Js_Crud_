import mongoose from "mongoose";    
import config from "./dotenv.js";

const connectDB = async () => { 
    try {
        await mongoose.connect(config.MongoURI,); 
        console.log("Database connected successfully");      
}
catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
}
};

connectDB();
export default connectDB;   