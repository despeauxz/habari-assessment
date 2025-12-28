import { defineConfig } from "vite";
import path from "path";
import tsconfigPaths from 'vite-tsconfig-paths';
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            "@assets": path.resolve(__dirname, "./src/assets"),
        },
    },
    test: {
        global: true,
        environment: "jsdom",
        setupFiles: [".vitest/setup"],
        include: ["**/test.{js,jsx}"],
    },
    server: {
        historyApiFallback: true, // This ensures correct routing in development
    },
});
