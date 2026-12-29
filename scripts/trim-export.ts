// The static export writes out/404/index.html, so /404/ answers 200 with a
// "not found" page (a soft 404). Cloudflare Pages already serves out/404.html
// with a real 404 status for unknown paths, so dropping the directory is enough.
import fs from "node:fs";
import path from "node:path";

const dir = path.join("out", "404");
if (fs.existsSync(dir)) {
  fs.rmSync(dir, { recursive: true, force: true });
  console.log("trim-export: removed out/404/ so /404/ returns a real 404");
} else {
  console.log("trim-export: out/404/ absent");
}
