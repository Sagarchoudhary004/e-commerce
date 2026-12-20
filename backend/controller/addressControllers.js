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
      message: "Address created successfully",
      address: savedAddress,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add address",
      error: error.message,
    });
  }
};
const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      userId: req.user.id,
    });
    res.status(200).json({
      message: "address find successfully",
      address: addresses,
    });
  } catch (error) {
    res.status(500).json({
      message: "Faild to find address",
      error: error,
    });
  }
};
const updateAddress = async (req, res) => {
  try {
    const { fullName, mobileNumber, houseName, streetAddress, pincode } =
      req.body;
    const address = await Address.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        fullName,
        mobileNumber,
        houseName,
        streetAddress,
        pincode,
      },
      {
         new: true,
        runValidators: true
       },
    );
    if(address == null){
     return res.status(404).json({
        message: "address not found"
      })
    }
    res.status(200).json({
      message: "address update successfully",
      address: address
    })
  } catch (error) {
    res.status(500).json({
      message: "Faild to update address",
      error: error.message
    })
  }
};
const deleteAddress = async (req,res)=>{
  try {
      const address = await Address.findOneAndDelete({
        _id : req.params.id,
        userId : req.user.id
      })
      if(address == null){
     return res.status(404).json({
        message: "address not found"
      })
    }
     res.status(200).json({
      message: "address delete successfully",
      address: address
    })
  } catch (error) {
    res.status(500).json({
      message: "Faild to delete address",
      error: error.message
    })
  }
}


export { addAddress, getAddresses, updateAddress, deleteAddress };
