import { Hono } from "hono";
import helloRoute from "./features/hello/route.js";
import recordRoute from "./features/study-record/route.js";

const app = new Hono();

app.route("/", helloRoute);
app.route("/", recordRoute);

export default app;
