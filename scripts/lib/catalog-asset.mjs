import { createHash } from "node:crypto";

export function catalogAsset(contents) {
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 16);
  return "shared/catalog.js?v=" + version;
}
