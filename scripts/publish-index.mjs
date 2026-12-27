import { cpSync } from "node:fs";
import { basename } from "node:path";

// The site's search box uses Pagefind's JS API. Exclude the unused standalone UI bundles.
cpSync(".astro/search", "dist/pagefind", {
  recursive: true,
  filter: (path) => !/^pagefind-(?:modular-ui|ui|highlight)\./.test(basename(path)),
});
