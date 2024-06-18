export interface IAuthState {
  isLoading: boolean;
  userId: any | null;
  error: Error | string | null;
  refresh: number;
  user:null,
  token: string;
}
