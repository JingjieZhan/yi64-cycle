/**
 * UI 渲染 - 所有界面
 */

import { getState } from './state.js';
import { getImagePath } from '../data/images.js';

const app = document.getElementById('app');

// 渲染首页
export function renderHome() {
  app.innerHTML = `
    <div class="page">
      <div class="home-header">
        <h1>易经64卦背诵助手</h1>
        <p>选择学习模式</p>
      </div>
      
      <div class="home-grid">
        <div class="card clickable" data-action="start-bagong-list">
          <h2 style="color: #667eea;">📚 八宫记忆</h2>
          <p>系统学习八宫卦序<br>掌握卦象演变规律</p>
        </div>
        
        <div class="card clickable" data-action="start-guaci-explorer">
          <h2 style="color: #764ba2;">📖 卦辞记忆</h2>
          <p>深入理解彖传象传<br>领悟64卦核心智慧</p>
        </div>
        
        <div class="card clickable" data-action="start-yaoci-list">
          <h2 style="color: #f093fb;">📜 爻辞记忆</h2>
          <p>逐爻研习爻辞含义<br>把握每卦细节变化</p>
        </div>
        
        <div class="card clickable" data-action="start-tester" data-type="liushisi">
          <h2 style="color: #fa709a;">📝 64卦测试</h2>
          <p>图像识别计分测试<br>检验学习成果</p>
        </div>
      </div>
    </div>
  `;
}

// 渲染浏览模式
export function renderExplorer() {
  const { current, index, pool } = getState();
  const img = getImagePath(getState().type, current.id);
  
  app.innerHTML = `
    <div class="page">
      <div class="card">
        <div style="text-align: center;">
          <div class="symbol">${current.symbol}</div>
          <h2 style="font-size: 32px; color: #333; margin: 20px 0;">${current.name}</h2>
          <p style="font-size: 18px; color: #666; margin-bottom: 20px;">${current.pinyin}</p>
          ${current.tip ? `<p style="color: #667eea;">${current.tip}</p>` : ''}
          ${img ? `<img src="${img}" style="max-width: 100%; margin-top: 20px; border-radius: 10px;" onerror="this.style.display='none'">` : ''}
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-top: 30px;">
          <button class="btn btn-secondary" data-action="prev">← 上一个</button>
          <span style="color: #666; line-height: 40px;">${index + 1} / ${pool.length}</span>
          <button class="btn" data-action="next">下一个 →</button>
        </div>
        
        <button class="btn btn-secondary" data-action="back-home" style="width: 100%; margin-top: 15px;">返回首页</button>
      </div>
    </div>
  `;
}

// 渲染识别模式
export function renderRecognizer() {
  const { current, options } = getState();
  
  app.innerHTML = `
    <div class="page">
      <div class="card">
        <div style="text-align: center;">
          <div class="symbol">${current.symbol}</div>
          <h2 style="color: #333; margin: 20px 0;">这是什么卦？</h2>
        </div>
        
        <div class="options">
          ${options.map(opt => `
            <div class="option" data-action="answer" data-answer-id="${opt.id}">
              <div style="font-size: 20px; font-weight: bold;">${opt.name}</div>
              <div style="font-size: 14px; color: #666; margin-top: 5px;">${opt.pinyin}</div>
            </div>
          `).join('')}
        </div>
        
        <button class="btn btn-secondary" data-action="back-home" style="width: 100%; margin-top: 20px;">返回首页</button>
      </div>
    </div>
  `;
}

// 渲染测试模式
export function renderTester() {
  const { current, options, index, pool, score, type } = getState();
  const progress = ((index + 1) / pool.length) * 100;
  
  app.innerHTML = `
    <div class="page">
      <div class="card">
        <div style="margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="color: #666;">题目 ${index + 1}/${pool.length}</span>
            <span style="color: #667eea; font-weight: bold;">得分: ${score}</span>
          </div>
          <div class="progress">
            <div class="progress-bar" style="width: ${progress}%"></div>
          </div>
        </div>
        
        <!-- 顶部：卦象符号 -->
        <div style="text-align: center; margin: 30px 0;">
          <div class="symbol" style="font-size: 100px;">${current.symbol}</div>
          <h2 style="color: #333; margin-top: 20px;">这是哪个卦？</h2>
        </div>
        
        <!-- 底部：4个图片选项 -->
        <div class="image-options">
          ${options.map(opt => {
            const imgPath = getImagePath(type, opt.id);
            return `
              <div class="image-option" data-action="answer" data-answer-id="${opt.id}">
                <img src="${imgPath}" alt="${opt.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; this.nextElementSibling.style.height='150px'; this.nextElementSibling.style.fontSize='60px';">
                <div class="fallback-symbol" style="display:none; align-items:center; justify-content:center; background:linear-gradient(135deg,#667eea15,#764ba215); border-radius:10px; margin-bottom:10px;">${opt.symbol}</div>
                <div class="image-option-name">${opt.name}</div>
              </div>
            `;
          }).join('')}
        </div>
        
        <button class="btn btn-secondary" data-action="back-home" 
                style="width: 100%; margin-top: 20px;">返回首页</button>
      </div>
    </div>
  `;
}

