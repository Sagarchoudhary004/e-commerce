import Address from "../models/addressModels.js";

const addAddress = async (req, res) => {
  try {
    const { fullName, mobileNumber, houseName, streetAddress, pincode } =
      req.body;
    const savedAddress = await Address.create({
      userId: req.user.id,
      fullName,
      mobileNumber,
      houseName,
      streetAddress,
      pincode,
    });
    res.status(201).json({
      message:"Address created successfully",
      address: savedAddress
    })
  } catch (error) {
    res.status(500).json({
      message: "Failed to add address",
      error: error.message,
    })
  }
};


export default addAddress