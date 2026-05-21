import API from '@/services/API';
import type IUser from '@/types/User';

export default class UsersService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/users';

  static getUsers(smarty = false) {
    return this.get('', smarty);
  }

  static getUserById(id: string, smarty = false) {
    return this.get(`/${id}`, smarty);
  }

  static createUser(data: IUser) {
    return this.put('/new', data);
  }

  static updateUser(id: string, data: Omit<IUser, '_id'>) {
    return this.patch(`/${id}`, data);
  }

  static deleteUser(id: string) {
    return this.delete(`/${id}`);
  }
}
