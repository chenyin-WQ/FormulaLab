// 【补丁独立隔离区】本地 PDF 关联校验、Markdown 一键复制、文件导出兜底
const localBook = '';
let book = localBook;

function bindLocalPdfInput() {
  const input = document.getElementById('pdfFile');
  if (!input) return;
  input.onchange = async e => {
    const file = e.target.files[0];
    const p = e.target.dataset.page;
    e.target.value = '';
    if (!file) return;
    if (!(await file.slice(0, 5).text()).startsWith('%PDF-')) {
      return toast('请选择有效的 PDF 文件');
    }
    if (book && book.startsWith('blob:')) URL.revokeObjectURL(book);
    book = URL.createObjectURL(file);
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    toast('本次已关联 ' + file.name);
    if (p) window.open(book + '#page=' + p, '_blank', 'noopener');
  };
}

function pdfLink(p) {
  const label = 'PDF 第 ' + p + ' 页';
  return book
    ? `<a target="_blank" rel="noopener noreferrer" href="${book}#page=${p}">${label} ${icon('arrow-up-right', 14)}</a>`
    : `<button data-act="bind" data-page="${p}">${label} · 关联原书 ${icon('folder-open', 14)}</button>`;
}

function articleToMarkdown(art) {
  const lines = [
    `# ${art.title}`,
    ``,
    `> ${art.subtitle}`,
    ``,
    `- 适用对象：${art.audience}`,
    `- 门槛：${art.level} · 预计阅读 ${art.readMin} 分钟`,
    `- 核验日期：${art.verifiedDate}`,
    `- 原文出处：[${art.sourceTitle}](${art.sourceUrl})（${art.sourceAuthor}）`,
    ``,
    `## 01 一句话先说结论`,
    art.summary,
    ``,
    `> **大白话类比**：${art.analogy}`,
    ``,
    `## 02 原文核心干货拆解`,
    ...art.takeaways.flatMap((t, idx) => [`### ${idx + 1}. ${t.heading}`, t.body, ``]),
    `## 03 ⚠️ 新手高频踩坑与红线`,
    ...art.warnings.map(w => `- ${w}`),
    ``,
    `## 04 配套原书章节`,
    ...art.linkedPages.map(([id, name, p]) => `- ${id} ${name}（PDF 第 ${p} 页）`),
    ``
  ];
  return lines.join('\n');
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch {}
  ta.remove();
  return ok;
}
