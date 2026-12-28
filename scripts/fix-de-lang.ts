import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out", "de");
let rewritten = 0;

function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next" || entry.name.startsWith("_")) continue;
      walk(full);
    } else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(full, "utf8");
      if (html.includes('<html lang="en"')) {
        fs.writeFileSync(full, html.replace('<html lang="en"', '<html lang="de"'));
        rewritten += 1;
      }
    }
  }
}

if (fs.existsSync(outDir)) {
  walk(outDir);
  console.log(`de lang fix: rewrote ${rewritten} German page(s) to lang="de"`);
} else {
  console.log("de lang fix: no app/de output found, nothing to do");
}
