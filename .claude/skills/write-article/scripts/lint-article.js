#!/usr/bin/env node
/**
 * 出稿前自动质检脚本（零依赖，Node >= 18，兼容 Windows / macOS）
 *
 * 用法：
 *   node .claude/skills/write-article/scripts/lint-article.js <文章文件夹 或 article.md>
 *
 * 检查项（对照 references/writing-rules.md 与 references/voice-and-titles.md）：
 *   1. frontmatter 必填字段、标题长度/红线、digest 字数与论文腔、collection 与 links.json 一致性
 *   2. 正文结构：无 H1、小标题不以句号结尾、文末分割线存在
 *   3. unslop 红线：感叹号、炫词、问候式开头、emoji
 *   4. 平台中立：正文无公众号/微信专属引流话术
 *   5. 配图校验：cover.jpg 及正文引用的所有相对路径图片均存在
 *   6. 基础脱敏扫描：内网 IP 与疑似密钥/Token 模式
 */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const VAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');

const targetArg = process.argv[2];
if (!targetArg) {
  console.error('用法: node lint-article.js <文章文件夹 或 article.md>');
  process.exit(1);
}

const resolvedTarget = resolve(process.cwd(), targetArg);
const articlePath = existsSync(resolvedTarget) && statSync(resolvedTarget).isDirectory()
  ? resolve(resolvedTarget, 'article.md')
  : resolvedTarget;

if (!existsSync(articlePath)) {
  console.error(`✗ 找不到文章文件: ${articlePath}`);
  process.exit(1);
}

const articleDir = dirname(articlePath);
const raw = readFileSync(articlePath, 'utf8').replace(/\r\n/g, '\n');

const errors = [];
const warns = [];
const passes = [];

const err = (msg) => errors.push(msg);
const warn = (msg) => warns.push(msg);
const pass = (msg) => passes.push(msg);

// 按视觉宽度折算中文字数（ASCII 字符按 0.5 字计，汉字/全角标点按 1 字计）
const visualLen = (str) => {
  let n = 0;
  for (const ch of str) n += ch.codePointAt(0) <= 0x7f ? 0.5 : 1;
  return Math.ceil(n);
};

// ---------- 1. 解析 frontmatter ----------
const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?/);
if (!fmMatch) {
  err('缺少 YAML frontmatter（必须以 --- 包裹）');
} else {
  const fmText = fmMatch[1];
  const fm = {};
  for (const line of fmText.split('\n')) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) fm[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }

  for (const key of ['title', 'date', 'status', 'tags']) {
    if (!fm[key]) err(`frontmatter 缺少必填字段: ${key}`);
  }

  if (fm.title) {
    const titleLen = visualLen(fm.title);
    if (titleLen > 32) warn(`标题偏长（折合 ${titleLen} 字，建议 18~28 字，防手机端折叠）`);
    else pass(`标题长度合适（折合 ${titleLen} 字）`);

    if (/[!！]/.test(fm.title)) err('标题包含感叹号（违反 unslop 红线）');
    const titleHype = fm.title.match(/赋能|无缝|颠覆|保姆级|王炸|一键三连|超燃|yyds|震撼/i);
    if (titleHype) err(`标题包含禁用炫词: "${titleHype[0]}"`);
  }

  if (!fm.digest) {
    warn('frontmatter 未填写 digest（建议补 100~150 字三平台共用摘要）');
  } else {
    const dLen = visualLen(fm.digest);
    if (dLen < 90 || dLen > 155) {
      warn(`digest 字数折合 ${dLen} 字（建议 100~150 字）`);
    } else {
      pass(`digest 字数达标（折合 ${dLen} 字）`);
    }
    const paperSpeak = fm.digest.match(/本文介绍|本文梳理|本文阐述|本文主要|本文将/);
    if (paperSpeak) warn(`digest 含论文腔 "${paperSpeak[0]}"，建议改为场景/痛点直入`);
  }

  // 检查 collection 与 published/<专题>/links.json 匹配
  const parts = articleDir.split(sep);
  const idx = parts.findIndex((p) => p === 'drafts' || p === 'published');
  const topic = idx >= 0 ? parts[idx + 1] : null;
  if (topic) {
    const linksPath = resolve(VAULT_ROOT, 'published', topic, 'links.json');
    if (existsSync(linksPath)) {
      try {
        const links = JSON.parse(readFileSync(linksPath, 'utf8'));
        const needsCollection = fm.platform && /CSDN|知乎/i.test(fm.platform);
        if (!fm.collection) {
          (needsCollection ? err : warn)(`frontmatter 缺少 collection（published/${topic}/links.json 中为 "${links.collection}"）`);
        } else if (links.collection && fm.collection !== links.collection) {
          err(`frontmatter collection="${fm.collection}" 与 published/${topic}/links.json ("${links.collection}") 不一致`);
        } else {
          pass(`collection 与 published/${topic}/links.json 一致（${fm.collection}）`);
        }
      } catch (e) {
        warn(`无法解析 published/${topic}/links.json: ${e.message}`);
      }
    }
  }
}

// ---------- 2. 正文解析（跳过围栏代码块） ----------
const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;
const fmLineCount = fmMatch ? fmMatch[0].split('\n').length - 1 : 0;
const lines = body.split('\n');

let inFence = false;
const proseLines = []; // { lineNo, text }

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNo = fmLineCount + i + 1;
  if (/^\s*```/.test(line)) {
    inFence = !inFence;
    continue;
  }
  if (!inFence) {
    proseLines.push({ lineNo, text: line });
  }
}

// 2.1 无 H1
const h1Lines = proseLines.filter((l) => /^#\s+/.test(l.text));
if (h1Lines.length > 0) {
  err(`正文出现一级标题 H1（行 ${h1Lines.map((l) => l.lineNo).join(', ')}），请改用 ## 起步`);
} else {
  pass('正文无 H1 一级标题');
}

