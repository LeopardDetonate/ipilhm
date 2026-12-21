// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()],
	envDir: "..",
	build: {
		ssr: "src/entry-server.jsx",
		outDir: "dist-ssr",
		emptyOutDir: true,
	},
});
