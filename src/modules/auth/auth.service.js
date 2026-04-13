import { User } from "../../db/models/user.model.js";

export const register = async (req, res, next) => {
  try {
    const userExist = await User.findOne({
      where: { email: req.body.email },
    });

    if (userExist) {
      return res
        .status(409)
        .json({ success: false, message: "user already exist!" });
    } else {
      const createdUser = await User.create(req.body, {
        fields: ["userName", "email", "password", "dob", "age"],
      });
      return res
        .status(201)
        .json({
          success: true,
          message: "user created successfully",
          data: createdUser,
        });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "server error", error: error });
  }
};

export const login = async (req, res, next) => {
  try {
    const userExist = await User.findOne({
      where: { email: req.body.email },
      attributes: ["email", ["password", "pass"]],
    });

    if (!userExist || userExist.getDataValue("pass") != req.body.password) {
      return res
        .status(404)
        .json({ success: false, message: "invalid credintials" });
    }

    return res
      .status(201)
      .json({ success: true, message: "login successfully", data: userExist });
  } catch (error) {
    return res.status(500).json({ success: false, message: "server erorr" });
  }
};
