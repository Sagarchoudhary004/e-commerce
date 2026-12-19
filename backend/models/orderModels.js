import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: {
    type: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        productName: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],
    required: true,
  },
  deliveryAddress: {
    fullName: String,
    mobileNumber: String,
    houseName: String,
    streetAddress: String,
    pincode: String
  },
  totalAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    default : "COD",
    required: true
  },
  orderStatus:{
    type :String,
    required: true,
    default: "Pending"
  }
},
{timestamps: true}
);
const order = mongoose.model("Order", orderSchema);
export default order;
