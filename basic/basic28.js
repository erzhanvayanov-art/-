export function removeDuplicates(arr) {
	const result = [];
	let i = 0;

	// Используем цикл while для перебора всех элементов
	while (i < arr.length) {
		// Если элемент еще не добавлен в результат (indexOf возвращает -1)
		if (result.indexOf(arr[i]) === -1) {
			result.push(arr[i]);
		}
		i++;
	}

	return result;
}