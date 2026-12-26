import db from "../utils/db.js";

const repository = {
  create: (data) => {
    return db.product.create({ data });
  },

  findById: (id) => {
    return db.product.findFirst({ where: { id: id } });
  },

  findOne: (filters) => {
    return db.product.findFirst({ ...filters });
  },

  findMany: (filters) => {
    return db.product.findMany({ ...filters });
  },

  update: (props) => {
    return db.product.update({ ...props });
  },

  delete: (filters) => {
    return db.product.delete({ ...filters });
  },

  count: () => {
    return db.product.count();
  },
};

export default repository;
