/**
 * 图片路径配置
 */

export function getImagePath(type, id) {
  if (type === 'bagua') {
    const names = ['qian', 'kun', 'zhen', 'xun', 'kan', 'li', 'gen', 'dui'];
    return `images/八卦图/${names[id - 1]}.jpg`;
  }
  
  if (type === 'liushisi') {
    return `images/64卦图/${id}.jpg`;
  }
  
  return '';
}