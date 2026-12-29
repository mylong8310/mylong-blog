import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parseDocument } from "htmlparser2";
import MarkdownIt from "markdown-it";
import YAML from "yaml";

const origin = "https://blog.mylongai.com";
const api = origin + "/apis/api.content.halo.run/v1alpha1/posts";
const dir = "src/content/posts/";
const normalize = s => s.replace(/\r\n/g, "\n");
const fingerprint = s => createHash("sha256").update(normalize(s)).digest("hex");

// Only unchanged originals are eligible for adoption.
const originals = new Map([
  ["aristotle", "2b16ce133285f228b7c931d8704535be12bcc511c1436a396358c86d3bc0dec6"],
  ["cfd-perpetual-adl-kb", "2fdfa757efb3d28e45c4bcb28e2dbb09341a87554076b445ba4b45f4c0b7aeb3"],
  ["english-blondie-maria", "4bbf519064880105ec9e14ff21e5c09f016833891dd9bef49cadc79a1366890a"],
  ["english-gtc-berlin-27", "72b1dc50f3eafa6bf9e1d6047ebfe422a0cc864fd0321f0753cdc4af61c80103"],
  ["english-insulin-serotonin-melatonin", "d1cffae77f81483f7e79b576504bd4f09aa1d6db5a5425285b7ec7d7c9881055"],
  ["english-video-flashcard-sop", "eea96a577714f093d57752e80f7ee715d2e53613da2c7e938c966fa431558c98"],
  ["feynman-bird-to-bitcoin", "c8053659b46b89e0f3532a2f1c4bd290350838da52107e34165f05f3864b3301"],
  ["gold-fx-cfd-mindmap", "2fb66c01f7a0c58f06e3d07988f8d643dc9c635e4f8c0e6baa6a7e84dbdf2937"],
  ["gtc-berlin-multi-agent", "af2eb11dba8ce721c708fb8cdab9f3bbd482b1da616ad3211d2a6803dfc9b21a"],
  ["homeostasis-metacognition", "a47e4db83c23a1be7c724939f0ed6b38dc12efcfec75b1477a90984e89031aa6"],
  ["hooks-skills-mcp-list", "f3bc42809401e8c0a86fb382cdb192e5324cee2bd581b98ada920da1f6125c3e"],
  ["install-upgrade-spec-check", "77669f22df441f88fdd1cef12df8696cdb30626e307ffa44bc79f2d2b2a8d0d6"],
  ["qiushui-01-core-framework", "42ce11144c2dc4e9f6c5309a7d554d2e6c0cd0a5a45d00fa1829bd9d8ece977a"],
  ["qiushui-02-grid-discretization", "24b78d4d1a1cd8e395e360992c8c5c30103f25a235567a964b0148b1522404f6"],
  ["qiushui-03-instrument-regime", "68e1b2da3604d457724ac1f27b788b7e7af7d0663dae37aa3c135e4b389b33ce"],
  ["qiushui-04-autumn-water", "ad59b785507b6edcc3d85dabe38aeb6e3684fc471b2074ab7ec3ff38c15107b1"],
  ["qiushui-05-trial-cost", "96a3b532fa3195a51fad6f8125db5aee28154d5779467b1e5f845987c1673f2f"],
  ["qiushui-06-review", "f3d782bf4c5670ebcba4c20e9ea3a9c37201a53be27f097055cb3677bbc2278b"],
  ["qiushui-07-four-agents", "8b04e59c81c1dd4f70d0e7174bfd7f1b440914584dbe336e8bf8e2d702877824"],
  ["qiushui-08-iteration-emergence", "c931fa3e66b693870dca36bdff8545278ed79a64c91139e96c485fadc836e26e"],
  ["qiushui-09-architecture-rules", "ab1e61b550c0788e0a36108a55bfa7b9343d936338ae5aeb8614132c91078c62"],
  ["qiushui-10-open-source", "e4785717377661af984e9c8fcfaac9b2a521782ebbcd8ae97dd27f01bb820d74"],
  ["qiushui-11-experiment-card", "e16dce485dc2eda08dae94ca1f320ebebf464e685d6619300faf4f1dab700be1"],
  ["qiushui-12-terms-sources", "e549ae7af9df54110a50941a331464eaad41173776dad772f6e0198fe218f5d6"],
  ["qiushui-14-instrument-layer", "0d90e1be7017ba194c4bd96b5287a42e324398b43738c99d200d23bde445dbfa"],
  ["qiushui-multi-agent-index", "937e1c3a826b11c53a0b52993f9ada25587f4a45a2f9b48e55fea1eb518be500"],
  ["scooch-daily-english", "b7cebe7ca3e5dfad62a692fb874878c87e96c6ab1b80dd7b3e6a3dd1f4177b92"],
  ["subjectivity-01-framework", "5f9df21e6bbfb65c0cea272af48df30ed0844249f11465e4edbb7c20dbed186a"],
  ["subjectivity-02-mindmaps", "5362ede71e2272466db75f3fbccce4c9d4f0b514aaf7d07ef940b36c83b24935"],
  ["subjectivity-03-classics", "d0e1148ff44a23be40d265eea212c6f24a1270899040f5ecc6498f77f041fb56"],
  ["subjectivity-04-video-critique", "9d18738ec0ceff0c2f10c361ce54be262e5b2a1d39ef81f32e4e80966c5da248"],
  ["subjectivity-05-practice", "362a0ab35e4d82f9f09e8a0e2541f7d1fc5431e88160bbd73f260b5b43af5104"],
  ["subjectivity-overview", "9c2770b0b74a93c5b74031a7a985e2054bf17f8acb72cd66d2c7b2e4aff82b72"],
]);

