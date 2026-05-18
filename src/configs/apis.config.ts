export const CLIENT_URL = process.env.NEXT_PUBLIC_CLIENT_URL;
export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
export const apis = {
  login: `/auth/login`,
  loginWithGoogle: `/auth/login-with-google`,
  register: `/auth/register`,
  me: `/users/profile`,
};
export const serverApis = {
  register: `/api/register`,
  me: `/api/me`,
};
