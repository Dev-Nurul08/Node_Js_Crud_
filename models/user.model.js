import mongoose from "mongoose";
import moment from "moment";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: String,
    image: String,
    status: {
        type: Boolean,
        default: true
    },
    created_date: {
        type: Date,
        default: () => moment().format('LL')
    },
    updated_date: {
        type: Date,
        default: () => moment().format('LL')
    }
});

const UserModel = mongoose.model("userTbl", userSchema);
export default UserModel;  



