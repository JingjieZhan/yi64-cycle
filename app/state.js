/**
 * 状态管理 - 单一状态树
 */

import { startExplorer } from './logic.js';
import { renderHome } from './render.js';

// 全局状态
let state = {
  mode: 'home',           // home | explorer | recognizer | tester | reviewer
  type: 'bagua',          // bagua | liushisi
  current: null,          // 当前卦象对象
  test: null,             // 测试状态
  history: [],            // 历史记录
  nightMode: false
};

// 初始化
export function init() {
  loadState();
  bindEvents();
  renderHome();
}

// 加载保存的状态
function loadState() {
  const saved = localStorage.getItem('yi64-state');
  if (saved) {
    try {
      const data = JSON.parse(saved);
      state.nightMode = data.nightMode || false;
      state.history = data.history || [];
      applyNightMode();
    } catch (e) {
      console.error('加载状态失败', e);
    }
  }
}

// 保存状态
export function saveState() {
  localStorage.setItem('yi64-state', JSON.stringify({
    nightMode: state.nightMode,
    history: state.history.slice(-100) // 只保留最近100条
  }));
}

// 获取状态
export function getState() {
  return state;
}

// 更新状态
export function setState(updates) {
  state = { ...state, ...updates };
  saveState();
}

// 绑定事件
function bindEvents() {
  // 夜间模式切换
  document.getElementById('modeToggle').addEventListener('click', () => {
    state.nightMode = !state.nightMode;
    applyNightMode();
    saveState();
  });
  
  // 全局事件委托
document.getElementById('app').addEventListener('click', (e) => {
  // 向上查找带有 data-action 的元素
  const target = e.target.closest('[data-action]');  // ✅ 向上查找父元素
  if (!target) return;
  
  const action = target.dataset.action;
  if (!action) return;
  
  handleAction(action, target.dataset);
});
}

// 应用夜间模式
function applyNightMode() {
  document.body.classList.toggle('night-mode', state.nightMode);
  document.getElementById('modeToggle').textContent = state.nightMode ? '☀️' : '🌙';
}

// 处理动作
async function handleAction(action, data) {
  const logic = await import('./logic.js');
  const render = await import('./render.js');
  
  switch (action) {
    // 八宫记忆 - 两级导航
    case 'start-bagong-list':
      logic.startBagongList();
      break;
    case 'start-bagong-detail':
      logic.startBagongDetail(data.gong);
      break;
    case 'next-bagong-detail':
      logic.nextBagongDetail();
      break;
    case 'prev-bagong-detail':
      logic.prevBagongDetail();
      break;
    
    // 旧导航模式（保留）
    case 'start-bagong-explorer':
      logic.startBagongExplorer();
      break;
    case 'start-guaci-explorer':
      logic.startGuaciExplorer();
      break;
    
    // 爻辞记忆 - 两级导航
    case 'start-yaoci-list':
      logic.startYaociList();
      break;
    case 'start-yaoci-detail':
      logic.startYaociDetail(data.gong);
      break;
    case 'next-yaoci-detail':
      logic.nextYaociDetail();
      break;
    case 'prev-yaoci-detail':
      logic.prevYaociDetail();
      break;
    
    // 旧爻辞浏览（保留）
    case 'start-yaoci-explorer':
      logic.startYaociExplorer();
      break;
    case 'next-bagong':
      logic.nextBagongGua();
      break;
    case 'prev-bagong':
      logic.prevBagongGua();
      break;
    case 'next-guaci':
      logic.nextGuaci();
      break;
    case 'prev-guaci':
      logic.prevGuaci();
      break;
    case 'next-yaoci':
      logic.nextYaoci();
      break;
    case 'prev-yaoci':
      logic.prevYaoci();
      break;
      
    // 旧导航模式（保留）
    case 'start-explorer':
      logic.startExplorer(data.type);
      break;
    case 'start-recognizer':
      logic.startRecognizer(data.type);
      break;
    case 'start-tester':
      logic.startTester(data.type);
      break;
    case 'start-reviewer':
      logic.startReviewer(data.type);
      break;
    case 'back-home':
      render.renderHome();
      break;
    case 'next':
      logic.nextGua();
      break;
    case 'prev':
      logic.prevGua();
      break;
    case 'answer':
      // 根据当前模式判断调用哪个函数
      if (state.mode === 'tester') {
        logic.submitTestAnswer(data.answerId);
      } else {
        logic.submitAnswer(data.answerId);
      }
      break;
  }
}