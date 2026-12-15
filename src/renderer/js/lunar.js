const LUNAR_DAYS = (() => {
  const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const table = [''];
  for (let d = 1; d <= 10; d += 1) table.push(`初${digits[d]}`);
  for (let d = 11; d <= 19; d += 1) table.push(`十${digits[d - 10]}`);
  table.push('二十');
  for (let d = 21; d <= 29; d += 1) table.push(`廿${digits[d - 20]}`);
  table.push('三十');
  return table;
})();

let lunarFmt;

// 汉字农历日期，如「十月」+「初四」。农历月 Intl 直接给出汉字（正月 / 腊月 / 闰X月），
// 日是阿拉伯数字，这里转成 初X / 十X / 廿X / 三十 的传统写法。
export function lunarTextOf(date) {
  try {
    lunarFmt ??= new Intl.DateTimeFormat('zh-CN-u-ca-chinese-nu-latn', { month: 'long', day: 'numeric' });
    const parts = lunarFmt.formatToParts(date);
    let month = '';
    let day = 0;
    for (const part of parts) {
      if (part.type === 'month') month = part.value;
      if (part.type === 'day') day = Number(part.value) || 0;
    }
    if (!month || !day || !LUNAR_DAYS[day]) return '';
    // ICU 的农历月自带「月」字（如「十月」「腊月」「闰六月」），没有时再补上。
    const monthText = /月$/.test(month) ? month : `${month}月`;
    return `${monthText}${LUNAR_DAYS[day]}日`;
  } catch (_) {
    return '';
  }
}
