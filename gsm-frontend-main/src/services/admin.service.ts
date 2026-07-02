import { IAdmin } from '@/types/admin.interface';
import { HttpService } from './base.service';

class AdminService extends HttpService {
  private readonly prefix: string = 'admin';

  /**
   * Sign in
   * @param data
   */
  getAdmin = (): Promise<IAdmin> => {
    return this.get(`${this.prefix}/me`);
  };
}
export const adminService = new AdminService();
