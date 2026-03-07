import express from "express";
import {envConfig} from "./config/dotenv.js";
import bodyParser from "body-parser";
import routes from './routers/index.js'


const app = express();
const PORT = envConfig.PORT || 3000;


app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.set(express.static('public'));


app.use('/', routes);


app.listen(PORT, (err) => {
    if (err) {
        console.log("Error starting server:", err);
    }
    else{
        console.log(` Server started on http://localhost:${PORT}`);
    }
    
});