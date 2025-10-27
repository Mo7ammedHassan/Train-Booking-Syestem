import { RequestHandler} from "express";
import { User } from "../../../models/user.model";
import { createToken } from "../../../services/create-token";
import { emailVerification } from "../../../services/email.service";
import bcrypt from "bcrypt";
import { TRegisterRequest, TRegisterResponse } from "./register.types";
import { responseRegister } from "./register.response";
const register: RequestHandler<
  {},
  TRegisterResponse | { message: string },
  TRegisterRequest
> = async (req, res) => {
  let { name, email, phone, password, nationalId } = req.body;
  const findEmail = await User.findOne({ email: email });
  if (!findEmail) {
    password = await bcrypt.hash(password, 15);

    /// عايز دلوقت استدعيها اعمل اي
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
      req.file?.filename
    }`;
    const user = new User({
      name: name,
      email: email,
      phone: phone,
      password: password,
      nationalId: nationalId,
      userImage: imageUrl,
    });
    
    const token = createToken({
      id: user._id,
      email: user.email,
      role: user.role,
    });
    1
    emailVerification(token);
    await user.save();
    res.json(responseRegister(user));
  } else {
    res.json({ message: "user already exist" });
  }
};

export default register;
