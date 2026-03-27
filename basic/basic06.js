export function check_leap_year(year) {
  // Год является високосным, если:
  // 1. Он делится на 400 (тогда точно високосный)
  // 2. ИЛИ он делится на 4, НО НЕ делится на 100
  if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
    return true;
  } else {
    return false;
  }
}