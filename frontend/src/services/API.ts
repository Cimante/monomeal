import axios from 'axios';
import errorCatch from '@/ext/errorCatch';
import smartFetch from '@/ext/smartFetch';

axios.interceptors.response.use(
  (res) => res,
  (error) => errorCatch<typeof error>(error)
);

export default class API {
  static api = '';

  protected static get<T>(path: string, smarty = false) {
    return smarty ? smartFetch<T>(axios, this.api + path) : axios.get<T>(this.api + path);
  }

  protected static post<T>(path: string, data = {}, config = {}) {
    return axios.post<T>(this.api + path, data, config);
  }

  protected static put<T>(path: string, data = {}, config = {}) {
    return axios.put<T>(this.api + path, data, config);
  }

  protected static patch<T>(path: string, data = {}, config = {}) {
    return axios.patch<T>(this.api + path, data, config);
  }

  protected static delete<T>(path: string) {
    return axios.delete<T>(this.api + path);
  }
}
