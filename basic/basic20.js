export function concatenate_strings(arr) {
	let result = "";
	let i = 0;

	// Используем цикл while для перебора всех элементов
	while (i < arr.length) {
		result += arr[i];
		i++;
	}

	return result;
}