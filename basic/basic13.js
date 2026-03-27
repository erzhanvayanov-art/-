export function average(arr) {
	// Проверка на пустой массив
	if (arr.length === 0) {
		return undefined; // или можно вернуть null или 0
	}

	let sum = 0;
	let i = 0;

	// Используем цикл while для суммирования всех элементов
	while (i < arr.length) {
		sum += arr[i];
		i++;
	}

	// Вычисляем среднее арифметическое
	return sum / arr.length;
}