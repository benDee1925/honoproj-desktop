import { pool } from '../config/db';

export const getAllPosts = async () => {
  const [rows] = await pool.query('SELECT * FROM posts');
  return rows;
};

export const getPostById = async (id: number) => {
  const [rows]: any = await pool.query('SELECT * FROM posts WHERE post_id = ?', [id]);
  return rows[0];
};

export const createPost = async (title: string, content: string) => {
  const [result]: any = await pool.query(
    'INSERT INTO posts (title, content) VALUES (?, ?)',
    [title, content]
  );
  return result.insertId;
};

export const updatePost = async (id: number, status: string) => {
  await pool.query('UPDATE posts SET status = ? WHERE post_id = ?', [status, id]);
};

export const deletePost = async (id: number) => {
  await pool.query('DELETE FROM posts WHERE post_id = ?', [id]);
};