function check(ok, message = "Invalid Halo response") {
  if (!ok) throw new Error(message);
}

const sensitive = [
  /\b(?:10|127|192\.168|172\.(?:1[6-9]|2\d|3[01])|169\.254)\.(?:\d{1,3}\.)?\d{1,3}\.\d{1,3}\b/,
  /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i,
  /(?:file:\/\/|(?<![\w])[a-z]:[\\/](?![/])|(?:^|[\s"'(`>])(?:~|\/(?:home|users|root|tmp|workspace|mnt|var|etc|opt))\/)/im,
  /(?:-----BEGIN [\w ]*PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_|sk-|AKIA)[\w-]{12,}|\bbearer\s+[\w.-]{10,}|\b(?:password|token|secret|api[_-]?key)["']?\s*[:=]\s*["']?[^\s"']{5,})/i,
];

function guard(value) {
  for (const pattern of sensitive) check(!pattern.test(value), "Potential private data in Halo post");
}

async function get(suffix) {
  const r = await fetch(api + suffix, { redirect: "error", signal: AbortSignal.timeout(30000) });
  check(r.ok, "Halo GET failed (" + r.status + ")");
  return r.json();
}

function validate(post) {
  const { spec, metadata } = post;
  check(/^[\w-]+$/.test(metadata.name ?? "") && typeof metadata.name === "string");
  check(typeof spec.slug === "string" && /^[\p{L}\p{N}_-]+$/u.test(spec.slug));
  check(typeof spec.deleted === "boolean");
  check(typeof spec.publish === "boolean" && ["PUBLIC", "PRIVATE", "INTERNAL"].includes(spec.visible));
  check(typeof spec.title === "string" && spec.title.trim());
  guard(metadata.name + "\n" + spec.slug);
}

async function download() {
  const posts = [], names = new Set(), slugs = new Set();
  let total, size;
  for (let page = 1; ; page++) {
    const data = await get(page === 1 ? "" : `?page=${page}&size=${size}`);
    total ??= data.total;
    size ??= data.size;
    check(Number.isSafeInteger(total) && total >= 0 && Number.isSafeInteger(size) && size > 0);
    check(data.page === page && data.total === total && data.size === size && Array.isArray(data.items));
    check(data.items.length === Math.min(size, total - names.size));
    for (const post of data.items) {
      validate(post);
      const { metadata: { name }, spec } = post;
      check(!names.has(name));
      names.add(name);
      if (!spec.publish || spec.deleted || spec.visible !== "PUBLIC") continue;
      check(!slugs.has(spec.slug));
      slugs.add(spec.slug);
      posts.push(post);
    }
    check(data.hasNext === (names.size < total));
    if (!data.hasNext) break;
  }
  const queue = [...posts];
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const post = queue.shift();
      const detail = await get("/" + post.metadata.name);
      validate(detail);
      check(detail.metadata.name === post.metadata.name && detail.spec.slug === post.spec.slug);
      check(detail.spec.publish && detail.spec.visible === "PUBLIC" && !detail.spec.deleted);
      check(typeof detail.content?.content === "string" && detail.content.content.trim());
      check(detail.spec.releaseSnapshot === post.spec.releaseSnapshot);
      Object.assign(post, detail);
    }
  }));
  return posts;
}

