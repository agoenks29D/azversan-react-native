export interface IUser {
  id: number;
  username: string;
  isAdmin: boolean;
  gender: 'male' | 'female' | null;
  fullName: string;
  photoProfile: string | null;
}