// 渲染带反馈标记的测试界面
export function renderTesterWithFeedback(answerId, correct, showExplanation) {
  const { current, options, index, pool, score, type, firstAttempt } = getState();
  const progress = ((index + 1) / pool.length) * 100;
  const answerIdNum = parseInt(answerId);
  
  app.innerHTML = `
    <div class="page">
      <div class="card">
        <div style="margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span style="color: #666;">题目 ${index + 1}/${pool.length}</span>
            <span style="color: #667eea; font-weight: bold;">得分: ${score}</span>
          </div>
          <div class="progress">
            <div class="progress-bar" style="width: ${progress}%"></div>
          </div>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
          <div class="symbol" style="font-size: 100px;">${current.symbol}</div>
          <h2 style="color: #333; margin-top: 20px;">这是哪个卦？</h2>
        </div>
        
        <!-- 图片选项带标记 -->
        <div class="image-options">
          ${options.map(opt => {
            let mark = '';
            let markClass = '';
            
            // 第一次答题的标记
            if (firstAttempt && firstAttempt.answerId === opt.id) {
              mark = firstAttempt.correct ? '✓' : '✗';
              markClass = firstAttempt.correct ? 'mark-correct' : 'mark-wrong';
            }
            
            // 第二次答题的标记（会覆盖第一次的标记）
            if (answerIdNum === opt.id) {
              mark = correct ? '✓' : '✗';
              markClass = correct ? 'mark-correct' : 'mark-wrong';
            }
            
            const imgPath = getImagePath(type, opt.id);
            const canClick = !showExplanation;  // 第二次答题后不能再点击
            
            return `
              <div class="image-option ${answerIdNum === opt.id ? 'selected' : ''}" 
                   ${canClick ? `data-action="answer" data-answer-id="${opt.id}"` : ''}>
                <img src="${imgPath}" alt="${opt.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; this.nextElementSibling.style.height='150px'; this.nextElementSibling.style.fontSize='60px';">
                <div class="fallback-symbol" style="display:none; align-items:center; justify-content:center; background:linear-gradient(135deg,#667eea15,#764ba215); border-radius:10px; margin-bottom:10px;">${opt.symbol}</div>
                ${mark ? `<div class="answer-mark ${markClass}">${mark}</div>` : ''}
                <div class="image-option-name">${opt.name}</div>
              </div>
            `;
          }).join('')}
        </div>
        
        <!-- 显示解释（第二次答题后） -->
        ${showExplanation ? `
          <div style="margin-top: 20px; padding: 20px; background: linear-gradient(135deg, #667eea15, #764ba215); 
                      border-left: 4px solid #667eea; border-radius: 10px;">
            <h3 style="color: #667eea; margin-bottom: 10px; font-size: 20px;">
              ${current.name} · ${current.pinyin}
            </h3>
            <p style="color: #555; line-height: 1.6; font-size: 16px;">
              ${current.tip || '元亨利贞'}
            </p>
          </div>
        ` : ''}
        
        <button class="btn btn-secondary" data-action="back-home" 
                style="width: 100%; margin-top: 20px;">返回首页</button>
      </div>
    </div>
  `;
}

