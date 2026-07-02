import { HttpService } from './base.service';
import { ClaimResponseData } from '@/types/claims.interface';

class ClaimsService extends HttpService {
  private readonly prefix: string = 'claims';

  /**
   * Get ALL trends
   * @param params
   */
  getClaims = (params: any): Promise<ClaimResponseData> => {
    return this.get(`${this.prefix}`, params);
  };
}
export const claimsService = new ClaimsService();
