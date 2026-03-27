export function diagonalSum(matrix) {
	// Проверка на пустую матрицу
	if (matrix.length === 0) {
		return 0;
	}

	let sum = 0;
	const n = Math.min(matrix.length, matrix[0].length);

	// Используем цикл для суммирования элементов главной диагонали
	for (let i = 0; i < n; i++) {
		sum += matrix[i][i];
	}

	return sum;
}