export interface IAuthState {
  isLoading: boolean;
  userId: any | null;
  error: Error | string | null;
  refresh: number;
 
  token: string;
}
