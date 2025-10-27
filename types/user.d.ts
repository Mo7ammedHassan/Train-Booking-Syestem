import UserToken from "../src/interfaces/user-token.interface"
declare module "express" {
  interface Request {
    user?: UserToken;
  }
}

export{};
