import {UserToken} from "../src/interfaces/user-token.interface";

declare global{
    namespace Express{
        interface Request{
        user?:UserToken;
        }
        }
}
export{};