// 渲染卦象详情页
export function renderGuaDetailPage(gua, onNext) {
  const img = getImagePath(getState().type, gua.id);
  
  app.innerHTML = `
    <div class="page">
      <div class="card">
        <h1 style="text-align: center; color: #667eea; margin-bottom: 30px; font-size: 28px;">
          📖 卦象详解
        </h1>
        
        <div style="text-align: center;">
          <div class="symbol" style="font-size: 120px;">${gua.symbol}</div>
          <h2 style="font-size: 36px; color: #333; margin: 20px 0;">${gua.name}</h2>
          <p style="font-size: 20px; color: #666; margin-bottom: 30px;">${gua.pinyin}</p>
        </div>
        
        ${img ? `
          <div style="text-align: center; margin: 30px 0;">
            <img src="${img}" style="max-width: 100%; max-height: 300px; border-radius: 15px; 
                 box-shadow: 0 5px 20px rgba(0,0,0,0.15);" 
                 onerror="this.style.display='none'">
          </div>
        ` : ''}
        
        <div style="background: linear-gradient(135deg, #f8f9fa, #e9ecef); padding: 25px; 
                    border-radius: 15px; margin: 20px 0; border-left: 5px solid #667eea;">
          <h3 style="color: #667eea; margin-bottom: 15px; font-size: 20px;">💬 卦辞</h3>
          <p style="font-size: 18px; line-height: 1.8; color: #333;">
            ${gua.tip || '元亨利贞'}
          </p>
        </div>
        
        ${gua.meaning ? `
          <div style="background: linear-gradient(135deg, #fff3cd, #ffeaa7); padding: 25px; 
                      border-radius: 15px; margin: 20px 0; border-left: 5px solid #ffc107;">
            <h3 style="color: #856404; margin-bottom: 15px; font-size: 20px;">🎯 象征</h3>
            <p style="font-size: 18px; line-height: 1.8; color: #856404;">
              ${gua.meaning}
            </p>
          </div>
        ` : ''}
        
        ${gua.explanation ? `
          <div style="background: linear-gradient(135deg, #d4edda, #c3e6cb); padding: 25px; 
                      border-radius: 15px; margin: 20px 0; border-left: 5px solid #28a745;">
            <h3 style="color: #155724; margin-bottom: 15px; font-size: 20px;">📚 释义</h3>
            <p style="font-size: 16px; line-height: 1.8; color: #155724;">
              ${gua.explanation}
            </p>
          </div>
        ` : ''}
        
        <div style="display: flex; gap: 10px; margin-top: 30px;">
          <button class="btn" onclick="window.nextQuestion && window.nextQuestion()" style="flex: 1;">
            继续下一题 →
          </button>
          <button class="btn btn-secondary" data-action="back-home" style="flex: 1;">
            返回首页
          </button>
        </div>
      </div>
    </div>
  `;
  
  // 绑定继续按钮事件
  window.nextQuestion = onNext;
}

// 渲染反馈
export function renderFeedback(correct, gua) {
  app.innerHTML = `
    <div class="page">
      <div class="card feedback ${correct ? 'correct' : 'wrong'}">
        <h2>${correct ? '✓ 正确！' : '✗ 错误'}</h2>
        <div class="symbol" style="font-size: 80px;">${gua.symbol}</div>
        <h3 style="font-size: 28px; margin: 20px 0;">${gua.name}</h3>
        <p style="font-size: 18px;">${gua.pinyin}</p>
        ${gua.tip ? `<p style="margin-top: 20px; opacity: 0.8;">${gua.tip}</p>` : ''}
      </div>
    </div>
  `;
}

// 渲染结果
export function renderResult() {
  const { score, pool } = getState();
  const percentage = Math.round((score / pool.length) * 100);
  const passed = percentage >= 60;
  
  app.innerHTML = `
    <div class="page">
      <div class="card" style="text-align: center;">
        <h1 style="font-size: 48px; color: ${passed ? '#4caf50' : '#f44336'}; margin-bottom: 20px;">
          ${passed ? '🎉 测试通过！' : '💪 继续加油！'}
        </h1>
        
        <div style="font-size: 72px; color: #667eea; margin: 30px 0;">
          ${percentage}%
        </div>
        
        <p style="font-size: 20px; color: #666; margin-bottom: 30px;">
          答对 ${score} 题，共 ${pool.length} 题
        </p>
        
        <button class="btn" data-action="start-tester" data-type="${getState().type}" style="margin: 10px;">再测一次</button>
        <button class="btn btn-secondary" data-action="back-home" style="margin: 10px;">返回首页</button>
      </div>
    </div>
  `;
}

// ========== 新的渲染函数 ==========

