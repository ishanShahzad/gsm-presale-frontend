import { HttpService } from './base.service';
// import * as Cookies from "js-cookie";

class AuthService extends HttpService {
  private readonly prefix: string = 'auth';

  /**
   * Get ALL trends
   * @param data
   */
  getUser = async (): Promise<any> => {
    try {
      return await this.get(`${this.prefix}/me`);
    } catch (error: any) {
      console.log('404 me', error);
      if (
        error?.code === 'ERR_NETWORK' ||
        error?.response?.status === 500 ||
        error?.response?.status === 404
      ) {
        // localStorage.removeItem("access_token");
        // Cookies.default.remove("access_token");
        // window.location.href = `${process.env.NEXT_PUBLIC_HOST_URL}/auth/login`;
      }
      throw error;
    }
  };
}
export const authService = new AuthService();
