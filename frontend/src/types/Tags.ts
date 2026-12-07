export type AllowedGroup = 'all' | 'nutrient' | 'ingredient' | 'recipe' | 'user';

export interface Tag {
  _id: string;
  name: string;
  description: string;
  allowedFor: AllowedGroup;
}

export type TagCreate = Omit<Tag, '_id'>;

export type ShortTag = Pick<Tag, '_id' | 'name'>;

export interface TagSearchQuery {
  name?: Tag['name'];
  allowedFor: Tag['allowedFor'];
}
