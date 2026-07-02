import axios, { AxiosError, CancelTokenStatic, CancelTokenSource } from 'axios';
const baseURL = process.env.NEXT_PUBLIC_API_URL;

export class HttpService {
  CancelToken: CancelTokenStatic;
  source: CancelTokenSource;

  constructor() {
    this.CancelToken = axios.CancelToken;
    this.source = this.CancelToken.source();

    // Add a response interceptor
    axios.interceptors.response.use(
      (response) => response, // Pass through successful responses
      (error: AxiosError) => {
        if (error.response && error.response.status === 401) {
          // User is unauthorized, trigger logout
          this.logout();
        }
        return Promise.reject(error); // Handle other errors normally
      },
    );

    axios.interceptors.request.use(
      (config) => {
        const dynamic_authentication_token = localStorage.getItem(
          'dynamic_authentication_token',
        );
        const token = dynamic_authentication_token?.replace(/^"|"$/g, ''); // Adjusted regex
        if (token) {
          axios.defaults.headers['Authorization'] = `Bearer ${token}`;
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );
  }

  /**
   * Set Token On Header
   * @param token
   */
  static setToken(token: string): void {
    axios.defaults.headers['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Fetch data from server
   * @param url Endpoint link
   * @param params Optional query parameters
   * @return Promise
   */
  protected get = (url: string, params?: any): Promise<any> =>
    axios.get(`${baseURL}/${url}`, {
      params,
      cancelToken: this.source.token,
    });

  /**
   * Write data to server
   * @param url Endpoint link
   * @param body Data to send over server
   * @return Promise
   */
  protected post = (url: string, body: any, options = {}): Promise<any> =>
    axios.post(`${baseURL}/${url}`, body, {
      ...options,
      cancelToken: this.source.token,
    });

  /**
   * Delete data from server
   * @param url Endpoint link
   * @param params Optional query parameters
   * @param data Optional body data
   * @return Promise
   */
  protected delete = (url: string, params?: any, data?: any): Promise<any> =>
    axios.delete(`${baseURL}/${url}`, { params, data });

  /**
   * Update data on server via PUT
   * @param url Endpoint link
   * @param body Optional body data
   * @param params Optional query parameters
   * @return Promise
   */
  protected put = (url: string, body?: any, params?: any): Promise<any> => {
    return axios.put(`${baseURL}/${url}`, body, {
      ...params,
    });
  };

  /**
   * Partially update data on server via PATCH
   * @param url Endpoint link
   * @param body Optional body data
   * @param params Optional query parameters
   * @return Promise
   */
  protected patch = (url: string, body?: any, params?: any): Promise<any> => {
    return axios.patch(`${baseURL}/${url}`, body, {
      ...params,
    });
  };

  /**
   * Cancel ongoing HTTP requests
   */
  public updateCancelToken() {
    this.source = this.CancelToken.source();
  }

  cancel = () => {
    this.source.cancel('Explicitly cancelled HTTP request');
    this.updateCancelToken();
  };

  /**
   * Logout the user when unauthorized
   */
  private logout(): void {
    // Clear the token from localStorage/sessionStorage
    localStorage.removeItem('access_token');

    // Remove token from cookies
    this.removeCookie('access_token');

    // Redirect to login or home page (adjust as per your routing logic)
    // window.location.href = '/login';
  }

  /**
   * Helper function to remove a cookie by name
   * @param name Name of the cookie to remove
   */
  private removeCookie(name: string): void {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }
}
