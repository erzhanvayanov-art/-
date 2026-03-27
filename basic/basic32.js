export function matrixMultiplication(A, B) {
  // Проверка на возможность умножения
  if (A.length === 0 || B.length === 0) {
    return [];
  }

  // Количество столбцов A должно равняться количеству строк B
  const rowsA = A.length;
  const colsA = A[0].length;
  const rowsB = B.length;
  const colsB = B[0].length;

  if (colsA !== rowsB) {
    return []; // или выбросить ошибку
  }

  // Создаем результирующую матрицу размером rowsA x colsB
  const result = Array(rowsA);

  // Перебираем строки A
  for (let i = 0; i < rowsA; i++) {
    result[i] = Array(colsB).fill(0);

    // Перебираем столбцы B
    for (let j = 0; j < colsB; j++) {
      // Вычисляем элемент [i][j] как сумму произведений
      for (let k = 0; k < colsA; k++) {
        result[i][j] += A[i][k] * B[k][j];
      }
    }
  }

  return result;
}