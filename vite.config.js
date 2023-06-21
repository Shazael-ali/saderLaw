import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";
const { resolve } = require("path");

const { autoVuePlugin } = require("./resources/js/dev/vite/auto-vue-plugin");

export default defineConfig(async ({ command, mode, ssrBuild }) => {
  const isDev = mode === "development";
  const isProd = mode === "production";
  const env = loadEnv(mode, process.cwd(), "");
  const tiers = env.TIERS.split(",");

  const regex = /resources\/js\/tiers\/(.*)\/startup\/(.*)\.(.*)/gm;

  return {
    mode,
    root: process.cwd(),
    base: `./`,
    publicDir: false,
    cacheDir: `${resolve(__dirname, "./runtime/.vite")}`,
    appType: "custom",
    envPrefix: "CND_",
    clearScreen: isProd,
    resolve: {
      alias: {
        "@nodeModules": `${resolve(__dirname, "./node_modules")}`,
        "@apps": `${resolve(__dirname, "./resources/js/tiers")}`,
        "@scss": `${resolve(__dirname, "./resources/css")}`,
        "@": `${resolve(__dirname, "./resources/js")}`,
      },
    },
    server: {
      hmr: {
        overlay: false,
      },
    },
    build: {
      cssCodeSplit: false,
      cssMinify: true,
      rollupOptions: {
        output: {
          entryFileNames: (chunkInfo) => {
            const names = chunkInfo.name.split("_");
            if (names.length > 1) {
              const tier = names[0];
              if (tiers.includes(tier)) {
                names.splice(0, 1);
                const name = names.join("_");
                return `${tier}/${name}.js`;
              }
            }
            return "[name].js";
          },
          assetFileNames: (assetInfo) => {
            if (assetInfo.name === "style.css") {
              return "app.css";
            }
            return assetInfo.name.replace(
              regex,
              (phrase, tier, fileName, ext) => {
                if (assetInfo.name.includes(`/${env.DEFAULT_TIER}/`)) {
                  return `[ext]/${fileName.toLowerCase()}.${ext}`;
                }
                return `[ext]/${tier}/${fileName.toLowerCase()}.${ext}`;
              }
            );
          },
          chunkFileNames: (dataInfo) => {
            return `chunk/${dataInfo.name}.js`;
          },
          manualChunks: (id) => {
            // if (id.includes(".scss")) {
            //   const tier = id.split("/").pop().split(".")[0];
            //   if (tiers.includes(tier)) {
            //     return `${tier}`;
            //   }
            // }
            if (id.includes("node_modules")) {
              const name = id.split("/node_modules/.pnpm/")[1].split("/")[0];
              return name;
            }
          },
          compact: isProd,
        },
      },
      target: "modules",
      manifest: true,
      minify: "esbuild",
      outDir: `${resolve(__dirname, `./public/${mode}`)}`,
      assetsDir: `${resolve(__dirname, `./public/${mode}/assets`)}`,
      sourcemap: isProd ? true : "inline",
    },
    css: {
      devSourcemap: true,
      preprocessorOptions: {
        scss: {
          additionalData: `
            
          `,
        },
      },
    },
    plugins: [
      autoVuePlugin({
        rootPath: __dirname,
        tiers: env.TIERS.split(","),
        env,
      }),
      vue(),
      VitePWA({
        mode: mode === "development" ? "development" : "production",
        strategies: "generateSW",
        registerType: "prompt",
        devOptions: {
          enabled: isDev,
          type: "classic",
          navigateFallback: null,
        },
        workbox: {
          globPatterns: ["*/*.{js,css,jpg,png,svg,eot,ttf,woff,woff2}"],
          cleanupOutdatedCaches: true,
          navigateFallback: null,
        },
        includeAssets: ["favicon.ico", "robots.txt", "*.svg", "*.{png,ico}"],
        manifest: require(resolve(__dirname, "./public/manifest.json")),
        manifestFilename: "manifest.json",
        outDir: "public",
        filename: `sw-${mode}.js`,
        minify: isProd,
      }),
    ],
    define: {
      __APP_VERSION__: "1",
      __VUE_PROD_DEVTOOLS__: !isProd,
    },
  };
});
