export function removeFirstOccurrence(arr, value) {
  // Создаем новый массив для результата
  const result = [];
  let found = false;
  let i = 0;

  // Используем цикл while для перебора всех элементов
  while (i < arr.length) {
    // Если элемент равен искомому и мы еще не удаляли
    if (!found && arr[i] === value) {
      found = true; // Пропускаем этот элемент
    } else {
      result.push(arr[i]); // Добавляем элемент в результат
    }
    i++;
  }

  return result;
}