const routes = new Map();
function link(value) {
  guard(decodeURI(value));
  if (value.startsWith("#")) return value;
  const url = new URL(value, origin);
  check(["https:", "http:"].includes(url.protocol) && !url.username && !url.password, "Unsafe link");
  if (url.origin !== origin) return url.href;
  const slug = url.pathname.match(/^\/archives\/([^/]+)\/?$/)?.[1];
  const target = routes.get(decodeURIComponent(slug ?? ""));
  if (target) return "/posts/" + target + "/" + url.search + url.hash;
  if (existsSync("public" + decodeURIComponent(url.pathname))) return url.pathname + url.search + url.hash;
  return url.href;
}

function plain(node) {
  if (node.type === "text") return node.data;
  if (node.name === "br") return "\n";
  if (["script", "style"].includes(node.name)) return "";
  return node.children?.map(plain).join("") ?? "";
}

function block(s) {
  return "\n\n" + s.trim() + "\n\n";
}

function render(node) {
  if (node.type === "text") return node.data.replace(/\s+/g, " ")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/([\\*`[\]~])/g, "\\$1");
  const { name, children = [], attribs: a = {} } = node;
  if (name === "script" || name === "style") return "";
  if (name === "pre") {
    const code = children.find(c => c.name === "code");
    const classes = [a.class, code?.attribs.class].join(" ");
    const lang = classes.match(/\bmermaid\b|(?<=language-)[\w+#.-]+/)?.[0] ?? "";
    const body = plain(code ?? node).replace(/\n$/, "");
    const fence = "`".repeat(Math.max(3, ...Array.from(body.matchAll(/`+/g), m => m[0].length + 1)));
    return block(fence + lang + "\n" + body + "\n" + fence);
  }
  if (name === "code") {
    const body = plain(node);
    const mark = body.includes("`") ? "`".repeat(body.length - body.replaceAll("`", "").length + 1) + " " : "`";
    return mark + body + mark.trimEnd().padStart(mark.length);
  }
  if (name === "ul" || name === "ol") {
    return block(children.filter(c => c.name === "li").map((li, i) => {
      const prefix = name === "ol" ? (Number(a.start ?? 1) + i) + ". " : "- ";
      const item = tidy(li.children.map(render).join("")).replace(/^(\[[ x]\]) +/, "$1 ");
      return prefix + item.replace(/\n(?=.)/g, "\n" + " ".repeat(prefix.length));
    }).join("\n"));
  }
  if (name === "table") {
    const rows = [];
    function visit(n) {
      if (n.name !== "tr") return n.children?.forEach(visit);
      const cells = n.children.filter(c => ["td", "th"].includes(c.name));
      rows.push("| " + cells.map(c => tidy(render(c)).replaceAll("|", "\\|").replace(/\n+/g, "<br>")).join(" | ") + " |");
      if (rows.length === 1) rows.push("|" + " --- |".repeat(cells.length));
    }
    visit(node);
    return block(rows.join("\n"));
  }
  const inner = children.map(render).join("");
  const s = inner.trim();
  if (/^h[1-6]$/.test(name)) return block("#".repeat(Number(name[1])) + " " + s);
  switch (name) {
    case "time": return node.parent.attribs?.class === "speaker" ? "· " + s : s;
    case "section": return block((/^[\w-]+$/.test(a.id ?? "") ? `<span id="${a.id}"></span>\n\n` : "") + s);
    case "nav": case "div": case "p": return block(s);
    case "strong": case "b":
      if ((/^[\p{P}\p{S}]/u.test(s) && /[\p{L}\p{N}]$/u.test(node.prev?.data ?? "")) ||
          (/[\p{P}\p{S}]$/u.test(s) && /^[\p{L}\p{N}]/u.test(node.next?.data ?? ""))) {
        return "<strong>" + s + "</strong>";
      }
      return "**" + s + "**";
    case "em": case "i": return "*" + s + "*";
    case "del": case "s": return "~~" + s + "~~";
    case "br": return "\\\n";
    case "hr": return block("---");
    case "blockquote": return block(tidy(s).replace(/^(?=.)/gm, "> ").replace(/^$/gm, ">"));
    case "input": return a.type === "checkbox" ? ("checked" in a ? "[x] " : "[ ] ") : "";
    case "a": return a.href ? `[${s}](${destination(a.href)})` : inner;
    case "img": return `![${(a.alt ?? "").replaceAll("]", "\\]")}](${destination(a.src)})`;
    default: return inner;
  }
}

function destination(url) {
  check(url);
  return link(url).replaceAll("(", "%28").replaceAll(")", "%29");
}

function tidy(s) {
  return s.trim().replace(/^`{3,}[^\n]*\n[\s\S]*?^`{3,}(?=\n|$)| *\n(?: *\n)+/gm,
    match => match.startsWith("`") ? match : "\n\n");
}

function convert(post, old) {
  const { content, spec, metadata } = post;
  guard(content.content);
  check(Array.isArray(post.tags) && Array.isArray(post.categories));
  for (const category of post.categories) check(typeof category.spec.displayName === "string");
  const raw = content.raw;
  if (raw != null) {
    check(typeof raw === "string");
    guard(raw);
  }
  const rendered = content.content.replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, "").trim();
  check(rendered);
  const html = /^<[a-z][^>]*>/i.test(rendered) ? rendered : new MarkdownIt().render(raw || rendered);
  const document = parseDocument(normalize(html));
  guard(plain(document));
  const body = tidy(render(document));
  check(body, "Empty Halo article");
  check(typeof spec.publishTime === "string");
  const date = new Date(spec.publishTime);
  check(spec.publishTime && Number.isFinite(+date));
  const image = spec.cover ? link(spec.cover) : old.image;
  const fields = {
    title: spec.title,
    description: spec.excerpt?.raw || post.status?.excerpt || "",
    image,
    tags: post.tags.map(tag => tag.spec.displayName),
    category: post.categories[0]?.spec.displayName ?? "",
    ...(spec.pinned || old.pinned ? { pinned: true } : {}),
    updated: old.updated,
    draft: false,
    source: "halo",
    haloName: metadata.name,
  };
  check([fields.description, fields.category, ...fields.tags].every(s => typeof s === "string"));
  const published = date.toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
  const header = YAML.stringify(fields, { lineWidth: 0 });
  const result = `---\npublished: ${published}\nlang: 'zh_CN'\n${header}---\n\n${body}\n`;
  guard(result);
  return result;
}

