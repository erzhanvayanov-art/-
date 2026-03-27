export function factorial(n) {
  // Проверка на отрицательные числа
  if (n < 0) {
    return undefined; // или выбросить ошибку
  }

  // Факториал 0 равен 1
  if (n === 0) {
    return 1;
  }

  let result = 1;
  let i = 1;

  // Используем цикл while для умножения чисел от 1 до n
  while (i <= n) {
    result = result * i;
    i++;
  }

  return result;
}