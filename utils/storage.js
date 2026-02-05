/**
 * localStorage 工具函数
 */

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('保存数据失败:', e);
    return false;
  }
}

export function load(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error('加载数据失败:', e);
    return defaultValue;
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('删除数据失败:', e);
    return false;
  }
}

export function clear() {
  try {
    localStorage.clear();
    return true;
  } catch (e) {
    console.error('清空数据失败:', e);
    return false;
  }
}
