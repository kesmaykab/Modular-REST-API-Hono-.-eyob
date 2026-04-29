import { comments } from "../db"

export const createComment = (data: any) => {
  const comment = { id: comments.length + 1, ...data }
  comments.push(comment)
  return comment
}

export const getCommentsByPost = (postId: number) =>
  comments.filter(c => c.postId === postId)