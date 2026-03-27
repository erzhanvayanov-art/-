export function isSymmetric(matrix) {
    // Проверка на пустую матрицу
    if (matrix.length === 0) {
        return true;
    }

    // Проверка, что матрица квадратная
    const rows = matrix.length;
    const cols = matrix[0].length;

    if (rows !== cols) {
        return false;
    }

    // Проверяем симметричность относительно главной диагонали
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < i; j++) {
            // Сравниваем элементы относительно главной диагонали
            if (matrix[i][j] !== matrix[j][i]) {
                return false;
            }
        }
    }

    return true;
}