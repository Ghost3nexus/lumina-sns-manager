import { Post, PostStatus } from '@/types';

const STORAGE_KEY = 'lumina_sns_posts';

export function getPosts(): Post[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function savePost(post: Post): void {
  const posts = getPosts();
  const idx = posts.findIndex(p => p.id === post.id);
  if (idx >= 0) posts[idx] = post;
  else posts.unshift(post);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function updatePostStatus(postId: string, status: PostStatus): void {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  if (post) {
    post.status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
}

export function getPostsByStatus(status: PostStatus): Post[] {
  return getPosts().filter(p => p.status === status);
}

export function deletePost(postId: string): void {
  const posts = getPosts().filter(p => p.id !== postId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}
