# Mylong · 思考与实验笔记

基于 [Fuwari](https://github.com/saicaca/fuwari) 的中文静态博客，保留上游 MIT 许可证。源码起点为 `6d39b0d`。站点用 Astro 生成静态页面，Pagefind 在本地建立中文索引。

## 本地运行和发布

使用 Node.js 22 或 24 和 pnpm 9.14.4。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm build
pnpm preview --host 127.0.0.1
```

只发布 `dist/`。构建时可用 `SITE_URL` 指定站点的完整根地址。Cloudflare Pages 构建会自动读取 `CF_PAGES_URL`。若站点位于子目录，设置 `BASE_PATH` 并将其纳入完整根地址。未指定地址时使用 Astro 的本地预览地址。

## 编辑

- `src/config.ts` 集中配置站名、简介、头像、横幅、主题色和导航。用 `themeColor.hue` 设置默认色相。
- `public/art/` 中的横幅和文章配图都是独立 SVG。`public/avatar.svg` 用作头像和网站图标，导航标记为 `public/mark.svg`。
- `src/content/posts/` 保存公开文章。按 Markdown 文件中的 `category`、`tags` 自动生成分类与标签。文章的 `image` 字段可以指定新封面。
- `src/content/spec/about.md` 保存关于页。页面布局样式在 `src/styles/journal.css`。

提交前同时检查源文件和静态产物。草稿标记只会控制页面生成，无法隐藏已经提交的原文。

## Halo 自动同步

GitHub Actions 每 6 小时从 Halo 公开 API 同步已发布的公开文章，也可手动运行 Sync Halo。仅在文章有变化且构建成功后推送到 main，由 Cloudflare Pages 自动部署。同步不会删除文章。保留 `source: halo` 和 `haloName` 字段，在 Halo 编辑同步文章。本地可运行 `node scripts/sync_halo_to_pages.mjs`。

整理 GPT 对话时，按时间顺序逐字保留每一轮原文，按日期分组，标明发言人和北京时间。将内部引用标记转换为清晰可点击的链接，保留 Mermaid 图表及其代码围栏。
