import db from "../utils/db.js";

const repository = {
  findOne: (filters) => {
    return db.category.findFirst({ ...filters });
  },
};

export default repository;
