import order from "../models/orderModels.js";

const addorder = async (req, res) => {
  try {
    const { items, deliveryAddress, } = req.body;
    
    if (!items || !deliveryAddress ) {
      return res.status(400).json({
        message: "all field are required",
      });
    }
    if (items.length == 0) {
      return res.status(400).json({
        message: "Plese add item first",
      });
    }
    const totalAmount = items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
    
    const saveOrder = await order.create({
      userId: req.user.id,
      items,
      deliveryAddress,
      totalAmount,
    });
    res.status(201).json({
      message: "order created successfully",
      order: saveOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};
export { addorder };
