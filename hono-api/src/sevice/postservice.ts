import { posts } from "../db"

export const createPost = (data: any) => {
  const post = { id: posts.length + 1, ...data }
  posts.push(post)
  return post
}

export const getPosts = () => posts

export const getPostsByUser = (userId: number) =>
  posts.filter(p => p.userId === userId)