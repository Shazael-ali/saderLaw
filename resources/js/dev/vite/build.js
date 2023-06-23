require("dotenv").config();
const argv = require("minimist")(process.argv.slice(2));
const { exec, spawn } = require("child_process");

const mode = argv.mode ?? "development";
const isProduction = mode === "production";
const tiers = process.env.TIERS;

console.log(process.env.TIERS);
console.log(mode);

tiers.split(",").forEach((tier) => {
  // vite build --force --mode production:website
  // const command = `npx vite build ${!isProduction?'--watch':''} --force --mode ${mode}:${tier.trim()}`;
  // console.log(command)
  // exec(command, (error, stdout, stderr) => {
  //     if (error) {
  //         console.log(`error: ${error.message}`);
  //         return;
  //     }
  //     if (stderr) {
  //         console.log(`stderr: ${stderr}`);
  //         return;
  //     }
  //     console.log(`stdout: ${stdout}`);
  // });

  const command = `dir`;

  const child = spawn(command);

  child.stdout.on("data", (data) => {
    console.log(`stdout: ${data}`);
  });

  child.stderr.on("data", (data) => {
    console.log(`stderr: ${data}`);
  });

  child.on("error", (error) => {
    console.log(`error: ${error.message}`);
  });

  child.on("close", (code) => {
    console.log(`child process exited with code ${code}`);
  });
});
