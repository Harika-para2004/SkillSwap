import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the site work from the root or from any sub-folder on the host
export default defineConfig({ base: "./", plugins: [react()] });
