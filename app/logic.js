/**
 * 业务逻辑 - 测试/浏览/复习
 */

import { getAllGua, getGua } from '../data/gua.js';
import { getAllBagongGuas, bagongGuaXu } from '../data/bagong.js';
import { getYaoci, hasYaoci } from '../data/yaoci.js';
import { shuffle } from '../utils/shuffle.js';
import { getState, setState } from './state.js';
import { renderExplorer, renderRecognizer, renderTester, renderFeedback, renderResult, renderBagongExplorer, renderGuaciExplorer, renderYaociExplorer } from './render.js';
// ========== 八宫记忆 - 两级导航 ==========

// 第一级：显示8个基本卦列表
export function startBagongList() {
  setState({ 
    mode: 'bagong-list'
  });
  import('./render.js').then(m => m.renderBagongList());
}

// 第二级：显示某宫的详细卦象（8卦）
export function startBagongDetail(gongName) {
  const gongData = bagongGuaXu.find(g => g.gong === gongName);
  
  if (!gongData) {
    alert('未找到该宫数据');
    return;
  }
  
  // 获取该宫的8卦，并从gua.js中获取完整的meaning和explanation
  const gongGuas = gongData.guas.map(gua => {
    const fullGua = getGua('liushisi', gua.id);
    return {
      ...gua,
      meaning: fullGua?.meaning || '',
      explanation: fullGua?.explanation || ''
    };
  });
  
  setState({ 
    mode: 'bagong-detail',
    currentGong: gongName,
    gongGuas: gongGuas,
    guaIndex: 0
  });
  
  import('./render.js').then(m => m.renderBagongDetail());
}

export function nextBagongDetail() {
  const { gongGuas, guaIndex } = getState();
  const next = (guaIndex + 1) % gongGuas.length;
  setState({ guaIndex: next });
  import('./render.js').then(m => m.renderBagongDetail());
}

export function prevBagongDetail() {
  const { gongGuas, guaIndex } = getState();
  const prev = (guaIndex - 1 + gongGuas.length) % gongGuas.length;
  setState({ guaIndex: prev });
  import('./render.js').then(m => m.renderBagongDetail());
}
// ========== 八宫卦序浏览 ==========
export function startBagongExplorer() {
  setState({ 
    mode: 'bagong-explorer',
    gongIndex: 0,
    guaIndex: 0,
    currentGong: bagongGuaXu[0],
    current: bagongGuaXu[0].guas[0]
  });
  renderBagongExplorer();
}

export function nextBagongGua() {
  const { gongIndex, guaIndex } = getState();
  let newGongIndex = gongIndex;
  let newGuaIndex = guaIndex + 1;
  
  if (newGuaIndex >= bagongGuaXu[gongIndex].guas.length) {
    newGuaIndex = 0;
    newGongIndex = (gongIndex + 1) % bagongGuaXu.length;
  }
  
  setState({
    gongIndex: newGongIndex,
    guaIndex: newGuaIndex,
    currentGong: bagongGuaXu[newGongIndex],
    current: bagongGuaXu[newGongIndex].guas[newGuaIndex]
  });
  renderBagongExplorer();
}

export function prevBagongGua() {
  const { gongIndex, guaIndex } = getState();
  let newGongIndex = gongIndex;
  let newGuaIndex = guaIndex - 1;
  
  if (newGuaIndex < 0) {
    newGongIndex = (gongIndex - 1 + bagongGuaXu.length) % bagongGuaXu.length;
    newGuaIndex = bagongGuaXu[newGongIndex].guas.length - 1;
  }
  
  setState({
    gongIndex: newGongIndex,
    guaIndex: newGuaIndex,
    currentGong: bagongGuaXu[newGongIndex],
    current: bagongGuaXu[newGongIndex].guas[newGuaIndex]
  });
  renderBagongExplorer();
}

// ========== 卦辞记忆浏览 ==========
export function startGuaciExplorer() {
  const guas = getAllGua('liushisi');
  setState({ 
    mode: 'guaci-explorer', 
    current: guas[0], 
    index: 0, 
    pool: guas 
  });
  renderGuaciExplorer();
}

