import db from "../repository/product.js";
import { uploadToCloudinary } from "../utils/cloudinary.js";

export const saveMany = async (data) => {
  const products = data.map(async (product) => {
    const unit = await db.findOne({ where: { name: product.unit } });
    const category = await db.findOne({ where: { name: product.category } });

    if (!unit || !category) {
      throw new Error(`Unit or Category not found for product ${product.name}`);
    }

    // upload image to cloudinary
    const result = await uploadToCloudinary(file.buffer);
    const imageUrl = result.secure_url;

    const newProduct = await db.product.create({
      data: {
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        comments: product.comments,
        image: imageUrl,
        unitId: unit.id,
        categoryId: category.id,
      },
    });

    return newProduct;
  });

  await Promise.all(products);
};

export const saveOne = async (product, file) => {
  const unit = await db.findOne({ name: product.unit });
  const category = await db.findOne({ name: product.category });

  if (!unit || !category) {
    throw new Error(`Unit or Category not found for product ${product.name}`);
  }

  // upload image to cloudinary
  const result = await uploadToCloudinary(file.buffer);
  const imageUrl = result.secure_url;

  await db.product.create({
    data: {
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      comments: product.comments,
      image: imageUrl,
      unitId: unit.id,
      categoryId: category.id,
    },
  });
};

export const getAll = async (page, size) => {
  const skip = (page - 1) * size;
  const take = size;

  const products = await db.findMany({
    include: {
      unitId: false,
      categoryId: false,
      category: true,
      unit: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    skip,
    take,
  });

  if (!products.length) {
    return res.status(200).json({ message: "no products available" });
  }

  const totalProducts = await db.count();
  const totalPages = Math.ceil(totalProducts / size);

  const formatedProducts = products.map((product) => ({
    ...product,
    category: product.category.name,
    unit: product.unit.name,
  }));

  return {
    products: formatedProducts,
    pagination: {
      total: totalProducts,
      pages: totalPages,
      current: page,
      size: products.length,
    },
  };
};

export const getByCategoryAndName = async (categoryName, productName) => {
  const category = categoryName.replace(/-/g, " ");
  const name = productName.replace(/-/g, " ");

  const product = await db.findOne({
    where: {
      category: {
        name: {
          contains: category,
        },
      },
      name: {
        contains: name,
      },
    },
    include: {
      category: true,
      unit: true,
    },
  });

  if (!product) {
    throw new Error("product not found");
  }

  const formatedProduct = {
    ...product,
    category: product.category.name,
    unit: product.unit.name,
  };

  return formatedProduct;
};

export const removeOne = async () => {
  const productDeleted = await db.delete({ where: { id: id } });

  if (!productDeleted) {
    throw new Error("product not found");
  }
};

export const editOne = async (product, file) => {
  let imageUrl = product?.image || "";

  if (file) {
    const result = await uploadToCloudinary(file.buffer);
    imageUrl = result.secure_url;
  }

  const productDb = await db.update({
    where: { id: product.id },
    data: {
      name: product.name,
      quantity: product.quantity,
      price: product.price,
      image: imageUrl,
      comments: product.comments,
    },
  });

  if (!productDb) {
    throw new Error("something went wrong");
  }
};
