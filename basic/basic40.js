export function find(arr, callback) {
	let i = 0;

	// Используем цикл while для перебора всех элементов
	while (i < arr.length) {
		// Если callback возвращает true, возвращаем этот элемент
		if (callback(arr[i])) {
			return arr[i];
		}
		i++;
	}

	// Если ни один элемент не подошел, возвращаем undefined
	return undefined;
}