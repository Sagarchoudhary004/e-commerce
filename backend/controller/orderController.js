import order from "../models/orderModels.js";

const addorder = async (req, res) => {
  try {
    const { items, deliveryAddress } = req.body;

    if (!items || !deliveryAddress) {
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

const getMyOrders = async (req, res) => {
  try {
    const myorder = await order
      .find({
        userId: req.user.id,
      })
      .sort({ createdAt: -1 });
    res.status(200).json({
      message: "Orders fetched successfully",
      order: myorder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Faild to find order",
      error: error.message,
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const orderId = await order.findOne({
      userId: req.user.id,
      _id: req.params.id,
    });
    if (!orderId) {
      return res.status(404).json({
        message: "Order not found",
      });
    }
    res.status(200).json({
      message: "order find successfully",
      order: orderId,
    });
  } catch (error) {
    res.status(500).json({
      message: "faild to find order detail ",
      error: error.message,
    });
  }
};
const cancelOrder = async (req, res) => {
  try {
    const cancelOrderid = await order.findOneAndUpdate(
      {
        userId: req.user.id,
        _id: req.params.id,
      },
      {
        orderStatus: "Cancelled",
      },
      {
        new: true,
      },
    );
    if (!cancelOrderid) {
      return res.status(404).json({
        message: "Order not found",
      });
    }
    res.status(200).json({
      message: "order cancel successfully",
      order: cancelOrderid,
    });
  } catch (error) {
    res.status(500).json({
      message: "faild to cancel order",
      error: error.message,
    });
  }
};
const deleteOrder = async (req, res) => {
  try {
    const deleteOrderid = await order.findOneAndDelete(
      {
        userId: req.user.id,
        _id: req.params.id
      });
      if(deleteOrderid == null){
       return res.status(404).json({
          message: "Faild to find order"
        })}
        res.status(200).json({
          message:"order deleted successfully",
          deleteOrderid:deleteOrderid
        })
      
  } catch (error) {
    res.status(500).json({
      message: "Faild to delete order",
      error: error.message,
    })
  }
};
export { addorder, getMyOrders, getOrderById, cancelOrder , deleteOrder};
