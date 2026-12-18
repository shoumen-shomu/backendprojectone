const express = require('express');
const { userController, updateProfile } = require('../controllers/userController');
const _ = express.Router();
const { getSingleProduct, getAllProduct } = require('../controllers/productController');
const { getAllCategory, getAllSubCategory, getAllCategoryWiseSubCategory, getAllOwnerWiseCategory } = require('../controllers/vendorController');


_.get('/alluser',userController)
_.post('/update/:id',updateProfile)

_.get("/all/product", getAllProduct);
_.get("/single/product/:slug",getSingleProduct)


_.get("/all/category", getAllCategory);
_.get("/all/subcategory", getAllSubCategory);
_.get("/all/category/:id/subcategory", getAllCategoryWiseSubCategory);
_.get("/user/:id/category", getAllOwnerWiseCategory);


module.exports = _

