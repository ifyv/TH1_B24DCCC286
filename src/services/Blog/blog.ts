import { request } from 'umi';
import type { Post, Tag, PaginatedResponse } from './typings';

export async function getPosts(params: any): Promise<PaginatedResponse<Post>> {
  return request('/api/blog/posts', {
    method: 'GET',
    params,
  });
}

export async function getPostBySlug(slug: string) {
  return request(`/api/blog/posts/${slug}`, {
    method: 'GET',
  });
}

export async function addPost(data: Partial<Post>) {
  return request('/api/blog/posts', {
    method: 'POST',
    data,
  });
}

export async function updatePost(id: string, data: Partial<Post>) {
  return request(`/api/blog/posts/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deletePost(id: string) {
  return request(`/api/blog/posts/${id}`, {
    method: 'DELETE',
  });
}

export async function incrementPostView(slug: string) {
  return request(`/api/blog/posts/${slug}/view`, {
    method: 'POST',
  });
}

export async function getTags(): Promise<{ success: boolean; data: Tag[] }> {
  return request('/api/blog/tags', {
    method: 'GET',
  });
}

export async function addTag(data: { name: string }) {
  return request('/api/blog/tags', {
    method: 'POST',
    data,
  });
}

export async function updateTag(id: string, data: { name: string }) {
  return request(`/api/blog/tags/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteTag(id: string) {
  return request(`/api/blog/tags/${id}`, {
    method: 'DELETE',
  });
}
