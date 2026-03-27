export function filter(arr, f) {
	const result = [];
	let i = 0;

	// Используем цикл while для перебора всех элементов
	while (i < arr.length) {
		// Если функция-коллбэк возвращает true, добавляем элемент в результат
		if (f(arr[i])) {
			result.push(arr[i]);
		}
		i++;
	}

	return result;
}