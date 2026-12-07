import API from '@/services/API';
import type { Tag, TagCreate, TagSearchQuery } from '@/types/Tags';
import getSearchParams from '@/ext/searchParams';

export default class TagsService extends API {
  static api = import.meta.env.VITE_DB_URL + '/api/tags';

  static async getTags(params: TagSearchQuery) {
    const query = getSearchParams(params, {}, true);
    return this.get<Tag[]>(`/?${query.toString()}`).then((res) => res.data);
  }

  static getTagById(id: Tag['_id']) {
    return this.get(`/${id}`);
  }

  static createTag(tag: TagCreate) {
    return this.put('/create', tag);
  }

  static updateTag(id: Tag['_id'], tag: Omit<Tag, '_id'>) {
    return this.patch(`/update/${id}`, tag);
  }

  static deleteTag(id: Tag['_id']) {
    return this.delete(`/${id}`);
  }
}
