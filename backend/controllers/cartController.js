let Product = require("../models/productSchema");
let Cart = require("../models/cartSchema");

let createCart = async (req, res) => {
  let { productId, quantity = 1, owner } = req.body;

  let existingProduct = await Product.findOne({ _id: productId });

  if (!owner || !productId) {
    res.status(400).json({
      success: false,
      message: "Invalid Data",
    });
  }

  if (existingProduct.stock >= quantity) {
    let cart = new Cart({
      productId: productId,
      quantity: quantity,
      owner: owner,
    });

    cart.save();

    res.status(201).json({
      success: true,
      message: "Cart Added",
    });
  } else {
    res.status(400).json({
      success: true,
      message: "Out of Stock",
    });
  }
};

let increDecre = async (req,res)=>{
   let { productId, quantity, owner } = req.body;

   let existingProduct = await Cart.findOne({productId:productId})

}

module.exports = { createCart };
