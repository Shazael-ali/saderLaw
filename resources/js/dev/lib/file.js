const fs = require("fs");

export function writeFile(filename, content, callback) {
  const filepath = filename.replace(/\\/g, "/");
  const parts = filepath.split("/");
  const path = [];
  const name = parts.pop();
  parts.forEach((n, i) => {
    path.push(n);
    if (i > 0 && !fs.existsSync(path.join("/"))) {
      fs.mkdirSync(path.join("/"));
    }
  });
  fs.writeFile(`${path.join("/")}/${name}`, content, callback);
}

export function readFile(filename, defaultValue = null) {
  if (fs.existsSync(filename)) {
    return fs.readFileSync(filename);
  }
  return defaultValue;
}
