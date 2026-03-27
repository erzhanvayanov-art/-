export function map(arr, f) {
  const result = [];
  let i = 0;

  // Используем цикл while для перебора всех элементов
  while (i < arr.length) {
    // Применяем функцию к элементу и добавляем результат в новый массив
    result.push(f(arr[i]));
    i++;
  }

  return result;
}