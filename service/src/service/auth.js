import { generateToken } from "../utils/jwt.js";
import { comparePassword, encryptPassword } from "../utils/bcrypt.js";
import { generateVerificationToken } from "../utils/verification.js";
import { sendVerificationEmail } from "../utils/nodemailer.js";

import dbAuth from "../repository/auth.js";
import dbVerify from "../repository/verify.js";

const login = async (email, password) => {
  // get user from db
  const user = await dbAuth.findOne({
    where: { email: email },
  });

  if (!user) {
    throw new Error("invalid credentials");
  }

  // ensure user is verified
  if (!user.isVerified) {
    const verificationToken = await generateVerificationToken(user.email);
    await sendVerificationEmail(user.email, verificationToken.token);
    console.log(verificationToken);

    throw new Error("verify account");
  }

  // compare password
  const isPasswordMatch = comparePassword(password, user.password);

  if (!isPasswordMatch) {
    throw new Error("invalid credentials");
  }

  // generate token & set token
  const payload = {
    id: user.id,
    role: user.role,
  };

  const token = await generateToken(payload);
  const userMapped = Mapper.toResponse(user);

  return {
    token,
    user: userMapped,
  };
};

const register = async ({
  username,
  email,
  address,
  phone,
  password,
  role,
}) => {
  const isUser = await dbAuth.findOne({
    where: { email: email },
  });

  if (isUser) {
    throw new Error("account already exists");
  }

  const hash = encryptPassword(password);

  const newUser = await dbAuth.create({
    username,
    email,
    address,
    phone,
    password: hash,
    role,
  });

  const verificationToken = await generateVerificationToken(newUser.email);
  await sendVerificationEmail(newUser.email, verificationToken);

  const user = Mapper.toResponse(newUser);

  return user;
};

const verify = async (token) => {
  const verificationRecord = await dbVerify.findOne({
    where: { token },
  });

  if(!verificationRecord) {
    throw new Error("token not found")
  }

  // ensure token has not expired
  if (new Date() > verificationRecord.expires) {
    await dbVerify.delete({
      where: { email: verificationRecord.email },
    });
    throw new Error("token has expired");
  }

  // verify user email -> isVerified { true }
  const updatedUser = await dbAuth.update({
    where: { email: verificationRecord.email },
    data: { isVerified: true },
  });

  if (!updatedUser) {
    throw new Error("user not found");
  }

  // delete the email token
  await dbVerify.delete({
    where: { email: verificationRecord.email },
  });
};

export default { login, register, verify };

class Mapper {
  static toResponse(user) {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      address: user.address,
      phone: user.phone,
      role: user.role,
    };
  }
}
