import { SalesData, TResponseData } from '@/types/transaction.interface';
import { HttpService } from './base.service';

class TransactionsService extends HttpService {
  private readonly prefix: string = 'transactions';

  /**
   * Get ALL trends
   * @param params
   */
  getTransactions = (params: any): Promise<TResponseData> => {
    return this.get(`${this.prefix}`, params);
  };

  getTotalTokenSales = (): Promise<SalesData> => {
    return this.get(`${this.prefix}/total-token-sales`);
  };

  getUserTotalTokens = (params: {
    email?: string;
    address?: string;
  }): Promise<any> => {
    return this.get(`${this.prefix}/total-user-tokens`, params);
  };

  /**
   * Create a new transaction
   * @param data - transaction payload
   */
  createTransaction = (data: any): Promise<any> => {
    return this.post(`${this.prefix}/create/transaction`, data);
  };
}
export const transactionsService = new TransactionsService();
