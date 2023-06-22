const sass = require("sass");
const sassGlobbing = require("sass-globber");
const chokidar = require("chokidar");
const chalk = require("chalk");
import { box } from "./box";
import { readFile, writeFile } from "./file";

export const Scss = ({ rootPath, mode, tiers = [], env = {} }) => {
  function glob(tier) {
    sassGlobbing.compiled(
      {
        sassRoot: `${rootPath}/resources/css/tiers/${tier}`,
        source: "glob.scss",
        output: `${tier}.scss`,
        hint: false,
        watch: false,
      },
      async () => {
        await build(tier);
      }
    );
  }

  async function build(tier) {
    try {
      const result = await sass.compileAsync(
        `${rootPath}/resources/css/tiers/${tier}/${tier}.scss`,
        {
          style: "compressed",
          alertColor: true,
          charset: "UTF-8",
          sourceMap: true,
          sourceMapIncludeSources: false,
          verbose: true,
        }
      );

      const outFile = `${rootPath}/public/${env.YII_ENV}/css/${tier}.css`;

      const v = new Date().getTime();

      const appCss = readFile(`${rootPath}/public/${env.YII_ENV}/css/app.css`);

      writeFile(outFile, `
        ${result.css}${appCss}
      `, function (error) {
        if (!error) {
          console.log(
            box(` * Success Write to ${chalk.italic.yellow(outFile)}`)
          );
          if (result.mappings) {
            writeFile(`${outFile}.map`, result.mappings, function (error) {
              if (!error) {
                console.log(
                  box(
                    ` * Success Write Map to ${chalk.italic.yellowBright(
                      outFile
                    )}.map`
                  )
                );
              } else {
                console.log(box(chalk.bgRed.white(error)));
              }
            });
          }
        } else {
          console.log(box(chalk.bgRed.white(error)));
        }
      });
    } catch (e) {
      console.log(box(chalk.bold.yellow(e)));
    }
  }

  function watch() {
    const watcher = chokidar.watch(`${rootPath}/resources/css/**/*.scss`, {
      persistent: true,
    });

    watcher
      .on("add", (path) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : File ${chalk.bold.greenBright(path)} has been loaded`
        );
      })
      .on("change", (path) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : File ${chalk.bold.blueBright(path)} has been changed`
        );
        compile();
      })
      .on("unlink", (path) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : File ${chalk.bold.redBright(path)} has been removed`
        );
        compile();
      })
      .on("addDir", (path) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : Directory ${chalk.bold.green(path)} has been loaded`
        );
      })
      .on("unlinkDir", (path) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : Directory ${chalk.bold.red(path)} has been removed`
        );
      })
      .on("error", (error) => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          ` : Watcher error: ${chalk.bold.red(error)}`
        );
      })
      .on("ready", () => {
        console.log(
          "\n --- ",
          chalk.bold.magentaBright("SCSS"),
          " : ",
          chalk.bold.yellow("Initial scan complete. Ready for changes")
        );
      });
  }

  function compile() {
    tiers.forEach((tier) => {
      build(tier);
    });
  }

  function start() {
    tiers.forEach((tier) => {
      glob(tier);
    });
    watch();
  }

  return {
    compile,
    start,
  };
};
