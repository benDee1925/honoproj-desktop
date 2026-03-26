import * as PostModel from '../models/post.model';

export const getPosts = async (c: any) => {
  const posts = await PostModel.getAllPosts();
  return c.json(posts);
};

export const getPost = async (c: any) => {
  const id = Number(c.req.param('id'));
  const post = await PostModel.getPostById(id);
  if (!post) return c.json({ message: 'Post not found' }, 404);
  return c.json(post);
};

export const addPost = async (c: any) => {
  const body = await c.req.json();
  if (!body.title) return c.json({ message: 'Title is required' }, 400);

  const id = await PostModel.createPost(body.title, body.content);
  return c.json({ message: 'Post created', id });
};

export const editPost = async (c: any) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json();
  await PostModel.updatePost(id, body.status);
  return c.json({ message: 'Post updated' });
};

export const removePost = async (c: any) => {
  const id = Number(c.req.param('id'));
  await PostModel.deletePost(id);
  return c.json({ message: 'Post deleted' });
};