import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
	site: "https://bitlaramcharan5-dev.github.io",
	base: "/portfolio-astro",
	integrations: [tailwind()],
});
