let Product = require("../models/productSchema");
let Cat = require("../models/categorySchema");
let SubCat = require("../models/subCategorySchema");

let { readSheet } = require("read-excel-file/node");

const schema = {
  title: {
    column: "title",
    type: String,
    required: true,
  },
  description: {
    column: "description",
    type: String,
  },
  shortDescription: {
    column: "shortDescription",
    type: String,
  },
  price: {
    column: "price",
    type: Number,
    required: true,
  },
  discountPrice: {
    column: "discountPrice",
    type: Number,
  },
  stoke: {
    column: "stoke",
    type: Number,
  },
  image_url: {
    column: "image_url",
    type: String,
  },
  slug: {
    column: "slug",
    type: String,
  },
  sku: {
    column: "sku",
    type: String,
  },
};

let createProduct = async (req, res) => {
  let {
    title,
    description,
    shortDescription,
    price,
    discountType,
    discountPrice,
    category,
    subCategory,
    isMain,
    owner,
  } = req.body;

  if(discountType && discountPrice){
    if(discountType === "percent"){
let afterDiscount = (price * discountPrice)/100

if(afterDiscount >= price){
  return res.status(400).json({
    success : false,
    message : "Invalid Discount"
  })
}
    }else{
if(discountPrice >= price){
  return res.status(400).json({
    success : false,
    message : "Invalid Discount"
  })
}
    }
  }

  let images = [];
  req.files.map((item, index) => {
    images.push({
      url: item.path,
      isMain: index == isMain ? true : false,
    });
  });

  console.log(images);

  // if (
  //   !title ||
  //   !description ||
  //   !shortDescription ||
  //   !brand ||
  //   !price ||
  //   !discountPrice ||
  //   !category ||
  //   !subCategory
  // ) {
  //   req.status(400).json({
  //     success: false,
  //     message: "Please fill all the fields",
  //   });
  // }

  let slug = title.toLowerCase().split(" ").join("-");

  let existingSlug = await Product.findOne({ slug: slug });

  if (existingSlug) {
    return res.status(400).json({
      success: false,
      message: "Slug Exists...",
    });
  }

  let sku = `eco-${Date.now()}`;

  let existingSku = await Product.findOne({ sku: sku });

  if (existingSku) {
    return res.status(400).json({
      success: false,
      message: "Sku Exists...",
    });
  }

  let product = new Product({
    title: title,
    description: description,
    shortDescription: shortDescription,
    price: price,
    discountPrice: discountPrice,
    category: category,
    subCategory: subCategory,
    slug: slug,
    sku: sku,
    images: images,
    owner: owner,
  });

  // await product.save();

  return res.status(201).json({
    success: true,
    message: "Product Created",
    product: product,
  });
};

//need to update
let getAllProduct = async (req, res) => {
  let product = await Product.find({}).populate([
    "category",
    "subCategory",
    "owner",
  ]);

  res.status(200).json({
    success: true,
    message: "All product",
    product: product,
  });
};

let getSingleProduct = async (req, res) => {
  let { slug } = req.params;
  let product = await Product.findOne({ slug: slug });

  res.status(200).json({
    success: true,
    message: "Single Product",
    data: product,
  });
};

let getAllCategoryWiseProduct = async (req, res) => {
  let { id } = req.params;

  let product = await Product.find({ category: id });

  res.status(200).json({
    success: true,
    message: `${product.length} Product`,
    data: product,
  });
};

let getAllSubCategoryWiseProduct = async (req, res) => {
  let { id } = req.params;

  let product = await Product.find({ subCategory: id });

  res.status(200).json({
    success: true,
    message: `${product.length} Product`,
    data: product,
  });
};

let getAllOwnerWiseProduct = async (req, res) => {
  let { id } = req.params;

  let product = await Product.find({ owner: id });
  res.status(200).json({
    success: true,
    message: `${product.length} Product`,
    data: product,
  });
};

let bulkProductUploadController = async (req, res) => {
  console.log("Hello", req.file);

  const { objects, errors } = await readSheet(req.file.path, { schema });

  console.log("objects", objects);
  console.log("error", errors);

  let products = [];

  objects.map((product, index) => {
    products.push({
      ...product,
      slug: product.slug
        ? product.slug
        : product.title.toLowerCase().split(" ").join("-"),
      sku: product.sku
        ? product.sku
        : `eco-${product.title.substring(0, 4)}-${Date.now()}`,
      images: [
        {
          url: product.images,
          isMain: false,
        },
      ],
    });
  });

  // console.log(products);

  await Product.insertMany(products);

  res.status(201).json({
    success: true,
    message: "All Products upload done",
  });
};

let updateProductController = async (req, res) => {
  let { id } = req.params;

  if (req.body.sku || req.body.slug) {
    return res.status(400).json({
      success: false,
      message: "You can not change sku or slug",
    });
  }

  // console.log(req.files);

  let existingProduct = await Product.findOne({ _id: id });

  let images = [...existingProduct.images];

  req.files.forEach((item, index) => {
    images.push({
      url: item.path,
      isMain: false,
    });
  });
  existingProduct.images = images;

  console.log(req.body.isMain, existingProduct);

  if (req.body.isMain) {
    existingProduct.images.map((item) => {
      item.isMain = false;
    });

    existingProduct.images[req.body.isMain].isMain = true;
  }

  if (req.body.deleteImage) {
    if (existingProduct.images[req.body.deleteImage].isMain) {
      existingProduct.images[0].isMain = true;
    }
    existingProduct.images.splice(req.body.deleteImage, 1);
  }

  await existingProduct.save();

  let data = await Product.findByIdAndUpdate({ _id: id }, req.body, {
    new: true,
  });

  res.status(200).json({
    success: true,
    message: "Product Updated",
  });
};

let deleteProductController = async (req, res) => {
  let { id } = req.params;

  await Product.findByIdAndDelete({ _id: id });

  res.status(200).json({
    success: true,
    message: "Product Deleted",
  });
};

//multiple image delete



module.exports = {
  createProduct,
  getAllProduct,
  getAllCategoryWiseProduct,
  getAllSubCategoryWiseProduct,
  getAllOwnerWiseProduct,
  bulkProductUploadController,
  updateProductController,
  deleteProductController,
  getSingleProduct,
};
