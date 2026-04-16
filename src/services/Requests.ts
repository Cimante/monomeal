import axios from 'axios';
import axiosRetry from 'axios-retry';
import type { AxiosResponse } from 'axios';
import errorCatch from '@/ext/errorCatch';

interface IDefaultResponse {
  req: Promise<AxiosResponse>;
  cancel?: () => void;
}

axios.interceptors.response.use(
  (res) => res,
  (error) => errorCatch<typeof error>(error)
);

axiosRetry(axios, {
  retries: 5,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => axiosRetry.isNetworkOrIdempotentRequestError(error)
});

export default abstract class Requests {
  static api = '';

  protected static get(path: string): IDefaultResponse {
    const controller = new AbortController();

    return {
      req: axios
        .get(this.api + path, { signal: controller.signal })
        .then((res: AxiosResponse) => res),
      cancel: () => controller.abort()
    };
  }

  protected static post(path: string, data = {}, config = {}) {
    const controller = new AbortController();

    return {
      req: axios.post(this.api + path, data, config).then((res: AxiosResponse) => res.data),
      cancel: () => controller.abort()
    };
  }

  protected static put(path: string, data = {}, config = {}) {
    return {
      req: axios.put(this.api + path, data, config).then((res: AxiosResponse) => res.data)
    };
  }

  protected static patch(path: string, data = {}, config = {}) {
    return {
      req: axios.patch(this.api + path, data, config).then((res: AxiosResponse) => res.data)
    };
  }

  protected static delete(path: string) {
    return {
      req: axios.delete(this.api + path).then((res: AxiosResponse) => res.data)
    };
  }
}
