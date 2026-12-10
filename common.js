/**
 * PharmaDesk 公共外壳脚本
 * 自动注入：顶部导航栏、深浅主题切换、Cmd/Ctrl+K 快捷搜索面板、最近使用记录、Toast、复制工具函数
 */
(function () {
  const ROOT = document.documentElement.dataset.root || '.';
  const TOOL_ID = document.documentElement.dataset.tool || '';
  const THEME_KEY = 'pharmadesk_theme';
  const RECENT_KEY = 'pharmadesk_recent';

  function resolvePath(rel) {
    return ROOT.replace(/\/$/, '') + '/' + rel.replace(/^\//, '');
  }

  // ---- 1. 主题管理 ----
  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById('pd-theme-btn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  applyTheme(getPreferredTheme());

  // ---- 2. 记录最近使用 ----
  function recordRecent(toolId) {
    if (!toolId) return;
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').filter(id => id !== toolId);
      list.unshift(toolId);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)));
    } catch (_) {}
  }

  function getRecentIds() {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }

  if (TOOL_ID) recordRecent(TOOL_ID);

  // ---- 3. Toast & 剪贴板工具 ----
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('pd-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pd-toast';
      el.className = 'toast-box';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  }

  async function copyText(text, successMsg) {
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg || '已复制到剪贴板 ✓');
    } catch (e) {
      showToast('复制失败，请手动选中复制');
    }
  }

  // ---- 4. 挂载顶部导航栏 & Cmd+K 弹窗 ----
  function mountShell() {
    const tools = window.PHARMA_TOOLS || [];
    const currentTool = tools.find(t => t.id === TOOL_ID);

    // 顶部栏
    const header = document.createElement('header');
    header.className = 'site-header';
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    const shortcutLabel = isMac ? '⌘K' : 'Ctrl K';

    header.innerHTML = `
      <div class="site-header-inner">
        <div class="brand-wrap">
          <a class="brand-link" href="${resolvePath('index.html')}" title="返回工具箱主页">
            <span class="brand-logo">Rx</span>
            <span>PharmaDesk</span>
          </a>
          ${currentTool ? `<span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">${currentTool.name}</span>` : ''}
        </div>
        <div class="header-actions">
          <button type="button" class="cmd-trigger" id="pd-cmd-btn" title="快速切换工具 (${shortcutLabel})">
            <span>🔍 快速跳转</span>
            <span class="kbd">${shortcutLabel}</span>
          </button>
          <button type="button" class="icon-btn" id="pd-theme-btn" title="切换浅色 / 深色主题">${getPreferredTheme() === 'dark' ? '☀️' : '🌙'}</button>
        </div>
      </div>
    `;
    document.body.insertBefore(header, document.body.firstChild);

    // 页脚
    if (!document.querySelector('.site-footer')) {
      const footer = document.createElement('footer');
      footer.className = 'site-footer';
      footer.innerHTML = `
        <span>PharmaDesk · 药学与写作轻量工具站（纯前端独立运行）</span>
        <span>快捷键 <span class="kbd">${shortcutLabel}</span> 随时切换工具</span>
      `;
      document.body.appendChild(footer);
    }

    // Cmd+K 弹窗
    const backdrop = document.createElement('div');
    backdrop.className = 'cmd-backdrop';
    backdrop.id = 'pd-cmd-backdrop';
    backdrop.innerHTML = `
      <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="工具快速搜索">
        <div class="cmd-input-row">
          <span>🔍</span>
          <input type="text" id="pd-cmd-input" placeholder="输入工具名称或缩写（如 cagr、mw、肽、hed、24）..." autocomplete="off">
          <span class="kbd">ESC</span>
        </div>
        <div class="cmd-list" id="pd-cmd-list"></div>
        <div class="cmd-footer">
          <span>↑↓ 选择 · Enter 打开</span>
          <span>共 ${tools.length} 个工具</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const cmdInput = document.getElementById('pd-cmd-input');
    const cmdList = document.getElementById('pd-cmd-list');
    let selectedIdx = 0;
    let filtered = tools.slice();

    function renderList(q) {
      const query = (q || '').trim().toLowerCase();
      filtered = !query
        ? tools.slice()
        : tools.filter(t => {
            const hay = [t.name, t.enName, t.categoryLabel, t.desc, ...(t.keywords || [])].join(' ').toLowerCase();
            return hay.includes(query);
          });
      selectedIdx = 0;
      if (!filtered.length) {
        cmdList.innerHTML = '<div class="cmd-empty">没有找到匹配的工具</div>';
        return;
      }
      cmdList.innerHTML = filtered.map((t, idx) => `
        <div class="cmd-item ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
          <div class="cmd-item-left">
            <div class="cmd-item-icon">${t.icon}</div>
            <div style="min-width:0">
              <div class="cmd-item-title">${t.name}</div>
              <div class="cmd-item-sub">${t.desc}</div>
            </div>
          </div>
          <span class="badge badge-accent">${t.categoryLabel}</span>
        </div>
      `).join('');

      cmdList.querySelectorAll('.cmd-item').forEach(el => {
        el.addEventListener('click', () => {
          const item = filtered[Number(el.dataset.idx)];
          if (item) window.location.href = resolvePath(item.path);
        });
      });
    }

    function openCmd() {
      backdrop.classList.add('open');
      cmdInput.value = '';
      renderList('');
      setTimeout(() => cmdInput.focus(), 10);
    }

    function closeCmd() {
      backdrop.classList.remove('open');
    }

    document.getElementById('pd-cmd-btn').addEventListener('click', openCmd);
    document.getElementById('pd-theme-btn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCmd();
    });

    cmdInput.addEventListener('input', () => renderList(cmdInput.value));
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCmd();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!filtered.length) return;
        selectedIdx = (selectedIdx + 1) % filtered.length;
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!filtered.length) return;
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        updateHighlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[selectedIdx];
        if (item) window.location.href = resolvePath(item.path);
      }
    });

    function updateHighlight() {
      cmdList.querySelectorAll('.cmd-item').forEach((el, idx) => {
        el.classList.toggle('selected', idx === selectedIdx);
        if (idx === selectedIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) closeCmd();
        else openCmd();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeCmd();
      }
    });
  }

  // 暴露全局辅助方法给各工具页使用
  window.PharmaDesk = {
    resolvePath,
    showToast,
    copyText,
    getRecentIds,
    getParam(name) {
      return new URLSearchParams(window.location.search).get(name);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountShell);
  } else {
    mountShell();
  }
})();
