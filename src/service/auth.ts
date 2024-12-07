import {CoreAPI} from './api';
import {IUser} from './user';

interface IAuthenticated {
  user: IUser;
  token: string;
  refresh: string;
}

export const signIn = async (identity: string, password: string) => {
  const {data} = await CoreAPI.post<IAuthenticated>('/auth/sign-in', {
    identity,
    password,
  });

  return data;
};
