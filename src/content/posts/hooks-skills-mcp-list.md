---
published: 2026-10-23
lang: 'zh_CN'
title: Hooks、Skills、MCP 高星名单与选用建议｜2026-10-23
description: Hooks、Skills、MCP 的高星项目名单与选用建议。
image: /art/agent-evidence.svg
tags:
  - Hooks
  - Skills
  - MCP
category: AI 工具
draft: false
source: halo
haloName: hooks-skills-mcp-list
---

核对日期：2026-10-23（北京时间）。这是本次会话已核实名单的同步快照，未在保存时重新刷新星数。

各类按 GitHub Star 从高到低排列；Star 统计整个仓库，不代表单个技能的安装量、评分或实际效果。本名单不是全 GitHub 的完整排行榜。

## 环境名称

- 你的本地电脑／Ubuntu 主机：自己设备运行的 Codex、Docker、脚本。
- Codex 云端环境（电脑端配置）：你在电脑端配置的 GPT／Codex 云端环境。
- GPT 云浏览器（手机端调用）：GPT 提供的远程浏览器，与手机浏览器登录会话分开。
- 第三方云：Railway、Notion 官方托管服务等，必须点明服务提供方。

下表所说 Codex 适配主要针对自有电脑或 Ubuntu 上的 Codex；Codex 云端环境与 GPT 云浏览器的安装、网络和权限另行核对。

## 一、Hooks

Hooks 在特定事件发生时自动执行程序。ECC、Superpowers 是综合包，列在 Skills／综合项目表，不与专门的 Hook 项目混排。

