export function fibonacci(n) {
  // Обработка базовых случаев
  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev = 0;      // F(0)
  let current = 1;   // F(1)
  let i = 2;         // Начинаем с 2-го индекса

  // Используем цикл while для вычисления чисел Фибоначчи
  while (i <= n) {
    const next = prev + current;  // Сумма двух предыдущих
    prev = current;               // Сдвигаем prev на current
    current = next;               // Сдвигаем current на next
    i++;
  }

  return current;
}