import db from "../utils/db.js";

const repository = {
  create: (data) => {
    return db.user.create({ data });
  },

  findOne: (filters) => {
    return db.user.findFirst({ ...filters });
  },

  update: ({ where, data }) => {
    const updatedUser = db.user.update({
      where,
      data,
    });

    return updatedUser;
  },
};

export default repository;
