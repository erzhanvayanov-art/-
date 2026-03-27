export function zeroRowColumn(matrix, row, col) {
    // Проверка на пустую матрицу
    if (matrix.length === 0) {
        return [];
    }

    // Создаем копию матрицы, чтобы не изменять исходную
    const result = matrix.map(row => [...row]);

    const rows = result.length;
    const cols = result[0].length;

    // Обнуляем всю строку
    for (let j = 0; j < cols; j++) {
        result[row][j] = 0;
    }

    // Обнуляем весь столбец
    for (let i = 0; i < rows; i++) {
        result[i][col] = 0;
    }

    return result;
}