export function nextGuaci() {
  const { pool, index } = getState();
  const next = (index + 1) % pool.length;
  setState({ index: next, current: pool[next] });
  renderGuaciExplorer();
}

export function prevGuaci() {
  const { pool, index } = getState();
  const prev = (index - 1 + pool.length) % pool.length;
  setState({ index: prev, current: pool[prev] });
  renderGuaciExplorer();
}

// ========== 爻辞记忆 - 两级导航 ==========

// 第一级：显示8个基本卦列表
export function startYaociList() {
  setState({ 
    mode: 'yaoci-list'
  });
  import('./render.js').then(m => m.renderYaociList());
}

// 第二级：显示某宫的爻辞（8卦）
export function startYaociDetail(gongName) {
  const gongData = bagongGuaXu.find(g => g.gong === gongName);
  
  if (!gongData) {
    alert('未找到该宫数据');
    return;
  }
  
  // 获取该宫有爻辞数据的卦
  const gongYaocis = gongData.guas
    .filter(gua => hasYaoci(gua.id))
    .map(gua => ({
      ...gua,
      yaoci: getYaoci(gua.id)
    }));
  
  if (gongYaocis.length === 0) {
    alert(`${gongName}的爻辞数据正在完善中...`);
    return;
  }
  
  setState({ 
    mode: 'yaoci-detail',
    currentGong: gongName,
    gongYaocis: gongYaocis,
    yaociIndex: 0
  });
  
  import('./render.js').then(m => m.renderYaociDetail());
}

export function nextYaociDetail() {
  const { gongYaocis, yaociIndex } = getState();
  const next = (yaociIndex + 1) % gongYaocis.length;
  setState({ yaociIndex: next });
  import('./render.js').then(m => m.renderYaociDetail());
}

export function prevYaociDetail() {
  const { gongYaocis, yaociIndex } = getState();
  const prev = (yaociIndex - 1 + gongYaocis.length) % gongYaocis.length;
  setState({ yaociIndex: prev });
  import('./render.js').then(m => m.renderYaociDetail());
}

// ========== 爻辞记忆浏览（保留旧功能）==========
export function startYaociExplorer() {
  const guas = getAllGua('liushisi');
  const guasWithYaoci = guas.filter(g => hasYaoci(g.id));
  
  if (guasWithYaoci.length === 0) {
    alert('爻辞数据正在完善中...');
    return;
  }
  
  setState({ 
    mode: 'yaoci-explorer', 
    current: guasWithYaoci[0],
    yaoci: getYaoci(guasWithYaoci[0].id),
    index: 0, 
    pool: guasWithYaoci 
  });
  renderYaociExplorer();
}

export function nextYaoci() {
  const { pool, index } = getState();
  const next = (index + 1) % pool.length;
  const nextGua = pool[next];
  setState({ 
    index: next, 
    current: nextGua,
    yaoci: getYaoci(nextGua.id)
  });
  renderYaociExplorer();
}

export function prevYaoci() {
  const { pool, index } = getState();
  const prev = (index - 1 + pool.length) % pool.length;
  const prevGua = pool[prev];
  setState({ 
    index: prev, 
    current: prevGua,
    yaoci: getYaoci(prevGua.id)
  });
  renderYaociExplorer();
}

// ========== 旧的浏览模式（保留兼容）lorer, renderRecognizer, renderTester, renderFeedback, renderResult, renderBagongExplorer, renderGuaciExplorer, renderYaociExplorer } from './render.js';

// ========== 浏览模式 ==========
export function startExplorer(type) {
  const guas = getAllGua(type);
  setState({ mode: 'explorer', type, current: guas[0], index: 0, pool: guas });
  renderExplorer();
}

export function nextGua() {
  const { pool, index } = getState();
  const next = (index + 1) % pool.length;
  setState({ index: next, current: pool[next] });
  renderExplorer();
}

export function prevGua() {
  const { pool, index } = getState();
  const prev = (index - 1 + pool.length) % pool.length;
  setState({ index: prev, current: pool[prev] });
  renderExplorer();
}

// ========== 识别模式 ==========
export function startRecognizer(type) {
  const guas = shuffle(getAllGua(type));
  setState({ 
    mode: 'recognizer', 
    type, 
    current: guas[0], 
    pool: guas,
    index: 0,
    options: generateOptions(guas[0], guas)
  });
  renderRecognizer();
}

