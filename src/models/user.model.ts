import mongoose from "mongoose";


export enum Role{
    User="User",
    Admin="Admin",
    SuperAdmin="SuperAdmin"
}

export interface IUser {
    userImage?:string;
    nationalId:string;
    name:string;
    email:string;
    phone:string;
    password:string;
    role:Role;
    isEmailVerified:boolean;
    passwordResetCode:string|undefined;
    resetPasswordExpire:Number|undefined;
    isPasswordVerified:boolean;
};

const userSchema = new mongoose.Schema<IUser>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique:true,
  },
  phone: {
    type: String,
    required: true,
  },
  nationalId: {
    type: String,
    required: true,
    length: 14,
    unique:true,
  },
  password:{
    type:String,
    required:true,
  },
  passwordResetCode:String,
  resetPasswordExpire:Date,
  isPasswordVerified:Boolean,
  role:{
    type:String,
    enum:[Role.Admin,Role.User,Role.SuperAdmin],
    default:Role.User
  },
  isEmailVerified:{
    type:Boolean,
    default:false,
  },
  userImage:String,
});

export const User = mongoose.model<IUser>("User", userSchema);
