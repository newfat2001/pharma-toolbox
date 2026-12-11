/**
 * 全局工具清单（单一数据源）
 * 新增工具时，只需在 tools/ 目录下新建 HTML 文件，并在此数组添加一项即可。
 */
window.PHARMA_TOOLS = [
  {
    id: 'molecule',
    name: '结构式绘制 & 分子量',
    enName: 'Molecule & MW',
    category: 'pharma',
    categoryLabel: '药学化学',
    icon: '⬡',
    path: 'tools/molecule.html',
    desc: '在线绘制化学结构式、SMILES 互转、导出高清 SVG/PNG 配图，实时计算分子量、cLogP、TPSA 与 Lipinski 五规则（内置离线分子式计算）。',
    keywords: ['结构式', '化学', '分子', '分子量', 'mw', 'smiles', 'svg', 'logp', 'tpsa', 'lipinski', 'ro5', 'exact mass', '分子式'],
    badge: '结构 + 离线MW'
  },
  {
    id: 'dilution',
    name: '浓度配液 & HED 换算',
    enName: 'Molarity & HED',
    category: 'pharma',
    categoryLabel: '药学化学',
    icon: '⚗️',
    path: 'tools/dilution.html',
    desc: '摩尔浓度与质量浓度互算、储备液稀释（C1V1=C2V2）以及基于体表面积的动物-人等效剂量（HED）快速换算，支持从分子量页一键带入。',
    keywords: ['浓度', '摩尔', '配液', '稀释', 'c1v1', 'hed', '剂量', '换算', '小鼠', '大鼠', '食蟹猴', 'molarity', 'dilution'],
    badge: '支持跨页联动'
  },
  {
    id: 'buffer',
    name: '实验室缓冲液 & pH 配制',
    enName: 'Buffer & pH Lab',
    category: 'pharma',
    categoryLabel: '药学化学',
    icon: '🧫',
    path: 'tools/buffer.html',
    desc: 'PBS/磷酸盐、Tris-HCl、柠檬酸、醋酸、MES、HEPES、碳酸盐等 7 大常用缓冲液按目标 pH 一键算配方，内置通用 Henderson-Hasselbalch 解离计算器。',
    keywords: ['缓冲液', 'buffer', 'ph', 'pka', 'pbs', 'tris', 'hepes', 'mes', '柠檬酸', '醋酸', '磷酸盐', '配液', '解离'],
    badge: '7 大缓冲体系'
  },
  {
    id: 'pk',
    name: '药代 PK & IC50 / Ki 换算',
    enName: 'PK & IC50/Ki',
    category: 'pharma',
    categoryLabel: '药学化学',
    icon: '📉',
    path: 'tools/pk.html',
    desc: '半衰期 t1/2 与消除速率、达稳态与洗脱时间、多次给药蓄积曲线（SVG 可导出）；IC50 ↔ pIC50、Cheng-Prusoff 方程算 Ki 与配体效率 LE。',
    keywords: ['pk', '药代', '半衰期', 't1/2', '稳态', '蓄积', 'ic50', 'pic50', 'ki', 'cheng-prusoff', 'le', '配体效率', '曲线'],
    badge: '实时 SVG 曲线'
  },
  {
    id: 'peptide',
    name: '氨基酸 & 多肽工作台',
    enName: 'Peptide Studio',
    category: 'bio',
    categoryLabel: '生物序列',
    icon: '🧬',
    path: 'tools/peptide.html',
    desc: '氨基酸单字母 ↔ 三字母 ↔ 全称互转；计算多肽分子量（支持乙酰化、酰胺化、二硫键、环肽校正）、等电点 pI、净电荷与 A280 消光系数。',
    keywords: ['氨基酸', '多肽', '蛋白', '单字母', '三字母', '序列', 'peptide', 'aa', 'pi', 'mw', '消光系数', 'gravy', '二硫键'],
    badge: '含修饰校正'
  },
  {
    id: 'dna',
    name: '核酸序列 & 引物工具箱',
    enName: 'DNA / RNA Lab',
    category: 'bio',
    categoryLabel: '生物序列',
    icon: '🧪',
    path: 'tools/dna.html',
    desc: 'DNA/RNA 反向互补、转录互转、GC 含量与引物 Tm 值估算、三框/六框翻译成蛋白序列，并支持一键带入多肽工作台继续分析。',
    keywords: ['dna', 'rna', '核酸', '碱基', '反向互补', '翻译', '密码子', 'gc', 'tm', '引物', 'primer', 'orf', 'mrna', 'sirna'],
    badge: '联动多肽页'
  },
  {
    id: 'adc',
    name: 'ADC 偶联药 & DAR 计算',
    enName: 'ADC & DAR Lab',
    category: 'bio',
    categoryLabel: '生物序列',
    icon: '🎯',
    path: 'tools/adc.html',
    desc: '根据抗体、Linker-Payload 分子量与 DAR 计算 ADC 总分子量、载药质量占比与给药后游离毒素暴露量；内置紫外双波长吸光度法反算实验 DAR。',
    keywords: ['adc', 'dar', '偶联', '毒素', 'payload', 'linker', 'mmae', 'dxd', 'dm1', '抗体', '载药量', '紫外', '吸光度'],
    badge: '含双波长 DAR'
  },
  {
    id: 'fih-dose',
    name: 'I 期首次给药剂量推算 (FIH)',
    enName: 'FIH Starting Dose',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '💉',
    path: 'tools/fih-dose.html',
    desc: '覆盖 FDA NOAEL/HED 法（多动物种属自动取最敏感）、ICH S9 肿瘤药 STD10/HNSTD 法、高风险生物药 MABEL 受体占有率法，并附改良斐波那契爬坡梯度表。',
    keywords: ['fih', 'mrsd', 'noael', 'hed', 'std10', 'hnstd', 'mabel', 'ro', '首次给药', '起始剂量', '一期', 'ich s9', '爬坡', '斐波那契', 'ind'],
    badge: 'NOAEL / S9 / MABEL'
  },
  {
    id: 'sample-size',
    name: '各期临床样本量计算',
    enName: 'Trial Sample Size',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '📊',
    path: 'tools/sample-size.html',
    desc: '覆盖 I 期（3+3 / BOIN / SAD·MAD）、II 期（Simon 两阶段 / 单阶段精确 / 多臂剂量探索）、III 期（PFS·OS 生存 / 率 / 均值 / 期中分析）及 2×2 交叉 BE 样本量。',
    keywords: ['样本量', '临床', '一期', '二期', '三期', '3+3', 'boin', 'sad', 'mad', 'simon', '两阶段', 'optimal', 'minimax', 'schoenfeld', 'hr', 'pfs', 'os', 'power', '非劣效', '优效', 'be', '生物等效', 'sample size'],
    badge: 'I/II/III 期 + BOIN + BE'
  },
  {
    id: 'clinical',
    name: '临床统计 & 疗效速算',
    enName: 'Clinical Stats',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '🩺',
    path: 'tools/clinical.html',
    desc: '临床试验两组事件率速算 RR、RRR、ARR、NNT/NNH 与优势比 OR（含 95% CI），附带四格表卡方检验与 Fisher 精确检验 p 值。',
    keywords: ['临床', '统计', 'nnt', 'arr', 'rrr', 'rr', 'or', '卡方', 'fisher', 'p值', '显著性', 'orr', '置信区间', 'clinical'],
    badge: '精确 Fisher 检验'
  },
  {
    id: 'bd-rnpv',
    name: 'BD 交易 & 管线 rNPV 估值',
    enName: 'BD & rNPV Valuation',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '💼',
    path: 'tools/bd-rnpv.html',
    desc: '创新药管线风险调整净现值（rNPV）快速测算与 WACC×峰值敏感性矩阵；BD 首付款/里程碑占比分析与中英货币规范写作文案一键生成。',
    keywords: ['bd', 'rnpv', '估值', '管线', '首付款', '里程碑', 'pos', 'loa', 'wacc', 'peak sales', 'license', '交易', 'royalty'],
    badge: 'rNPV + BD 文案'
  },
  {
    id: 'ich',
    name: 'ICH 指导原则速查',
    enName: 'ICH Guidelines',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '📚',
    path: 'tools/ich.html',
    desc: '收录 Q（质量）、S（安全）、E（有效）、M（多学科）高频 ICH 指导原则中英文要点，一键直达 ICH 英文官网与 CDE 中文官方专栏。',
    keywords: ['ich', '指导原则', 'cde', 'q1', 'q2', 'q3', 'q8', 'e6', 'e8', 'e9', 'e17', 's7', 's9', 'm4', 'm9', 'm10', 'm12', 'gcp', 'ctd', '法规'],
    badge: 'ICH 英文 + CDE 中文'
  },
  {
    id: 'cagr',
    name: 'CAGR & 行业增速计算',
    enName: 'CAGR & Growth',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '📈',
    path: 'tools/cagr.html',
    desc: '年复合增长率正算、按 CAGR 预测未来市场规模、反推翻倍/达标年数、YoY 同比速算，并生成可直接粘贴写作的 Markdown 明细表。',
    keywords: ['cagr', '复合增长率', '增长率', '同比', 'yoy', '市场规模', '研报', '预测', '翻倍', 'markdown'],
    badge: '写作表格导出'
  },
  {
    id: 'patent',
    name: '医药专利期 & 独占期推算',
    enName: 'Patent & Exclusivity',
    category: 'industry',
    categoryLabel: '临床与行业',
    icon: '📜',
    path: 'tools/patent.html',
    desc: '根据申请日与获批上市日推算 20 年基础专利到期日、PTA/PTE（5 年 & 上市后 14 年双上限自动校验）与儿科延长，附中美欧数据独占期速查表。',
    keywords: ['专利', '到期', '独占期', 'pte', 'pta', 'nce', '孤儿药', '数据保护', 'patent', 'exclusivity', 'fda', 'nmpa', 'ema'],
    badge: 'PTE 法规自动校验'
  },
  {
    id: 'calculator',
    name: '多模式计算器',
    enName: 'Pro Calculator',
    category: 'writing',
    categoryLabel: '效率通用',
    icon: '🧮',
    path: 'tools/calculator.html',
    desc: '一键切换普通、科学（三角/对数/指数/阶乘/括号）、二进制程序员（BIN/OCT/DEC/HEX 四进制同步 + 位运算 + 可点击翻转位面板）三套模式。',
    keywords: ['计算器', '科学计算器', '二进制', '十六进制', '八进制', '程序员', '位运算', 'calc', 'calculator', 'bin', 'hex', 'sin', 'log'],
    badge: '普通 / 科学 / 二进制'
  },
  {
    id: 'media-tools',
    name: '轻量图片 & 文档工具',
    enName: 'Image & Doc Studio',
    category: 'writing',
    categoryLabel: '效率通用',
    icon: '🖼️',
    path: 'tools/media-tools.html',
    desc: '100% 本地浏览器处理（不上传服务器）：图片压缩与 PNG/JPG/WebP 互转、配图加白边与防盗水印、Excel/CSV 转 Markdown 表格与富文本预览。',
    keywords: ['图片', '压缩', 'webp', 'png', 'jpg', '水印', '白边', 'markdown', '表格', 'csv', 'excel', '文档', 'canvas', 'image'],
    badge: '纯本地不上传'
  },
  {
    id: 'writer',
    name: '写作清洗 & 顶刊配色',
    enName: 'Writer & Palette',
    category: 'writing',
    categoryLabel: '效率通用',
    icon: '✍️',
    path: 'tools/writer.html',
    desc: 'PDF 文献复制去换行、中英文自动加空格、字数/阅读时长统计；PMID/DOI 一键拉取标准文献引用；Nature/Lancet/NEJM 顶刊配色板。',
    keywords: ['写作', '排版', 'pdf', '去换行', '空格', '字数', 'pmid', 'doi', '文献', '引用', '配色', 'nature', 'lancet', 'nejm'],
    badge: '文献 + 配色'
  },
  {
    id: 'game24',
    name: '算 24 点',
    enName: '24-Point Game',
    category: 'game',
    categoryLabel: '摸鱼充电',
    icon: '🃏',
    path: 'tools/game24.html',
    desc: '写作卡壳时的 2 分钟脑力热身。每题保底有解，支持点击卡片或键盘输入、提示一步、查看全部解法，附带任意 4 数求解器。',
    keywords: ['24', '24点', '游戏', '小游戏', '算术', '扑克', '摸鱼', 'game'],
    badge: '内置全解引擎'
  },
  {
    id: 'inn-quiz',
    name: '药名词干挑战 & 速查',
    enName: 'INN Stem Quiz',
    category: 'game',
    categoryLabel: '摸鱼充电',
    icon: '💊',
    path: 'tools/inn-quiz.html',
    desc: '从 -tinib、-glutide 到 -ciclib，4 选 1 趣味挑战 WHO 国际非专利药名词干（INN）；同时内置可搜索词干速查词典，边玩边记。',
    keywords: ['inn', '词干', '药名', '后缀', '单抗', '替尼', '格列净', '司美格鲁肽', 'quiz', '小游戏', '词典', 'mab', 'tinib'],
    badge: '挑战 + 速查表'
  },
  {
    id: 'sudoku',
    name: '数独挑战',
    enName: 'Sudoku',
    category: 'game',
    categoryLabel: '摸鱼充电',
    icon: '🔢',
    path: 'tools/sudoku.html',
    desc: '支持简单 / 中等 / 困难三档难度，随机生成保证唯一解；支持候选数笔记模式、行列宫高亮、冲突标红、提示一步与最快通关纪录。',
    keywords: ['数独', 'sudoku', '游戏', '小游戏', '逻辑', '益智', '摸鱼', '9宫格'],
    badge: '含候选笔记'
  },
  {
    id: 'typing-game',
    name: '英文打字消除',
    enName: 'TypeRain Pharma',
    category: 'game',
    categoryLabel: '摸鱼充电',
    icon: '⌨️',
    path: 'tools/typing-game.html',
    desc: '天空掉落字母或英文单词，敲击键盘精准消除！内置「药学生物高频词库」「通用英文词汇」「单字母热身」三套模式，实时统计 WPM 与连击。',
    keywords: ['打字', '英文', '单词', '字母', '消除', 'typing', 'keyboard', 'wpm', '游戏', '小游戏', '摸鱼'],
    badge: '药学词库 + WPM'
  }
];

window.PHARMA_CATEGORIES = [
  { id: 'all', label: '全部工具' },
  { id: 'pharma', label: '药学化学' },
  { id: 'bio', label: '生物序列' },
  { id: 'industry', label: '临床与行业' },
  { id: 'writing', label: '效率通用' },
  { id: 'game', label: '摸鱼充电' }
];
