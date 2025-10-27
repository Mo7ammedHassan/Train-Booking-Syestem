import { Role } from "../models/user.model";

export interface UserToken {
    id:string;
    role:Role;
    email:string
};