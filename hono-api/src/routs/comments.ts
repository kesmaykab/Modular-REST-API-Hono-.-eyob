import { Hono } from "hono"
import { createComment, getCommentsByPost } from "../services/commentService"

const commentRoute = new Hono()

commentRoute.post("/", async (c) => {
  const body = await c.req.json()
  return c.json(createComment(body))
})

commentRoute.get("/post/:id", (c) => {
  return c.json(getCommentsByPost(Number(c.req.param("id"))))
})

export default commentRoute