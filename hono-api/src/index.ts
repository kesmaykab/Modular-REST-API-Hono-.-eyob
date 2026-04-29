import { Hono } from "hono"
import usersRoute from "./routes/users"
import postRoute from "./routes/posts"
import commentRoute from "./routes/comments"

const app = new Hono()

app.route("/users", usersRoute)
app.route("/posts", postRoute)
app.route("/comments", commentRoute)

export default app