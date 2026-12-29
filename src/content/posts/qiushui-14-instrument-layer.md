---
published: 2026-10-15
lang: 'zh_CN'
title: 14｜全球金融交易标的分类母表与 Instrument Layer
description: 全球金融交易标的的分类母表与 Instrument Layer。
image: /art/agent-evidence.svg
tags:
  - 标的分类
  - Instrument Layer
category: 市场认知与多智能体
draft: false
source: halo
haloName: qiushui-14-instrument-layer
---

> **定位**：这是多 Agent 量化项目的“金融资产总分类母表”。统一回答：底层标的是什么、实际交易工具是什么、在哪里交易、系统通过什么 Adapter 接入。专题细节仍保留在原有页面，不重复复制。

# 1｜四个维度

**Underlying**：黄金、BTC、原油、NVIDIA、S&amp;P 500、利率等底层经济风险对象。

**Instrument**：Spot、Stock、ETF、Futures、Options、CFD、Perpetual 等实际交易工具。

**Venue**：Exchange、OTC、CEX、DEX / On-chain。

**Adapter**：MT5、IBKR、期货 Broker、CEX API、DEX Router 等技术接入。

> 同一底层标的可以衍生多个 Instrument：Gold ≠ Gold Futures ≠ Gold CFD；BTC Spot ≠ BTC Perpetual。

# 2｜全球金融交易标的分类母表

| 一级类别 | 二级品种/概念 | 典型例子 | 本质 | 常见交易形式 | 关键特征 |
| --- | --- | --- | --- | --- | --- |
| 现金/货币 | 法币 Fiat | USD、EUR、JPY、CNY | 国家发行货币 | 现金、存款、FX | 基础计价与结算单位 |
| 外汇 FX | 货币对 | EUR/USD、USD/JPY | 两种货币的相对价格 | Spot、Forward、Futures、Options、CFD | 高流动性、宏观驱动 |
| 贵金属 | 黄金/白银/铂钯 | Gold、Silver | 商品与储备/工业资产 | Spot、Futures、ETF、Options、CFD | 利率、美元、避险和工业需求 |
| 能源 | 原油/天然气/成品油 | WTI、Brent、Henry Hub | 能源商品 | Futures、Options、CFD、ETF | 库存、地缘、天气、OPEC |
| 农产品 | 谷物/软商品/畜牧 | Corn、Wheat、Coffee、Cocoa | 农业商品 | Futures、Options | 天气、季节性、库存 |
| 工业金属 | 铜/铝/镍/锌 | Copper、Nickel | 工业原料 | Futures、Options、CFD | 制造业与供需周期 |
| 股票 Equity | 普通股/ADR/REIT | NVIDIA、Apple、REIT | 企业所有权或对应权益 | Stock、Options、CFD | 公司基本面和市场估值 |
| 指数 Index | 股票/行业指数 | S&amp;P 500、NASDAQ-100 | 一篮子资产的统计指标 | Futures、ETF、Options、CFD | 指数本身通常不是直接持有的证券 |
| ETF | 股票/债券/商品/加密 ETF | SPY、QQQ、GLD | 交易所上市基金份额 | ETF、Options | 一笔交易获得组合敞口 |
| 固定收益 | 国债/企业债/MBS/ABS | US Treasuries | 债权及证券化现金流 | Cash Bond、ETF、Futures、Options | 利率、久期、信用风险 |
| 利率 | 利率/国债衍生品 | SOFR Futures、Treasury Futures | 对利率和债券风险定价 | Futures、Options、Swap | 宏观金融核心市场 |
| 期货 Futures | 商品/金融期货 | GC、CL、ES、NQ | 交易所标准化未来买卖合约 | Futures | 保证金、到期、换月、交割/现金结算 |
| 期权 Options | Call/Put/0DTE | SPX Options | 非线性权利合约 | Options | Strike、Expiry、Greeks、波动率 |
| CFD | 差价合约 | XAUUSD CFD、US100 CFD | 与经纪商结算价格差 | OTC CFD | 不等于拥有底层资产；经纪商对手方风险 |
| Crypto | BTC/ETH/Altcoin | BTC、ETH、SOL | 区块链原生数字资产 | Spot、Perp、Futures、Options、On-chain | 7×24、跨 CEX/DEX、托管与链上风险 |
| Stablecoin | 稳定币 | USDT、USDC | 目标锚定法币等价值的 Token | CEX、DEX、On-chain | 脱锚、储备和发行人风险 |
| Meme Coin | 文化/注意力 Token | DOGE、SHIB、PEPE | 价值高度受社区、叙事和注意力驱动的 Crypto Token | Spot、Perp、On-chain | 高波动；作为 Crypto subtype/tag |
| DeFi | DEX/Lending/LP/Yield | UNI、AAVE、LP Position | 智能合约上的金融协议与头寸 | On-chain | 智能合约、流动性、清算、无常损失 |
| RWA | 代币化现实资产 | Tokenized Treasury | 现实资产权益的链上映射 | On-chain | TradFi 与区块链接口 |
| NFT | 非同质化 Token | CryptoPunks | 唯一性链上资产 | On-chain | 低流动性、估值离散 |
| 波动率 | 波动率衍生品 | VIX Futures/Options | 对预期波动率交易 | Futures、Options | 不是普通股票方向敞口 |
| 信用 | 信用衍生品 | CDS | 违约/信用风险转移 | OTC | 机构市场、对手方和信用事件 |
| 预测市场 | Event Contract | Polymarket 市场 | 根据可验证事件结果结算 | Prediction Market / On-chain | 事件概率、结算规则、流动性与信息优势 |

