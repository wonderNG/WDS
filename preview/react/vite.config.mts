import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
	root: resolve(import.meta.dirname, "."),
	resolve: {
		alias: [
			{ find: /^\.\.\/icons$/, replacement: resolve(import.meta.dirname, "../../icons/index.esm.js") },
			{ find: /^\.\.\/\.\.\/icons$/, replacement: resolve(import.meta.dirname, "../../icons/index.esm.js") },
		],
	},
});
