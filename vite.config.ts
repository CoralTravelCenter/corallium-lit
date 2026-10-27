import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import monkey from "vite-plugin-monkey";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    appType: mode === "monkey" ? "custom" : "spa",
    plugins: [
        vue({
            features: {
                optionsAPI: false,
                customElement: mode === "monkey"
            },
            template: {
                compilerOptions: {
                    isCustomElement: tag => tag.startsWith("coral-")
                }
            }
        }),
        ...(mode === "monkey"
            ? monkey({
                entry: "src/coral/monkey.ts",
                userscript: {
                    name: "Corallium Dev",
                    namespace: "https://github.com/CoralTravelCenter/corallium",
                    description: "Dev userscript for testing Corallium Web Components on live pages",
                    match: ["https://www.coral.ru/monkey/"],
                    "run-at": "document-end",
                    grant: "none",
                },
                server: {
                    prefix: false,
                    open: true,
                },
            })
            : []),
    ],
    server: mode === "monkey"
        ? {
            host: "127.0.0.1",
            port: 5173,
            strictPort: true,
            open: "/__vite-plugin-monkey.install.user.js",
        }
        : undefined,
}));