- [**Infrastructure Showcase**](https://github.com/diet103/claude-code-infrastructure-showcase) · ★10,039 — 技能自动触发、开发记录、检查与上下文恢复；综合基础设施示例，已有 Codex 适配。含 Bash 脚本，Windows 核对 WSL。
- [**Hooks Mastery**](https://github.com/disler/claude-code-hooks-mastery) · ★3,946 — Claude Code Hook 生命周期与示例；适合学习和按需借用，Codex 迁移需核对事件和输入输出。
- [**TDD Guard**](https://github.com/nizos/tdd-guard) · ★2,365 — 强制先失败测试再实现，阻止跳过测试；原作者建议新项目转向支持 Codex 的 Probity：[Probity](https://github.com/nizos/probity)
- [**Prompt Improver**](https://github.com/severity1/claude-code-prompt-improver) · ★1,961 — 提示提交、工具调用等节点注入上下文与澄清要求；含 Claude 专属依赖，与已有流程部分重叠。
- [**CC Safety Net**](https://github.com/kenryu42/cc-safety-net) · ★1,749 — 执行前检查破坏性 Git、文件操作及敏感文件访问；明确支持 Codex，需评估与已有权限控制的重叠。
- [**Multi-Agent Observability**](https://github.com/disler/claude-code-hooks-multi-agent-observability) · ★1,552 — 多个编码 Agent 的运行事件收集与展示；主要面向 Claude Code，不替代交易 Audit／Replay。
- [**shanraisshan/claude-code-hooks**](https://github.com/shanraisshan/claude-code-hooks) · ★561 — 主要为会话和工具事件播放声音或语音，属于提醒示例，对质量管理帮助有限。
- [**karanb192/claude-code-hooks**](https://github.com/karanb192/claude-code-hooks) · ★547 — 安全、成本、可观测性和效率类 Hook 集合；面向 Claude Code，按功能挑选并适配。
- [**Codex CLI Hooks**](https://github.com/shanraisshan/codex-cli-hooks) · ★73 — Codex 生命周期声音提醒及上下文注入示例；不是完整质量管理系统。
- [**RTK Codex Hooks**](https://github.com/v1kstrand/rtk-codex-hooks) · ★37 — 引导命令输出压缩，同时保留查看原始输出；日志过大成为问题后再评估。

优先研究 Infrastructure Showcase 的规范落地方法；需要执行保护时评估 CC Safety Net。声音提醒类优先级较低。

## 二、Skills 与综合开发包

Skills 是可复用任务说明、专业方法与流程，可附带脚本。表中已明确单项技能、集合与综合包的差别。

- [**Superpowers**](https://github.com/obra/superpowers) · ★303,712 — 开发方法与技能框架：需求、规划、排错、测试、审查与完工验证；有 Codex 使用方式，优先借鉴系统排错和验证。
- [**ECC**](https://github.com/affaan-m/ECC) · ★286,491 — 综合包：Skills、Agents、Rules、Hooks，含语言、框架、安全及研究流程；有 Codex 适配，作为专业细则工具箱。
- [**Karpathy Guidelines**](https://github.com/multica-ai/andrej-karpathy-skills) · ★222,504 — 先想清楚、简单优先、局部修改、以验证目标推进；适合合并到总规则；社区整理，非 Karpathy 官方维护。
- [**Anthropic Skills**](https://github.com/anthropics/skills) · ★183,022 — 官方技能示例库，含文档、设计、开发和企业任务；通用内容可迁移，Claude 专属依赖需调整。
- [**Addy Osmani Agent Skills**](https://github.com/addyosmani/agent-skills) · ★109,644 — 规格、计划、实现、测试、质量约束、审查和发布；提供 Codex 安装方式，与 Superpowers 流程重叠较多。
- [**Taste Skill**](https://github.com/Leonxlnx/taste-skill) · ★101,106 — 视觉方向、参考图片、界面实现与浏览器检查；提供 Codex 插件方式，适合 Dashboard、网页和交互原型，不替代 Flutter 原生测试。
- [**Last30Days**](https://github.com/mvanhorn/last30days-skill) · ★65,124 — 研究近30天 Reddit、X、YouTube 等讨论；支持 Codex，适合近期帖子与技术趋势研究，部分来源需额外配置。
- [**Humanizer**](https://github.com/blader/humanizer) · ★59,632 — 减少模板化、机械化写作；通用文字规范可迁移，适合报告与文案。
- [**Scientific Agent Skills**](https://github.com/K-Dense-AI/scientific-agent-skills) · ★53,880 — 文献、统计、科学数据库和科研工具；明确支持 Codex，适合健康 App 资料研究，结论仍须核实原始证据。
- [**Vercel Agent Skills**](https://github.com/vercel-labs/agent-skills) · ★32,835 — 官方 Web 技能集合，含前端实现和性能规范；适合网页 Dashboard，不应作为所有 Flutter 项目的规则。
- [**OpenAI Plugins**](https://github.com/openai/plugins) · ★7,546 — 官方插件示例库，包含技能、MCP 和打包示例；用于 Codex 兼容与打包参考，属于插件集合。
- [**Remotion Skills**](https://github.com/remotion-dev/skills) · ★5,537 — 程序化视频构图、动画、字幕、预览与渲染；支持 Codex，适合量化解释视频，与已有视频分析 Skill 分工不同。

旧 [openai/skills](https://github.com/openai/skills) 为 28,249 星，但 README 已声明弃用并引导到 openai/plugins，因此不在新增安装优先名单中。

核心参考来源：ECC、Superpowers、Karpathy Guidelines；界面、研究、视频制作按任务加载对应技能，不全量叠加。

### 继续查技能的目录

- [**Composio Awesome Claude Skills**](https://github.com/ComposioHQ/awesome-claude-skills) · ★77,690 — Claude Skills、资源和工具分类目录；目录本身不等于需要全部安装。
- [**VoltAgent Awesome Agent Skills**](https://github.com/VoltAgent/awesome-agent-skills) · ★36,185 — 官方与社区技能汇总，覆盖多种 Agent 客户端。

## 三、MCP

MCP 连接真实外部工具和数据；复制说明文档不会自动获得工具能力。服务器依赖、认证、网络和权限需要在每个环境分别配置。

- [**Context7**](https://github.com/upstash/context7) · ★63,511 — 库版本对应文档与代码示例，另有 CLI＋Skills；开发优先候选。
- [**Chrome DevTools MCP**](https://github.com/ChromeDevTools/chrome-devtools-mcp) · ★54,001 — Chrome 操作、网络请求、控制台及性能分析；适合网页和 Dashboard 排障。
- [**Playwright MCP**](https://github.com/microsoft/playwright-mcp) · ★38,514 — 浏览器导航、点击、表单与页面检查；适合库存填报 RPA 和网页功能验证，也可比较官方 CLI＋Skills。
- [**GitHub MCP Server**](https://github.com/github/github-mcp-server) · ★33,865 — 仓库、Issue、PR、Actions 等；适合代码与 APK 流程，当前 GPT 已有 GitHub 能力，各环境分别核对是否缺少连接。
- [**Serena**](https://github.com/oraios/serena) · ★30,618 — 符号级代码检索、引用、编辑与重构；大型量化仓库跨文件维护候选。
- [**MCP Toolbox for Databases**](https://github.com/googleapis/mcp-toolbox) · ★16,709 — Google 组织维护，支持 PostgreSQL、Redis 等数据库；贴合量化技术栈，按所需工具范围配置。
- [**Firecrawl MCP**](https://github.com/firecrawl/firecrawl-mcp-server) · ★7,669 — 网页搜索、抓取、结构化提取和批量爬取等；新闻、舆情、资料采集候选，核对服务用量。
- [**Exa MCP**](https://github.com/exa-labs/exa-mcp-server) · ★5,159 — 网络搜索与网页获取；技术资料研究，当前会话已有 Exa 时避免重复接入。
- [**Postgres MCP Pro**](https://github.com/crystaldba/postgres-mcp) · ★3,419 — SQL、数据库健康、索引和执行计划分析，支持只读模式；与 Toolbox 基础查询能力重叠。
- [**Redis MCP**](https://github.com/redis/mcp-redis) · ★638 — Redis 官方 MCP，辅助管理和查询 Redis；直接对应量化缓存与数据层。

### Notion 单独说明

[旧自托管 Notion MCP](https://github.com/makenotion/notion-mcp-server) 为 4,676 星，官方已注明不再积极维护，建议使用 [Notion 官方托管 MCP](https://developers.notion.com/docs/mcp)。这里的托管指 Notion 提供的远程服务。当前 GPT 已有 Notion 连接时，先复用现有能力。

### 继续查 MCP 的目录与参考集合

- [**Awesome MCP Servers**](https://github.com/punkpeye/awesome-mcp-servers) · ★96,760 — 社区分类目录。
- [**MCP Servers**](https://github.com/modelcontextprotocol/servers) · ★91,489 — 协议维护组织的参考实现与相关列表；不是一个服务器，也不是所有列出服务的统一官方背书。

## 对现有项目的选用顺序

- 开发规范：参考 ECC、Superpowers、Karpathy，完善现有文档。
- App／网页：Context7、GitHub；界面设计用 Taste，浏览器验证按需用 Playwright。
- 量化：保留现有 MT5 MCP；按缺口比较数据库 Toolbox、Postgres MCP、Redis MCP。
- 库存 RPA：优先研究 Playwright。
- 视频与研究：按任务选择 Remotion、Last30Days、Scientific Agent Skills。

## 安装与升级的长期原则

安装前先读取并比较现有规范与外部工具默认规则；重复条款合并到唯一权威位置或停用重复入口；用户特有且外部未覆盖的要求必须保留；冲突以用户明确要求为准；有增量价值的新能力保留并适配。去重针对规则与配置，不擅自删改量化系统架构。

本页同步的是资料名单与选用建议，不表示已安装、启用或完成运行验证。
