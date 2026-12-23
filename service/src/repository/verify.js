import db from "../utils/db.js";

const repository = {
  create: (data) => {
    return db.emailVerification.create({ data });
  },

  findOne: (filters) => {
    return db.emailVerification.findFirst({ ...filters });
  },

  delete: (filters) => {
    return db.emailVerification.delete({ ...filters });
  },
};

export default repository;
