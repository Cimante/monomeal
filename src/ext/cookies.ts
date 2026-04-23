type TCookie = {
  name: string;
  value: string | number | boolean;
  options: { 'max-age'?: number; expires?: string | Date; path?: string };
};

export default class Cookies {
  static get(name: string): string | undefined {
    const matches = document.cookie.match(
      new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)')
    );
    return matches ? decodeURIComponent(matches[1]) : undefined;
  }

  static set(cookie: TCookie): void {
    cookie.options = {
      path: '/',
      ...cookie.options
    };

    if (cookie.options.expires instanceof Date) {
      cookie.options.expires = cookie.options.expires.toUTCString();
    }

    const updatedCookie: string =
      encodeURIComponent(cookie.name) +
      '=' +
      encodeURIComponent(cookie.value) +
      '; expires=' +
      cookie.options.expires +
      '; path=' +
      cookie.options.path;

    document.cookie = updatedCookie;
  }

  static delete(name: string): void {
    Cookies.set({ name, value: '', options: { 'max-age': -1 } });
  }
}
