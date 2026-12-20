import {
  saveMany,
  saveOne,
  getAll as getAllProducts,
  getByCategoryAndName as getByCategoryAndNameProduct,
  removeOne,
  editOne,
} from "../service/product.js";

export const createMany = async (req, res) => {
  const data = req.body;

  await saveMany(data);

  res.status(201).json({ message: "done" });
};

export const createOne = async (req, res) => {
  const file = req.file;
  const product = req.body.data;

  await saveOne(product, file);

  return res.status(201).json({ message: "done" });
};

export const getAll = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 5;

  const response = await getAllProducts(page, size);

  return res.status(200).json(response);
};

export const getByCategoryAndName = async (req, res) => {
  let { categoryName, productName } = req.params;

  const product = await getByCategoryAndNameProduct(categoryName, productName);

  return res.status(200).json({ product });
};

export const remove = async (req, res) => {
  const { id } = req.params;

  await removeOne(id);

  return res.status(200).json({ message: "done" });
};

export const edit = async (req, res) => {
  const file = req.file;
  const product = file ? JSON.parse(req.body.data) : req.body;

  await editOne(product, file);

  return res.status(200).json({ message: "done" });
};
