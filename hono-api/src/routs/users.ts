import { Hono } from "hono"
import { createUser, getUsers } from "../services/userService"

const usersRoute = new Hono()

usersRoute.post("/", async (c) => {
  const body = await c.req.json()
  return c.json(createUser(body))
})

usersRoute.get("/", (c) => c.json(getUsers()))

export default usersRoute