// 2.2 小标题不以句号结尾
const badHeadings = proseLines.filter((l) => /^#{2,6}\s+.*[。\.]$/.test(l.text.trim()));
if (badHeadings.length > 0) {
  warn(`小标题以句号结尾（行 ${badHeadings.map((l) => l.lineNo).join(', ')}）`);
}

// 2.3 文末分割线三段式
const hasEndDivider = proseLines.slice(-15).some((l) => /^---\s*$/.test(l.text.trim()));
if (!hasEndDivider) {
  warn('文末附近未检测到 --- 分割线（确认是否保留「收束句 + --- + 互动一问 + 下篇预告」三段式）');
} else {
  pass('文末三段式分割线存在');
}

// ---------- 3. unslop 红线 ----------
const hypeRegex = /赋能|无缝|颠覆|保姆级|王炸|一键三连|超燃|yyds|震撼/gi;
const greetingRegex = /^(大家好|欢迎回来|哈喽|各位好|小伙伴们)/;
const emojiRegex = /\p{Extended_Pictographic}/u;
const platformPromoRegex = /微信扫码|长按识别二维码|点击下方公众号|关注公众号|点击关注公众号/;

const bangLines = [];
const hypeHits = [];
const emojiLines = [];
const promoLines = [];

const nonEmptyProse = proseLines.filter((l) => l.text.trim().length > 0);
for (const l of nonEmptyProse.slice(0, 3)) {
  if (greetingRegex.test(l.text.trim())) {
    err(`开头含问候语（行 ${l.lineNo}）: "${l.text.trim().slice(0, 20)}"`);
  }
}

for (const { lineNo, text } of proseLines) {
  // 去掉行内代码与图片语法 ![alt](url) 后再查感叹号和炫词
  const stripped = text
    .replace(/`[^`]*`/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '');

  if (/[!！]/.test(stripped)) bangLines.push(lineNo);

  const mHype = stripped.match(hypeRegex);
  if (mHype) hypeHits.push(`行 ${lineNo}(${mHype.join('/')})`);

  if (emojiRegex.test(stripped)) emojiLines.push(lineNo);
  if (platformPromoRegex.test(stripped)) promoLines.push(lineNo);
}

if (bangLines.length > 0) {
  err(`正文含感叹号（行 ${bangLines.slice(0, 8).join(', ')}${bangLines.length > 8 ? ' 等' : ''}）`);
} else {
  pass('正文零感叹号');
}

if (hypeHits.length > 0) {
  err(`正文含禁用炫词: ${hypeHits.slice(0, 8).join(', ')}`);
} else {
  pass('正文零禁用炫词');
}

if (emojiLines.length > 0) {
  warn(`正文含 emoji（行 ${emojiLines.slice(0, 8).join(', ')}），请确认是否必要`);
}

if (promoLines.length > 0) {
  warn(`正文疑含平台专属引流话术（行 ${promoLines.join(', ')}），站外分发建议统一走 footer.md`);
}

// ---------- 4. 配图存在性 ----------
const coverCandidates = ['img/cover.jpg', 'img/cover.png', 'img/cover.webp'];
const hasCover = coverCandidates.some((p) => existsSync(resolve(articleDir, p)));
if (!hasCover) {
  err('缺少封面图 img/cover.jpg');
} else {
  pass('封面图存在');
}

const imgRefs = [];
const imgRegex = /!\[[^\]]*\]\(([^)]+)\)/g;
for (const { lineNo, text } of proseLines) {
  let m;
  while ((m = imgRegex.exec(text)) !== null) {
    const ref = m[1].trim();
    if (!/^https?:\/\//i.test(ref)) {
      imgRefs.push({ lineNo, ref });
    }
  }
}

const missingImgs = imgRefs.filter(({ ref }) => !existsSync(resolve(articleDir, ref)));
if (missingImgs.length > 0) {
  for (const { lineNo, ref } of missingImgs) {
    err(`插图文件不存在（行 ${lineNo}）: ${ref}`);
  }
} else if (imgRefs.length > 0) {
  pass(`正文引用的 ${imgRefs.length} 张本地插图全部存在`);
} else {
  warn('正文尚未引用任何本地插图');
}

// ---------- 5. 基础脱敏扫描 ----------
const secretRegex = /(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|GZH_SECRET\s*=\s*\S+)/;
const privateIpRegex = /\b(192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/;

const allLines = raw.split('\n');
const secretHits = [];
const ipHits = [];
allLines.forEach((line, idx) => {
  if (secretRegex.test(line)) secretHits.push(idx + 1);
  if (privateIpRegex.test(line)) ipHits.push(idx + 1);
});

if (secretHits.length > 0) {
  err(`疑似包含真实密钥/Token（行 ${secretHits.join(', ')}），请立即核查脱敏`);
}
if (ipHits.length > 0) {
  warn(`检测到私网 IP 格式（行 ${ipHits.slice(0, 6).join(', ')}），请确认已脱敏为示例地址`);
}
if (secretHits.length === 0 && ipHits.length === 0) {
  pass('基础脱敏扫描无异常');
}

// ---------- 6. 输出报告 ----------
console.log(`\n[lint-article] ${basename(articleDir)}/article.md`);
for (const p of passes) console.log(`  ✓ ${p}`);
for (const w of warns) console.log(`  ! WARN: ${w}`);
for (const e of errors) console.log(`  ✗ ERROR: ${e}`);

console.log(`\n结果: ${errors.length} 错误, ${warns.length} 警告\n`);
process.exit(errors.length > 0 ? 1 : 0);
