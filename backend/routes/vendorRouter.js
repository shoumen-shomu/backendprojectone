const express = require("express");
const {
  createCategoty,
  getAllCategory,
  createSubCategory,
  getAllSubCategory,
  getAllCategoryWiseSubCategory,
  getAllOwnerWiseCategory,
<<<<<<< Updated upstream
  createCategory,
} = require("../controllers/vendorController");
const { createProduct, getAllProduct, getAllCategoryWiseProduct, getAllSubCategoryWiseProduct, getAllOwnerWiseProduct,bulkProductUploadController } = require("../controllers/productController");
=======
} = require("../controllers/vendorController");
const { createProduct } = require("../controllers/productController");
>>>>>>> Stashed changes
const multer = require("multer");
const _ = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
<<<<<<< Updated upstream

    let uniqueName = `eco-${Date.now()}`
    
    cb(null,uniqueName + '_' + file.originalname);
=======
    let uniqueName = `eco-${Date.now()}`;

    cb(null, uniqueName + "-" + file.originalname);
>>>>>>> Stashed changes
  },
});

const upload = multer({ storage: storage });

//category and subcategory
<<<<<<< Updated upstream
_.post("/create/category", createCategory);
=======
_.post("/create/category", createCategoty);
>>>>>>> Stashed changes
_.post("/create/subcategory", createSubCategory);
_.get("/all/category", getAllCategory);
_.get("/all/subcategory", getAllSubCategory);
_.get("/all/category/:id/subcategory", getAllCategoryWiseSubCategory);
_.get("/user/:id/category", getAllOwnerWiseCategory);

//product
_.post("/create/product",upload.array('photo'),createProduct);
<<<<<<< Updated upstream
_.post("/bulk/product",upload.single('file'),bulkProductUploadController);
_.get("/all/product",getAllProduct);
_.get("/all/category/:id/product",getAllCategoryWiseProduct)
_.get("/all/subcategory/:id/product",getAllSubCategoryWiseProduct)
_.get("/all/owner/:id/product",getAllOwnerWiseProduct)
=======
>>>>>>> Stashed changes

module.exports = _;
