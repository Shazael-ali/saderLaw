import chalk from "chalk";
import { scanAppComponents } from "../lib/pre-vue";
import { Scss } from "../lib/scss";

export function jawdatPlugin({ rootPath, mode, tiers = [], env = {} }) {
  const scss = Scss({ rootPath, mode, tiers, env });
  scss.start();

  return {
    name: "jawdatPlugin",
    config: async (config, { command }) => {
      const entries = await scanAppComponents(rootPath, tiers, env);

      console.log("\n", chalk.greenBright.bold("Entries Files"), " : \n");
      const keys = Object.keys(entries);
      let max = 0;
      keys.forEach((key) => {
        const length = key.length;
        if (length > max) {
          max = length;
        }
      });
      keys.forEach((key, i) => {
        console.log(
          chalk.blue(i + 1),
          " - ",
          chalk.yellow.bold(key.padEnd(max, " ")),
          " : ",
          chalk.gray.italic(entries[key])
        );
      });
      console.log("\n\n");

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
