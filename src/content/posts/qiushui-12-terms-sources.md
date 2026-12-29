---
published: 2026-10-10
lang: 'zh_CN'
title: 12｜中英术语、来源与视频制作标准
description: 中英术语索引、视频默认标准、版本与范围，以及 S01–S23 来源索引。
image: /art/autumn-water.svg
tags:
  - 术语
  - 来源
category: 市场认知与多智能体
draft: false
source: halo
haloName: qiushui-12-terms-sources
---

# 术语索引

Agent 智能体；Market Regime 市场状态；Discretization 离散化；Mean Reversion 均值回归；Emergence 涌现；Phase Transition 相变；Mutation 变异；Crossover 交叉；Quality-Diversity 质量与多样性；Walk-forward 滚动前推验证；Out-of-sample 样本外；Calibration 校准；Attribution 归因；Replay 重放；Strategy Genome 策略基因；Rollback 回滚。

# 视频默认标准

以后视频默认包含中文配音与中英文双字幕；重要概念用图形/动画表达；字幕避开图示；提供章节索引、讲稿、字幕文件、来源和可编辑工程；保留此前版本，不覆盖。

# 版本与范围

v1.0，整理日期 2026-10-10（北京时间）。哲学映射与工程方案单独标记；开源证据来自本轮检索，项目内容可能随版本变化。

# 来源索引

- S01｜[RD-Agent：原仓库](https://github.com/microsoft/RD-Agent)：代码与文档；抽查 [quant.py](http://quant.py/) 的实验、编码、运行、反馈流程
- S02｜[R&amp;D-Agent-Quant，2025](https://arxiv.org/abs/2505.15155)：因子与模型联合优化；研究自动化，不代表完整实盘系统
- S03｜[QuantaAlpha：原仓库](https://github.com/QuantaAlpha/QuantaAlpha)：自进化因子挖掘；仓库与论文版本的绩效口径不宜混用
- S04｜[QuantaAlpha，2026](https://arxiv.org/abs/2602.07085)：轨迹变异、交叉、假设与代码一致性及复杂度控制
- S05｜[AgentScope EvoTraders](https://github.com/agentscope-ai/agentscope-samples/blob/main/evotraders/README.md)：多角色协作、ReMe 记忆与交易反思；未运行复现
- S06｜[evo-trader：原仓库](https://github.com/hhhmehmet/evo-trader)：抽查 [mutation.py](http://mutation.py/) 与 generation_[manager.py](http://manager.py/)；参数演化不等于盈利
- S07｜[EvoAgentX：原仓库](https://github.com/ANative-Lab/EvoAgentX)：提示词与工作流优化；主要基准不是金融交易
- S08｜[TwinMarket：原仓库](https://github.com/FreedomIntelligence/TwinMarket)：市场行为仿真与互动机制
- S09｜[TwinMarket，2025](https://arxiv.org/abs/2502.01506)：多 Agent 互动与反馈产生模拟市场集体现象
- S10｜[TradingAgents：原仓库](https://github.com/TauricResearch/TradingAgents)：分工、讨论、决策与记忆；核对当前文档
- S11｜[FinCon：官方仓库](https://github.com/The-FinAI/FinCon)：当前官方文档仍注明完整代码尚未发布
- S12｜[FinCon，2024](https://arxiv.org/abs/2407.06567)：概念语言强化与自我批评；第三方同名实现不是官方复现
- S13｜[QuantEvolve，2025](https://arxiv.org/abs/2510.18569)：质量与多样性、策略岛屿和迁移；本轮未确认官方完整代码
- S14｜[同名 QuantEvolve 社区项目](https://github.com/tarsyang/quantevolve)：OpenEvolve 分叉；不要与 S13 论文等同
- S15｜[EvolveTrade，2026-09](https://arxiv.org/abs/2609.17632)：按决策轨迹与组合反馈修改政策；更新频率实验和执行成本局限
- S16｜[The Probability of Backtest Overfitting](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf)：多次筛选与回测过拟合；支持固定评估与记录搜索次数
- S17｜[SEC：Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14)：止损触发价不保证成交价；止损限价单可能不成交
- S18｜[Dynamic Grid Trading，2025](https://arxiv.org/abs/2506.11921)：网格研究；特定历史样本不能直接外推至当前标的
- S19｜[Momentum and liquidity in cryptocurrencies](https://arxiv.org/abs/1904.00890)：流动性与动量、反转的关系；横截面反转不等于单标的均值回归
- S20｜[Time Series Momentum](https://w4.stern.nyu.edu/facdir/lpederse/papers/TimeSeriesMomentum.pdf)：时间尺度影响动量与反转；月度证据不能直接用于 M15
- S21｜[Avellaneda–Lee Statistical Arbitrage](https://math.nyu.edu/~avellane/AvellanedaLeeStatArb071008.pdf)：残差均值回归研究；收益具有样本和阶段依赖
- S22｜[Pennoni 等：加密资产隐状态研究](https://boa.unimib.it/retrieve/10aa8790-5106-440e-a22b-f6c693492779/10281-336669_VoR.pdf)：此前讨论的历史状态条件均值与相关性；不重列未经本轮重算的数据
- S23｜[Dobrynskaya：研究主页](https://www.vdobrynskaya.ru/research.html)：加密资产动量与反转研究入口；需核对具体周期与成本
