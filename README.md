# PharmaDesk — 药学与写作轻量工具站

一套**纯前端、零构建、零后端**的药学研发与行业写作一站式工具站。外壳统一、每个工具独立成页，支持直接双击 `index.html` 本地离线运行，也支持零配置一键部署到 GitHub Pages / Cloudflare Pages。

- 在线访问（开启 GitHub Pages 后）：https://newfat2001.github.io/pharma-toolbox/
- 全站支持 **浅色 / 深色主题**、`Cmd/Ctrl + K` 全局快捷搜索跳转、以及跨工具 URL 参数联动（如 `DNA 翻译 → 多肽工作台 → 浓度配液`、`结构式/分子量 → 浓度配液`）。

## 已集成工具一览（共 21 个）

### 药学化学
- **结构式绘制 & 分子量**（`tools/molecule.html`）：在线画板 + SMILES 互转 + PubChem 名称查询 + SVG/PNG 高清导出 + Lipinski 五规则 + 100% 离线分子式计算
- **浓度配液 & HED 换算**（`tools/dilution.html`）：称量/摩尔浓度配液、$C_1V_1 = C_2V_2$ 与梯度倍比稀释表、FDA 体表面积法动物-人等效剂量（HED）
- **实验室缓冲液 & pH 配制**（`tools/buffer.html`）：PBS/磷酸盐、Tris-HCl、HEPES、MES、醋酸、柠檬酸、碳酸盐 7 大体系配方 + 通用 Henderson-Hasselbalch 解离计算
- **药代 PK & IC50 / Ki 换算**（`tools/pk.html`）：半衰期、达稳态与洗脱时间、多次给药稳态 SVG 曲线 + $IC_{50} \leftrightarrow pIC_{50}$ / Cheng-Prusoff $K_i$ / 配体效率 LE

### 生物序列
- **氨基酸 & 多肽工作台**（`tools/peptide.html`）：单/三字母/中文互转 + 多肽分子量（含乙酰化/酰胺化/环肽/二硫键校正）、等电点 pI、净电荷、$A_{280}$ 消光系数
- **核酸序列 & 引物工具箱**（`tools/dna.html`）：反向互补、DNA/RNA 互转、GC 含量与引物 $T_m$、六框翻译（一键联动多肽页）
- **ADC 偶联药 & DAR 计算**（`tools/adc.html`）：ADC 总分子量、载药占比与游离毒素暴露折算 + 紫外双波长吸光度法反算实验 DAR

### 临床与行业
- **I 期首次给药剂量推算 (FIH)**（`tools/fih-dose.html`）：FDA NOAEL/HED 多动物种属法、ICH S9 抗肿瘤 STD10/HNSTD 法、高风险生物药 MABEL 受体占有率法 + 改良斐波那契爬坡梯度表
- **各期临床样本量计算**（`tools/sample-size.html`）：I 期（3+3 / BOIN / SAD·MAD）、II 期（Simon 两阶段 / A'Hern 单阶段 / IIb 多臂剂量探索）、III 期（PFS·OS 生存 / 率 / 均值 + OBF 期中分析）及 2×2 交叉 BE 生物等效性样本量
- **临床统计 & 疗效速算**（`tools/clinical.html`）：RR / OR（95% CI）、ARR / RRR、NNT / NNH、精确 Fisher 检验与卡方检验
- **BD 交易 & 管线 rNPV 估值**（`tools/bd-rnpv.html`）：rNPV 快速测算与 `WACC × 峰值` 敏感性矩阵 + BD 首付款/里程碑规范文案
- **ICH 指导原则速查**（`tools/ich.html`）：46 条 Q/S/E/M 高频指导原则，直达 ICH 英文官网与 CDE 中文官方专栏
- **CAGR & 行业增速计算**（`tools/cagr.html`）：CAGR 正算、预测终值、反推年数、YoY 同比 + 一键复制 Markdown 明细表
- **医药专利期 & 独占期推算**（`tools/patent.html`）：20 年基础期、PTA/PTE（5 年 & 上市后 14 年双上限自动校验）、中美欧独占期速查表

### 效率通用
- **多模式计算器**（`tools/calculator.html`）：普通 / 科学 / 二进制程序员（HEX/DEC/OCT/BIN 四进制同步 + 位运算 + 可点击翻转位面板）
- **轻量图片 & 文档工具**（`tools/media-tools.html`）：纯本地图片压缩与格式互转、加白边与防盗水印、Excel/CSV 转 Markdown 表格与富文本复制
- **写作清洗 & 顶刊配色**（`tools/writer.html`）：PDF 去断行、中英文盘古空格、PMID/DOI 引用拉取、Nature/Lancet/NEJM/Science/JAMA 配色板

### 摸鱼充电
- **算 24 点**（`tools/game24.html`）：精确分数求解引擎、保底有解、任意 4 数求解器
- **药名词干挑战 & 速查**（`tools/inn-quiz.html`）：28 个高频 WHO INN 词干 4 选 1 闯关 + 速查词典
- **数独挑战**（`tools/sudoku.html`）：三档难度唯一解生成、候选笔记模式、键盘操作与通关纪录
- **英文打字消除**（`tools/typing-game.html`）：下落字母/单词敲击消除（内置药学生物高频词库 + 实时 WPM/连击）

## 目录结构

```text
pharma-toolbox/
├── index.html          # 主页导航
├── tools.js            # 全局工具清单（新增工具只需追加配置）
├── common.css          # 统一浅色/深色设计系统
├── common.js           # 自动注入顶栏、主题切换、Cmd/Ctrl+K 搜索
└── tools/              # 20 个独立工具页
```
