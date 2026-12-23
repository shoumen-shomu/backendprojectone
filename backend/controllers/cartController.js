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
 
  let existingCart = await Cart.findOne({ productId: productId, owner: owner });

  if (existingCart) {
    let total = existingCart.quantity + 1;
    

    if (total > existingProduct.stock) {
      return res.status(201).json({
        success: false,
        message: "Out of stock",
      });
    }
    existingCart.quantity = existingCart.quantity + 1;
    existingCart.save();
    return res.status(201).json({
      success: true,
      message: "Cart Added",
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

let increDecre = async (req, res) => {
  let { cartId, quantity, owner, type } = req.body;

  let existingCart = await Cart.findOne({ _id: cartId, owner: owner }).populate(
    "productId",
  );

  if (type === "plus") {
    let total = existingCart.quantity + quantity;

    if (total > existingCart.productId.stock) {
      return res.status(201).json({
        success: false,
        message: "Out of stock",
      });
    } else {
      // existingCard.quantity = existingCard.quantity  + 1
      existingCart.quantity = existingCart.quantity + quantity;
    }
  } else {
    if (existingCart.quantity > 1) {
      // existingCard.quantity = existingCard.quantity  - 1
      existingCart.quantity = existingCart.quantity - quantity;
    } else {
      await Cart.findByIdAndDelete({ _id: cartId });

      res.status(400).json({
        status: false,
        message: "Please Try again",
      });
    }
  }

  existingCart.save();

  res.status(201).json({
    success: true,
    message: "Cart Updated",
  });
};

let getCart = async (req, res) => {
  let { owner } = req.body;

  let carts = await Cart.find({ owner: owner }).populate("productId");

  console.log(carts);
};

module.exports = { createCart, increDecre, getCart };
