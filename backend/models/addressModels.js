import mongoose from "mongoose";

const addresSchema = new mongoose.Schema({
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        fullName: {
            type: String,
            required: true,
        },
        mobileNumber: {
            type: String,
            required: true,
        },
        houseName: {
            type: String,
            required: true,
        },
        streetAddress: {
            type: String,
            required: true,
        },
        pincode: {
            type: String,
            required: true,
        },
        
        },
        {timestamps: true}
    );
const Address = mongoose.model("Address", addresSchema);
export default Address;
