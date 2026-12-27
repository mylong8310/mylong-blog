---
title: "11｜实验卡、升级门槛与复习卡"
published: 2026-10-10
description: "实验卡字段、升级门槛、复习七问与不合格升级示例。"
image: /art/trial-budget.svg
tags: [实验卡, 升级门槛]
category: 市场认知与多智能体
draft: false
---

# 实验卡字段

experiment\_id；parent\_version；hypothesis；single\_change；snapshot\_id；data\_cutoff；baseline；evaluation\_window；metrics；compute\_budget；risk\_budget；stop\_conditions；results；attribution\_status；promotion\_decision；rollback\_target。

# 升级门槛

数据与实现检查 → 固定验证集筛选 → 未参与优化的数据评估 → 纸交易检查成本与成交 → 受限执行。评估窗口、阈值与搜索次数预先记录；发现不足可拒绝升级，保留当前版本。

# 复习七问

判断适用于哪里和多久？当时知道什么？什么证据推翻它？这次最多付出多少？多个意见是否独立？归因已确认还是假设？新版本改善在哪里，如何证明？

# 不合格升级示例

一次盈利就提高权重；亏损后换成长期叙事；同时改多个变量却宣布某项改动有效；候选修改自己的评分；反复使用测试集优化。
