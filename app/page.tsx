import { readFileSync } from "node:fs";
import { join } from "node:path";
import Interactions from "./Interactions";

// The page markup lives in content/body.html and is read once at build time.
const html = readFileSync(join(process.cwd(), "content", "body.html"), "utf8");

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Interactions />
    </>
  );
}
