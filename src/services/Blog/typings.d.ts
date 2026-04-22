export type Tag = {
  id: string;
  name: string;
  usageCount: number;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  avatarUrl: string;
  tags: string[];
  tagsDetail?: Tag[];
  status: 'Draft' | 'Published';
  views: number;
  createdAt: string;
  author: {
    name: string;
    avatar: string;
  };
};

export type PaginatedResponse<T> = {
  success: boolean;
  data: T[];
  total: number;
  message?: string;
};
