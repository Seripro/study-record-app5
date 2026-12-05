import { Hono } from "hono";
import helloRoute from "./features/hello/route.js";
import recordRoute from "./features/study-record/route.js";
import { cors } from "hono/cors";
import { auth } from "./auth.js";

const app = new Hono();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.all("/api/auth/*", (c) => auth.handler(c.req.raw));

app.route("/", helloRoute);
app.route("/", recordRoute);

export default app;