function generateOptions(correct, pool) {
  const others = pool.filter(g => g.id !== correct.id);
  const shuffled = shuffle(others).slice(0, 3);
  return shuffle([correct, ...shuffled]);
}

export function submitAnswer(answerId) {
  const { current, pool, index } = getState();
  const correct = answerId == current.id;
  
  // 记录历史
  const state = getState();
  state.history.push({
    time: Date.now(),
    guaId: current.id,
    correct
  });
  
  renderFeedback(correct, current);
  
  // 2秒后下一题
  setTimeout(() => {
    const next = (index + 1) % pool.length;
    const nextGua = pool[next];
    setState({ 
      index: next, 
      current: nextGua,
      options: generateOptions(nextGua, pool)
    });
    renderRecognizer();
  }, 2000);
}

// ========== 测试模式 ==========
export function startTester(type, count = 8) {
  const guas = shuffle(getAllGua(type)).slice(0, count);
  setState({ 
    mode: 'tester', 
    type,
    pool: guas,
    index: 0,
    current: guas[0],
    options: generateOptions(guas[0], getAllGua(type)),
    score: 0,
    answers: [],
    attemptCount: 0,      // 当前题目的尝试次数 (0=未答, 1=答过一次)
    firstAttempt: null    // 第一次答题结果 { answerId, correct }
  });
  renderTester();
}

export function submitTestAnswer(answerId) {
  const state = getState();
  const { current, pool, index, answers, attemptCount, firstAttempt } = state;
  const answerIdNum = parseInt(answerId);
  const correct = answerIdNum === current.id;
  
  if (attemptCount === 0) {
    // ===== 第一次答题 =====
    const newScore = correct ? state.score + 1 : state.score;
    setState({ 
      attemptCount: 1, 
      firstAttempt: { answerId: answerIdNum, correct },
      score: newScore
    });
    
    // 显示第一次答题结果（绿色✓或红色✗），但不跳转
    import('./render.js').then(m => {
      m.renderTesterWithFeedback(answerIdNum, correct, false);
    });
    
  } else {
    // ===== 第二次答题 =====
    const secondCorrect = answerIdNum === current.id;
    
    // 计算得分
    let newScore = state.score;
    if (!firstAttempt.correct && secondCorrect) {
      newScore = state.score + 0.5;
    }
    
    // 记录最终答题结果
    answers.push({ 
      guaId: current.id, 
      correct: firstAttempt.correct || secondCorrect,
      firstCorrect: firstAttempt.correct,
      secondCorrect
    });
    
    setState({ score: newScore });
    
    // 显示第二次答题结果，带解释
    import('./render.js').then(m => {
      m.renderTesterWithFeedback(answerIdNum, secondCorrect, true);
      
      // 1秒后跳转到详情页
      setTimeout(() => {
        m.renderGuaDetailPage(current, () => {
          // 详情页的"继续"按钮回调
          const currentState = getState();
          if (currentState.index + 1 >= currentState.pool.length) {
            // 测试完成，显示结果
            renderResult();
          } else {
            // 进入下一题
            const next = currentState.index + 1;
            const nextGua = currentState.pool[next];
            setState({ 
              index: next, 
              current: nextGua,
              options: generateOptions(nextGua, getAllGua(currentState.type)),
              attemptCount: 0,
              firstAttempt: null
            });
            renderTester();
          }
        });
      }, 1000);
    });
  }
}

// ========== 复习模式 ==========
export function startReviewer(type) {
  const { history } = getState();
  const wrongIds = history
    .filter(h => !h.correct)
    .map(h => h.guaId);
  
  const uniqueWrong = [...new Set(wrongIds)];
  const guas = uniqueWrong.map(id => getGua(type, id)).filter(Boolean);
  
  if (guas.length === 0) {
    alert('还没有错题记录！');
    return;
  }
  
  const shuffled = shuffle(guas);
  setState({ 
    mode: 'reviewer', 
    type,
    pool: shuffled,
    index: 0,
    current: shuffled[0],
    options: generateOptions(shuffled[0], getAllGua(type))
  });
  renderRecognizer();
}