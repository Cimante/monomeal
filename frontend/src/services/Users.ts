import API from '@/services/API';
import type { CreateUser, User } from '@/types/User';

export default class UsersService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/users';

  static getUsers(smarty = false) {
    return this.get<User>('/', smarty);
  }

  static getUsersByName(name: User['name']) {
    return this.get<User>(`/?name=${name}`);
  }

  static getUserById(id: string, smarty = false) {
    return this.get(`/${id}`, smarty);
  }

  static createUser(data: CreateUser) {
    return this.put('/new', data);
  }

  static updateUser(id: string, data: Omit<User, '_id'>) {
    return this.patch(`/${id}`, data);
  }

  static deleteUser(id: string) {
    return this.delete(`/${id}`);
  }
}
