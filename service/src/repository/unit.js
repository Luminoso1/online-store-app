import db from "../utils/db.js";

const repository = {
  findOne: (filters) => {
    return db.unit.findFirst({ ...filters });
  },
};

export default repository;
