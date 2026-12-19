// Boost-X Daily 20261218 entry.
// Prints the four quote post URLs recorded in POSTS.json, deterministically.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error("POSTS.json must list exactly four posts");
}

const posts = data.posts.map((value) => {
  if (typeof value !== "string" || !value.startsWith("https://x.com/Anusahaa/status/")) {
    throw new Error("invalid post URL in POSTS.json");
  }
  return value;
});

process.stdout.write(JSON.stringify({ edition: "20261218", posts }, null, 2) + "\n");
