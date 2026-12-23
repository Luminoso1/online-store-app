import { v4 as uuidv4 } from "uuid";
import db from "../repository/verify.js";

export const generateVerificationToken = async (email) => {
  const token = uuidv4();

  const expires = new Date(new Date().getTime() + 3600 * 1000);

  const existingToken = await db.findOne({
    where: { email: email },
  });

  if (existingToken) {
    await db.delete({
      where: { email: existingToken.email },
    });
  }

  const verificationToken = await db.create({
    email,
    token,
    expires,
  });

  return verificationToken;
};
