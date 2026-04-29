import { Hono } from "hono"
import { createPost, getPosts, getPostsByUser } from "../services/postService"

const postRoute = new Hono()

postRoute.post("/", async (c) => {
  const body = await c.req.json()
  return c.json(createPost(body))
})

postRoute.get("/", (c) => c.json(getPosts()))

postRoute.get("/user/:id", (c) => {
  return c.json(getPostsByUser(Number(c.req.param("id"))))
})

export default postRoute