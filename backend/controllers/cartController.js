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

let increDecre = async (req, res) => {
  let { cartId, quantity, owner, type } = req.body;

  let existingCard = await Cart.findOne({ _id: cartId, owner: owner }).populate("productId");

  if (type === "plus") {
    let total = existingCard.quantity + quantity;

    if (total > existingCard.productId.stock) {
      return res.status(201).json({
        success: false,
        message: "Out of stock",
      });
    } else {
      // existingCard.quantity = existingCard.quantity  + 1
      existingCard.quantity = existingCard.quantity + quantity;
    }
  } else {
    if (existingCard.quantity > 1) {
      // existingCard.quantity = existingCard.quantity  - 1
      existingCard.quantity = existingCard.quantity - quantity;
    } else {
      await Cart.findByIdAndDelete({_id : cartId})

      res.status(400).json({
        status : false,
        message : "Please Try again"

      })
    }
  }

  existingCard.save();

  res.status(201).json({
    success: true,
    message: "Cart Updated",
  });
};

let getCart = async (req,res)=>{

  let {owner} = req.body

   let carts = await Cart.find({owner : owner})

   console.log(carts);
   

}





module.exports = { createCart, increDecre,getCart };
