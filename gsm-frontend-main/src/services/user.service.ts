import { HttpService } from './base.service';

class UserService extends HttpService {
  private readonly prefix: string = 'user';

  /**
   * Add a referral to the current user
   * @param data { referralId: string }
   */
  addReferral = (data: { referralId: string }): Promise<any> => {
    return this.post(`${this.prefix}/add-referral`, data);
  };

  /**
   * Sign in
   * @param data
   */
  getUser = (): Promise<any> => {
    return this.get(`${this.prefix}/me`);
  };

  /**
   * Get ALL trends
   * @param params
   */
  getAllUsers = (params: any): Promise<any> => {
    return this.get(`${this.prefix}/all`, params);
  };
}

export const userService = new UserService();
