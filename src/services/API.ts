import axios from 'axios';
import errorCatch from '@/ext/errorCatch';
import smartFetch from '@/ext/smartFetch';

axios.interceptors.response.use(
  (res) => res,
  (error) => errorCatch<typeof error>(error)
);

export default abstract class API {
  static api = '';

  protected static get(path: string, smarty = false) {
    return smarty ? smartFetch(axios, this.api + path) : axios.get(this.api + path);
  }

  protected static post(path: string, data = {}, config = {}) {
    return axios.post(this.api + path, data, config);
  }

  protected static put(path: string, data = {}, config = {}) {
    return axios.put(this.api + path, data, config);
  }

  protected static patch(path: string, data = {}, config = {}) {
    return axios.patch(this.api + path, data, config);
  }

  protected static delete(path: string) {
    return axios.delete(this.api + path);
  }
}
