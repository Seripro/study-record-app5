import { Hono } from "hono";
import helloRoute from "./features/hello/route.js";

const app = new Hono();

app.route("/", helloRoute);

export default app;
