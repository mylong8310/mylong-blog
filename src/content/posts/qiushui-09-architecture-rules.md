---
published: 2026-10-10
lang: 'zh_CN'
title: 09｜我们的开发架构与最小规则
description: 原开发顺序、交易与研究两种节奏、最小硬规则与演化范围。
image: /art/group-behavior.svg
tags:
  - 开发架构
  - 最小规则
category: 市场认知与多智能体
draft: false
source: halo
haloName: qiushui-09-architecture-rules
---

# 原开发顺序

PostgreSQL+Redis → decision_cycle 与快照 → EURUSD M15 Data Collector → Data Sentinel → MT5 只读桥 → Market+Signal → Supervisor+Critic → Python Risk Engine → PAPER/MANUAL/AUTO → Dashboard → Audit+Replay → Strategy Genome。此为目标路线，不表示已完成。

# 交易与研究两种节奏

交易使用已验证版本；研究在独立预算中生成候选。历史验证、独立评估、纸交易与受限执行逐级推进。历史回测是研究证据，不能直接替代成交能力验证。

# 最小硬规则

仅使用当时可知的数据；不越过资金/仓位/实验预算；候选不能自行修改评分标准；每次变化可追踪、可停止、可回滚；允许未知与不交易。硬规则自身也需版本化评审。

# 演化范围

允许提出因子、信号权重、策略参数、提示词与协作流程的候选改动。风控硬上限、证据时间规则、评估标准与执行权限，由外部配置和版本治理约束。少规则不等于少验证。

# MT5 MCP Bridge 新增实践证据（2026-10-14）

- **13｜MT5 原生 MCP 接入实测全记录与多 Agent 集成方案（2026-10-14）**（见 Notion 原笔记）。MT5 Build 6254 原生 MCP 已成功进行工具发现、只读行情与 EURUSD M15 100 根 K 线采集，并完成样本内时间间隔与 OHLC 基础检查。**在原 MT5 Bridge 内增加 MCP Adapter，而非修改既定多 Agent 开发顺序；长期稳定性、账户查询、交易权限仍待验证。**
