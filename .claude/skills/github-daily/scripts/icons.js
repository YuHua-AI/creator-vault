// 周榜项目图标库（线框风：#35D0FF 描边 / #12294D 填充 / #3EE8B0 点缀）
// 中心在原点，覆盖约 ±60；cover 行内 scale(0.7)、子图 scale(1.6)
// 每期给新项目画贴题图标后追加到这里，随本批 commit——库逐期积累
const ICONS = {
  // 超级 Agent：机器人 + 环绕轨道节点（自主性）
  superagent: `<g id="ic-superagent" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="16" rx="54" ry="20" stroke="#5B8CFF" stroke-dasharray="5 9" opacity="0.85"/>
      <circle cx="-54" cy="16" r="5.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="47" cy="-2" r="4.5" fill="#35D0FF" stroke="none"/>
      <line x1="0" y1="-14" x2="0" y2="-25"/><circle cx="0" cy="-29" r="4.5" fill="#3EE8B0" stroke="none"/>
      <rect x="-27" y="-14" width="54" height="48" rx="11" fill="#12294D"/>
      <circle cx="-12" cy="8" r="5" fill="#3EE8B0" stroke="none"/><circle cx="12" cy="8" r="5" fill="#3EE8B0" stroke="none"/>
      <path d="M-10 26 H10"/></g>`,
  // 游戏工作室：手柄 + 播放键（不是玩，是产出游戏）
  gamestudio: `<g id="ic-gamestudio" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-40 -12 Q-40 -26 -24 -26 H24 Q40 -26 40 -12 V10 Q40 24 26 22 L14 15 H-14 L-26 22 Q-40 24 -40 10 Z" fill="#12294D"/>
      <path d="M-22 -6 V8 M-29 1 H-15"/>
      <path d="M12 -9 L28 0 L12 9 Z" fill="#3EE8B0" stroke="none"/>
      <path d="M32 -20 Q42 -16 40 -6" stroke="#3EE8B0"/></g>`,
  // 口袋遥控器：手机 + 信号波 → 显示器（遥控电脑）
  remote: `<g id="ic-remote" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-56" y="-32" width="36" height="64" rx="8" fill="#12294D"/>
      <line x1="-46" y1="22" x2="-30" y2="22"/>
      <path d="M-14 -14 Q0 0 -14 14"/>
      <path d="M-6 -24 Q16 0 -6 24" stroke="#3EE8B0"/>
      <rect x="10" y="-26" width="46" height="34" rx="5" fill="#12294D"/>
      <line x1="33" y1="8" x2="33" y2="16"/>
      <line x1="21" y1="16" x2="45" y2="16"/>
      <path d="M22 -15 L33 -7 L25 -1 Z" fill="#3EE8B0" stroke="none"/></g>`,
  // 工程纪律：文档 + 两勾一线（SKILL.md 与质量门禁）
  skillfile: `<g id="ic-skillfile" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-30 -40 H12 L34 -18 V40 H-30 Z" fill="#12294D"/>
      <path d="M12 -40 V-18 H34"/>
      <path d="M-20 -4 L-14 2 L-2 -10" stroke="#3EE8B0"/>
      <path d="M-20 16 L-14 22 L-2 10" stroke="#3EE8B0"/>
      <line x1="-8" y1="32" x2="16" y2="32"/></g>`,
  // 去 AI 味：浏览器窗口 + 布局块（界面设计）
  uiwin: `<g id="ic-uiwin" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-46" y="-32" width="92" height="64" rx="8" fill="#12294D"/>
      <line x1="-46" y1="-12" x2="46" y2="-12"/>
      <circle cx="-36" cy="-22" r="2.5" fill="#35D0FF" stroke="none"/><circle cx="-27" cy="-22" r="2.5" fill="#35D0FF" stroke="none"/><circle cx="-18" cy="-22" r="2.5" fill="#3EE8B0" stroke="none"/>
      <rect x="-34" y="-2" width="32" height="26" rx="4" fill="#3EE8B0" fill-opacity="0.25" stroke="#3EE8B0"/>
      <line x1="6" y1="2" x2="34" y2="2"/><line x1="6" y1="14" x2="26" y2="14"/><line x1="6" y1="26" x2="34" y2="26"/></g>`,
  // 复刻机：应用窗口 + 锤子（把软件造出来）
  craft: `<g id="ic-craft" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-50" y="-30" width="80" height="58" rx="8" fill="#12294D"/>
      <line x1="-50" y1="-12" x2="30" y2="-12"/>
      <circle cx="-40" cy="-21" r="2.5" fill="#35D0FF" stroke="none"/><circle cx="-31" cy="-21" r="2.5" fill="#3EE8B0" stroke="none"/>
      <line x1="-38" y1="4" x2="6" y2="4"/>
      <circle cx="-20" cy="16" r="4" fill="#3EE8B0" stroke="none"/>
      <line x1="14" y1="34" x2="42" y2="6" stroke-width="5"/>
      <line x1="31" y1="-5" x2="55" y2="19" stroke-width="10"/></g>`,
  // 动画解剖：等距方块 + 播放键 + 运动弧线
  isoplay: `<g id="ic-isoplay" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M0 -36 L32 -18 L32 18 L0 36 L-32 18 L-32 -18 Z" fill="#12294D"/>
      <path d="M0 -36 L0 0 L32 18 M0 0 L-32 18"/>
      <path d="M-26 -6 L-12 2 L-26 10 Z" fill="#3EE8B0" stroke="none"/>
      <path d="M36 -34 Q46 -22 40 -8" stroke="#3EE8B0"/></g>`,
  // 端侧隐形屏：手机 + 闪电 + 虚线副屏
  boltphone: `<g id="ic-boltphone" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-40" y="-26" width="44" height="72" rx="9" stroke="#5B8CFF" stroke-dasharray="5 7" opacity="0.75"/>
      <rect x="-18" y="-36" width="44" height="72" rx="9" fill="#12294D"/>
      <line x1="-6" y1="24" x2="14" y2="24"/>
      <path d="M10 -20 L-2 2 L4 2 L0 20 L12 -2 L6 -2 Z" fill="#3EE8B0" stroke="none"/></g>`,
  // 设计系统：三层可组合组件板 + 主题色点（Meta astryx）
  astryx: `<g id="ic-astryx" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-38" y="-46" width="64" height="40" rx="7" stroke="#5B8CFF" stroke-dasharray="5 7" opacity="0.7"/>
      <rect x="-30" y="-30" width="64" height="40" rx="7" stroke="#5B8CFF" stroke-dasharray="5 7" opacity="0.85"/>
      <rect x="-22" y="-14" width="64" height="44" rx="7" fill="#12294D"/>
      <rect x="-12" y="-4" width="26" height="10" rx="5" fill="#3EE8B0" fill-opacity="0.25" stroke="#3EE8B0"/>
      <line x1="18" y1="1" x2="32" y2="1"/>
      <circle cx="-12" cy="20" r="5" fill="#3EE8B0" stroke="none"/><circle cx="4" cy="20" r="5" fill="#35D0FF" stroke="none"/><circle cx="20" cy="20" r="5" fill="#35D0FF" stroke="none"/></g>`,
  // 掌机模拟器：横置机身 + 左右摇杆圆（Switch 风，Lichii）
  lichii: `<g id="ic-lichii" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-56" y="-24" width="112" height="48" rx="22" fill="#12294D"/>
      <circle cx="-34" cy="0" r="13"/>
      <circle cx="-34" cy="0" r="4" fill="#3EE8B0" stroke="none"/>
      <circle cx="34" cy="0" r="13" fill="#3EE8B0" fill-opacity="0.2" stroke="#3EE8B0"/>
      <circle cx="34" cy="0" r="4" fill="#3EE8B0" stroke="none"/>
      <line x1="-6" y1="-12" x2="6" y2="-12"/><line x1="-10" y1="-2" x2="2" y2="-2"/>
      <line x1="-4" y1="14" x2="4" y2="14"/></g>`,
  // 插件化播放器：播放圆键 + 外接插头（HGhub）
  hghub: `<g id="ic-hghub" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="-22" cy="0" r="30" fill="#12294D"/>
      <path d="M-31 -12 L3 0 L-31 12 Z" fill="#3EE8B0" stroke="none"/>
      <line x1="8" y1="0" x2="24" y2="0"/>
      <rect x="24" y="-10" width="14" height="20" rx="4" fill="#12294D"/>
      <line x1="38" y1="-5.5" x2="48" y2="-5.5" stroke="#3EE8B0"/>
      <line x1="38" y1="5.5" x2="48" y2="5.5" stroke="#3EE8B0"/></g>`,
  // iOS 开关台：手机外框 + 三行滑动开关（GestaltX 系统特性调参）
  iosflags: `<g id="ic-iosflags" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-36" y="-58" width="72" height="116" rx="16" fill="#12294D"/>
      <line x1="-10" y1="-44" x2="10" y2="-44"/>
      <line x1="-20" y1="-18" x2="20" y2="-18"/>
      <circle cx="8" cy="-18" r="6" fill="#3EE8B0" stroke="none"/>
      <line x1="-20" y1="8" x2="20" y2="8"/>
      <circle cx="-6" cy="8" r="6" fill="#35D0FF" stroke="none"/>
      <line x1="-20" y1="34" x2="20" y2="34"/>
      <circle cx="14" cy="34" r="6" fill="#3EE8B0" stroke="none"/></g>`,
  // 点对点隧道：拱形隧道口 + 内部虚线轨道（tailcat 打洞直连）
  tunnel: `<g id="ic-tunnel" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-52 32 V-6 Q-52 -42 -16 -42 H16 Q52 -42 52 -6 V32" fill="#12294D"/>
      <path d="M-34 32 V-4 Q-34 -24 -16 -24 H16 Q34 -24 34 -4 V32" stroke="#5B8CFF" stroke-dasharray="5 7" opacity="0.85"/>
      <line x1="-46" y1="14" x2="-16" y2="14"/><line x1="16" y1="14" x2="46" y2="14"/>
      <path d="M-8 6 L4 14 L-8 22" stroke="#3EE8B0" stroke-width="4"/></g>`,
  // 自动循环：虚线圆环双箭头 + 终端提示符（Agent Autoloop 后台接力）
  loopbot: `<g id="ic-loopbot" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="0" cy="0" r="50" stroke="#5B8CFF" stroke-dasharray="8 10" opacity="0.9"/>
      <path d="M38 -36 L50 -30 L36 -18" stroke="#3EE8B0"/>
      <path d="M-38 36 L-50 30 L-36 18" stroke="#3EE8B0"/>
      <rect x="-28" y="-20" width="56" height="40" rx="8" fill="#12294D"/>
      <path d="M-14 -6 L-6 2 L-14 10" stroke="#3EE8B0"/>
      <line x1="0" y1="10" x2="14" y2="10" stroke="#3EE8B0"/></g>`,
  // 漏洞狩猎：放大镜里一只虫子（Claude-BugHunter）
  bughunt: `<g id="ic-bughunt" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="8" cy="8" r="30" fill="#12294D"/>
      <line x1="-13" y1="-13" x2="-38" y2="-38" stroke-width="6"/>
      <ellipse cx="8" cy="8" rx="11" ry="14" stroke="#3EE8B0"/>
      <path d="M-3 4 H19 M-3 14 H19" stroke="#3EE8B0"/>
      <line x1="8" y1="-6" x2="8" y2="-13" stroke="#3EE8B0"/>
      <line x1="-7" y1="-1" x2="-15" y2="-7" stroke="#3EE8B0"/>
      <line x1="23" y1="-1" x2="31" y2="-7" stroke="#3EE8B0"/></g>`,
  // 方法论流水线：规格 → 多个子代理 → 验收勾（superpowers）
  flow: `<g id="ic-flow" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-30" y="-52" width="60" height="22" rx="6" fill="#12294D"/>
      <line x1="-14" y1="-46" x2="14" y2="-46" stroke="#3EE8B0"/>
      <line x1="-10" y1="-24" x2="-24" y2="0"/>
      <line x1="10" y1="-24" x2="24" y2="0"/>
      <circle cx="-32" cy="12" r="12" fill="#12294D"/>
      <circle cx="0" cy="22" r="12" fill="#12294D"/>
      <circle cx="32" cy="12" r="12" fill="#12294D"/>
      <path d="M-12 50 L0 60 L20 36" stroke="#3EE8B0" stroke-width="5"/></g>`,
  // 近 30 天检索：日历 + 放大镜（last30days）
  search30: `<g id="ic-search30" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-48" y="-34" width="56" height="54" rx="8" fill="#12294D"/>
      <line x1="-48" y1="-16" x2="8" y2="-16"/>
      <line x1="-32" y1="-44" x2="-32" y2="-28"/>
      <line x1="-8" y1="-44" x2="-8" y2="-28"/>
      <circle cx="24" cy="16" r="22" fill="#0A1826"/>
      <line x1="39" y1="31" x2="54" y2="46" stroke-width="6"/>
      <circle cx="18" cy="16" r="2.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="24" cy="10" r="2.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="30" cy="16" r="2.5" fill="#3EE8B0" stroke="none"/></g>`,
  // 网页转 Markdown：浏览器窗口 + 漏斗 + 文本行（firecrawl）
  scraper: `<g id="ic-scraper" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-46" y="-46" width="92" height="46" rx="7" fill="#12294D"/>
      <line x1="-46" y1="-32" x2="46" y2="-32"/>
      <circle cx="-37" cy="-39" r="2.5" fill="#35D0FF" stroke="none"/>
      <circle cx="-28" cy="-39" r="2.5" fill="#3EE8B0" stroke="none"/>
      <line x1="-30" y1="-20" x2="12" y2="-20"/>
      <line x1="20" y1="-20" x2="36" y2="-20"/>
      <path d="M-40 4 H40 L6 28 V42 H-6 V28 Z" fill="#12294D"/>
      <line x1="18" y1="34" x2="44" y2="34" stroke="#3EE8B0"/>
      <line x1="18" y1="46" x2="38" y2="46" stroke="#3EE8B0"/></g>`,
  // 可执行文件移植：左侧程序块 + 虚线迁移 → 右侧双平台方块（AnyPS5）
  relink: `<g id="ic-relink" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-56" y="-20" width="34" height="44" rx="8" fill="#12294D"/>
      <path d="M-47 -6 L-32 2 L-47 10 Z" fill="#3EE8B0" stroke="none"/>
      <line x1="-14" y1="2" x2="8" y2="2" stroke="#5B8CFF" stroke-dasharray="5 6"/>
      <path d="M10 -3 L19 2 L10 7 Z" fill="#35D0FF" stroke="none"/>
      <rect x="22" y="-34" width="34" height="28" rx="6" fill="#12294D"/>
      <line x1="30" y1="-20" x2="48" y2="-20"/>
      <rect x="22" y="10" width="34" height="28" rx="6" fill="#12294D" stroke="#3EE8B0"/>
      <line x1="30" y1="24" x2="48" y2="24" stroke="#3EE8B0"/></g>`,
  // 全能下载：向下箭头 + 速度线 + 收纳托盘（Ghost-Downloader）
  getdown: `<g id="ic-getdown" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <line x1="-44" y1="-22" x2="-22" y2="-22" stroke="#3EE8B0"/>
      <line x1="-50" y1="-4" x2="-26" y2="-4" stroke="#3EE8B0"/>
      <line x1="0" y1="-46" x2="0" y2="12"/>
      <path d="M-16 -4 L0 12 L16 -4" stroke="#3EE8B0"/>
      <path d="M-36 24 H36 L26 48 H-26 Z" fill="#12294D"/></g>`,
  // Agent 原生 CLI：终端窗口 + 提示符 + 光标 + 外连箭头（CLI-Anything）
  terminal: `<g id="ic-terminal" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-52" y="-36" width="88" height="64" rx="8" fill="#12294D"/>
      <line x1="-52" y1="-20" x2="36" y2="-20"/>
      <circle cx="-42" cy="-28" r="2.5" fill="#35D0FF" stroke="none"/>
      <circle cx="-33" cy="-28" r="2.5" fill="#3EE8B0" stroke="none"/>
      <path d="M-36 -6 L-24 4 L-36 14" stroke="#3EE8B0"/>
      <line x1="-14" y1="14" x2="8" y2="14"/>
      <rect x="14" y="2" width="12" height="12" fill="#3EE8B0" stroke="none"/>
      <path d="M40 -22 L50 -32 M50 -32 H42 M50 -32 V-24" stroke="#3EE8B0"/></g>`,
  // 自动出片：剪刀双刃剪出播放键（AutoClip 剪高光片段）
  autoclip: `<g id="ic-autoclip" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-30 -40 L6 14" />
      <path d="M30 -40 L-6 14" />
      <circle cx="0" cy="5" r="4" fill="#3EE8B0" stroke="none"/>
      <path d="M-4 12 L-11 26"/>
      <path d="M4 12 L11 26"/>
      <circle cx="-16" cy="34" r="10"/>
      <circle cx="16" cy="34" r="10"/>
      <path d="M-8 -30 L10 -21 L-8 -12 Z" fill="#3EE8B0" fill-opacity="0.25" stroke="#3EE8B0"/></g>`,
  // 炼小模型：锥形瓶 + 绿液 + 智能火花（MiniMind 从 0 炼模型）
  minimind: `<g id="ic-minimind" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-10 -44 H10 V-14 L28 28 Q31 40 20 40 H-20 Q-31 40 -28 28 L-10 -14 Z" fill="#12294D"/>
      <line x1="-2" y1="-52" x2="2" y2="-52"/>
      <path d="M-16 14 H16 L21 28 Q23 35 16 35 H-16 Q-23 35 -21 28 Z" fill="#3EE8B0" fill-opacity="0.25" stroke="#3EE8B0"/>
      <circle cx="-6" cy="8" r="3.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="8" cy="4" r="3" fill="#3EE8B0" stroke="none"/>
      <path d="M34 -14 L38 -24 L42 -14 L38 -4 Z" fill="#3EE8B0" stroke="none"/>
      <circle cx="46" cy="-2" r="3" fill="#35D0FF" stroke="none"/></g>`,
  // 上架守门员：手机 + 盾牌带勾（app-store-compliance 提交前拦截）
  appguard: `<g id="ic-appguard" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-56" y="-30" width="40" height="66" rx="9" fill="#12294D"/>
      <line x1="-46" y1="26" x2="-26" y2="26"/>
      <circle cx="-36" cy="-12" r="4.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="-36" cy="4" r="4.5" fill="#35D0FF" stroke="none"/>
      <path d="M16 -44 H54 V-8 Q54 18 35 30 Q16 18 16 -8 Z" fill="#12294D"/>
      <path d="M26 -18 L34 -9 L46 -26" stroke="#3EE8B0" stroke-width="4"/></g>`,
  // 编辑级图表：画布 + 两节点一带箭头连线（diagram-design 自成一体的图）
  diagram: `<g id="ic-diagram" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-54" y="-42" width="108" height="84" rx="10" fill="#12294D"/>
      <rect x="-40" y="-30" width="34" height="22" rx="5" stroke="#5B8CFF"/>
      <rect x="8" y="8" width="34" height="22" rx="5" fill="#3EE8B0" fill-opacity="0.25" stroke="#3EE8B0"/>
      <path d="M-23 -8 V-1 H25 V8"/>
      <path d="M20 3 L25 8 L30 3" stroke="#3EE8B0"/>
      <line x1="-34" y1="16" x2="-8" y2="16" stroke="#5B8CFF" opacity="0.7"/>
      <line x1="-34" y1="27" x2="-18" y2="27" stroke="#5B8CFF" opacity="0.45"/></g>`,
  // 少写代码：代码窗里被划掉的行只留一行（ponytail 的懒人老哥）
  mincode: `<g id="ic-mincode" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-54" y="-38" width="108" height="76" rx="9" fill="#12294D"/>
      <line x1="-54" y1="-20" x2="54" y2="-20"/>
      <circle cx="-44" cy="-29" r="2.5" fill="#35D0FF" stroke="none"/>
      <circle cx="-35" cy="-29" r="2.5" fill="#3EE8B0" stroke="none"/>
      <line x1="-38" y1="-6" x2="16" y2="-6" stroke="#5B8CFF" opacity="0.55"/>
      <line x1="-46" y1="-13" x2="24" y2="1" stroke="#5B8CFF" opacity="0.35" stroke-width="2.5"/>
      <line x1="-38" y1="12" x2="6" y2="12" stroke="#5B8CFF" opacity="0.55"/>
      <line x1="-46" y1="5" x2="14" y2="19" stroke="#5B8CFF" opacity="0.35" stroke-width="2.5"/>
      <line x1="-38" y1="29" x2="22" y2="29" stroke="#3EE8B0" stroke-width="4.5"/></g>`,
  // Agent 作业系统：中心芯片 + 四向卫星节点（ECC 的 harness 中枢）
  ecchub: `<g id="ic-ecchub" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-22" y="-22" width="44" height="44" rx="10" fill="#12294D"/>
      <circle cx="0" cy="0" r="6.5" fill="#3EE8B0" stroke="none"/>
      <line x1="0" y1="-22" x2="0" y2="-36"/>
      <line x1="22" y1="0" x2="36" y2="0"/>
      <line x1="0" y1="22" x2="0" y2="36"/>
      <line x1="-22" y1="0" x2="-36" y2="0"/>
      <circle cx="0" cy="-43" r="7" fill="#12294D"/>
      <circle cx="43" cy="0" r="7" fill="#12294D"/>
      <circle cx="0" cy="43" r="7" fill="#12294D"/>
      <circle cx="-43" cy="0" r="7" fill="#12294D"/>
      <circle cx="0" cy="-43" r="2.5" fill="#35D0FF" stroke="none"/>
      <circle cx="43" cy="0" r="2.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="0" cy="43" r="2.5" fill="#35D0FF" stroke="none"/>
      <circle cx="-43" cy="0" r="2.5" fill="#35D0FF" stroke="none"/></g>`,
  // Orca：机器人浮在 IDE 面板上方 + 双工作区（Agent 进驻开发环境）
  orca: `<g id="ic-orca" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-54" y="-8" width="108" height="62" rx="10" fill="#12294D"/>
      <line x1="-54" y1="8" x2="54" y2="8" stroke="#5B8CFF" opacity="0.8"/>
      <rect x="-46" y="16" width="40" height="32" rx="4"/>
      <rect x="6" y="16" width="40" height="32" rx="4"/>
      <rect x="-22" y="-52" width="44" height="38" rx="9" fill="#12294D"/>
      <circle cx="-11" cy="-33" r="4.5" fill="#3EE8B0" stroke="none"/>
      <circle cx="11" cy="-33" r="4.5" fill="#3EE8B0" stroke="none"/>
      <path d="M-8 -21 H8"/>
      <line x1="0" y1="-14" x2="0" y2="-8"/></g>`,
  // Strata：分层堆栈 + 中央芯片（消费级硬件上的推理引擎）
  strata: `<g id="ic-strata" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-46" y="14" width="92" height="22" rx="5" fill="#12294D"/>
      <rect x="-38" y="-10" width="76" height="22" rx="5" fill="#12294D"/>
      <rect x="-30" y="-34" width="60" height="22" rx="5" fill="#12294D"/>
      <rect x="-16" y="-56" width="32" height="20" rx="5" stroke="#3EE8B0"/>
      <line x1="-8" y1="-56" x2="-8" y2="-34" stroke="#5B8CFF" opacity="0.7"/>
      <line x1="8" y1="-56" x2="8" y2="-34" stroke="#5B8CFF" opacity="0.7"/>
      <line x1="0" y1="36" x2="0" y2="46"/>
      <circle cx="0" cy="-12" r="8" fill="#12294D" stroke="#3EE8B0"/>
      <circle cx="0" cy="-12" r="2.5" fill="#3EE8B0" stroke="none"/></g>`,
  // VoiceStudio：麦克风 + 环绕声波（本机语音棚）
  voicestudio: `<g id="ic-voicestudio" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-14" y="-46" width="28" height="44" rx="14" fill="#12294D"/>
      <path d="M-28 4 Q-28 26 0 26 Q28 26 28 4"/>
      <line x1="0" y1="26" x2="0" y2="40"/>
      <line x1="-14" y1="40" x2="14" y2="40"/>
      <path d="M-44 -24 Q-52 0 -44 24" stroke="#3EE8B0"/>
      <path d="M44 -24 Q52 0 44 24" stroke="#3EE8B0"/>
      <circle cx="0" cy="-24" r="3.5" fill="#3EE8B0" stroke="none"/></g>`,
  // ICM Architect：文件夹 + 树形层级（文件夹结构即 Agent 架构）
  foldertree: `<g id="ic-foldertree" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-52 -38 H-20 L-10 -28 H52 V38 H-52 Z" fill="#12294D"/>
      <line x1="-38" y1="-12" x2="-38" y2="24"/>
      <line x1="-38" y1="0" x2="-14" y2="0"/>
      <line x1="-38" y1="14" x2="-14" y2="14"/>
      <circle cx="-14" cy="0" r="3" fill="#3EE8B0" stroke="none"/>
      <circle cx="-14" cy="14" r="3" fill="#3EE8B0" stroke="none"/>
      <circle cx="-38" cy="-12" r="3" fill="#35D0FF" stroke="none"/></g>`,
  // TradingAgents：K 线 + 决策节点（多 Agent 金融研究框架）
  trading: `<g id="ic-trading" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <line x1="-52" y1="24" x2="52" y2="24" stroke="#5B8CFF" opacity="0.7"/>
      <line x1="-34" y1="-14" x2="-34" y2="16" stroke="#3EE8B0"/>
      <rect x="-41" y="-6" width="14" height="18" fill="#12294D" stroke="#3EE8B0"/>
      <line x1="-6" y1="-26" x2="-6" y2="8" stroke="#3EE8B0"/>
      <rect x="-13" y="-18" width="14" height="20" fill="#12294D" stroke="#3EE8B0"/>
      <line x1="22" y1="2" x2="22" y2="30" stroke="#3EE8B0"/>
      <rect x="15" y="10" width="14" height="16" fill="#12294D" stroke="#3EE8B0"/>
      <circle cx="38" cy="-30" r="4" fill="#3EE8B0" stroke="none"/>
      <line x1="22" y1="-26" x2="34" y2="-29" stroke-dasharray="3 5" stroke="#5B8CFF"/></g>`,
  // fframes：帧序列 + 播放三角（编程式视频渲染）
  videoframe: `<g id="ic-videoframe" fill="none" stroke="#35D0FF" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-54" y="-30" width="32" height="52" rx="5" stroke="#5B8CFF" opacity="0.55"/>
      <rect x="-38" y="-38" width="32" height="52" rx="5" stroke="#5B8CFF" opacity="0.75"/>
      <rect x="-22" y="-46" width="32" height="52" rx="5" fill="#12294D"/>
      <path d="M-13 -32 L2 -20 L-13 -8 Z" fill="#3EE8B0" stroke="none"/>
      <line x1="14" y1="-6" x2="30" y2="-6"/>
      <line x1="14" y1="4" x2="24" y2="4"/></g>`,
};

module.exports = { ICONS };
