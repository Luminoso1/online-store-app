import { setSessionCookie, clearSessionCookie } from "../utils/cookie.js";

import auth from "../service/auth.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const { token, user } = await auth.login(email, password);

  return setSessionCookie(res, token).status(200).json({
    message: "done",
    user,
  });
};

export const register = async (req, res) => {
  const { role = "CUSTOMER" } = req.body;

  const user = await auth.register({ ...req.body, role });

  return res.status(200).json({
    message: "user sucessfully created. Now verify your email",
    user,
  });
};

export const logout = (_req, res) => {
  return clearSessionCookie(res)
    .status(200)
    .json({ message: "logout successfully" });
};

export const verifyEmail = async (req, res) => {
  const { token } = req.params;

  await auth.verify(token);

  return res.status(200).json({ message: "email verified successfully" });
};
