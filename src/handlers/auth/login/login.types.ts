
export type TLoginRequest = {
  email: string;
  password: string;
};
export type TLoginResponse = {
  name: string;
  email: string;
  phone: string;
  nationalId: string;
};