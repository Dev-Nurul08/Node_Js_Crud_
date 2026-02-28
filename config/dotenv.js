import dotenv from "dotenv";
dotenv.config();

export default {
    PORT : process.env.PORT || 3000,
    MongoURI : process.env.MONGO_URI || "mongodb://localhost:27017/nodejs_crud",          
};