const posts = await download();
const files = new Map(), managed = new Map();
for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
  const path = join(entry.parentPath, entry.name);
  check(!entry.isSymbolicLink(), "Symlink in posts directory");
  if (!entry.isFile() || !/\.mdx?$/i.test(entry.name)) continue;
  const text = readFileSync(path, "utf8");
  const header = normalize(text).match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const data = header ? YAML.parse(header[1]) : {};
  const slug = data.slug ?? relative(dir, path).replace(/\.mdx?$/i, "").replace(/\/index$/, "");
  const key = slug.toLowerCase();
  check(!files.has(key), "Duplicate local post URL");
  files.set(key, { path, text, data, slug });
  if (data.source === "halo" && data.haloName) {
    check(!managed.has(data.haloName), "Duplicate haloName");
    managed.set(data.haloName, key);
    routes.set(slug, slug);
  }
}

const planned = new Set();
const targets = posts.map(post => {
  const { metadata: { name }, spec: { slug } } = post;
  const key = managed.get(name) ?? slug.toLowerCase();
  const file = files.get(key);
  const path = file?.path ?? dir + slug + ".md";
  const adopt = !managed.size && originals.get(slug) === fingerprint(file?.text ?? "") &&
    file?.slug === slug && !file.data.source && !file.data.haloName;
  check(!planned.has(key) && (file ? managed.get(name) === key || adopt : !existsSync(path)),
    "Refusing to overwrite an unrelated post at slug " + slug);
  planned.add(key);
  routes.set(slug, file?.slug ?? slug);
  return { post, file, path };
});

const changes = [];
for (const { post, file, path } of targets) {
  const output = convert(post, file?.data ?? {});
  if (normalize(file?.text ?? "") !== output) {
    changes.push([path, file?.text.includes("\r\n") ? output.replaceAll("\n", "\r\n") : output, file]);
  }
}
for (const [path, text, file] of changes) writeFileSync(path, text, { flag: file ? "w" : "wx" });
console.log(`Synced ${posts.length} public posts, ${changes.length} changed.`);