// 渲染八宫列表（8个基本卦）
export function renderBagongList() {
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="back-home">← 返回</button>
        <div style="color: white;"><strong>八宫记忆</strong></div>
      </div>
      
      <div style="text-align: center; color: white; margin-bottom: 30px;">
        <h2 style="font-size: 28px;">选择要学习的宫</h2>
        <p style="opacity: 0.8;">每宫包含本宫卦及其变化卦</p>
      </div>
      
      <div class="bagua-grid">
        ${[
          { id: 1, symbol: '☰', name: '乾', pinyin: 'qián', tip: '乾三连', gong: '乾宫' },
          { id: 2, symbol: '☷', name: '坤', pinyin: 'kūn', tip: '坤六断', gong: '坤宫' },
          { id: 5, symbol: '☵', name: '坎', pinyin: 'kǎn', tip: '坎中满', gong: '坎宫' },
          { id: 6, symbol: '☲', name: '离', pinyin: 'lí', tip: '离中虚', gong: '离宫' },
          { id: 3, symbol: '☳', name: '震', pinyin: 'zhèn', tip: '震仰盂', gong: '震宫' },
          { id: 4, symbol: '☴', name: '巽', pinyin: 'xùn', tip: '巽下断', gong: '巽宫' },
          { id: 7, symbol: '☶', name: '艮', pinyin: 'gèn', tip: '艮覆碗', gong: '艮宫' },
          { id: 8, symbol: '☱', name: '兑', pinyin: 'duì', tip: '兑上缺', gong: '兑宫' }
        ].map(gua => `
          <div class="card clickable bagua-card" data-action="start-bagong-detail" data-gong="${gua.gong}">
            <div class="symbol" style="font-size: 80px; margin: 15px 0;">${gua.symbol}</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">${gua.name}</h3>
            <p style="font-size: 16px; color: #667eea; margin-bottom: 8px;">${gua.pinyin}</p>
            <p style="font-size: 14px; color: #888;">${gua.tip}</p>
            <div style="margin-top: 10px; font-size: 13px; color: #999;">
              点击查看${gua.gong}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 渲染某宫的详细卦象（8卦）
export function renderBagongDetail() {
  const { currentGong, gongGuas, guaIndex } = getState();
  const current = gongGuas[guaIndex];
  
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="start-bagong-list">← 返回八宫</button>
        <div style="color: white;">
          <strong>${currentGong}</strong> (${guaIndex + 1}/8)
        </div>
      </div>
      
      <div class="card gua-card">
        <div class="symbol" style="font-size: 100px; margin-bottom: 20px;">${current.symbol}</div>
        <h2 style="font-size: 32px; margin-bottom: 10px;">${current.name}</h2>
        <p style="font-size: 20px; color: #667eea; margin-bottom: 10px;">${current.pinyin}</p>
        <p style="font-size: 16px; color: #888; margin-bottom: 20px;">${current.tip}</p>
        
        ${current.meaning ? `
          <div style="background: rgba(102, 126, 234, 0.1); padding: 20px; border-radius: 10px; margin-top: 20px; text-align: left;">
            <h3 style="color: #667eea; margin-bottom: 10px;">含义</h3>
            <p style="line-height: 1.8; color: #555;">${current.meaning}</p>
          </div>
        ` : ''}
        
        ${current.explanation ? `
          <div style="background: rgba(118, 75, 162, 0.1); padding: 20px; border-radius: 10px; margin-top: 20px; text-align: left;">
            <h3 style="color: #764ba2; margin-bottom: 10px;">解释</h3>
            <p style="line-height: 1.8; color: #555; white-space: pre-line;">${current.explanation}</p>
          </div>
        ` : ''}
      </div>
      
      <div class="controls">
        <button class="btn btn-secondary" data-action="prev-bagong-detail">← 上一卦</button>
        <span style="color: white;">${guaIndex + 1} / 8</span>
        <button class="btn" data-action="next-bagong-detail">下一卦 →</button>
      </div>
    </div>
  `;
}

// 渲染八宫卦序浏览（保留旧功能）
export function renderBagongExplorer() {
  const { currentGong, current, gongIndex, guaIndex } = getState();
  const totalGongs = 8;
  const totalInGong = currentGong.guas.length;
  
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="back-home">← 返回</button>
        <div style="color: white;">
          <strong>${currentGong.gong}</strong> (${gongIndex + 1}/${totalGongs})
          第${guaIndex + 1}卦
        </div>
      </div>
      
      <div class="card gua-card">
        <div class="symbol" style="font-size: 100px; margin-bottom: 20px;">${current.symbol}</div>
        <h2 style="font-size: 32px; margin-bottom: 10px;">${current.name}</h2>
        <p style="font-size: 20px; color: #667eea; margin-bottom: 10px;">${current.pinyin}</p>
        <p style="font-size: 16px; color: #888; margin-bottom: 20px;">${current.tip}</p>
        <div style="font-size: 14px; color: #999; font-family: monospace; margin-top: 20px;">
          ${current.bianhao}
        </div>
      </div>
      
      <div class="controls">
        <button class="btn btn-secondary" data-action="prev-bagong">← 上一卦</button>
        <span style="color: white;">${guaIndex + 1} / ${totalInGong}</span>
        <button class="btn" data-action="next-bagong">下一卦 →</button>
      </div>
    </div>
  `;
}

// 渲染卦辞记忆浏览
export function renderGuaciExplorer() {
  const { current, index, pool } = getState();
  
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="back-home">← 返回</button>
        <div style="color: white;">卦辞记忆 ${index + 1}/${pool.length}</div>
      </div>
      
      <div class="card gua-card">
        <div class="symbol" style="font-size: 100px; margin-bottom: 20px;">${current.symbol}</div>
        <h2 style="font-size: 32px; margin-bottom: 10px;">${current.name}</h2>
        <p style="font-size: 20px; color: #667eea; margin-bottom: 10px;">${current.pinyin}</p>
        ${current.tip ? `<p style="font-size: 16px; color: #888; margin-bottom: 20px;">卦辞：${current.tip}</p>` : ''}
        
        ${current.meaning ? `
          <div style="background: rgba(102, 126, 234, 0.1); padding: 20px; border-radius: 10px; margin-top: 20px; text-align: left;">
            <h3 style="color: #667eea; margin-bottom: 10px;">含义</h3>
            <p style="line-height: 1.8; color: #555;">${current.meaning}</p>
          </div>
        ` : ''}
        
        ${current.explanation ? `
          <div style="background: rgba(118, 75, 162, 0.1); padding: 20px; border-radius: 10px; margin-top: 20px; text-align: left;">
            <h3 style="color: #764ba2; margin-bottom: 10px;">解释</h3>
            <p style="line-height: 1.8; color: #555; white-space: pre-line;">${current.explanation}</p>
          </div>
        ` : ''}
      </div>
      
      <div class="controls">
        <button class="btn btn-secondary" data-action="prev-guaci">← 上一卦</button>
        <span style="color: white;">${index + 1} / ${pool.length}</span>
        <button class="btn" data-action="next-guaci">下一卦 →</button>
      </div>
    </div>
  `;
}

// ========== 爻辞记忆 - 两级导航 ==========

// 渲染爻辞列表（8个基本卦）
export function renderYaociList() {
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="back-home">← 返回</button>
        <div style="color: white;"><strong>爻辞记忆</strong></div>
      </div>
      
      <div style="text-align: center; color: white; margin-bottom: 30px;">
        <h2 style="font-size: 28px;">选择要学习的宫</h2>
        <p style="opacity: 0.8;">每宫包含本宫卦及其变化卦的爻辞</p>
      </div>
      
      <div class="bagua-grid">
        ${[
          { id: 1, symbol: '☰', name: '乾', pinyin: 'qián', tip: '乾三连', gong: '乾宫' },
          { id: 2, symbol: '☷', name: '坤', pinyin: 'kūn', tip: '坤六断', gong: '坤宫' },
          { id: 5, symbol: '☵', name: '坎', pinyin: 'kǎn', tip: '坎中满', gong: '坎宫' },
          { id: 6, symbol: '☲', name: '离', pinyin: 'lí', tip: '离中虚', gong: '离宫' },
          { id: 3, symbol: '☳', name: '震', pinyin: 'zhèn', tip: '震仰盂', gong: '震宫' },
          { id: 4, symbol: '☴', name: '巽', pinyin: 'xùn', tip: '巽下断', gong: '巽宫' },
          { id: 7, symbol: '☶', name: '艮', pinyin: 'gèn', tip: '艮覆碗', gong: '艮宫' },
          { id: 8, symbol: '☱', name: '兑', pinyin: 'duì', tip: '兑上缺', gong: '兑宫' }
        ].map(gua => `
          <div class="card clickable bagua-card" data-action="start-yaoci-detail" data-gong="${gua.gong}">
            <div class="symbol" style="font-size: 80px; margin: 15px 0;">${gua.symbol}</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">${gua.name}</h3>
            <p style="font-size: 16px; color: #f093fb; margin-bottom: 8px;">${gua.pinyin}</p>
            <p style="font-size: 14px; color: #888;">${gua.tip}</p>
            <div style="margin-top: 10px; font-size: 13px; color: #999;">
              点击学习${gua.gong}爻辞
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 渲染某宫的爻辞详情
export function renderYaociDetail() {
  const { currentGong, gongYaocis, yaociIndex } = getState();
  const current = gongYaocis[yaociIndex];
  
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="start-yaoci-list">← 返回八宫</button>
        <div style="color: white;">
          <strong>${currentGong}</strong> (${yaociIndex + 1}/${gongYaocis.length})
        </div>
      </div>
      
      <div class="card gua-card">
        <div class="symbol" style="font-size: 80px; margin-bottom: 15px;">${current.symbol}</div>
        <h2 style="font-size: 28px; margin-bottom: 8px;">${current.name}</h2>
        <p style="font-size: 18px; color: #f093fb; margin-bottom: 25px;">${current.pinyin}</p>
        
        <div style="text-align: left;">
          ${current.yaoci.yaos.map((yao, idx) => `
            <div style="background: ${idx % 2 === 0 ? 'rgba(240, 147, 251, 0.05)' : 'rgba(250, 112, 154, 0.05)'}; 
                        padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 3px solid ${idx % 2 === 0 ? '#f093fb' : '#fa709a'};">
              <h4 style="color: ${idx % 2 === 0 ? '#f093fb' : '#fa709a'}; margin-bottom: 8px; font-size: 16px;">
                ${yao.yao}
              </h4>
              <p style="color: #333; margin-bottom: 8px; font-size: 14px; font-weight: 500;">
                ${yao.ci}
              </p>
              <p style="color: #666; margin-bottom: 8px; font-size: 13px; font-style: italic;">
                ${yao.xiang}
              </p>
              ${yao.explanation ? `
                <p style="color: #888; font-size: 13px; line-height: 1.6;">
                  ${yao.explanation}
                </p>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="controls">
        <button class="btn btn-secondary" data-action="prev-yaoci-detail">← 上一卦</button>
        <span style="color: white;">${yaociIndex + 1} / ${gongYaocis.length}</span>
        <button class="btn" data-action="next-yaoci-detail">下一卦 →</button>
      </div>
    </div>
  `;
}

// 渲染爻辞记忆浏览（保留旧功能）
export function renderYaociExplorer() {
  const { current, yaoci, index, pool } = getState();
  
  if (!yaoci || !yaoci.yaos) {
    app.innerHTML = `
      <div class="page">
        <div class="card">
          <h2>暂无爻辞数据</h2>
          <button class="btn" data-action="back-home">返回首页</button>
        </div>
      </div>
    `;
    return;
  }
  
  app.innerHTML = `
    <div class="page">
      <div class="nav-bar">
        <button class="btn btn-secondary" data-action="back-home">← 返回</button>
        <div style="color: white;">爻辞记忆 ${index + 1}/${pool.length}</div>
      </div>
      
      <div class="card gua-card">
        <div class="symbol" style="font-size: 80px; margin-bottom: 15px;">${current.symbol}</div>
        <h2 style="font-size: 28px; margin-bottom: 8px;">${current.name}</h2>
        <p style="font-size: 18px; color: #667eea; margin-bottom: 25px;">${current.pinyin}</p>
        
        <div style="text-align: left;">
          ${yaoci.yaos.map((yao, idx) => `
            <div style="background: ${idx % 2 === 0 ? 'rgba(102, 126, 234, 0.05)' : 'rgba(118, 75, 162, 0.05)'}; 
                        padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 3px solid ${idx % 2 === 0 ? '#667eea' : '#764ba2'};">
              <h4 style="color: ${idx % 2 === 0 ? '#667eea' : '#764ba2'}; margin-bottom: 8px; font-size: 16px;">
                ${yao.yao}
              </h4>
              <p style="color: #333; margin-bottom: 8px; font-size: 14px; font-weight: 500;">
                ${yao.ci}
              </p>
              <p style="color: #666; margin-bottom: 8px; font-size: 13px; font-style: italic;">
                ${yao.xiang}
              </p>
              ${yao.explanation ? `
                <p style="color: #888; font-size: 13px; line-height: 1.6;">
                  ${yao.explanation}
                </p>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="controls">
        <button class="btn btn-secondary" data-action="prev-yaoci">← 上一卦</button>
        <span style="color: white;">${index + 1} / ${pool.length}</span>
        <button class="btn" data-action="next-yaoci">下一卦 →</button>
      </div>
    </div>
  `;
}