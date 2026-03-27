export function sum_digits(num) {
  let sum = 0;
  let remaining = num;

  // Пока число не станет равным 0
  while (remaining > 0) {
    // Получаем последнюю цифру числа (остаток от деления на 10)
    const digit = remaining % 10;
    // Добавляем цифру к сумме
    sum += digit;
    // Удаляем последнюю цифру (целочисленное деление на 10)
    remaining = Math.floor(remaining / 10);
  }

  return sum;
}