export function transposeMatrix(matrix) {
	if (matrix.length === 0) return [];

	const rows = matrix.length;
	const cols = matrix[0].length;
	const result = Array(cols);

	for (let i = 0; i < cols; i++) {
		result[i] = Array(rows);
		for (let j = 0; j < rows; j++) {
			result[i][j] = matrix[j][i];
		}
	}

	return result;
}