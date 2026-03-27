export function sum_positive(arr) {
	let sum = 0;
	let i = 0;

	// Используем цикл while для перебора всех элементов
	while (i < arr.length) {
		// Если элемент положительный (больше 0)
		if (arr[i] > 0) {
			sum += arr[i];
		}
		i++;
	}

	return sum;
}