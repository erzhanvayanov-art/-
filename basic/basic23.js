export function strip_special_chars(text) {
	const allowed = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ ';
	let result = '';
	let i = 0;

	// Используем цикл while для перебора всех символов текста
	while (i < text.length) {
		const char = text[i];
		// Если символ есть в строке allowed, добавляем его в результат
		if (allowed.includes(char)) {
			result += char;
		}
		i++;
	}

	return result;
}