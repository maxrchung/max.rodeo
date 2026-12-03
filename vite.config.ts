import devServer, { defaultOptions } from "@hono/vite-dev-server";
import bunAdapter from "@hono/vite-dev-server/bun";
import ssg from "@hono/vite-ssg";
import { defineConfig } from "vite";

const entry = "src/index.tsx";

export default defineConfig({
  plugins: [
    devServer({
      entry,
      adapter: bunAdapter,
      exclude: [/\.(css|svg|ico)(\?.*)?$/, ...defaultOptions.exclude],
    }),
    ssg({ entry }),
  ],
});
