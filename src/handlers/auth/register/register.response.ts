import { IUser } from "../../../models/user.model";

export const responseRegister = (user: IUser) => {
  return {
    name: user.name,
    email: user.email,
    phone: user.phone,
    nationalId: user.nationalId,
  };
};