# 3｜概念边界

## TradFi

Traditional Finance，传统金融体系，不是交易品种。股票、债券、银行、传统外汇、交易所期货、ETF、传统期权等属于广义 TradFi。

## Crypto

加密资产生态；BTC、ETH、Stablecoin、Meme Coin、L1/L2 Token 是其中不同资产/功能类别。

## DeFi

运行于区块链智能合约上的去中心化金融协议，包括 DEX、借贷、流动性池、衍生品和收益协议。

## On-chain / 链上

描述交易、资产转移或协议状态直接记录于区块链的运行方式，不是具体资产类别。CEX 内部账本交易与真正链上 DEX 交易应区分。

## Meme Coin

Crypto 的子类/标签，其定价高度受社区、叙事和注意力影响，不与 Crypto 平级。

## Derivative

衍生品价值依赖其他底层资产或变量，包括 Futures、Options、Forwards、Swaps、CFD、Perpetual。

## Perpetual

无传统期货固定到期日，常通过 Funding Rate 等机制使合约价格靠近现货指数。

## Futures

标准化交易所合约。Gold 是底层商品；GC Gold Futures 是以黄金为底层的衍生工具。

# 4｜系统统一抽象

**Underlying → Instrument → Venue → Adapter → Quant Core**

Quant Core 必须 asset-class agnostic。市场差异通过 **Instrument Specification + Market Adapter + Risk Plugin + Execution Adapter** 注入，而不是重写 decision_cycle、Orchestrator、Supervisor、Audit、Replay。

# 5｜Instrument Master 建议字段

- `instrument_id`、`underlying_id`、`symbol`、`display_name`、`asset_class`、`instrument_type`、`ecosystem`
- `venue_type`、`venue`、`broker_symbol`、`base_currency`、`quote_currency`、`settlement_currency`
- `contract_code`、`contract_month`、`expiry`、`last_trading_day`、`tick_size`、`tick_value`、`contract_multiplier`、`lot_size`
- `min_order_size`、`max_order_size`、`quantity_step`、`margin_model`、`initial_margin`、`maintenance_margin`、`leverage_rule`
- `trading_session`、`timezone`、`settlement_type`、`delivery_type`、`funding_rate_applicable`、`swap_applicable`、`rollover_required`、`price_limit_rule`、`status`、`metadata`

# 6｜专用扩展

**Futures**：Exchange、Contract Month、Expiry、Last Trading Day、First Notice Day、Tick Size/Value、Multiplier、Initial/Maintenance Margin、Settlement/Delivery、Trading Session、Daily Price Limit、Rollover。

**Options**：Underlying、Call/Put、Strike、Expiry、Exercise Style、Multiplier、Settlement、IV、Delta/Gamma/Theta/Vega/Rho。

**Crypto/Perpetual**：Chain、Token Contract、Base/Quote/Settlement Asset、Funding Interval/Rate、Mark/Index Price、Liquidation Model、Margin Mode、Max Leverage。

**On-chain**：Chain ID、Contract Address、Pool Address、Protocol、Gas Asset、Block Confirmation、Slippage Model、Liquidity Source。

**Prediction Market**：Event ID、Market ID、Outcome、Outcome Token、Market Price、Estimated Probability、Resolution Source、Resolution Time、Liquidity、Spread、Orderbook Depth、Market Status。

# 7｜Risk 与 Execution 插件化

Risk Engine = Common Rules + Asset-specific Plugin。Common Rules 负责最大回撤、单笔风险、组合敞口、Data Sentinel、Kill Switch、重复订单保护和系统健康；不同资产再加载 Futures/Options/CFD/Crypto/On-chain/Prediction Market 专用规则。

Execution Engine = Unified OrderIntent → Execution Adapter。OrderIntent 至少包含 `cycle_id`、`instrument_id`、`strategy_id`、`side`、`quantity/target_exposure`、`order_type`、`limit_price`、`stop_price`、`time_in_force`、`idempotency_key`。

# 8｜Polymarket 的定位

Polymarket 归入 **Prediction Market Adapter**。项目早期优先作为 READ ONLY 市场预期数据源：事件、市场报价、隐含概率、成交量、流动性、盘口和结算规则进入 Market Context。其对 FX、Gold、BTC、Rates 等是否具有增量预测价值，必须历史检验，不能默认有效。

未来若进入执行，独立增加 Prediction Market Risk Plugin，并处理结算规则、事件歧义、流动性、地区准入和账户权限。

# 9｜与现有知识库去重

- [03｜标的选择与市场状态](/posts/qiushui-03-instrument-regime/)：保留“是否可交易、市场状态、尺度、组合相关性”的研究视角。
- [CFD、永续合约、ADL 与平台风控机制知识库](/posts/cfd-perpetual-adl-kb/)：保留 CFD/永续/经纪商/清算/ADL 专题细节。

本页只负责**总分类 + 概念边界 + 系统抽象**。

# 10｜实施原则

当前 Roadmap 不改变。MVP 仍先用 **EURUSD M15** 跑通 Data → Sentinel → Snapshot → Signal → Supervisor → Critic → Risk → PAPER Execution → Audit → Replay。

第二类资产建议选择结构明显不同的 **Futures** 来验证 Quant Core 解耦。验收标准：新增 Futures 时主要增加 InstrumentSpec、Market Adapter、Futures Risk Plugin、Execution Adapter，而 `decision_cycle / Orchestrator / Supervisor / Audit / Replay` 基本不重写。
