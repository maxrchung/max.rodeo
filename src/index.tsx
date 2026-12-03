import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { fetchSubdomains } from "./fetchSubdomains";
import { LandingPage } from "./LandingPage";

const subdomains = await fetchSubdomains();

const app = new Hono();

app.use(jsxRenderer());

app.get("/", (c) => c.render(<LandingPage subdomains={subdomains} />));

export default app;
