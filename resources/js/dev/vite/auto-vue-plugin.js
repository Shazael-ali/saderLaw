import { scanAppComponents } from "../lib/pre-vue";

export function autoVuePlugin({ rootPath, tiers = [], env = {} }) {
  return {
    name: "autoVuePlugin",
    config: async (config, { command }) => {
      const entries = await scanAppComponents(rootPath, tiers, env);
      console.log(entries);
      config.entries = entries;
      if (config.build && config.build.rollupOptions) {
        config.build.rollupOptions.input = entries;
      }
    },
    configResolved(resolvedConfig) {},
    options(options) {},
    buildStart(options) {},
    resolveId(source, importer, options) {},
    load(id) {},
    transform(code, id) {},
    buildEnd(error) {},
    closeBundle() {},
  };
}
